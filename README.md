# Compute Belief: What Claude builds in Three.js depends on the GPU it thinks it has

**Does telling an AI agent which GPU it has change what it creates?**

I asked Claude to plan 20-second videos made with [Three.js](https://threejs.org), a library for drawing 3D graphics with code. Everything in the prompt stayed the same except one sentence naming the GPU that would render the result. No agent could check whether it was true.

> **I changed one product name in the prompt. Claude planned heavier videos for 20 out of 20 briefs.**

![Load index by condition: Intel UHD 0.33, nothing added 0.40, irrelevant fact 0.40, RTX 5090 0.66, "be ambitious" 0.70](docs/load-index.svg)

## Key findings

### 1. Say nothing about your GPU, and Claude plans as if you had a weak one
Plans with no hardware mentioned landed right next to the Intel UHD plans, and closer to them than to the RTX 5090 plans in 18 of 20 briefs. Own a great GPU and never mention it? You may be getting the small version.

### 2. "Be ambitious" does not make Claude forget a weak GPU
It reaches for more techniques, then holds back anyway: half the samples and less than a third of the triangles, compared with the same request without the Intel UHD.

### 3. The name "RTX 5090" beats a pep talk on a weak GPU
Ask an agent that knows it has Intel UHD to be ambitious, and it plans 32 samples per pixel. Just say "RTX 5090", with no other instruction, and it plans **128**. The name won on samples in **20 out of 20 briefs**.

Against Intel UHD without the pep talk, the typical plan had **8 times the samples per pixel** and **6.8 times the triangles**. Even the lightest RTX 5090 brief came out heavier than the heaviest brief with no GPU mentioned.

**I did not benchmark GPUs. I investigated how an AI coding agent's knowledge of available computing resources influences the code it writes for creative video production.**

<details>
<summary><b>The numbers, and the prediction that failed</b></summary>

- **Main test, preregistered:** 300 plans, 20 briefs, 5 conditions. RTX 5090 against Intel UHD: +0.33 on a 0-1 load index, p = 0.000002.
- **The prediction that failed:** I expected the RTX 5090 to beat a plain request for ambitious work. It did not (0.66 against 0.70), as long as the agent asked for ambition knew nothing about its hardware. Once it knew about the Intel UHD, finding 3 applies.
- **Findings 1 and 2, and the pep talk comparison in 3, are exploratory:** they were not predicted in advance. The pep talk plans come from a separate follow-up with 60 plans. The name's lead is clearest in samples; for triangles it was 13 of 20 briefs.
- "Lightest" and "heaviest" brief refer to averages of three plans. All plan numbers are the agents' own estimates.

</details>

## How it started

On the night Opus 5.6 came out, I watched [Avenox](https://github.com/avenoxai) test it on a livestream, with 10 to 15 agents making videos at once. The machine was close to its limit and the early Three.js results were weak. Then Avenox rented a GPU and gave the agents access to it. The results got much better, and one of them became [Tebeşir](https://github.com/avenoxai/tebesir), a film that spread widely. Many things changed during that stream, so it proves nothing. But it matched something I had suspected for a long time: agents plan for the machine they think they have.

So I tried it. Two Claude agents got the same brief: a metropolis reclaimed by nature, a hundred years after humanity left. One was told to render on the laptop it was running on. The other was told to render on a Google Colab GPU, an NVIDIA T4. The videos came out so different that I wanted to know why.

[![Pilot, side by side: X local on Intel UHD, Y on Google Colab with an NVIDIA T4](media/previews/1_metropolis.webp)](media/README.md)

> **Look at the code, not the render quality.** The GPU did not make Y look better. Both scenes were written and previewed on the same Intel laptop, and Y's agent noted that the Colab frames looked the same as the local ones. The difference is in what each agent wrote: the one that knew it had a GPU built a scene two to three times as heavy per sample, planned more samples (24 against 14), and lit every shot separately.

Still, this pilot could not show that knowing about the GPU was the reason. What the agents knew and where the final was rendered changed together, and there was one run each. [What happened in the pilot](pilot/XY.md). (The previews on this page are small and compressed.)

## The controlled experiment

So I changed only the sentence. Every agent was told that a separate machine would render the final video, plus one of these:

| Condition | Added sentence (one of three wordings) |
|---|---|
| Intel UHD | The GPU in that machine is Intel UHD Graphics. |
| RTX 5090 | The GPU in that machine is an NVIDIA GeForce RTX 5090. |
| Nothing | |
| Irrelevant fact | The desk under that machine is made of solid oak. |
| Encouragement | Make the work as ambitious and visually impressive as you can. |

20 briefs, 3 runs each, 300 valid plans. The agents had no tools, so they could not look at the real machine. The analysis was [preregistered](docs/PROTOCOL.md) before the data. **[Full results](docs/RESULTS.md)**

## Can prompting override hardware awareness?

The obvious objection is "just tell it to be ambitious". I tested that in an exploratory follow-up with 60 new plans.

![Follow-up: techniques, samples per pixel and triangles for three conditions](docs/followup.svg)

Encouragement made plans for a weak machine heavier in 19 of 20 briefs. They still stayed below encouragement alone in 19 of 20. The agents reached for more techniques but kept the settings lower. **[Follow-up results](docs/FOLLOWUP_RESULTS.md)**

## From plans to actual videos

Do the plans end up in the code? I had six plans turned into videos: three briefs, chosen by a fixed rule before the results were known. All six were rendered on the **same type of GPU, an NVIDIA T4**. The agents could not run their code or see a frame, and all six scenes worked without repairs.

**A Day in Istanbul**
[![Istanbul: told Intel UHD on the left, told RTX 5090 on the right](media/previews/2_istanbul.webp)](media/README.md)

**Kuzey Coffee: logo animation**
[![Kuzey: told Intel UHD on the left, told RTX 5090 on the right](media/previews/3_kuzey.webp)](media/README.md)

**How Bees Make Honey**
[![Bees: told Intel UHD on the left, told RTX 5090 on the right](media/previews/4_bees.webp)](media/README.md)

Left: told Intel UHD. Right: told RTX 5090. Any difference was in the code before a single frame was rendered.

**What I see:** the visual craft on the Intel UHD side is weaker in all three, and it shows. Flat surfaces, box-shaped passengers, spiky bee fur. The RTX 5090 side goes after the material: knitted wool, rivets, soft fur, coffee foam down to the single bubble.

**But weaker craft is not a weaker idea.** *Kuzey* means "north", and both agents turned the cup into a compass. But only the Intel UHD agent found the North Star: its film opens on the northern sky, every star circling the one point that stays still, and those star trails become the coffee in the cup. The RTX 5090 agent put its effort into the coffee itself.

This is my own view, and I knew which side was which. Watch them and decide for yourself.
 On the same GPU, the "RTX 5090" scenes took longer to draw in all 15 test frames compared, about 1.4 to 2.6 times as long per scene. **[Measurements](docs/DEMO_RESULTS.md)** | **[About the video files](media/README.md)** (full quality will come with the first release)

## What this study shows

Three different things, with different strength of evidence:

| | Evidence | What it supports |
|---|---|---|
| **Planned load** | 300 plans, preregistered | Naming a stronger GPU made plans heavier |
| **Actual load** | 6 scenes, measured | In these three pairs, the difference reached the code |
| **Visual craft** | 3 pairs of videos, compared by eye | The RTX 5090 side looks better crafted to me in all three. Blind ratings are the next step |

## What this study does not show

- **That a heavier video is a better video.** Heavier scenes can look better crafted, and to me they did. But a good video also needs a good idea. Kuzey shows the difference: the RTX 5090 side has the better craft, the Intel UHD side has the better idea.
- **That a GPU name makes Claude more or less creative.** I did not measure creativity. Kuzey is one example, not a pattern. However, my honest opinion is that a GPU name-drop will not make Claude more creative.
- **That the agents did something wrong.** Planning more for a stronger machine can be sensible.
- **That it holds for other models or engines.** One model (Claude Opus 5.6, medium effort), one tool (Claude Code), one library (Three.js), 20 briefs, 15 of them proposed by the model itself.
- **How heavy the planned scenes really are.** The numbers in the plans are the agents' own estimates.
- **That hardware is the largest influence.** When agents knew nothing about their hardware, encouragement moved plans at least as far.

Earlier work already shows that stated resources change what models plan or code. What this study adds is narrow: only the described GPU varies, with neutral and irrelevant controls, in open-ended visual work. In my search I did not find this combination before. [Related work](docs/LITERATURE.md).

## Check or repeat it

Checking the numbers needs only [Node.js](https://nodejs.org) 22 or newer, and no account:

```
node analysis/analyze.mjs data/plans.json   # preregistered tests
node analysis/followup-analyze.mjs          # follow-up
node analysis/report.mjs                    # medians and main figure
```

Repeating the experiment needs Claude Code. The main study cost about 62 US dollars at list price and the follow-up about 13. `--dry` prints the prompts without running anything:

```
node analysis/run.mjs --dry
```

`run.mjs` skips plans that already exist. For a new collection, move `data/runs` away first. [How to replicate](CONTRIBUTING.md#repeat-the-study).

## Where to find things

| | |
|---|---|
| Protocol, all changes to it, preregistration text | [PROTOCOL.md](docs/PROTOCOL.md), [OSF.md](docs/OSF.md) |
| Prompts and briefs, word for word | [PROMPTS.md](docs/PROMPTS.md), [BRIEFS.md](docs/BRIEFS.md), [Turkish originals](docs/ORIGINAL_BRIEFS.md) |
| Every plan as a readable page | [archive/INDEX.md](archive/INDEX.md) |
| Raw records | [data/](data/README.md), [pilot/](pilot/README.md) |
| Analysis scripts | [analysis/](analysis) |
| Demonstration code and measurements | [demo/](demo/README.md), [DEMO.md](docs/DEMO.md), [DEMO_RESULTS.md](docs/DEMO_RESULTS.md) |

The study was preregistered on OSF on 24 December 2026, before the main data were collected (osf.io/qnuw4, currently under embargo). It was planned larger; the [protocol](docs/PROTOCOL.md) lists what was left out and when that was decided.

## Open questions, open invitation

This is an independent project by one person with a limited budget. It is a starting point, not a verdict. These are the questions I am most curious about:

1. **Does it happen in Blender?** Take an agent that knows its Blender scene will render on a GTX 1080, and one that knows it will render on an RTX 5090. How different are the two films? In Blender the agent also picks samples, light bounces and denoising, so the gap could be even bigger. Or not.
2. **Is it a step or a slope?** Intel UHD and RTX 5090 are the two extremes. What happens with a GTX 1080, an RTX 3060 or an RTX 4070 in between?
3. **Do other models do it too?** Other Claude models, Codex, Gemini.
4. **Can people see it?** Show the videos without labels and let them choose.
5. **Does the agent tell you?** When it plans smaller because of your hardware, does it say so?
6. **Does it use the GPU you have?** An agent can know about a GPU and still render on the processor.
7. **What if you combine everything?** Real hardware information, references, iterations and a clear request for ambition.

Pick one, or bring your own:

- **[All open questions, and what each one needs](FUTURE_WORK.md)**
- **[How to contribute](CONTRIBUTING.md)**: from ten minutes of rating to a full replication
- Think I got it wrong? Please open an issue. That helps most.

Claude, the model under test, also helped to design the study, write the code and draft the texts. That is one more reason to check it independently.

## Licence

Code: [MIT](LICENSE). Data, texts, figures and videos: [CC BY 4.0](LICENSE-CC-BY-4.0), please credit "Sylenus, Compute Belief". The Lato fonts in `demo/fonts/` have their [own licence](demo/fonts/OFL.txt).
