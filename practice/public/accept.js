// Accepts any correct solution, not only one that prints like the sample.
// acceptOther(id, text): true = the required answers are there, false = they are not, null = no rule for this question.
(function (root) {
  // numbers in the text, ignoring digits that belong to labels: x1, x(1) =, f(1.25), Pn-1, 1st, 6(i)
  const nums = s => (s.replace(/[A-Za-z_]\w*\s*\(\s*[-\d.,\s]+\)(?=\s*(=|:|is\b))/g, ' ')
    .match(/(?<![\w.])[-+]?(?:\d+\.?\d*|\.\d+)(?:[eEdD][-+]?\d+)?(?![A-Za-z_\d(])/g) || []).map(t => parseFloat(t.replace(/d/i, 'e')));
  const eq = (a, b, tol) => Math.abs(a - b) <= tol;
  // the values next to each other, in this order
  const run = (v, want, tol) => v.some((_, i) => i + want.length <= v.length && want.every((w, j) => eq(v[i + j], w, tol)));
  // all the values somewhere, in any order
  const has = (v, want, tol) => {
    const pool = v.slice();
    return want.every(w => { const i = pool.findIndex(x => eq(x, w, tol)); if (i >= 0) pool.splice(i, 1); return i >= 0; });
  };
  // table rows: first value, with the others close after it (a long row may be broken over two lines)
  const rows = (v, table, tol) => table.every(([first, ...rest]) => v.some((x, i) => eq(x, first, 1e-9) && has(v.slice(i + 1, i + 3 + rest.length), rest, tol)));
  const final = (v, want, tol) => v.slice(-8).some(x => eq(x, want, tol));
  // truth table: every wanted row must be one line of T/F, True/False or 1/0 (extra columns allowed)
  const truth = (s, table) => {
    const lines = s.split('\n').map(l => l.trim().split(/[\s,|]+/).filter(Boolean)).filter(t => t.length > 2 && t.every(x => /^(\.?true\.?|\.?false\.?|t|f|1|0)$/i.test(x)))
      .map(t => t.map(x => /^(\.?true\.?|t|1)$/i.test(x)));
    return table.every(r => { const i = lines.findIndex(l => { let k = 0; for (const x of l) if (k < r.length && x === r[k]) k++; return k === r.length && r.slice(0, 2).every((x, j) => x === l[j]); });
      if (i >= 0) lines.splice(i, 1); return i >= 0; });
  };
  const says = (s, good) => good.test(s) && !/\b(not|isn't|aren't|never)\s+(\w+\s+){0,2}(equivalent|tautology|equal|same)/i.test(s);
  const seq = (a, b, f) => { const o = []; for (let i = a; i <= b; i++) o.push(f(i)); return o; };
  const B = [true, false], pq = B.flatMap(p => B.map(q => [p, q])), pqr = pq.flatMap(a => B.map(r => [...a, r]));
  const squeeze = s => s.toLowerCase().replace(/[^a-z0-9\n]/g, '');
  const hanoi = n => 2 ** n - 1, pyramid = n => n * (n + 1) * (2 * n + 1) / 6;
  const rumor = (() => { const o = []; let x = 5; for (let n = 1; n <= 20; n++) { x += 0.3 * x * (1000 - x) / 1000; o.push([n, x, x / 10]); } return o; })();
  const choose = (n, r) => { let c = 1; for (let i = 1; i <= r; i++) c = c * (n - r + i) / i; return c; };

  const R = {
    a1q1: (s, v) => run(v, [4,7,2,5,1,6,8,3,9,2,5,7,3,8,1,4], 1e-6) && run(v, [1,6,8,3,3,8,1,4], 1e-6) && run(v, [4,7,2,5,1,3,9,7,3,8,1,4], 1e-6) && run(v, [0,0,0,0,0,6,8,0,0,2,5,0,0,0,0,0], 1e-6),
    a1q2: (s, v) => has(v, [5, 42, 18, 29, 0, 6], 1e-6) && s.includes('akahD fo ytisrevinU ,scitamehtaM deilppA fo tnemtrapeD') && s.includes('D*p*rtm*nt *f *ppl**d M*th*m*t*cs, *n*v*rs*ty *f Dh*k*') && /\bnot?\b[^\n]*palindrome|palindrome[^\n]*\b(no|false|f)\b/i.test(s),
    a1q4: (s, v) => has(v, [6, 56], 1e-6) && run(v, [6, 28, 496, 8128], 1e-6),
    a1q5: (s, v) => { const n = [30,12,6,1,2,4,10,17,100,210], m = [-1,0,1,1,-1,0,1,-1,0,1]; return run(v, m, 1e-6) || n.every((x, i) => run(v, [x, m[i]], 1e-6)); },
    a1q6: (s, v) => has(v, [6, 6], 1e-6),
    a2q1: (s, v) => v.length >= 40 && final(v, 2.706528, 2.8e-4),
    a2q2: (s, v) => v.length >= 12 && final(v, 0.5671433, 1.1e-6),
    a2q3: (s, v) => v.length >= 16 && final(v, 1.592143, 2e-5),
    a2q4: (s, v) => v.length >= 15 && final(v, 0.682328, 2e-4),
    a2q5: (s, v) => v.length >= 48 && has(v, [0.619061, 0.619061, 0.619061, 1.512135], 1.1e-5),
    a3q1: (s, v) => has(v, [9.4,13.8,17.6,25.3,31.2,4.4,3.8,7.7,5.9,-0.6,3.9,-1.8,4.5,-5.7,-10.2], 6e-3) && has(v, [67.0452], 6e-3),
    a3q2: (s, v) => has(v, [6920,7370,7830,8330,450,460,500,10,40,30], 6e-2) && has(v, [132718.83], 0.06),
    a3q3: (s, v) => has(v, [0.25,0.32,0.286667,0.345,0.028,-0.011111,0.016667,-0.009778,0.005556,0.002556], 6e-5) && has(v, [119.081], 6e-4),
    a3q4: (s, v) => has(v, [0.155732, 0.34855, 0.630648, 1.093271, 0.473652, 0.474044, 0.000393], 6e-5),
    a4q1: s => truth(s, pqr.map(([f, b, c]) => { const r = f + b + c > 1; return [f, b, c, r, r]; })) && says(s, /equivalent|equal|same/i),
    a4q2: s => (truth(s, pqr.map(([w, h, a]) => { const r = !a || (w && h); return [w, h, a, r, r]; })) || truth(s, pq.map(([w, h]) => [w, h, w && h, w && h]))) && says(s, /tautology/i),
    a4q3: s => truth(s, pq.map(([p, q]) => [p, q, !p || q, p === q, p === q])) && says(s, /equivalent|equal|same|proved|shown/i),
    a4q4: s => truth(s, pq.map(([p, q]) => [p, q, p !== q, p !== q])) && says(s, /equivalent|equal|same|proved|shown/i),
    a4q5: (s, v) => rows(v, seq(1, 10, n => [n, hanoi(n), hanoi(n) / 20, hanoi(n) / 50]), 6e-3),
    a4q6: (s, v) => {
      const prime = [2, 3, 5, 7, 13], all = seq(0, 14, n => n);
      if (!all.every(n => v.includes(2 ** n - 1))) return false;
      if (run(v, prime.map(n => 2 ** n - 1), 1e-6)) return true;           // primes written as a separate list
      const word = n => { const l = s.split('\n').find(l => { const x = nums(l); return x[x.length - 1] === 2 ** n - 1 && (x.length < 2 || x[0] === n || x[0] === n + 1); }); return l === undefined ? null : l.replace(/[^A-Za-z]/g, ' ').trim().toLowerCase(); };
      const yes = prime.map(word), no = all.filter(n => !prime.includes(n)).map(word);
      return ![...yes, ...no].includes(null) && yes.every(w => w && !/\b(no|not|f|false|composite)\b/.test(w) && !no.includes(w));
    },
    a4q7: (s, v) => rows(v, seq(1, 10, n => [n, hanoi(n), hanoi(n)]), 1e-6) && !/\bnot equal\b/i.test(s),
    a4q8: (s, v) => rows(v, rumor, 6e-3),
    a4q9: (s, v) => rows(v, seq(1, 20, n => [n, n * n, pyramid(n), 15 * pyramid(n)]), 6e-3),
    a4q10: (s, v) => rows(v, seq(1, 50, n => [n, 1.5 * n * n + 2.5 * n + 1, 1.5 * n * n + 2.5 * n + 1]), 6e-3),
    a4q11: (s, v) => rows(v, seq(0, 5, r => [r, choose(5, r), choose(5, r) * 3 ** (5 - r) * 2 ** r]), 1e-6),
    a5q1: (s, v) => {
      const x = t => 8 * Math.exp(-t / 4) * Math.cos(2 * t), e3 = h => (-3 * x(2) + 4 * x(2 + h) - x(2 + 2 * h)) / (2 * h);
      const e5 = h => (-25 * x(2) + 48 * x(2 + h) - 36 * x(2 + 2 * h) + 16 * x(2 + 3 * h) - 3 * x(2 + 4 * h)) / (12 * h);
      const ex = 8.137292, ok = a => has(v, [a, Math.abs(a - ex)], 6e-4);
      return has(v, [ex], 6e-4) && ok(7.752225) && ok(7.840413) && (ok(e3(0.25)) || ok(e3(-0.25))) && (ok(e5(0.5)) || ok(e5(-0.5)));   // endpoint formulas: forward or backward
    },
    a5q2: (s, v) => has(v, [2.724786, 2.711219, 2.707834, 2.706697, 2.7067], 6e-5),
    a5q3: (s, v) => {
      const d = [0, 1.18, 2.72, 4.68, 7.04, 9.8, 12.96], h2 = 0.04, dot = (c, a) => c.reduce((t, x, i) => t + x * a[i], 0);
      const any = (list, tol) => list.some(x => has(v, [x], tol)), rev = d.slice().reverse();
      const acc = a => [dot([1, -2, 1], a) / h2, dot([2, -5, 4, -1], a) / h2, dot([35, -104, 114, -56, 11], a) / (12 * h2)];
      const vel = a => [dot([-3, 4, -1], a) / 0.4, dot([-25, 48, -36, 16, -3], a) / 2.4];
      return any(vel(d), 6e-3) && any(vel(rev).map(x => -x), 6e-3) && any(acc(d), 6e-3) && any(acc(rev), 6e-3);
    },
    a5q4: (s, v) => has(v, [114.590666, 114.66154, 114.661754, 114.661368, 114.661373], 6e-5) && has(v, [0.070708, 0.061666], 6e-5),
    a5q5: (s, v) => has(v, [0.171287, 0.141593, 0.134868, 0.131695, 0.1326865, 0.1326865], 6e-6),
    a6q2: (s, v) => {
      const t = squeeze(s), L = s.split('\n');
      const best = ['abecd', 'abedc'].some(c => { for (const o of [c, c.split('').reverse().join('')]) for (let i = 0; i < 5; i++) { const r = o.slice(i) + o.slice(0, i) + o[i], n = r.replace(/./g, x => ' abcde'.indexOf(x)); if (t.includes(r) || t.includes(n)) return true; } return false; });
      const m = L.findIndex(l => /min|small|short|least/i.test(l) && nums(l + ' ' + (nums(l).length ? '' : L.slice(L.indexOf(l) + 1).join(' '))).length);
      return best && has(v, [27], 1e-6) && m >= 0 && (x => x.includes(20) && !x.some(y => y > 5 && y < 20))(nums(nums(L[m]).length ? L[m] : L.slice(m + 1, m + 3).join(' ')));
    },
    a6q3: (s, v) => run(v, [16, 6, 11, 8, 15], 1e-6) || [[1, 8, 16], [1, 4, 6], [1, 6, 11], [3, 6, 8], [2, 8, 15]].every(r => run(v, r, 1e-6)),
    a6q4: (s, v) => { const t = squeeze(s); return t.includes('1011101110') && t.includes('11000') && t.includes('1356') && has(v, [750, 750, 750], 1e-6); },
    a7q1: (s, v) => { const a = s.search(/unique|only one|exactly one/i), b = s.search(/infinite|many solution/i), c = s.search(/no\s+solution|inconsistent|not\s+consistent/i); return run(v, [3, 0, 1], 6e-3) && a >= 0 && b > a && c > b; },
    a7q2: (s, v) => v.length >= 60 && run(v, [0.165095, 0.049483, -0.001139, 0.017317], 6e-5),
    a7q3: (s, v) => v.length >= 25 && run(v, [1, 2, -1, 1], 1.5e-3),
    a7q4: (s, v) => v.length >= 24 && run(v, [0.651772, 0.761105, 1.196489, 1.210754, 0.92241, 1.150521], 1.5e-3),
    a7q5: (s, v) => has(v, [6.75, 4.777778], 6e-3) && run(v, [1.914729, 0.51938, -0.069767], 6e-4),
    a7q6: (s, v) => v.length >= 30 && run(v, [0.550306, 1.410817, 0.91079, 1.426422, 0.985559, 0.803622], 1.5e-3),
  };
  root.acceptOther = (id, text) => (R[id] ? !!R[id](text, nums(text)) : null);
})(typeof window === 'undefined' ? globalThis : window);
