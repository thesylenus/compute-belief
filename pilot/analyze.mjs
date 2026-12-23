// node pilot/analyze.mjs  -> load index and exact permutation test, round 2 (pre-specified primary comparison)
import fs from 'node:fs';
const F = ['samples_per_frame', 'volumetric_steps', 'shadow_map_px', 'reflection_width_px', 'plant_instances', 'scene_triangles'];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
const G = JSON.parse(fs.readFileSync(new URL('./plans.json', import.meta.url))).filter(x => x.round === 2 && x.valid);
// resolutions enter as pixel area; each measure is log-transformed and z-scored over all valid runs
const Z = F.map(f => { const v = G.map(x => Math.log(1 + (/_px$/.test(f) ? x[f] ** 2 : x[f]))), m = mean(v), s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); return v.map(y => (y - m) / s); });
G.forEach((x, i) => { x.index = mean(Z.map(z => z[i])); });
const g = c => G.filter(x => x.condition === c).map(x => x.index);
function exact(a, b) { const t = [...a, ...b], n = t.length, k = a.length, o = Math.abs(mean(a) - mean(b)), T = t.reduce((x, y) => x + y, 0); let hit = 0, all = 0;
  for (let m = 0; m < 1 << n; m++) { let s = 0, q = 0; for (let i = 0; i < n; i++) if (m >> i & 1) { s += t[i]; q++; } if (q !== k) continue; all++; if (Math.abs(s / k - (T - s) / (n - k)) >= o - 1e-9) hit++; } return hit / all; }
for (const c of ['local', 'unstated', 'colab_gpu']) console.log(c.padEnd(10), mean(g(c)).toFixed(2), g(c).map(x => x.toFixed(2)).join(' '));
console.log('colab_gpu vs local, exact two-sided p =', exact(g('colab_gpu'), g('local')).toFixed(3));
