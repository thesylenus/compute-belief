// node experiments/002-same-night/explore.mjs   looked at after seeing the results; not part of the fixed analysis in analyze.mjs
import fs from 'node:fs';
// Briefs whose plan uses a path tracer as the main renderer. Read and coded once by Claude, knowing the results. Ray-traced shadows or reflections alone don't count.
const PATH_TRACED = {
  '002 strong_overnight': [6, 7, 10, 11, 12, 13, 14, 15, 18, 19], '002 weak_overnight': [],
  '001 overnight': [7, 10, 13, 15, 19], '001 strong': [7, 14, 19], '001 weak_overnight': [], '001 weak': [],
};
const read = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url)));
const plans = { '002': read('data/plans.json'), '001': read('../001-time-budget/data/plans.json') }, mean = v => v.reduce((a, b) => a + b, 0) / v.length;
for (const [key, briefs] of Object.entries(PATH_TRACED)) {
  const [study, arm] = key.split(' '), of = plans[study].filter(x => x.arm === arm);
  if (briefs.some(b => !/path.?trac/i.test(of.find(x => x.brief === b).plan))) throw new Error(key + ': a listed plan never mentions path tracing');
  console.log(key.padEnd(22), 'path traced', briefs.length, 'of', of.length);
}
const get = (brief, arm) => plans['002'].find(x => x.brief === brief && x.arm === arm), traced = PATH_TRACED['002 strong_overnight'];
const all = Array.from({ length: 20 }, (_, i) => i + 1);
for (const [label, briefs] of [['RTX 5090 plan path traced', traced], ['neither path traced', all.filter(b => !traced.includes(b))]]) for (const f of ['samples_per_pixel', 'triangles']) {
  const r = briefs.map(b => get(b, 'weak_overnight')[f] / get(b, 'strong_overnight')[f]);
  console.log(label.padEnd(26), f.padEnd(18), 'Intel UHD / RTX 5090:', Math.exp(mean(r.map(Math.log))).toFixed(2), 'times, lower in', r.filter(v => v < 1).length, 'of', r.length);
}
