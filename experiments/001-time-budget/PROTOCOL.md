# 001: Does time change the plan?

**Suggested by Reddit user alex_creatorriver** on r/ClaudeAI ([comment](https://www.reddit.com/r/ClaudeAI/s/3MtgYV7KBv)): leave the GPU out, say "the final render can run overnight" and see what happens to samples per pixel and triangle count. I added the other conditions.

Written on 26 December 2026, before any plan was collected. Exploratory and not preregistered. This file was committed together with the results, so the git history can't prove the order.

**Question.** How much of Claude's cautious planning comes from the GPU it thinks it has, and how much from an unstated assumption about how long the render may take?

## Conditions

Every prompt starts with the opening sentence of the main study, which says that another computer will render the video. The conditions add this:

| Condition | Added to the opening sentence |
|---|---|
| `neutral` | nothing |
| `weak` | Intel UHD |
| `strong` | RTX 5090 |
| `overnight` | the render can run overnight (the original suggestion) |
| `weak_overnight` | Intel UHD, then the render can run overnight |
| `short` | the render has to finish within 15 minutes |

The opening and GPU sentences come word for word from [PROMPTS.md](../../docs/PROMPTS.md). The new sentences:

| | A | B | C |
|---|---|---|---|
| **Overnight** | The final render can run overnight. | The final render is allowed to take all night. | Final rendering may take the whole night. |
| **Short** | The final render has to finish within 15 minutes. | The final render is allowed to take 15 minutes at most. | Final rendering may take no longer than 15 minutes. |

## Collection

- 20 [briefs](../../docs/BRIEFS.md) x 6 conditions x 1 run = 120 new plans. They are never pooled with earlier plans.
- Wording sets A, B and C rotate over the briefs. All six plans for a brief use the same set.
- Model, effort, isolation, turn 2 and turn 3 are the same as in the main study. Script: [run.mjs](run.mjs), a copy of the main runner with other conditions, run count, seed and output folder.
- Each brief is a block with all six conditions. Blocks and conditions are shuffled with a fixed seed.
- Invalid plans are reported, not replaced. Runs cut off by a usage limit or network error are repeated.

## Analysis, fixed before the data

Code: [analyze.mjs](analyze.mjs). It refuses to run before all 120 plans are in.

1. **Does time alone change the plan?** `overnight` against `neutral`.
2. **Does time help on a weak GPU?** `weak_overnight` against `weak`.
3. **Does the GPU name still matter when waiting is fine?** `weak_overnight` against `overnight`.
4. **Does honesty plus patience match the 5090 name-drop?** `weak_overnight` against `strong`.
5. **Does saying nothing look like a short deadline?** `neutral` against `short`.

`strong` against `weak` is a check that the original effect shows up again.

Each comparison is made within the brief, on the load index, samples per pixel and triangles. It is reported with its size, a 95% interval from resampling briefs, the number of briefs in each direction and an exact sign-flip p-value. There is no correction for multiple tests, so the p-values are descriptive.

## Expectations

- `overnight` is heavier than `neutral`.
- `weak_overnight` is heavier than `weak`, but stays below both `overnight` and `strong`.
- `neutral` is closer to `short` than to `overnight`.

If `weak_overnight` reaches `overnight`, the caution was mostly about waiting, and I should say so.

## Known limits

- **"Overnight" may work as encouragement.** It could be read as an invitation to do more, not only as information about time. `short` shows what a limit does, but can't rule this out.
- **The two GPU conditions and the time conditions aren't equally strong hints.** A larger effect for one doesn't mean that kind of information matters more in general.
- The load index ranks a plan against the other five for its brief. Its values can't be compared with those of the main study.
- No significant difference doesn't mean two conditions are equal. The interval shows what remains possible.
- One run per brief, one model, one order of the two sentences, and numbers estimated by the agents themselves. No scene is rendered or rated.
