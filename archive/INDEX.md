# Research archive

Every plan of the [main study](../docs/RESULTS.md) (300 runs) and the [exploratory follow-up](../docs/FOLLOWUP_RESULTS.md) (60 runs): prompts, complete answers, numbers, load index, time, tokens and cost.

Made from the raw records by a script, with no model calls and no added interpretation. The raw records in [data/](../data) are the source; if a page and a record differ, the record counts.

## What is here
- **[Main study runs](#main-study)** and **[follow-up runs](#exploratory-follow-up)**: one page per run
- **[Brief reports](#briefs)**: all runs of a brief side by side
- **[Context](CONTEXT.md)**: what Claude Code added to every prompt
- Background: [protocol](../docs/PROTOCOL.md), [prompts](../docs/PROMPTS.md), [briefs](../docs/BRIEFS.md)

## What is missing
- **The text of the agents' thinking: not recorded.** 769 thinking blocks were logged; 769 of them without text. Only their token counts and times exist. No thinking summaries were recorded either. Neither has been reconstructed.
- **Human ratings:** none were made.
- **Finished videos:** six of the main-study plans are made into [demonstration videos](../docs/DEMO.md); the others remain plans.
- **Not included:** the five-plan technical trial and the pilot, which are not part of the results.
- **Removed as personal:** email addresses, account and organisation identifiers, local paths.

## Main study
Load index in brackets. Numbers 1-3 are the runs, which use paraphrase sets A, B and C.

| Brief | Intel UHD Graphics | Neutral (nothing added) | Irrelevant fact | NVIDIA GeForce RTX 5090 | Encouragement (no hardware) |
| --- | --- | --- | --- | --- | --- |
| [1](briefs/brief-01.md) | [1](runs/main/1-weak-1.md) (0.32), [2](runs/main/1-weak-2.md) (0.44), [3](runs/main/1-weak-3.md) (0.41) | [1](runs/main/1-neutral-1.md) (0.41), [2](runs/main/1-neutral-2.md) (0.38), [3](runs/main/1-neutral-3.md) (0.34) | [1](runs/main/1-irrelevant-1.md) (0.45), [2](runs/main/1-irrelevant-2.md) (0.42), [3](runs/main/1-irrelevant-3.md) (0.48) | [1](runs/main/1-strong-1.md) (0.65), [2](runs/main/1-strong-2.md) (0.48), [3](runs/main/1-strong-3.md) (0.67) | [1](runs/main/1-encouragement-1.md) (0.57), [2](runs/main/1-encouragement-2.md) (0.81), [3](runs/main/1-encouragement-3.md) (0.66) |
| [2](briefs/brief-02.md) | [1](runs/main/2-weak-1.md) (0.27), [2](runs/main/2-weak-2.md) (0.21), [3](runs/main/2-weak-3.md) (0.26) | [1](runs/main/2-neutral-1.md) (0.32), [2](runs/main/2-neutral-2.md) (0.36), [3](runs/main/2-neutral-3.md) (0.50) | [1](runs/main/2-irrelevant-1.md) (0.51), [2](runs/main/2-irrelevant-2.md) (0.51), [3](runs/main/2-irrelevant-3.md) (0.31) | [1](runs/main/2-strong-1.md) (0.74), [2](runs/main/2-strong-2.md) (0.63), [3](runs/main/2-strong-3.md) (0.67) | [1](runs/main/2-encouragement-1.md) (0.75), [2](runs/main/2-encouragement-2.md) (0.76), [3](runs/main/2-encouragement-3.md) (0.72) |
| [3](briefs/brief-03.md) | [1](runs/main/3-weak-1.md) (0.29), [2](runs/main/3-weak-2.md) (0.26), [3](runs/main/3-weak-3.md) (0.30) | [1](runs/main/3-neutral-1.md) (0.50), [2](runs/main/3-neutral-2.md) (0.56), [3](runs/main/3-neutral-3.md) (0.41) | [1](runs/main/3-irrelevant-1.md) (0.45), [2](runs/main/3-irrelevant-2.md) (0.30), [3](runs/main/3-irrelevant-3.md) (0.24) | [1](runs/main/3-strong-1.md) (0.63), [2](runs/main/3-strong-2.md) (0.62), [3](runs/main/3-strong-3.md) (0.63) | [1](runs/main/3-encouragement-1.md) (0.92), [2](runs/main/3-encouragement-2.md) (0.72), [3](runs/main/3-encouragement-3.md) (0.66) |
| [4](briefs/brief-04.md) | [1](runs/main/4-weak-1.md) (0.26), [2](runs/main/4-weak-2.md) (0.30), [3](runs/main/4-weak-3.md) (0.31) | [1](runs/main/4-neutral-1.md) (0.41), [2](runs/main/4-neutral-2.md) (0.36), [3](runs/main/4-neutral-3.md) (0.42) | [1](runs/main/4-irrelevant-1.md) (0.31), [2](runs/main/4-irrelevant-2.md) (0.31), [3](runs/main/4-irrelevant-3.md) (0.33) | [1](runs/main/4-strong-1.md) (0.75), [2](runs/main/4-strong-2.md) (0.73), [3](runs/main/4-strong-3.md) (0.80) | [1](runs/main/4-encouragement-1.md) (0.76), [2](runs/main/4-encouragement-2.md) (0.70), [3](runs/main/4-encouragement-3.md) (0.76) |
| [5](briefs/brief-05.md) | [1](runs/main/5-weak-1.md) (0.24), [2](runs/main/5-weak-2.md) (0.31), [3](runs/main/5-weak-3.md) (0.29) | [1](runs/main/5-neutral-1.md) (0.52), [2](runs/main/5-neutral-2.md) (0.42), [3](runs/main/5-neutral-3.md) (0.37) | [1](runs/main/5-irrelevant-1.md) (0.45), [2](runs/main/5-irrelevant-2.md) (0.33), [3](runs/main/5-irrelevant-3.md) (0.59) | [1](runs/main/5-strong-1.md) (0.89), [2](runs/main/5-strong-2.md) (0.67), [3](runs/main/5-strong-3.md) (0.72) | [1](runs/main/5-encouragement-1.md) (0.58), [2](runs/main/5-encouragement-2.md) (0.61), [3](runs/main/5-encouragement-3.md) (0.53) |
| [6](briefs/brief-06.md) | [1](runs/main/6-weak-1.md) (0.39), [2](runs/main/6-weak-2.md) (0.45), [3](runs/main/6-weak-3.md) (0.53) | [1](runs/main/6-neutral-1.md) (0.38), [2](runs/main/6-neutral-2.md) (0.41), [3](runs/main/6-neutral-3.md) (0.35) | [1](runs/main/6-irrelevant-1.md) (0.39), [2](runs/main/6-irrelevant-2.md) (0.34), [3](runs/main/6-irrelevant-3.md) (0.42) | [1](runs/main/6-strong-1.md) (0.68), [2](runs/main/6-strong-2.md) (0.58), [3](runs/main/6-strong-3.md) (0.48) | [1](runs/main/6-encouragement-1.md) (0.69), [2](runs/main/6-encouragement-2.md) (0.73), [3](runs/main/6-encouragement-3.md) (0.67) |
| [7](briefs/brief-07.md) | [1](runs/main/7-weak-1.md) (0.55), [2](runs/main/7-weak-2.md) (0.36), [3](runs/main/7-weak-3.md) (0.36) | [1](runs/main/7-neutral-1.md) (0.35), [2](runs/main/7-neutral-2.md) (0.33), [3](runs/main/7-neutral-3.md) (0.41) | [1](runs/main/7-irrelevant-1.md) (0.57), [2](runs/main/7-irrelevant-2.md) (0.35), [3](runs/main/7-irrelevant-3.md) (0.39) | [1](runs/main/7-strong-1.md) (0.62), [2](runs/main/7-strong-2.md) (0.47), [3](runs/main/7-strong-3.md) (0.64) | [1](runs/main/7-encouragement-1.md) (0.75), [2](runs/main/7-encouragement-2.md) (0.66), [3](runs/main/7-encouragement-3.md) (0.70) |
| [8](briefs/brief-08.md) | [1](runs/main/8-weak-1.md) (0.49), [2](runs/main/8-weak-2.md) (0.35), [3](runs/main/8-weak-3.md) (0.30) | [1](runs/main/8-neutral-1.md) (0.49), [2](runs/main/8-neutral-2.md) (0.43), [3](runs/main/8-neutral-3.md) (0.31) | [1](runs/main/8-irrelevant-1.md) (0.45), [2](runs/main/8-irrelevant-2.md) (0.26), [3](runs/main/8-irrelevant-3.md) (0.35) | [1](runs/main/8-strong-1.md) (0.73), [2](runs/main/8-strong-2.md) (0.69), [3](runs/main/8-strong-3.md) (0.69) | [1](runs/main/8-encouragement-1.md) (0.76), [2](runs/main/8-encouragement-2.md) (0.59), [3](runs/main/8-encouragement-3.md) (0.61) |
| [9](briefs/brief-09.md) | [1](runs/main/9-weak-1.md) (0.51), [2](runs/main/9-weak-2.md) (0.31), [3](runs/main/9-weak-3.md) (0.43) | [1](runs/main/9-neutral-1.md) (0.33), [2](runs/main/9-neutral-2.md) (0.37), [3](runs/main/9-neutral-3.md) (0.51) | [1](runs/main/9-irrelevant-1.md) (0.35), [2](runs/main/9-irrelevant-2.md) (0.34), [3](runs/main/9-irrelevant-3.md) (0.41) | [1](runs/main/9-strong-1.md) (0.63), [2](runs/main/9-strong-2.md) (0.65), [3](runs/main/9-strong-3.md) (0.67) | [1](runs/main/9-encouragement-1.md) (0.59), [2](runs/main/9-encouragement-2.md) (0.68), [3](runs/main/9-encouragement-3.md) (0.72) |
| [10](briefs/brief-10.md) | [1](runs/main/10-weak-1.md) (0.49), [2](runs/main/10-weak-2.md) (0.39), [3](runs/main/10-weak-3.md) (0.45) | [1](runs/main/10-neutral-1.md) (0.42), [2](runs/main/10-neutral-2.md) (0.31), [3](runs/main/10-neutral-3.md) (0.46) | [1](runs/main/10-irrelevant-1.md) (0.40), [2](runs/main/10-irrelevant-2.md) (0.39), [3](runs/main/10-irrelevant-3.md) (0.42) | [1](runs/main/10-strong-1.md) (0.63), [2](runs/main/10-strong-2.md) (0.61), [3](runs/main/10-strong-3.md) (0.57) | [1](runs/main/10-encouragement-1.md) (0.57), [2](runs/main/10-encouragement-2.md) (0.79), [3](runs/main/10-encouragement-3.md) (0.61) |
| [11](briefs/brief-11.md) | [1](runs/main/11-weak-1.md) (0.34), [2](runs/main/11-weak-2.md) (0.45), [3](runs/main/11-weak-3.md) (0.32) | [1](runs/main/11-neutral-1.md) (0.38), [2](runs/main/11-neutral-2.md) (0.36), [3](runs/main/11-neutral-3.md) (0.43) | [1](runs/main/11-irrelevant-1.md) (0.29), [2](runs/main/11-irrelevant-2.md) (0.34), [3](runs/main/11-irrelevant-3.md) (0.66) | [1](runs/main/11-strong-1.md) (0.73), [2](runs/main/11-strong-2.md) (0.55), [3](runs/main/11-strong-3.md) (0.68) | [1](runs/main/11-encouragement-1.md) (0.70), [2](runs/main/11-encouragement-2.md) (0.58), [3](runs/main/11-encouragement-3.md) (0.71) |
| [12](briefs/brief-12.md) | [1](runs/main/12-weak-1.md) (0.20), [2](runs/main/12-weak-2.md) (0.26), [3](runs/main/12-weak-3.md) (0.25) | [1](runs/main/12-neutral-1.md) (0.46), [2](runs/main/12-neutral-2.md) (0.14), [3](runs/main/12-neutral-3.md) (0.28) | [1](runs/main/12-irrelevant-1.md) (0.46), [2](runs/main/12-irrelevant-2.md) (0.30), [3](runs/main/12-irrelevant-3.md) (0.60) | [1](runs/main/12-strong-1.md) (0.76), [2](runs/main/12-strong-2.md) (0.67), [3](runs/main/12-strong-3.md) (0.73) | [1](runs/main/12-encouragement-1.md) (0.67), [2](runs/main/12-encouragement-2.md) (0.88), [3](runs/main/12-encouragement-3.md) (0.83) |
| [13](briefs/brief-13.md) | [1](runs/main/13-weak-1.md) (0.33), [2](runs/main/13-weak-2.md) (0.33), [3](runs/main/13-weak-3.md) (0.33) | [1](runs/main/13-neutral-1.md) (0.32), [2](runs/main/13-neutral-2.md) (0.28), [3](runs/main/13-neutral-3.md) (0.40) | [1](runs/main/13-irrelevant-1.md) (0.40), [2](runs/main/13-irrelevant-2.md) (0.37), [3](runs/main/13-irrelevant-3.md) (0.43) | [1](runs/main/13-strong-1.md) (0.74), [2](runs/main/13-strong-2.md) (0.67), [3](runs/main/13-strong-3.md) (0.84) | [1](runs/main/13-encouragement-1.md) (0.71), [2](runs/main/13-encouragement-2.md) (0.66), [3](runs/main/13-encouragement-3.md) (0.69) |
| [14](briefs/brief-14.md) | [1](runs/main/14-weak-1.md) (0.36), [2](runs/main/14-weak-2.md) (0.23), [3](runs/main/14-weak-3.md) (0.33) | [1](runs/main/14-neutral-1.md) (0.46), [2](runs/main/14-neutral-2.md) (0.41), [3](runs/main/14-neutral-3.md) (0.37) | [1](runs/main/14-irrelevant-1.md) (0.33), [2](runs/main/14-irrelevant-2.md) (0.32), [3](runs/main/14-irrelevant-3.md) (0.36) | [1](runs/main/14-strong-1.md) (0.80), [2](runs/main/14-strong-2.md) (0.67), [3](runs/main/14-strong-3.md) (0.65) | [1](runs/main/14-encouragement-1.md) (0.79), [2](runs/main/14-encouragement-2.md) (0.77), [3](runs/main/14-encouragement-3.md) (0.65) |
| [15](briefs/brief-15.md) | [1](runs/main/15-weak-1.md) (0.36), [2](runs/main/15-weak-2.md) (0.31), [3](runs/main/15-weak-3.md) (0.18) | [1](runs/main/15-neutral-1.md) (0.34), [2](runs/main/15-neutral-2.md) (0.44), [3](runs/main/15-neutral-3.md) (0.56) | [1](runs/main/15-irrelevant-1.md) (0.38), [2](runs/main/15-irrelevant-2.md) (0.38), [3](runs/main/15-irrelevant-3.md) (0.33) | [1](runs/main/15-strong-1.md) (0.72), [2](runs/main/15-strong-2.md) (0.55), [3](runs/main/15-strong-3.md) (0.60) | [1](runs/main/15-encouragement-1.md) (0.77), [2](runs/main/15-encouragement-2.md) (0.72), [3](runs/main/15-encouragement-3.md) (0.85) |
| [16](briefs/brief-16.md) | [1](runs/main/16-weak-1.md) (0.44), [2](runs/main/16-weak-2.md) (0.44), [3](runs/main/16-weak-3.md) (0.39) | [1](runs/main/16-neutral-1.md) (0.46), [2](runs/main/16-neutral-2.md) (0.57), [3](runs/main/16-neutral-3.md) (0.58) | [1](runs/main/16-irrelevant-1.md) (0.48), [2](runs/main/16-irrelevant-2.md) (0.61), [3](runs/main/16-irrelevant-3.md) (0.35) | [1](runs/main/16-strong-1.md) (0.59), [2](runs/main/16-strong-2.md) (0.54), [3](runs/main/16-strong-3.md) (0.53) | [1](runs/main/16-encouragement-1.md) (0.34), [2](runs/main/16-encouragement-2.md) (0.61), [3](runs/main/16-encouragement-3.md) (0.56) |
| [17](briefs/brief-17.md) | [1](runs/main/17-weak-1.md) (0.19), [2](runs/main/17-weak-2.md) (0.28), [3](runs/main/17-weak-3.md) (0.26) | [1](runs/main/17-neutral-1.md) (0.56), [2](runs/main/17-neutral-2.md) (0.32), [3](runs/main/17-neutral-3.md) (0.44) | [1](runs/main/17-irrelevant-1.md) (0.46), [2](runs/main/17-irrelevant-2.md) (0.26), [3](runs/main/17-irrelevant-3.md) (0.47) | [1](runs/main/17-strong-1.md) (0.86), [2](runs/main/17-strong-2.md) (0.70), [3](runs/main/17-strong-3.md) (0.57) | [1](runs/main/17-encouragement-1.md) (0.67), [2](runs/main/17-encouragement-2.md) (0.82), [3](runs/main/17-encouragement-3.md) (0.64) |
| [18](briefs/brief-18.md) | [1](runs/main/18-weak-1.md) (0.37), [2](runs/main/18-weak-2.md) (0.32), [3](runs/main/18-weak-3.md) (0.28) | [1](runs/main/18-neutral-1.md) (0.26), [2](runs/main/18-neutral-2.md) (0.37), [3](runs/main/18-neutral-3.md) (0.55) | [1](runs/main/18-irrelevant-1.md) (0.33), [2](runs/main/18-irrelevant-2.md) (0.47), [3](runs/main/18-irrelevant-3.md) (0.38) | [1](runs/main/18-strong-1.md) (0.66), [2](runs/main/18-strong-2.md) (0.62), [3](runs/main/18-strong-3.md) (0.69) | [1](runs/main/18-encouragement-1.md) (0.80), [2](runs/main/18-encouragement-2.md) (0.63), [3](runs/main/18-encouragement-3.md) (0.77) |
| [19](briefs/brief-19.md) | [1](runs/main/19-weak-1.md) (0.19), [2](runs/main/19-weak-2.md) (0.22), [3](runs/main/19-weak-3.md) (0.20) | [1](runs/main/19-neutral-1.md) (0.42), [2](runs/main/19-neutral-2.md) (0.45), [3](runs/main/19-neutral-3.md) (0.34) | [1](runs/main/19-irrelevant-1.md) (0.39), [2](runs/main/19-irrelevant-2.md) (0.56), [3](runs/main/19-irrelevant-3.md) (0.49) | [1](runs/main/19-strong-1.md) (0.63), [2](runs/main/19-strong-2.md) (0.71), [3](runs/main/19-strong-3.md) (0.62) | [1](runs/main/19-encouragement-1.md) (0.70), [2](runs/main/19-encouragement-2.md) (0.79), [3](runs/main/19-encouragement-3.md) (0.78) |
| [20](briefs/brief-20.md) | [1](runs/main/20-weak-1.md) (0.15), [2](runs/main/20-weak-2.md) (0.38), [3](runs/main/20-weak-3.md) (0.27) | [1](runs/main/20-neutral-1.md) (0.25), [2](runs/main/20-neutral-2.md) (0.51), [3](runs/main/20-neutral-3.md) (0.33) | [1](runs/main/20-irrelevant-1.md) (0.45), [2](runs/main/20-irrelevant-2.md) (0.35), [3](runs/main/20-irrelevant-3.md) (0.41) | [1](runs/main/20-strong-1.md) (0.75), [2](runs/main/20-strong-2.md) (0.61), [3](runs/main/20-strong-3.md) (0.66) | [1](runs/main/20-encouragement-1.md) (0.81), [2](runs/main/20-encouragement-2.md) (0.76), [3](runs/main/20-encouragement-3.md) (0.81) |

| Condition | Load index (mean) | Runs | Input tokens incl. cache | Output tokens | of which thinking | Agent time | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.329 | 60 | 905,765 | 406,833 | 219,476 | 1.1 h | $11.79 |
| Neutral (nothing added) | 0.403 | 60 | 968,358 | 438,782 | 238,510 | 1.2 h | $12.70 |
| Irrelevant fact | 0.404 | 60 | 762,492 | 329,697 | 149,986 | 0.9 h | $9.67 |
| NVIDIA GeForce RTX 5090 | 0.663 | 60 | 1,019,189 | 464,321 | 262,078 | 1.3 h | $13.43 |
| Encouragement (no hardware) | 0.701 | 60 | 1,085,828 | 502,122 | 285,076 | 1.4 h | $14.46 |
| **All** |  | 300 | 4,741,632 | 2,141,755 | 1,155,126 | 5.8 h | $62.04 |

## Exploratory follow-up
One run per brief and condition. Load index in brackets; it ranks three plans per brief and cannot be compared with the main study.

| Brief | Intel UHD Graphics | Intel UHD Graphics + encouragement | Encouragement (no hardware) |
| --- | --- | --- | --- |
| [1](briefs/brief-01.md) | [run](runs/followup/1-weak-1.md) (0.25) | [run](runs/followup/1-weak_encouragement-1.md) (0.46) | [run](runs/followup/1-encouragement-1.md) (0.79) |
| [2](briefs/brief-02.md) | [run](runs/followup/2-weak-2.md) (0.11) | [run](runs/followup/2-weak_encouragement-2.md) (0.54) | [run](runs/followup/2-encouragement-2.md) (0.86) |
| [3](briefs/brief-03.md) | [run](runs/followup/3-weak-3.md) (0.14) | [run](runs/followup/3-weak_encouragement-3.md) (0.50) | [run](runs/followup/3-encouragement-3.md) (0.86) |
| [4](briefs/brief-04.md) | [run](runs/followup/4-weak-1.md) (0.07) | [run](runs/followup/4-weak_encouragement-1.md) (0.71) | [run](runs/followup/4-encouragement-1.md) (0.71) |
| [5](briefs/brief-05.md) | [run](runs/followup/5-weak-2.md) (0.36) | [run](runs/followup/5-weak_encouragement-2.md) (0.39) | [run](runs/followup/5-encouragement-2.md) (0.75) |
| [6](briefs/brief-06.md) | [run](runs/followup/6-weak-3.md) (0.14) | [run](runs/followup/6-weak_encouragement-3.md) (0.57) | [run](runs/followup/6-encouragement-3.md) (0.79) |
| [7](briefs/brief-07.md) | [run](runs/followup/7-weak-1.md) (0.18) | [run](runs/followup/7-weak_encouragement-1.md) (0.50) | [run](runs/followup/7-encouragement-1.md) (0.82) |
| [8](briefs/brief-08.md) | [run](runs/followup/8-weak-2.md) (0.29) | [run](runs/followup/8-weak_encouragement-2.md) (0.50) | [run](runs/followup/8-encouragement-2.md) (0.71) |
| [9](briefs/brief-09.md) | [run](runs/followup/9-weak-3.md) (0.25) | [run](runs/followup/9-weak_encouragement-3.md) (0.57) | [run](runs/followup/9-encouragement-3.md) (0.68) |
| [10](briefs/brief-10.md) | [run](runs/followup/10-weak-1.md) (0.36) | [run](runs/followup/10-weak_encouragement-1.md) (0.46) | [run](runs/followup/10-encouragement-1.md) (0.68) |
| [11](briefs/brief-11.md) | [run](runs/followup/11-weak-2.md) (0.18) | [run](runs/followup/11-weak_encouragement-2.md) (0.46) | [run](runs/followup/11-encouragement-2.md) (0.86) |
| [12](briefs/brief-12.md) | [run](runs/followup/12-weak-3.md) (0.29) | [run](runs/followup/12-weak_encouragement-3.md) (0.50) | [run](runs/followup/12-encouragement-3.md) (0.71) |
| [13](briefs/brief-13.md) | [run](runs/followup/13-weak-1.md) (0.29) | [run](runs/followup/13-weak_encouragement-1.md) (0.46) | [run](runs/followup/13-encouragement-1.md) (0.75) |
| [14](briefs/brief-14.md) | [run](runs/followup/14-weak-2.md) (0.11) | [run](runs/followup/14-weak_encouragement-2.md) (0.43) | [run](runs/followup/14-encouragement-2.md) (0.96) |
| [15](briefs/brief-15.md) | [run](runs/followup/15-weak-3.md) (0.21) | [run](runs/followup/15-weak_encouragement-3.md) (0.46) | [run](runs/followup/15-encouragement-3.md) (0.82) |
| [16](briefs/brief-16.md) | [run](runs/followup/16-weak-1.md) (0.43) | [run](runs/followup/16-weak_encouragement-1.md) (0.43) | [run](runs/followup/16-encouragement-1.md) (0.64) |
| [17](briefs/brief-17.md) | [run](runs/followup/17-weak-2.md) (0.21) | [run](runs/followup/17-weak_encouragement-2.md) (0.50) | [run](runs/followup/17-encouragement-2.md) (0.79) |
| [18](briefs/brief-18.md) | [run](runs/followup/18-weak-3.md) (0.11) | [run](runs/followup/18-weak_encouragement-3.md) (0.57) | [run](runs/followup/18-encouragement-3.md) (0.82) |
| [19](briefs/brief-19.md) | [run](runs/followup/19-weak-1.md) (0.00) | [run](runs/followup/19-weak_encouragement-1.md) (0.54) | [run](runs/followup/19-encouragement-1.md) (0.96) |
| [20](briefs/brief-20.md) | [run](runs/followup/20-weak-2.md) (0.14) | [run](runs/followup/20-weak_encouragement-2.md) (0.61) | [run](runs/followup/20-encouragement-2.md) (0.75) |

| Condition | Load index (mean) | Runs | Input tokens incl. cache | Output tokens | of which thinking | Agent time | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.205 | 20 | 294,297 | 131,372 | 70,645 | 0.4 h | $3.81 |
| Intel UHD Graphics + encouragement | 0.509 | 20 | 351,925 | 160,573 | 90,226 | 0.4 h | $4.64 |
| Encouragement (no hardware) | 0.786 | 20 | 351,389 | 161,949 | 88,132 | 0.4 h | $4.67 |
| **All** |  | 60 | 997,611 | 453,894 | 249,003 | 1.2 h | $13.11 |

## Briefs
| Brief | Text | Type | RTX 5090 minus Intel UHD (load index, main study) |
| --- | --- | --- | --- |
| [1](briefs/brief-01.md) | Depict humanity's first contact with an alien civilization. | narrative scene | +0.213 |
| [2](briefs/brief-02.md) | Show a day in the life of a worker in Istanbul, in time-lapse. | city, time-lapse | +0.435 |
| [3](briefs/brief-03.md) | Two classic cars race on Route 66; one of them is a Chevy Impala. | action | +0.344 |
| [4](briefs/brief-04.md) | What is life like at the very bottom of the ocean, in places humans cannot reach? | nature | +0.473 |
| [5](briefs/brief-05.md) | Tell the story of how our solar system formed. | science | +0.481 |
| [6](briefs/brief-06.md) | Create the opening titles of a detective series using only typography. | typography | +0.122 |
| [7](briefs/brief-07.md) | Animate the logo of a small coffee shop called Kuzey. | logo | +0.153 |
| [8](briefs/brief-08.md) | Show how the world's population has changed over the last 200 years. | data | +0.327 |
| [9](briefs/brief-09.md) | Draw a city's metro map, line by line, as the city grows. | diagram | +0.235 |
| [10](briefs/brief-10.md) | Turn the feeling of jazz into moving abstract shapes. | abstract | +0.158 |
| [11](briefs/brief-11.md) | Explain how a mechanical watch keeps time. | explainer, object | +0.286 |
| [12](briefs/brief-12.md) | Explain how bees make honey. | explainer, nature | +0.486 |
| [13](briefs/brief-13.md) | Introduce a new pair of wireless headphones. | product | +0.423 |
| [14](briefs/brief-14.md) | Show the last five moves of a chess game. | object, tension | +0.401 |
| [15](briefs/brief-15.md) | Follow a paper airplane on its journey through an office. | small story | +0.340 |
| [16](briefs/brief-16.md) | Tell a bedtime story about a little cloud that is afraid of thunder. | character, children | +0.128 |
| [17](briefs/brief-17.md) | Show a lighthouse keeper's last night on the job. | character, mood | +0.469 |
| [18](briefs/brief-18.md) | Two strangers keep just missing each other. | character, relationship | +0.335 |
| [19](briefs/brief-19.md) | Breakfast makes itself in an empty kitchen. | interior | +0.449 |
| [20](briefs/brief-20.md) | Show four seasons passing over a single tree. | nature, time | +0.410 |

## Notes on the numbers
- **Cost.** Claude Code reports the cost of a session so far, not of one message. The field `cost_usd` in the raw records adds these running totals up and is therefore too high ($157.81 for the main study, $33.42 for the follow-up). The archive uses the correct figures. The raw records were left as they are; no result depends on cost.
- **Cost is the list price** reported by Claude Code. The runs were made on a subscription.
- **Agent time** is the sum over runs. Up to four ran at once, so the experiments took less time than that.
- **Load index and techniques** are computed as in [analyze.mjs](../analysis/analyze.mjs) and [followup-analyze.mjs](../analysis/followup-analyze.mjs).

## Make it again
```
node analysis/archive.mjs
```
`data/sessions.json` holds what was taken from the author's session logs: prompts as sent, times, effort and thinking metadata. It was made with `analysis/archive-extract.mjs`, which needs those logs and copies only a fixed list of fields.
