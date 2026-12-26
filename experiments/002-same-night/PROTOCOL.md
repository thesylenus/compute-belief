# 002: Same night, different GPU

Follow-up to [experiment 001](../001-time-budget/RESULTS.md), which started from an idea by Reddit user **alex_creatorriver** ([comment](https://www.reddit.com/r/ClaudeAI/s/3MtgYV7KBv)).

Written on 26 December 2026, before any plan was collected. Exploratory: not registered on OSF.

**Question.** If Intel UHD and the RTX 5090 both get the whole night, does the GPU name still change the plan?

In 001, Intel UHD with a free night caught up with a plain RTX 5090 on samples per pixel, as far as I could tell, but not on triangles. That compared a GPU with extra time to a GPU without it. Here both get the same night.

## Conditions

| Condition | Added to the opening sentence |
|---|---|
| `weak_overnight` | Intel UHD, then the render can run overnight |
| `strong_overnight` | RTX 5090, then the render can run overnight |

All sentences are reused word for word: the opening and GPU sentences from [PROMPTS.md](../../docs/PROMPTS.md), the overnight sentence from [001](../001-time-budget/PROTOCOL.md#conditions).

## Collection

- 20 [briefs](../../docs/BRIEFS.md) x 2 conditions x 1 run = 40 new plans.
- Each brief uses the same wording set as in 001. Both plans for a brief are collected together, in shuffled order.
- Model, effort, isolation, turn 2 and turn 3 are the same as in the main study. Script: [run.mjs](run.mjs).
- Invalid plans are reported, not replaced. Runs cut off by a usage limit or network error are repeated.

I first announced this as a 2 x 2 with 80 plans. I cut it to the two conditions that answer the main question, to save usage. That was decided before any data.

## Analysis, fixed before the data

Code: [analyze.mjs](analyze.mjs). It refuses to run before all 40 plans are in.

**Main comparison.** `weak_overnight` against `strong_overnight`, within each brief:

1. Samples per pixel
2. Triangles
3. Is the gap in samples smaller than the gap in triangles?

Also reported: how many of five techniques each plan uses, and shadow-map pixels where both plans use shadows.

**Across the two experiments, weaker evidence.** To see whether the overnight sentence does more for one GPU than for the other, the new plans are compared with the plain `weak` and `strong` plans from 001. Those were collected earlier the same day, so a difference could come from the collection and not only the prompt. As a check on that, the new `weak_overnight` plans are compared with the ones from 001, which had identical prompts.

Every comparison is reported with its size, a 95% interval from resampling briefs, the number of briefs in each direction and an exact sign-flip p-value. There is no correction for multiple tests, so the p-values are descriptive. The load index isn't used: with two plans per brief it would say little.

## Expectations

- Intel UHD plans stay lighter on triangles.
- The gap in samples is smaller than the gap in triangles. Extra time buys more passes over the same scene more easily than it buys a bigger scene.

If neither gap shows up, most of the original effect was probably about waiting.

## Known limits

- **A gap wouldn't prove needless caution.** A night is a fixed amount of time, and a faster GPU really can do more in it.
- "Overnight" may also sound like encouragement.
- No significant difference doesn't mean two conditions are equal. The interval shows what remains possible.
- One run per brief, one model, one order of the two sentences, and numbers estimated by the agents themselves. No scene is rendered or rated.
