# Exploratory follow-up: results (2026-12-24)

**Asking for ambition made plans for a weak machine heavier, but did not cancel the effect of the weak machine.** Agents told about Intel UHD and asked to be ambitious used as many techniques as agents who were only asked to be ambitious, at much lower settings.

Exploratory, not preregistered, separate from the [main study](RESULTS.md); no plans are shared between the two. Design, analysis code and expectations were [committed before the data](FOLLOWUP.md). 60 plans, 20 per arm, all valid.

| | A: Intel UHD | C: Intel UHD + "be ambitious" | B: "be ambitious" only |
|---|---|---|---|
| Load index (mean) | 0.21 | 0.51 | 0.79 |
| Techniques used, of 5 (mean) | 2.30 | 3.55 | 3.60 |
| Samples per pixel (median) | 16 | 32 | 64 |
| Triangles (median) | 325,000 | 650,000 | 2,500,000 |
| Shadow-map pixels (median) | 4.2 M | 5.2 M | 18.9 M |

![Techniques, samples per pixel and triangles by arm](followup.svg)

## 1. How much does encouragement add on a weak machine?
C was heavier than A in 19 of 20 briefs and equal in one: +0.30 on the index (95% interval 0.24 to 0.37, p = 0.000004).

## 2. Does it reach the level of encouragement alone?
No. C was lighter than B in 19 of 20 briefs and equal in one: -0.28 (-0.33 to -0.23, p = 0.000004).

The planned "share of the gap closed" is 52% (44% to 60%). **Read it as "in between", not as "half".** With three plans per brief, ranking puts the middle plan near 0.5 however close it is to either side. The raw numbers below show the sizes.

## 3. More techniques, or higher settings?
Both rose, but only the number of techniques caught up.

| | C compared with A | C compared with B |
|---|---|---|
| Techniques used | +1.25 (0.85 to 1.65) | -0.05 (-0.40 to 0.25) |
| Samples per pixel | 2.0 times (1.4 to 3.0) | 0.50 times (0.37 to 0.68) |
| Triangles | 3.4 times (1.8 to 6.5) | 0.29 times (0.18 to 0.48) |
| Shadow-map pixels, where both use shadows | 1.3 times (1.0 to 1.7) | 0.33 times (0.25 to 0.43) |

Average within-brief ratios with 95% intervals. They differ from ratios of the medians above.

No difference in techniques was found between C and B. That does not prove they are equal; the interval allows about 0.4 fewer.

## Against the expectations
All three pointed the right way: C is heavier than A, C stays below B, and techniques recovered more than samples per pixel.

## Limits
One run per brief, one model, one order of the two sentences (hardware first), one wording family for ambition, and self-reported numbers from plans, not finished videos. Lower settings on a weaker machine can be a sensible choice. RTX 5090 plus encouragement was not tested.

## Reproduce
```
node analysis/followup-analyze.mjs
```
