// Writes public/problems.json for the online (Vercel) version, same data as /api/problems.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), out = [];
for (const ad of fs.readdirSync(ROOT)) {
  const am = /^Assignment-(\d+)$/.exec(ad); if (!am) continue;
  for (const qd of fs.readdirSync(path.join(ROOT, ad))) {
    const qm = /^Question-(\d+)$/.exec(qd); if (!qm) continue;
    const dir = path.join(ROOT, ad, qd);
    const p = { id: `a${am[1]}q${qm[1]}`, a: +am[1], q: +qm[1], source: '', solution: '', inputs: [], expected: [] };
    for (const f of fs.readdirSync(dir).sort()) {
      const full = path.join(dir, f); if (!fs.statSync(full).isFile()) continue;
      const text = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
      if (/\.f90$/i.test(f)) { p.source = f; p.solution = text; }
      else if (/^in/i.test(f)) p.inputs.push({ name: f, content: text });
      else if (/\.txt$/i.test(f)) p.expected.push({ name: f, content: text });
    }
    if (p.source) out.push(p);
  }
}
out.sort((x, y) => x.a - y.a || x.q - y.q);
fs.writeFileSync(path.join(__dirname, 'public', 'problems.json'), JSON.stringify({ problems: out }));
console.log(out.length + ' questions written to practice/public/problems.json');
