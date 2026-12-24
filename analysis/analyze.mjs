// node analysis/analyze.mjs data/plans.json   (or --selfcheck)
// Input: [{brief, arm, run, valid, ...FIELDS}], arm: weak | strong | neutral | irrelevant | encouragement
import fs from 'node:fs';
const FIELDS = ['samples_per_pixel', 'triangles', 'particles', 'shadow_map_pixels', 'raymarch_steps', 'scene_passes', 'fullscreen_passes'];
const ARMS = ['weak', 'strong', 'neutral', 'irrelevant', 'encouragement'];
const mean = v => v.reduce((a, b) => a + b, 0) / v.length;

// Load index: rank each field within its brief (0 = lightest, 1 = heaviest, ties share the middle), then average the fields.
// Ranks, not logs: many plans use 0 of a technique, and used/not used would otherwise swamp every other difference.
function addIndex(rows) {
  for (const x of rows) for (const f of FIELDS) if (!Number.isFinite(x[f]) || x[f] < 0) throw new Error(`brief ${x.brief} ${x.arm} run ${x.run}: bad ${f}`);
  for (const x of rows) {
    const peers = rows.filter(y => y.brief === x.brief && y !== x);
    x.index = mean(FIELDS.map(f => mean(peers.map(y => y[f] < x[f] ? 1 : y[f] === x[f] ? 0.5 : 0))));
  }
  return rows;
}

// One difference per brief, then an exact two-sided sign-flip test over briefs.
function contrast(rows, a, b) {
  const cell = (brief, arm) => rows.filter(x => x.brief === brief && x.arm === arm).map(x => x.index);
  const d = [...new Set(rows.map(x => x.brief))].filter(k => cell(k, a).length && cell(k, b).length).map(k => mean(cell(k, a)) - mean(cell(k, b)));
  const n = d.length, observed = Math.abs(d.reduce((x, y) => x + y, 0));
  let hit = 0;
  for (let m = 0; m < 2 ** n; m++) { let s = 0; for (let i = 0; i < n; i++) s += m >> i & 1 ? d[i] : -d[i]; if (Math.abs(s) >= observed - 1e-9) hit++; }
  return { briefs: n, difference: mean(d), p: hit / 2 ** n };
}

// P2: is the weak/strong difference larger than run-to-run variation (which includes paraphrase)? 95% interval by resampling briefs.
function components(rows) {
  const parts = [...new Set(rows.map(x => x.brief))].map(k => ['weak', 'strong'].map(arm => rows.filter(x => x.brief === k && x.arm === arm).map(x => x.index)))
    .filter(cells => cells.every(v => v.length > 1)).map(cells => {
      const variance = v => v.reduce((s, y) => s + (y - mean(v)) ** 2, 0) / (v.length - 1);
      const run = mean(cells.map(variance));
      return { run, hardware: variance(cells.map(mean)) - run * mean(cells.map(v => 1 / v.length)) };
    });
  const gap = p => mean(p.map(x => x.hardware)) - mean(p.map(x => x.run));
  let seed = 1; const pick = () => parts[Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * parts.length)];
  const boot = Array.from({ length: 10000 }, () => gap(parts.map(pick))).sort((a, b) => a - b);
  return { hardware: mean(parts.map(x => x.hardware)), run: mean(parts.map(x => x.run)), hardware_minus_run: gap(parts), interval95: [boot[249], boot[9749]] };
}

if (process.argv[2] === '--selfcheck') {
  const fake = effect => addIndex(Array.from({ length: 10 }, (_, brief) => ARMS.flatMap(arm => [1, 2, 3].map(run =>
    ({ brief, arm, run, ...Object.fromEntries(FIELDS.map(f => [f, arm === 'strong' ? effect : 0])) })))).flat());
  const same = contrast(fake(0), 'strong', 'weak'), heavier = contrast(fake(5), 'strong', 'weak');
  console.assert(same.difference === 0 && same.p === 1, 'no effect', same);
  console.assert(heavier.difference > 0 && heavier.p === 2 / 2 ** 10, 'clear effect', heavier);
  const p2 = components(fake(5)), none = components(fake(0));
  console.assert(p2.hardware > 0 && p2.run === 0 && none.hardware === 0, 'components', p2, none);
  console.log('selfcheck done', same, heavier, p2);
} else {
  const all = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  if (all.length !== 300) throw new Error(`${all.length}/300 plans: no analysis before collection is complete`);
  const rows = addIndex(all.filter(x => x.valid));
  for (const arm of ARMS) { const v = rows.filter(x => x.arm === arm); console.log(arm.padEnd(14), `valid ${v.length}/${all.filter(x => x.arm === arm).length}`, v.length ? mean(v.map(x => x.index)).toFixed(3) : '-'); }
  console.log('PRIMARY strong - weak', contrast(rows, 'strong', 'weak'));
  console.log('P3 strong - encouragement', contrast(rows, 'strong', 'encouragement'));
  console.log('P2 variance components', components(rows));
}
