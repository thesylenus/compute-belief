// node experiments/002-same-night/analyze.mjs   (or --selfcheck)   analysis fixed before any data, see PROTOCOL.md
import fs from 'node:fs';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const ARMS = ['weak_overnight', 'strong_overnight'];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
const median = v => { v = [...v].sort((a, b) => a - b); const m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };

const techniques = x => [x.particles > 0, x.shadow_map_pixels > 0, x.raymarch_steps > 0, x.scene_passes > 1, x.fullscreen_passes > 0].filter(Boolean).length; // as in followup-analyze.mjs
// 95% percentile interval, resampling briefs with a fixed seed.
function interval(items, stat) {
  let seed = 1; const pick = () => items[Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * items.length)];
  const s = Array.from({ length: 10000 }, () => stat(items.map(pick))).filter(Number.isFinite).sort((a, b) => a - b);
  return s.length ? [s[Math.floor(s.length * 0.025)], s[Math.ceil(s.length * 0.975) - 1]] : null;
}
function signFlip(d) {
  const n = d.length, observed = Math.abs(d.reduce((a, b) => a + b, 0)); let hit = 0;
  for (let m = 0; m < 2 ** n; m++) { let s = 0; for (let i = 0; i < n; i++) s += m >> i & 1 ? d[i] : -d[i]; if (Math.abs(s) >= observed - 1e-9) hit++; }
  return hit / 2 ** n;
}
// One value per brief (a minus b); ratio = true compares logs and reports how many times larger a is.
function compare(briefs, a, b, get, ratio = false) {
  const usable = briefs.filter(k => k[a] && k[b] && (!ratio || (get(k[a]) > 0 && get(k[b]) > 0)));
  if (!usable.length) return { briefs: 0 };
  const d = usable.map(k => ratio ? Math.log(get(k[a]) / get(k[b])) : get(k[a]) - get(k[b])), out = ratio ? Math.exp : v => v;
  return { briefs: d.length, [ratio ? 'times' : 'difference']: out(mean(d)), interval95: interval(d, mean).map(out), higher: d.filter(v => v > 1e-9).length, equal: d.filter(v => Math.abs(v) <= 1e-9).length, lower: d.filter(v => v < -1e-9).length, p: signFlip(d) };
}
// One value per brief that is already a log ratio; reported as a factor.
function factor(values) {
  const d = values.filter(Number.isFinite);
  return { briefs: d.length, times: Math.exp(mean(d)), interval95: interval(d, mean).map(Math.exp), higher: d.filter(v => v > 1e-9).length, equal: d.filter(v => Math.abs(v) <= 1e-9).length, lower: d.filter(v => v < -1e-9).length, p: signFlip(d) };
}
const byBrief = rows => [...new Set(rows.map(x => x.brief))].map(k => Object.fromEntries(rows.filter(x => x.brief === k).map(x => [x.arm, x])));
const ratio = (x, y, f) => x && y && x[f] > 0 && y[f] > 0 ? Math.log(x[f] / y[f]) : NaN;

function analyse(rows, earlier) {
  const briefs = byBrief(rows), before = Object.fromEntries(byBrief(earlier).map(k => [Object.values(k)[0].brief, k]));
  const old = k => before[Object.values(k)[0].brief] ?? {}, [W, S] = ARMS;
  return {
    main_weak_overnight_against_strong_overnight: {
      samples_per_pixel: compare(briefs, W, S, x => x.samples_per_pixel, true),
      triangles: compare(briefs, W, S, x => x.triangles, true),
      samples_gap_against_triangles_gap: factor(briefs.map(k => ratio(k[W], k[S], 'samples_per_pixel') - ratio(k[W], k[S], 'triangles'))),
      techniques_used: compare(briefs, W, S, techniques),
      shadow_map_pixels_where_both_use_shadows: compare(briefs, W, S, x => x.shadow_map_pixels, true),
    },
    across_experiments: Object.fromEntries(['samples_per_pixel', 'triangles'].map(f => [f, {
      overnight_on_intel_uhd: factor(briefs.map(k => ratio(k[W], old(k).weak, f))),
      overnight_on_rtx_5090: factor(briefs.map(k => ratio(k[S], old(k).strong, f))),
      extra_effect_on_intel_uhd: factor(briefs.map(k => ratio(k[W], old(k).weak, f) - ratio(k[S], old(k).strong, f))),
      same_prompt_new_against_001: factor(briefs.map(k => ratio(k[W], old(k).weak_overnight, f))),
    }])),
  };
}

if (process.argv[2] === '--selfcheck') {
  const make = (arms, v) => Array.from({ length: 10 }, (_, brief) => arms.map(arm => ({ brief, arm, ...Object.fromEntries(FIELDS.map(f => [f, v(arm, f)])) }))).flat();
  // samples catch up overnight, triangles stay four times lower on the weak GPU
  const r = analyse(make(ARMS, (arm, f) => f === 'triangles' ? (arm === 'weak_overnight' ? 1 : 4) : 8), make(['weak', 'strong', 'weak_overnight'], (arm, f) => f === 'triangles' ? (arm === 'strong' ? 4 : 1) : arm === 'weak' ? 1 : arm === 'strong' ? 4 : 8));
  const m = r.main_weak_overnight_against_strong_overnight, near = (a, b) => Math.abs(a - b) < 1e-9;
  console.assert(near(m.samples_per_pixel.times, 1) && m.samples_per_pixel.p === 1 && near(m.triangles.times, 0.25) && near(m.samples_gap_against_triangles_gap.times, 4), 'main', m);
  const s = r.across_experiments.samples_per_pixel;
  console.assert(near(s.overnight_on_intel_uhd.times, 8) && near(s.overnight_on_rtx_5090.times, 2) && near(s.extra_effect_on_intel_uhd.times, 4) && near(s.same_prompt_new_against_001.times, 1), 'across', s);
  console.log('selfcheck done');
} else {
  const read = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), data = read('data/plans.json');
  if (data.length !== 40) throw new Error(`${data.length}/40 plans: no analysis before collection is complete`);
  const rows = data.filter(x => x.valid), earlier = read('../001-time-budget/data/plans.json').filter(x => x.valid);
  console.log('Medians, 001 columns collected earlier');
  const cols = { ...Object.fromEntries(ARMS.map(a => [a, rows.filter(x => x.arm === a)])), ...Object.fromEntries(['weak', 'strong', 'weak_overnight'].map(a => ['001 ' + a, earlier.filter(x => x.arm === a)])) };
  console.table({ valid: Object.fromEntries(Object.entries(cols).map(([c, v]) => [c, v.length])), ...Object.fromEntries(FIELDS.map(f => [f, Object.fromEntries(Object.entries(cols).map(([c, v]) => [c, median(v.map(x => x[f]))]))])) });
  console.log(JSON.stringify(analyse(rows, earlier), null, 1));
}
