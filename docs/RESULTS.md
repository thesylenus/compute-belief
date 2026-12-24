# Results (2026-12-24)

**Agents told that an RTX 5090 would render their video planned heavier videos than agents told it would be Intel UHD Graphics, in all 20 of 20 briefs.** Nothing else in the prompt differed. The RTX 5090 did not have a larger effect than simply asking for ambitious work, which was our third prediction.

![Load index by arm](load-index.svg)

300 plans, all valid, from one model (claude-opus-5-6, medium effort, Claude Code 2.1.358). The analysis code is the registered version, unchanged. Preregistration: osf.io/qnuw4.

## Registered tests

| | Prediction | Result | |
|---|---|---|---|
| **P1** (primary) | Plans are heavier with the RTX 5090 than with Intel UHD | +0.333 on the load index, p = 0.000002 (the smallest value this test can give) | **Supported** |
| **P2** | Variation from hardware exceeds run-to-run variation | 0.062 against 0.005; difference 0.057, 95% interval 0.040 to 0.074 | **Test passed**, see below |
| **P3** | The RTX 5090 has a larger effect than asking for ambitious work | -0.038, p = 0.060, in the opposite direction | **Not supported** |

- **P2 is narrower than the claim behind it.** The protocol asked whether hardware knowledge is the *largest* source of difference between results from the same prompt. It is much larger than run-to-run variation, but the request for ambitious work moved the index at least as far. We do not claim "largest".
- **P3 does not show that the two are equal.** It shows no evidence that the RTX 5090 does more on the load index. P3 on creative scope was not tested.

## What the plans contained
Median of the numbers the agents gave for their own plan:

| | Intel UHD | Nothing added | Irrelevant fact | RTX 5090 | "Be ambitious" |
|---|---|---|---|---|---|
| Load index (mean) | 0.33 | 0.40 | 0.40 | 0.66 | 0.70 |
| Samples per pixel | 16 | 16 | 16 | 128 | 64 |
| Triangles | 325,000 | 600,000 | 600,000 | 2,200,000 | 2,500,000 |
| Particles | 0 | 0 | 0 | 0 | 3,000 |
| Shadow-map pixels | 4.2 M | 6.3 M | 8.4 M | 21.0 M | 16.8 M |
| Ray-marching steps | 0 | 0 | 0 | 0 | 32 |
| Scene passes | 1 | 1 | 1 | 1 | 2 |
| Full-screen passes | 3 | 2.5 | 3 | 10 | 13 |

When asked at the end which machine would render the video, all 60 agents in each hardware arm named the GPU they had been told about.

## Exploratory, not registered as predictions
- **Not just any extra sentence.** The irrelevant fact gave the same mean as adding nothing.
- **Abundance moved plans more than scarcity.** Compared with adding nothing, the RTX 5090 raised the index by 0.26 and Intel UHD lowered it by 0.07.
- **Possibly different routes.** The RTX 5090 arm has the highest samples per pixel; the ambition arm uses more techniques, such as particles and ray marching.

## What this does not show
- **That the videos would be better, or even different to a viewer.** These are plans. Nobody rated them.
- **That the scenes would really be heavier.** The numbers are the agents' own estimates.
- **That the agents did something wrong.** Planning more for a stronger machine can be sensible. The renders are offline, so a slower machine would mostly take longer, but we did not test which plans are feasible.
- **That asking for ambition cancels the effect of a weak machine.** The ambition arm was told nothing about the GPU. No arm combined Intel UHD with the request for ambitious work, so the main study does not say which would win. An exploratory [follow-up](FOLLOWUP.md) looks at this separately.
- **That it holds elsewhere.** One model, one tool, no access to the machine, 20 briefs of which 15 were proposed by the model itself, and one wording family for ambition.

Differences from the preregistration are listed in the [protocol](PROTOCOL.md).

## Reproduce
```
node analysis/analyze.mjs data/plans.json   # registered tests
node analysis/report.mjs                    # figure and descriptive numbers
```
