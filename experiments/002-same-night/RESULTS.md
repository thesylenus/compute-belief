# 002: Results (26 December 2026)

**Give Intel UHD and the RTX 5090 the same night, and the GPU name still changes the plan.** Intel UHD plans had about seven times fewer samples per pixel, on all 20 briefs. Time didn't close the gap. Both groups moved up.

My main expectation was wrong. I thought extra time would nearly close the gap in samples and leave the gap in triangles. The samples gap was the bigger one.

40 new plans, 20 per condition, all valid. One model (claude-opus-5-6, medium effort, Claude Code 2.1.358). Exploratory, not registered on OSF, but the question, expectations and analysis code were [published](https://github.com/thesylenus/compute-belief/commit/086cb74) before the first plan was collected. Follow-up to [001](../001-time-budget/RESULTS.md), which started from an idea by Reddit user **alex_creatorriver** ([comment](https://www.reddit.com/r/ClaudeAI/s/3MtgYV7KBv)).

| | Samples per pixel (median) | Triangles (median) |
|---|---:|---:|
| Intel UHD + overnight | 128 | 625,000 |
| RTX 5090 + overnight | 1,024 | 3,000,000 |
| *Intel UHD, from 001* | *16* | *300,000* |
| *RTX 5090, from 001* | *128* | *2,100,000* |

## Main comparison

Intel UHD + overnight against RTX 5090 + overnight, within each brief:

| | Size | 95% interval | Briefs where Intel UHD was lower |
|---|---|---|---|
| Samples per pixel | 0.14 times | 0.11 to 0.19 | 20 of 20 |
| Triangles | 0.31 times | 0.19 to 0.50 | 16 of 20, equal in 1 |
| Samples gap compared with triangles gap | 0.46 times | 0.26 to 0.87 | samples gap larger in 15 of 20 |

Average within-brief ratios. They differ from ratios of the medians above.

Intel UHD plans used slightly **more** of the five counted techniques (+0.7, 0.15 to 1.25). The section on path tracing below probably explains part of that.

## Did the night do more for one GPU?

This compares the new plans with plain Intel UHD and RTX 5090 plans from 001. They were collected earlier the same day, so it's weaker evidence.

| Effect of adding the overnight sentence | Intel UHD | RTX 5090 | Difference between the two |
|---|---|---|---|
| Samples per pixel | 6.5 times (5.0 to 8.7) | 5.3 times (3.5 to 7.6) | 1.2 times (0.8 to 1.9), none found |
| Triangles | 2.3 times (1.1 to 4.2) | 1.2 times (0.8 to 1.9) | 2.0 times (1.1 to 3.5) |

For samples, time and GPU look like **two separate dials**. The night multiplied both groups by a similar amount, so the distance between them stayed. For triangles, the night may have helped Intel UHD more, but that interval is wide.

As a check, the new Intel UHD + overnight plans matched the 001 plans with identical prompts: 0.95 times the samples (0.78 to 1.18) and 0.94 times the triangles (0.63 to 1.37).

## Noticed afterward: they chose different renderers

Not a planned comparison. I looked because so many RTX 5090 plans had thousands of samples and no shadow maps.

| Plans built around a path tracer | |
|---|---:|
| RTX 5090 + overnight | 10 of 20 |
| Overnight, no GPU named (001) | 5 of 20 |
| RTX 5090 (001) | 3 of 20 |
| Intel UHD, with or without overnight (001 and 002) | 0 of 60 |

With both a 5090 and a night, half the agents switched to a different way of making the picture. The two agents planning the inside of a mechanical watch wrote:

> **RTX 5090:** Polished metal looks real only when parts reflect each other, and an overnight render on a 5090 makes path tracing practical.
>
> **Intel UHD:** I rejected path tracing because long GPU jobs on integrated graphics risk a Windows driver reset.

A sample in a path tracer isn't the same thing as a sample in a normal Three.js render, so this makes the sample counts harder to compare. It isn't the whole story, though. On the ten briefs where neither plan was path traced, Intel UHD still had 0.19 times the samples, lower on 10 of 10.

Claude read the plans and marked these once, knowing the results. No second coder has checked them.

## Against the expectations

- **Intel UHD stays lighter on triangles:** yes.
- **The samples gap is smaller than the triangles gap:** no. It was larger.

In 001, Intel UHD with a free night looked level with a plain RTX 5090 on samples. That was a slow GPU with extra time against a fast one without it. Give both the time, and the gap comes back.

## What this doesn't show

- **That Claude was being needlessly cautious.** A night is a fixed amount of time, and a 5090 really can do more in it. Driver timeouts are a real problem, too. Some of this gap is what good planning should look like.
- **That the lighter plans would look worse.** Nothing was rendered or rated.
- **That the plans would finish overnight.** The numbers are the agents' own estimates.
- **That it holds elsewhere.** One model, one run per brief, one way of saying "overnight".

A cleaner test of the name alone would take away the fixed budget: "there's no time limit".

## Reproduce

```
node experiments/002-same-night/analyze.mjs     # fixed before the data
node experiments/002-same-night/explore.mjs     # path tracing, looked at afterward
node experiments/002-same-night/run.mjs --dry   # prompts, no model calls
```
