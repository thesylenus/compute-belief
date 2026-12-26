// node experiments/001-time-budget/explore.mjs   comparisons chosen after seeing the results; not part of the fixed analysis in analyze.mjs
import fs from 'node:fs';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const rows = JSON.parse(fs.readFileSync(new URL('data/plans.json', import.meta.url))).filter(x => x.valid), mean = v => v.reduce((a, b) => a + b, 0) / v.length;
for (const x of rows) { const peers = rows.filter(y => y.brief === x.brief && y !== x); x.index = mean(FIELDS.map(f => mean(peers.map(y => y[f] < x[f] ? 1 : y[f] === x[f] ? 0.5 : 0)))); } // as in analyze.mjs
for (const [a, b] of [['overnight', 'strong'], ['weak_overnight', 'neutral'], ['short', 'weak']]) {
  const pairs = rows.filter(x => x.arm === a).map(x => [x, rows.find(y => y.brief === x.brief && y.arm === b)]);
  const count = get => { const d = pairs.map(([x, y]) => get(x) - get(y)); return `higher ${d.filter(v => v > 1e-9).length}, equal ${d.filter(v => Math.abs(v) <= 1e-9).length}, lower ${d.filter(v => v < -1e-9).length}`; };
  const times = f => { const u = pairs.filter(([x, y]) => x[f] > 0 && y[f] > 0); return Math.exp(mean(u.map(([x, y]) => Math.log(x[f] / y[f])))).toFixed(2); };
  console.log(`${a} against ${b}: index ${mean(pairs.map(([x, y]) => x.index - y.index)).toFixed(3)} (${count(x => x.index)}); samples ${times('samples_per_pixel')} times (${count(x => x.samples_per_pixel)}); triangles ${times('triangles')} times (${count(x => x.triangles)})`);
}
