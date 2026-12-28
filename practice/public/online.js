// Online mode: when the page is not served by the local practice server (for example on Vercel),
// questions come from problems.json, progress stays in this browser, and programs are compiled
// and run by Compiler Explorer (godbolt.org, gfortran 14.2). Local mode is unchanged.
(function () {
  const ONLINE = location.protocol === 'file:' || !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || /[?&]online\b/.test(location.search);
  if (!ONLINE) return;
  window.FPL_ONLINE = true;
  const API = 'https://godbolt.org/api/compiler/gfortran142/compile';
  const realFetch = window.fetch.bind(window);
  const reply = obj => Promise.resolve(new Response(JSON.stringify(obj), { headers: { 'Content-Type': 'application/json' } }));

  window.fetch = function (url, opt) {
    const u = String(url);
    if (u === '/api/problems') return realFetch('problems.json');
    if (u === '/api/progress') {
      if (opt && opt.method === 'POST') { try { localStorage.setItem('fpl:progress', opt.body); } catch {} return reply({ ok: true }); }
      let p = {}; try { p = JSON.parse(localStorage.getItem('fpl:progress') || '{}'); } catch {}
      return reply(p);
    }
    if (u === '/api/build') return build(JSON.parse(opt.body)).then(reply);
    return realFetch(url, opt);
  };

  // Runs at program exit (even after STOP): closes the units, then prints each output file between markers.
  function dumper(names) {
    const list = names.map(n => `'${n}'`).join(', ');
    return `
subroutine zz_dump() bind(C)
  integer :: u, ios, sz, i
  character(len=4000) :: line
  character(len=60), parameter :: nm(${names.length}) = [character(len=60) :: ${list}]
  do u = 1, 99
    if (u /= 5 .and. u /= 6) close(u, iostat=ios)
  end do
  do i = 1, size(nm)
    open(newunit=u, file=trim(nm(i)), status='old', action='read', iostat=ios)
    if (ios /= 0) cycle
    write(*,'(/,2a)') '@@ZZFILE@@', trim(nm(i))
    do
      read(u,'(a)',advance='no',size=sz,iostat=ios) line
      if (is_iostat_end(ios)) exit
      write(*,'(a)',advance='no') line(1:sz)
      if (ios /= 0) write(*,'(a)') ''
    end do
    close(u)
  end do
  write(*,'(/,a)') '@@ZZEND@@'
end subroutine zz_dump
`;
  }

  async function godbolt(source, inputs, stdin, extra) {
    const body = {
      source, lang: 'fortran', allowStoreCodeDebug: false, bypassCache: 2,
      options: { userArguments: '-Wall -fcheck=bounds -fdiagnostics-color=never ' + extra, executeParameters: { args: [], stdin: stdin || '' },
                 compilerOptions: { executorRequest: true }, filters: { execute: true }, tools: [], libraries: [] },
      files: inputs,
    };
    const r = await realFetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
    if (r.status === 429) throw new Error('The online compiler is busy (too many requests). Wait a few seconds and press F9 again.');
    if (!r.ok) throw new Error('The online compiler answered with error ' + r.status + '. Try again.');
    return r.json();
  }

  const text = a => (a || []).map(x => x.text).join('\n');

  async function build(b) {
    const { id, source, files, doRun, stdin } = b;
    const src = String(files[source] || '');
    const safe = n => /^[\w.\-]{1,60}$/.test(n);
    const inputs = Object.keys(files).filter(n => n !== source && !/\.(f90|f95|f03|f|for)$/i.test(n) && safe(n)).map(n => ({ filename: n, contents: String(files[n]) }));
    const have = new Set(inputs.map(f => f.filename));
    const names = new Set();
    for (const m of src.matchAll(/file\s*=\s*['"]([^'"]+)['"]/gi)) names.add(m[1]);
    const p = (window.byId || {})[id] || (typeof byId !== 'undefined' ? byId[id] : null);
    if (p) for (const e of p.expected) names.add(e.name);
    const outNames = [...names].filter(n => safe(n) && !have.has(n));
    const lines = src.replace(/\r\n/g, '\n').split('\n').length;
    const exe = source.replace(/\.[^.]+$/, '') + '.exe';
    const res = { dir: 'online', compile: { cmd: `gfortran -Wall -g ${source} -o ${exe}   (online, gfortran 14.2)`, ok: false, output: '', ms: 0, missing: '' }, run: null, outputs: [] };
    const fix = s => s.replace(/(\/app\/)?(example\.f90|<source>)/g, source).replace(/\x1b\[[0-9;]*m/g, '');
    let r;
    try {
      const wrapped = src.replace(/\s*$/, '\n') + (doRun && outNames.length ? dumper(outNames) : '');
      r = await godbolt(wrapped, inputs, stdin, doRun && outNames.length ? '-Wl,-fini=zz_dump' : '');
    } catch (e) { res.compile.missing = e.message || 'Could not reach the online compiler. Check your internet connection.'; return res; }
    const br = r.buildResult || r;
    // keep only messages about the student's own lines
    const out = fix(text(br.stderr) + '\n' + text(br.stdout)).split('\n');
    const kept = []; let skip = false;
    for (const l of out) {
      const m = /^[^:]*:(\d+)[:.]/.exec(l);
      if (m) skip = +m[1] > lines;
      if (!skip) kept.push(l);
    }
    res.compile.ok = br.code === 0;
    res.compile.output = kept.join('\n').trim();
    res.compile.ms = br.execTime || 0;
    if (!res.compile.ok || !doRun) return res;
    let so = text(r.stdout); so = so ? so + '\n' : '';
    const se = text(r.stderr);
    const first = so.search(/\n?@@ZZ(FILE|END)@@/);
    const user = first < 0 ? so : so.slice(0, first);
    const re = /@@ZZFILE@@(.*)\n([\s\S]*?)\n@@ZZ/g; let m;
    while ((m = re.exec(so))) { res.outputs.push({ name: m[1].trim(), content: m[2] }); re.lastIndex -= 4; }
    res.outputs.sort((a, b) => a.name < b.name ? -1 : 1);
    res.run = { code: r.code, stdout: user, stderr: se + (r.truncated ? '\n(output was cut short: too long)' : ''), ms: r.execTime || 0,
                timedOut: !!r.timedOut || /timed? ?out|killed/i.test(se) };
    return res;
  }
})();
window.addEventListener('load', () => {
  if (!window.FPL_ONLINE) return;
  const b = document.getElementById('btnMock');
  if (b) b.insertAdjacentHTML('afterend', '<span title="Your code is compiled and run by Compiler Explorer (godbolt.org), gfortran 14.2. Progress is saved in this browser." style="margin-left:8px;font-size:11px;color:#2a7d2a">&#9679; Online compiler</span>');
});
