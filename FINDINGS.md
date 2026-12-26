# Findings

What this project has found so far, newest first. The [README](README.md) tells the story. This page keeps the record.

"Exploratory" means I noticed it in data I already had, or tested it without preregistering. It's a reason to look closer, not a confirmed result.

| ID | Finding | Type | Suggested by | Date |
|---|---|---|---|---|
| [F006](experiments/002-same-night/RESULTS.md) | Given the same night, Intel UHD plans still had about seven times fewer samples per pixel than RTX 5090 plans, on 20 of 20 briefs. Half the RTX 5090 agents switched to path tracing. No Intel UHD agent did | Exploratory experiment, protocol published first | follow-up to F005 | 26 Dec 2026 |
| [F005](experiments/001-time-budget/RESULTS.md) | "The final render can run overnight" made plans about as heavy as naming an RTX 5090. On Intel UHD it helped a lot, but the GPU name still mattered | Exploratory experiment | alex_creatorriver, [Reddit](https://www.reddit.com/r/ClaudeAI/s/3MtgYV7KBv) | 26 Dec 2026 |
| [F004](#f004) | Most Intel UHD agents noted that the render didn't need to run in real time. They still planned lighter | Exploratory | | 26 Dec 2026 |
| [F003](docs/FOLLOWUP_RESULTS.md) | Asking for ambition helped, but didn't cancel the effect of naming Intel UHD | Exploratory follow-up | | 24 Dec 2026 |
| [F002](docs/RESULTS.md#exploratory-not-registered-as-predictions) | With no GPU named, plans landed closer to Intel UHD than to the RTX 5090 on 18 of 20 briefs | Exploratory | | 24 Dec 2026 |
| [F001](docs/RESULTS.md#registered-tests) | Agents told RTX 5090 planned heavier scenes than agents told Intel UHD on 20 of 20 briefs | Preregistered | | 24 Dec 2026 |

<a id="f004"></a>
## F004: They knew it didn't have to run in real time

**49 of the 60 agents told Intel UHD wrote in their plans that the video didn't depend on the GPU keeping up with playback. All 49 still planned lighter than the RTX 5090 average for the same brief.**

Nobody had asked them about render time. This comes from the plans themselves, written before I asked for any numbers. One of the coffee shop agents [put it this way](archive/runs/main/7-weak-3.md):

> The Intel GPU affects how long the render takes, not how smoothly the video plays.

It planned 32 samples per pixel. The three RTX 5090 agents with the same brief planned 1,024, 1,024 and 512.

| Intel UHD plans | Plans | Mean load index | Median samples per pixel | Lighter than the RTX 5090 average |
|---|---:|---:|---:|---:|
| Said it | 49 | 0.32 | 16 | 49 |
| Didn't say it | 11 | 0.35 | 24 | 11 |

For comparison, the RTX 5090 plans averaged 0.66, with a median of 128 samples per pixel.

**The RTX 5090 agents rarely mentioned it, and some used it the other way.** Only 8 of 60 said the render didn't need to run in real time. [One of them](archive/runs/main/2-strong-1.md) wrote:

> This is an offline render, so the RTX 5090 is used for quality, not real-time speed.

Same fact, different use. With Intel UHD it usually came up as reassurance that a slow GPU would do. With the RTX 5090, a few agents took it as a reason to spend more on each frame.

**Why it matters.** The obvious explanation for F001 is that a weak GPU calls for a lighter scene. That's a hard limit when something has to run live. Here, most agents wrote down that it didn't, and the gap was still there.

**What it doesn't show**
- **That noticing made no difference.** All 60 Intel UHD plans were lighter than the RTX 5090 average, whether they said it or not. The two groups in the table weren't assigned at random.
- **That the lighter plans were wrong.** Some agents gave other reasons to be careful, such as shared memory or long GPU jobs crashing the driver. I didn't test which scenes would fit. Fewer samples doesn't automatically mean a worse video.
- **What drove the decision.** A sentence in a plan isn't a window into how the model decided. Not mentioning something doesn't mean the agent didn't know it, either.

**How it was coded.** The question was whether a plan says that frames don't have to render at playback speed, or that slow rendering doesn't affect how the video plays. "Rendered offline" alone didn't count.

- Claude coded the 60 Intel UHD plans first, knowing the study's results.
- GPT-6.3 Astra then coded all 120 Intel UHD and RTX 5090 plans, shuffled and unlabelled. It wasn't told about the finding or Claude's answers, though the plans themselves often name the GPU. **It agreed with Claude on all 60 Intel UHD plans.**
- The RTX 5090 plans have one coder, Astra. Claude searched the 52 it had answered "no" for and found no missed statement.

Both coders are language models. No person has coded the plans, and the other three conditions weren't coded.

**Check it.** All 57 sentences are in [offline-statements.json](analysis/offline-statements.json). `node analysis/explore.mjs` confirms that each one appears in its plan and recomputes the table.
