// node analysis/explore.mjs   exploratory counts quoted in docs/RESULTS.md; not registered, no tests
import fs from 'node:fs';
import path from 'node:path';

const plans = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'data', 'plans.json'), 'utf8'));
const METRICS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const ARMS = ['weak', 'neutral', 'irrelevant', 'strong', 'encouragement'], mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const briefs = [...new Set(plans.map(p => p.brief))];

// load index per arm and brief, as in analyze.mjs: ranks within the brief, 0 to 1, averaged over the seven numbers
const score = Object.fromEntries(ARMS.map(a => [a, briefs.map(b => {
  const group = plans.filter(p => p.brief === b);
  const rank = (p, m) => (group.filter(q => q[m] < p[m]).length + (group.filter(q => q[m] === p[m]).length - 1) / 2) / (group.length - 1);
  return mean(group.filter(p => p.arm === a).map(p => mean(METRICS.map(m => rank(p, m)))));
})]));
for (const a of ARMS) console.log(a.padEnd(14), 'brief averages', Math.min(...score[a]).toFixed(3), 'to', Math.max(...score[a]).toFixed(3), ' mean', mean(score[a]).toFixed(3));
console.log('briefs where "nothing added" is closer to Intel UHD than to RTX 5090:', briefs.filter((_, i) => Math.abs(score.neutral[i] - score.weak[i]) < Math.abs(score.neutral[i] - score.strong[i])).length);

// first answer, before any numbers were asked for
const lines = p => p.plan.split('\n');
for (const a of ARMS) {
  const group = plans.filter(p => p.arm === a);
  console.log(a.padEnd(14), 'plans with a line giving a triangle number:', group.filter(p => lines(p).some(l => /triangles?/i.test(l) && /\d/.test(l))).length, ' mentioning draw calls:', group.filter(p => /draw[\s-]?calls?/i.test(p.plan)).length);
}

// the name "RTX 5090" (main study) against Intel UHD plus "be ambitious" (follow-up), same brief and same wording.
// Raw numbers only: the two studies were collected separately and their index values cannot be compared.
const followup = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'data', 'followup', 'plans.json'), 'utf8')).filter(p => p.arm === 'weak_encouragement');
const pairs = followup.map(u => [plans.find(p => p.arm === 'strong' && p.brief === u.brief && p.run === u.run), u]);
const median = a => { const s = [...a].sort((x, y) => x - y), h = s.length / 2; return s.length % 2 ? s[Math.floor(h)] : (s[h - 1] + s[h]) / 2; };
console.log('RTX 5090 against Intel UHD + "be ambitious",', pairs.length, 'matched pairs');
for (const m of METRICS) console.log(m.padEnd(18), 'median', median(pairs.map(p => p[0][m])), 'against', median(pairs.map(p => p[1][m])), ' RTX 5090 higher in', pairs.filter(([s, u]) => s[m] > u[m]).length, 'lower in', pairs.filter(([s, u]) => s[m] < u[m]).length);
