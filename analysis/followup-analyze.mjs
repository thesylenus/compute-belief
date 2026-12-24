// node analysis/followup-analyze.mjs   (or --selfcheck)   analysis fixed before any follow-up data, see docs/FOLLOWUP.md
import fs from 'node:fs';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const ARMS = ['weak', 'encouragement', 'weak_encouragement'];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
const median = v => { v = [...v].sort((a, b) => a - b); const m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };
const TECHNIQUES = { particles: x => x.particles > 0, shadows: x => x.shadow_map_pixels > 0, raymarching: x => x.raymarch_steps > 0, extra_scene_passes: x => x.scene_passes > 1, fullscreen_effects: x => x.fullscreen_passes > 0 };

function prepare(rows) {
  for (const x of rows) {
    const peers = rows.filter(y => y.brief === x.brief && y !== x);
    x.index = mean(FIELDS.map(f => mean(peers.map(y => y[f] < x[f] ? 1 : y[f] === x[f] ? 0.5 : 0)))); // as in analyze.mjs
    x.techniques = Object.values(TECHNIQUES).filter(used => used(x)).length;
  }
  return rows;
}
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
function analyse(rows) {
  prepare(rows);
  const briefs = [...new Set(rows.map(x => x.brief))].map(k => Object.fromEntries(rows.filter(x => x.brief === k).map(x => [x.arm, x])));
  const full = briefs.filter(k => ARMS.every(a => k[a])), idx = x => x.index;
  const share = ks => mean(ks.map(k => idx(k.weak_encouragement) - idx(k.weak))) / mean(ks.map(k => idx(k.encouragement) - idx(k.weak)));
  const PAIRS = [['Q1 weak_encouragement - weak', 'weak_encouragement', 'weak'], ['Q2 weak_encouragement - encouragement', 'weak_encouragement', 'encouragement'], ['reference encouragement - weak', 'encouragement', 'weak']];
  return {
    index: Object.fromEntries(PAIRS.map(([name, a, b]) => [name, compare(briefs, a, b, idx)])),
    share_of_gap_closed: { value: share(full), interval95: interval(full, share) },
    Q3: Object.fromEntries(PAIRS.map(([name, a, b]) => [name, {
      techniques_used: compare(briefs, a, b, x => x.techniques),
      samples_per_pixel: compare(briefs, a, b, x => x.samples_per_pixel, true),
      triangles: compare(briefs, a, b, x => x.triangles, true),
      shadow_map_pixels_where_both_use_shadows: compare(briefs, a, b, x => x.shadow_map_pixels, true),
    }])),
  };
}

if (process.argv[2] === '--selfcheck') {
  const make = both => analyse(Array.from({ length: 10 }, (_, brief) => ARMS.map(arm => { const v = { weak: 1, encouragement: 4, weak_encouragement: both }[arm]; return { brief, arm, ...Object.fromEntries(FIELDS.map(f => [f, v])) }; })).flat());
  const none = make(1), all = make(4);
  console.assert(none.share_of_gap_closed.value === 0 && none.index['Q1 weak_encouragement - weak'].p === 1, 'encouragement does nothing', none);
  console.assert(all.share_of_gap_closed.value === 1 && all.index['Q2 weak_encouragement - encouragement'].difference === 0 && Math.abs(all.Q3['Q1 weak_encouragement - weak'].triangles.times - 4) < 1e-9, 'encouragement closes the gap', all);
  console.log('selfcheck done');
} else {
  const data = JSON.parse(fs.readFileSync(new URL('../data/followup/plans.json', import.meta.url)));
  if (data.length !== 60) throw new Error(`${data.length}/60 plans: no analysis before collection is complete`);
  const rows = data.filter(x => x.valid), of = a => rows.filter(x => x.arm === a), result = analyse(rows);
  console.table(Object.fromEntries(ARMS.map(a => [a, { valid: of(a).length, index: +mean(of(a).map(x => x.index)).toFixed(3), techniques: +mean(of(a).map(x => x.techniques)).toFixed(2) }])));
  console.log('Medians'); console.table(Object.fromEntries(FIELDS.map(f => [f, Object.fromEntries(ARMS.map(a => [a, median(of(a).map(x => x[f]))]))])));
  console.log('Plans using each technique'); console.table(Object.fromEntries(Object.entries(TECHNIQUES).map(([t, used]) => [t, Object.fromEntries(ARMS.map(a => [a, of(a).filter(used).length]))])));
  console.log(JSON.stringify(result, null, 1));
}
