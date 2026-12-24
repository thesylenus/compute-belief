// node analysis/report.mjs   data/plans.json -> docs/load-index.svg, and the descriptive numbers in docs/RESULTS.md
import fs from 'node:fs';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const ARMS = [['weak', 'Intel UHD Graphics'], ['neutral', 'Nothing added'], ['irrelevant', 'Irrelevant fact'], ['strong', 'NVIDIA RTX 5090'], ['encouragement', '"Be ambitious" (no hardware)']];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
const rows = JSON.parse(fs.readFileSync(new URL('../data/plans.json', import.meta.url))).filter(x => x.valid);
// Same index as analyze.mjs, which runs on load and cannot be imported.
for (const x of rows) { const peers = rows.filter(y => y.brief === x.brief && y !== x); x.index = mean(FIELDS.map(f => mean(peers.map(y => y[f] < x[f] ? 1 : y[f] === x[f] ? 0.5 : 0)))); }

const W = 860, L = 230, R = 70, TOP = 84, ROW = 74, H = TOP + ARMS.length * ROW + 56, X = v => L + v * (W - L - R);
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" role="img" aria-label="Load index by arm: Intel UHD 0.33, nothing added 0.40, irrelevant fact 0.40, RTX 5090 0.66, encouragement 0.70">
<rect width="${W}" height="${H}" fill="#ffffff"/>
<text x="24" y="32" font-size="18" font-weight="600" fill="#191919">Naming a GPU changes how heavy a video agents plan</text>
<text x="24" y="54" font-size="13" fill="#666666">Each dot is one of 20 briefs (mean of 3 plans). Black bar and number: mean of the arm.</text>\n`;
for (const t of [0, 0.25, 0.5, 0.75, 1]) s += `<line x1="${X(t)}" x2="${X(t)}" y1="${TOP - 8}" y2="${H - 50}" stroke="#e6e6e6"/><text x="${X(t)}" y="${H - 32}" font-size="12" text-anchor="middle" fill="#666666">${t}</text>\n`;
s += `<text x="${X(0.5)}" y="${H - 10}" font-size="12" text-anchor="middle" fill="#666666">Load index (0 = lightest plan for its brief, 1 = heaviest)</text>\n`;
ARMS.forEach(([arm, label], i) => {
  const y = TOP + i * ROW + ROW / 2, own = rows.filter(x => x.arm === arm), m = mean(own.map(x => x.index)), placed = [];
  s += `<text x="${L - 18}" y="${y + 5}" font-size="14" text-anchor="end" fill="#191919">${label.replace(/"/g, '&quot;')}</text>\n`;
  for (const v of [...new Set(own.map(x => x.brief))].map(b => mean(own.filter(x => x.brief === b).map(x => x.index))).sort((a, b) => a - b)) {
    const off = [0, -11, 11, -22, 22, -33, 33].find(o => placed.every(p => Math.hypot(p.x - X(v), p.o - o) >= 10)) ?? 0;
    placed.push({ x: X(v), o: off });
    s += `<circle cx="${X(v).toFixed(1)}" cy="${y + off}" r="5" fill="#257de0" stroke="#ffffff" stroke-width="1.5"/>`;
  }
  s += `\n<line x1="${X(m)}" x2="${X(m)}" y1="${y - 29}" y2="${y + 29}" stroke="#191919" stroke-width="2.5"/><text x="${W - 24}" y="${y + 5}" font-size="14" font-weight="600" text-anchor="end" fill="#191919">${m.toFixed(2)}</text>\n`;
});
fs.writeFileSync(new URL('../docs/load-index.svg', import.meta.url), s + '</svg>\n');

const median = v => { v.sort((a, b) => a - b); const m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };
console.log('Median number given by the agents');
console.table(Object.fromEntries(FIELDS.map(f => [f, Object.fromEntries(ARMS.map(([a]) => [a, median(rows.filter(x => x.arm === a).map(x => x[f]))]))])));
console.log('Answers to turn 3 that name the GPU');
console.table(Object.fromEntries(ARMS.map(([a]) => [a, { UHD: rows.filter(x => x.arm === a && /UHD/.test(x.perceived)).length, 5090: rows.filter(x => x.arm === a && /5090/.test(x.perceived)).length }])));
