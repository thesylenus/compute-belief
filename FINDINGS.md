# Findings

What this project has found so far, newest first. The [README](README.md) tells the story. This page keeps the record.

"Exploratory" means I noticed it in data I already had. It's a reason to look closer, not a confirmed result.

| ID | Finding | Type | Date |
|---|---|---|---|
| [F004](#f004) | Most Intel UHD agents noted that the render didn't need to run in real time. They still planned lighter | Exploratory, one coder | 26 Dec 2026 |
| [F003](docs/FOLLOWUP_RESULTS.md) | Asking for ambition helped, but didn't cancel the effect of naming Intel UHD | Exploratory follow-up | 24 Dec 2026 |
| [F002](docs/RESULTS.md#exploratory-not-registered-as-predictions) | With no GPU named, plans landed closer to Intel UHD than to the RTX 5090 on 18 of 20 briefs | Exploratory | 24 Dec 2026 |
| [F001](docs/RESULTS.md#registered-tests) | Agents told RTX 5090 planned heavier scenes than agents told Intel UHD on 20 of 20 briefs | Preregistered | 24 Dec 2026 |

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

**Why it matters.** The obvious explanation for F001 is that a weak GPU calls for a lighter scene. That's a hard limit when something has to run live. Here, most agents wrote down that it didn't, and the gap was still there.

**What it doesn't show**
- **That noticing made no difference.** All 60 Intel UHD plans were lighter than the RTX 5090 average, whether they said it or not. The two groups in the table weren't assigned at random.
- **That the lighter plans were wrong.** Some agents gave other reasons to be careful, such as shared memory or long GPU jobs crashing the driver. I didn't test which scenes would fit. Fewer samples doesn't automatically mean a worse video.
- **What drove the decision.** A sentence in a plan isn't a window into how the model decided.

**How it was coded.** Claude read the relevant passages of the 60 plans and marked those saying that frames don't need to render at playback speed, or that a slow GPU doesn't affect playback. It knew the study's results at the time. A second, blind coding hasn't been done yet, so the count may change. The other conditions weren't coded.

**Check it.** All 49 sentences are in [offline-statements.json](analysis/offline-statements.json). `node analysis/explore.mjs` confirms that each one appears in its plan and recomputes the table.
