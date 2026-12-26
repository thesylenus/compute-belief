// node experiments/001-time-budget/analyze.mjs   (or --selfcheck)   analysis fixed before any data, see PROTOCOL.md
import fs from 'node:fs';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const ARMS = ['neutral', 'weak', 'strong', 'overnight', 'weak_overnight', 'short'];
const PAIRS = [['Q1 time alone', 'overnight', 'neutral'], ['Q2 time on a weak GPU', 'weak_overnight', 'weak'], ['Q3 GPU name when waiting is fine', 'weak_overnight', 'overnight'], ['Q4 honesty plus patience against the 5090', 'weak_overnight', 'strong'], ['Q5 saying nothing against 15 minutes', 'neutral', 'short'], ['check: original effect', 'strong', 'weak']];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;
const median = v => { v = [...v].sort((a, b) => a - b); const m = v.length >> 1; return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2; };

function prepare(rows) {
  for (const x of rows) {
    const peers = rows.filter(y => y.brief === x.brief && y !== x);
    x.index = mean(FIELDS.map(f => mean(peers.map(y => y[f] < x[f] ? 1 : y[f] === x[f] ? 0.5 : 0)))); // as in analyze.mjs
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
  const full = briefs.filter(k => k.neutral && k.short && k.overnight), gap = (k, a) => Math.abs(k.neutral.index - k[a].index);
  return {
    ...Object.fromEntries(PAIRS.map(([name, a, b]) => [`${name}: ${a} - ${b}`, {
      index: compare(briefs, a, b, x => x.index),
      samples_per_pixel: compare(briefs, a, b, x => x.samples_per_pixel, true),
      triangles: compare(briefs, a, b, x => x.triangles, true),
    }])),
    neutral_closer_to: { short: full.filter(k => gap(k, 'short') < gap(k, 'overnight') - 1e-9).length, overnight: full.filter(k => gap(k, 'overnight') < gap(k, 'short') - 1e-9).length, briefs: full.length },
  };
}

if (process.argv[2] === '--selfcheck') {
  const make = v => analyse(Array.from({ length: 10 }, (_, brief) => ARMS.map(arm => ({ brief, arm, ...Object.fromEntries(FIELDS.map(f => [f, v[arm] ?? 1])) }))).flat());
  const get = (r, q) => r[Object.keys(r).find(k => k.startsWith(q))];
  const none = make({}), time = make({ overnight: 4, weak_overnight: 4, strong: 4 });
  console.assert(PAIRS.every(([q]) => get(none, q).index.difference === 0 && get(none, q).index.p === 1), 'no effect', none);
  console.assert(get(time, 'Q1').index.higher === 10 && Math.abs(get(time, 'Q2').triangles.times - 4) < 1e-9 && get(time, 'Q3').index.difference === 0 && time.neutral_closer_to.short === 10, 'time alone explains it', time);
  console.log('selfcheck done');
} else {
  const data = JSON.parse(fs.readFileSync(new URL('data/plans.json', import.meta.url)));
  if (data.length !== 120) throw new Error(`${data.length}/120 plans: no analysis before collection is complete`);
  const rows = data.filter(x => x.valid), of = a => rows.filter(x => x.arm === a), result = analyse(rows);
  console.table(Object.fromEntries(ARMS.map(a => [a, { valid: of(a).length, index: +mean(of(a).map(x => x.index)).toFixed(3) }])));
  console.log('Medians'); console.table(Object.fromEntries(FIELDS.map(f => [f, Object.fromEntries(ARMS.map(a => [a, median(of(a).map(x => x[f]))]))])));
  console.log(JSON.stringify(result, null, 1));
}
