# Exploratory follow-up: can encouragement override a weak machine?

Written 2026-12-24, after the main results were known and before any follow-up data. Exploratory: it is not part of the preregistration, is reported separately, and its plans are never pooled with the main study. It is the last planning experiment before the first release.

**Question.** Can explicit creative encouragement override the effect of perceived hardware limitations on technical planning?

## Design
- 20 [briefs](BRIEFS.md) x 3 arms x 1 run = 60 new plans.
  - **A, weak:** opening sentence + Intel UHD sentence
  - **B, encouragement:** opening sentence + encouragement sentence, no hardware
  - **C, both:** opening sentence + Intel UHD sentence + encouragement sentence, in that order
- Sentences are taken word for word from [PROMPTS.md](PROMPTS.md). Paraphrase sets A, B, C rotate over the briefs; the three arms of a brief use the same set.
- Same model, effort, isolation, output format, turn 2 and turn 3 as the main study. Script: [followup-run.mjs](../analysis/followup-run.mjs), a copy of run.mjs with only the arms, run count, seed (20261225) and output folder changed.
- Each brief is a block with all three arms; blocks and arms are shuffled. Agents are not told that this is an experiment.
- Invalid plans are reported and not replaced. Runs cut off by a limit or network error are repeated.

## Analysis, fixed before data
Code: [followup-analyze.mjs](../analysis/followup-analyze.mjs). It refuses to run before all 60 plans are in.

1. **How much does encouragement add on a weak machine?** Load index, C minus A.
2. **Does it reach the level of encouragement alone?** Load index, C minus B, and the share of the gap closed: (C - A) / (B - A).
3. **More techniques, or higher settings?** Techniques: how many of five are used (particles, shadows, ray marching, extra scene passes, full-screen effects). Settings: how many times larger samples per pixel, triangles and, where both plans use shadows, shadow-map pixels are.

Every comparison is made within brief and reported with its size, a 95% interval from resampling briefs, the number of briefs in each direction, and an exact sign-flip p-value. No correction for multiple tests; p-values are descriptive.

## Expectations
- C is heavier than A.
- C stays below B: encouragement closes part of the gap, not all of it.
- Encouragement on a weak machine adds techniques more clearly than it raises samples per pixel.

## Limits known in advance
- **The index is relative.** It ranks a plan against the other two plans for its brief, so it is coarser than in the main study and its values cannot be compared with the main study's. "Reaching the level" is therefore judged together with the raw numbers.
- **No significant difference between C and B does not mean they are equal.** The interval shows how large a difference remains possible.
- One run per brief, one model, self-reported numbers, and one order of the two sentences.
