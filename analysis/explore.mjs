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
