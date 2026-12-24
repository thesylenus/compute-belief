// node analysis/followup-report.mjs   data/followup/plans.json -> docs/followup.svg
import fs from 'node:fs';
const ARMS = [['weak', 'Intel UHD'], ['weak_encouragement', 'Intel UHD + "be ambitious"'], ['encouragement', '"Be ambitious" only']];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
const rows = JSON.parse(fs.readFileSync(new URL('../data/followup/plans.json', import.meta.url))).filter(x => x.valid);
const techniques = x => [x.particles > 0, x.shadow_map_pixels > 0, x.raymarch_steps > 0, x.scene_passes > 1, x.fullscreen_passes > 0].filter(Boolean).length; // as in followup-analyze.mjs
const short = v => v >= 1e6 ? +(v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? Math.round(v / 1e3) + 'K' : String(Math.round(v));
const PANELS = [
  { title: 'Techniques used, of 5', note: 'mean', get: techniques, ticks: [0, 1, 2, 3, 4, 5], log: false, label: v => v.toFixed(2) },
  { title: 'Samples per pixel', note: 'geometric mean, log scale', get: x => x.samples_per_pixel, ticks: [1, 4, 16, 64, 256], log: true, label: short },
  { title: 'Triangles', note: 'geometric mean, log scale', get: x => x.triangles, ticks: [1e2, 1e4, 1e6, 1e8], log: true, label: short },
];
const L = 196, PW = 232, GAP = 34, TOP = 118, ROW = 104, W = L + PANELS.length * (PW + GAP), H = TOP + ARMS.length * ROW + 40;
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" role="img" aria-label="Techniques used, samples per pixel and triangles for three arms of the follow-up">
<rect width="${W}" height="${H}" fill="#ffffff"/>
<text x="24" y="32" font-size="18" font-weight="600" fill="#191919">Asked to be ambitious on a weak machine, agents add techniques but keep settings lower</text>
<text x="24" y="54" font-size="13" fill="#666666">Exploratory follow-up. Each dot is one plan, one per brief (20 per row). Black bar and number: average of the arm.</text>\n`;
ARMS.forEach(([, label], i) => s += `<text x="${L - 16}" y="${TOP + i * ROW + ROW / 2 + 5}" font-size="13" text-anchor="end" fill="#191919">${label.replace(/"/g, '&quot;')}</text>\n`);
PANELS.forEach((p, k) => {
  const x0 = L + k * (PW + GAP), f = p.log ? Math.log : v => v, values = rows.map(p.get);
  const lo = f(Math.min(p.ticks[0], ...values)), hi = f(Math.max(p.ticks.at(-1), ...values)), X = v => x0 + 8 + (f(v) - lo) / (hi - lo) * (PW - 16);
  s += `<text x="${x0}" y="86" font-size="14" font-weight="600" fill="#191919">${p.title}</text><text x="${x0}" y="103" font-size="11" fill="#666666">${p.note}</text>\n`;
  for (const t of p.ticks) s += `<line x1="${X(t)}" x2="${X(t)}" y1="${TOP}" y2="${H - 36}" stroke="#e6e6e6"/><text x="${X(t)}" y="${H - 18}" font-size="11" text-anchor="middle" fill="#666666">${short(t)}</text>`;
  ARMS.forEach(([arm], i) => {
    const y = TOP + i * ROW + ROW / 2 + 6, own = rows.filter(r => r.arm === arm).map(p.get).sort((a, b) => a - b), placed = [];
    for (const v of own) {
      const off = [0, -8, 8, -16, 16, -24, 24, -32, 32, -40, 40].find(o => placed.every(q => Math.hypot(q.x - X(v), q.o - o) >= 7.9)) ?? 0;
      placed.push({ x: X(v), o: off });
      s += `<circle cx="${X(v).toFixed(1)}" cy="${y + off}" r="4" fill="#257de0" stroke="#ffffff"/>`;
    }
    const m = p.log ? Math.exp(mean(own.map(Math.log))) : mean(own);
    s += `<line x1="${X(m)}" x2="${X(m)}" y1="${y - 38}" y2="${y + 38}" stroke="#191919" stroke-width="2.5"/><text x="${X(m)}" y="${y - 46}" font-size="12" font-weight="600" text-anchor="middle" fill="#191919">${p.label(m)}</text>\n`;
  });
});
fs.writeFileSync(new URL('../docs/followup.svg', import.meta.url), s + '</svg>\n');
