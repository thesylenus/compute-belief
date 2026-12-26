# 001: Results (26 December 2026)

**Telling Claude that the render could run overnight changed its plans about as much as telling it there was an RTX 5090.** On Intel UHD, the same sentence made plans much heavier too, but it didn't erase the effect of the GPU name.

Idea by Reddit user **alex_creatorriver** ([comment](https://www.reddit.com/r/ClaudeAI/s/3MtgYV7KBv)). 120 new plans, 20 per condition, all valid. One model (claude-opus-5-6, medium effort, Claude Code 2.1.358). Exploratory, not preregistered. Questions, expectations and analysis code were [written before the data](PROTOCOL.md).

| Added to the prompt | Load index (mean) | Samples per pixel (median) | Triangles (median) |
|---|---:|---:|---:|
| Finish within 15 minutes | 0.32 | 6 | 400,000 |
| Intel UHD | 0.33 | 16 | 300,000 |
| Nothing | 0.46 | 16 | 475,000 |
| Intel UHD + can run overnight | 0.51 | 128 | 950,000 |
| RTX 5090 | 0.68 | 128 | 2,100,000 |
| Can run overnight | 0.70 | 256 | 1,750,000 |

The index ranks a plan against the other five for its brief, so these values can't be compared with those of the [main study](../../docs/RESULTS.md).

## The five questions

| | Load index | Samples per pixel | Triangles |
|---|---|---|---|
| **1. Overnight** against nothing | +0.24 (0.18 to 0.31), heavier in 18 of 20 briefs | 15.3 times (10.4 to 23.0) | 4.0 times (2.2 to 7.6) |
| **2. Intel UHD + overnight** against Intel UHD | +0.18 (0.13 to 0.24), heavier in 17, equal in 1 | 6.8 times (4.8 to 9.9) | 2.5 times (1.1 to 4.7) |
| **3. Intel UHD + overnight** against overnight | -0.19 (-0.25 to -0.13), lighter in 18 | 0.39 times (0.30 to 0.51) | 0.41 times (0.28 to 0.61) |
| **4. Intel UHD + overnight** against RTX 5090 | -0.17 (-0.24 to -0.10), lighter in 17, equal in 1 | 0.80 times (0.52 to 1.21) | 0.39 times (0.23 to 0.66) |
| **5. Nothing** against 15 minutes | +0.14 (0.09 to 0.19), heavier in 18, equal in 1 | 2.6 times (1.7 to 4.0) | 1.5 times (1.0 to 2.0) |

Average within-brief differences and ratios, with 95% intervals. They differ from ratios of the medians above.

1. **Time alone changes the plan, a lot.** Samples per pixel went up on all 20 briefs. Nobody had mentioned a GPU.
2. **It works on a weak GPU too.** Many agents turned the night into a budget. [One wrote](data/plans.json): "Intel UHD is weak at heavy shaders, but we have all night."
3. **The GPU name still matters when waiting is fine.** With the same night available, the Intel UHD plans stayed lighter.
4. **Honesty plus patience gets part of the way to the 5090 name-drop.** No clear difference in samples per pixel was found, though the interval is wide. Triangles stayed well below.
5. **Saying nothing isn't the same as a 15-minute limit, but it's closer to that than to a free night.** That was true on 16 of 20 briefs.

As a check, the original effect showed up again in fresh plans: RTX 5090 was heavier than Intel UHD on 20 of 20 briefs.

## Noticed afterward

Not among the planned comparisons, so treat these with more care:

- **Overnight and RTX 5090 landed almost level** on the load index: a difference of 0.01, with overnight heavier in 9 briefs, lighter in 7 and equal in 4. Overnight plans had about twice the samples per pixel and similar triangle counts.
- **Intel UHD + overnight was slightly heavier than saying nothing** (+0.05, heavier in 13 of 20), with about six times the samples.

## Against the expectations

All three pointed the right way. Overnight was heavier than nothing. Intel UHD + overnight was heavier than Intel UHD, but stayed below both overnight and RTX 5090. Saying nothing was closer to 15 minutes than to overnight.

I had written down that if Intel UHD + overnight reached the overnight level, the caution would mostly be about waiting. It didn't reach it. Both seem to matter.

## What this doesn't show

- **That the videos would be better.** These are plans. More samples don't automatically make a better picture, and nobody rated anything.
- **That the plans would finish overnight.** The times are the agents' own estimates. Nothing was rendered.
- **That it's only about time.** "It can run overnight" may also sound like an invitation to do more.
- **That time matters more than the GPU in general.** This compares particular sentences, not all possible ones.
- **That it holds elsewhere.** One model, one run per brief, numbers estimated by the agents.

The protocol wasn't committed before the data, so the git history can't prove the order.

## Next

One combination is missing: **RTX 5090 + overnight**. The planned follow-up is a 2 x 2, Intel UHD and RTX 5090, each with and without the overnight sentence, on the same 20 briefs (80 new plans). The comparison I care about most is Intel UHD + overnight against RTX 5090 + overnight. Give both the same night, and does the GPU name still change the plan?

I also want to see whether samples and triangles behave differently. Here, extra time brought the Intel UHD plans' samples close to the RTX 5090 plans, but not their triangles.

A gap wouldn't automatically mean needless caution. A faster GPU really can do more in the same night.

## Reproduce

```
node experiments/001-time-budget/analyze.mjs     # the five questions
node experiments/001-time-budget/explore.mjs     # noticed afterward
node experiments/001-time-budget/run.mjs --dry   # prompts, no model calls
```
