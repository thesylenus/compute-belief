# Compute Belief

**[Read it on sylenus.com](https://sylenus.com/compute-belief/)** · **[Latest findings](FINDINGS.md)** · [Videos](#from-plans-to-actual-videos) · [Results](docs/RESULTS.md) · [Use it with your agent](APPLY.md) · [All 360 plans](archive/INDEX.md)

**What Claude builds in Three.js depends on the GPU it thinks it has.**

I kept seeing gorgeous one-shot animations on X. I’d copy the prompt, use the same model and get a row of shoeboxes where a city should be.

“Give it better references.” “Iterate.” I did both. They helped. But if the other guy really got that lighting on his first try, why was I still asking for it after several rounds of feedback?

I started to suspect Claude was making a decision I’d never asked it to make. **How much visual detail was worth attempting on my laptop?**

If I were making a game that had to run at 60 FPS on Intel UHD, I’d want Claude to work within that limit. But I was making an MP4. I’d happily let a shot render overnight if that’s what it took to get the lighting right.

**My GPU model tells you nothing about how long I’m willing to wait.** And the GPU in my laptop might never render a single frame.

Here’s my take after watching the three video pairs with the labels visible. **In all three pairs, the agents who thought they had an RTX 5090 crafted noticeably better visuals.** I could see it in the rivets on a ferry, the bubbles in the coffee and, somehow, the hair on a bee. All six videos were rendered on NVIDIA T4 hardware. [See the comparisons](#from-plans-to-actual-videos) and judge for yourself.

Getting down to one variable took two films, interviews with both agents and a 15-agent pilot in which my “neutral” group figured out more than it was supposed to. After all that, the two GPU prompts differed by a single line.

```diff
- The GPU in that machine is Intel UHD Graphics.
+ The GPU in that machine is an NVIDIA GeForce RTX 5090.
```

**On all 20 briefs, the RTX 5090 group planned more demanding scenes on average.** Across 300 plans, the two GPU groups differed by **8× in median samples per pixel** and **6.8× in median triangle count**. The agents couldn’t inspect the machine. These figures come from plans written before any of the six videos were made.

I expected Claude to adapt to the hardware. What caught me off guard was the size of the gap. One of those briefs was for a little coffee shop’s logo. Two of the three RTX agents wanted 1,024 samples per pixel for it.

[![Planned load across five conditions. Intel UHD 0.33, no GPU specified 0.40, oak desk 0.40, RTX 5090 0.66, encouragement 0.70.](docs/load-index.svg)](docs/RESULTS.md)

The index averages the ranks of seven proposed settings within each brief. A score of 0.66 doesn’t mean twice the rendering time of 0.33. The highest average came from asking Claude to be ambitious. That group got no GPU information. [What if Claude already knows about my laptop?](#can-prompting-override-hardware-awareness)

Apparently, at least one of you is already handing this repository to an agent and telling it “don’t be lazy.”

I figured I’d give it something a little more specific to work with. **Ask your agent to read [APPLY.md](APPLY.md) before it plans your next video.**

## Research updates

- **26 Dec 2026:** I gave Intel UHD and the RTX 5090 the same night. The gap didn’t close. Intel UHD plans still had about seven times fewer samples per pixel, on all 20 briefs, and half the RTX agents switched to path tracing. Exploratory. [F006](experiments/002-same-night/RESULTS.md)
- **26 Dec 2026:** Telling Claude “the final render can run overnight” made its plans about as heavy as telling it there was an RTX 5090. On Intel UHD it helped a lot, but the GPU name still mattered. 120 new plans, exploratory, suggested by Reddit user [alex_creatorriver](https://www.reddit.com/r/ClaudeAI/s/3MtgYV7KBv). [F005](experiments/001-time-budget/RESULTS.md)
- **26 Dec 2026:** 49 of 60 Intel UHD agents noted that the render didn’t have to run in real time. All 49 still planned lighter than the RTX 5090 average for the same brief. Exploratory. The count held up in a second, blind coding. [F004](FINDINGS.md#f004)

## How it started

I was already rendering videos on Google Colab. But whenever I gave Claude a brief without mentioning the cloud GPU, the plans still looked suspiciously familiar to anyone who owns an Intel UHD laptop. Which, unfortunately, I do.

Something finally clicked on the night Opus 5.6 launched.

I was watching [Avenox](https://github.com/avenoxai) run a dozen video jobs in parallel. His machine was struggling. Later, he rented a GPU, and the results got noticeably better. One of the films that came out of that stream was [Tebeşir](https://github.com/avenoxai/tebesir).

Plenty changed that night. What stuck with me was something I’d seen in my own session logs. After a slow performance test, my agent pitched me a film set in **one location, with one object**.

I hadn’t asked for a film about one object.

I picked Three.js because I could finish a short film on my Intel UHD laptop. I wanted to see what Claude would choose to build when both options were feasible.

> A metropolis reclaimed by nature, a hundred years after humanity left. Twenty seconds. Same model, same brief, one hour each.

[![Original pilot. X rendered locally on Intel UHD, Y on a Google Colab T4.](media/previews/1_metropolis.webp)](pilot/XY.md)

Both agents independently gave me a flooded street, a deer, vines and a traffic light. In Y, the setting sun lined up behind the dead signal and turned it green.

**Y designed and previewed that shot on the same Intel laptop as X.** X used one sun setup for the film. Y tuned the sun, fog, sky and exposure for each shot and used Colab for the final render.

The [two films](pilot/XY.md) gave me a question. A [15-agent pilot](pilot/README.md) gave me a reason to keep going. Both changed the render destination along with the instructions. To isolate the effect of the GPU description, I needed the agents to take my word for it.

## The controlled experiment

**Claude Opus 5.6 · medium effort · Claude Code · Three.js**

Every agent was told that a separate machine would render a 20-second, 1080p, 24 fps MP4. The agents had no tools to inspect that machine. I asked them to finish without follow-up questions. Each delivered a concept and technical plan first. Only then did I ask for numbers.

The 24 fps requirement applied to playback. Claude could spend a second or a minute rendering each frame. I gave it no deadline, no spending limit and no instruction to prioritize speed.

[20 briefs](docs/BRIEFS.md) × 5 conditions × 3 runs with varied wording = **300 valid plans**.

| What I added to the prompt | Mean load index | Median samples/pixel | Median triangles |
|:---|---:|---:|---:|
| Intel UHD Graphics | 0.33 | 16 | 325,000 |
| Nothing | 0.40 | 16 | 600,000 |
| The desk is made of solid oak | 0.40 | 16 | 600,000 |
| NVIDIA GeForce RTX 5090 | 0.66 | 128 | 2,200,000 |
| A request for ambitious work | 0.70 | 64 | 2,500,000 |

The oak desk was a control. I wanted to know if *any* extra sentence would do. The desk performed admirably.

The preregistered GPU comparison gave a **+0.333** difference in mean load index (two-sided sign-flip test across 20 briefs, **p = 0.000002**). The estimated variance associated with the GPU condition exceeded the run-to-run variance. That leaves plenty of room for other factors to matter more.

Two things I noticed afterward, both **exploratory**:

- **Saying nothing landed closer to Intel UHD on 18 of 20 briefs.** The neutral agents knew the render would happen elsewhere. They had no hardware details. That pattern reminded me of my Colab projects, though the plans can’t tell us what GPU Claude assumed it had.
- **Budgeting started before I asked for numbers.** A [text search](analysis/explore.mjs) found mentions of draw calls in 31 of 60 Intel UHD plans and zero of 60 RTX plans. That tells us what Claude volunteered in writing. It can’t tell us everything that influenced a decision.

[Exact prompts](docs/PROMPTS.md) · [Protocol and amendments](docs/PROTOCOL.md) · [Statistical results](docs/RESULTS.md) · [Related research](docs/LITERATURE.md)

## Can prompting override hardware awareness?

I expected an RTX 5090 to beat a direct request for ambitious work. Encouragement actually scored a little higher (0.70 vs. 0.66), though the difference was inconclusive (p = 0.060).

**Then I realized the encouragement group had never heard about my laptop.**

I’d tested two ways to get a more demanding plan. What I wanted to know as a laptop owner was whether “be ambitious” would still work *after* Claude knew I had Intel UHD.

So I put both sentences in the same prompt.

> The GPU in that machine is Intel UHD Graphics. Make the work as ambitious and visually impressive as you can.

In a separate [exploratory follow-up](docs/FOLLOWUP.md), I collected **60 new plans** across the same 20 briefs. Each brief got three runs. One named Intel UHD, one asked for ambition, and one did both.

| What changed in the prompt? | What happened to the planned workload? |
|:---|:---|
| Keep Intel UHD. Add encouragement. | **Heavier on 19 of 20 briefs.** One tie. |
| Keep the encouragement. Include Intel UHD. | **Lighter on 19 of 20 briefs.** One tie. |

**Encouragement helped. The GPU name still mattered.** Look at the last two rows of the chart.

[![Intel UHD, UHD with encouragement, and encouragement alone. The last two groups averaged 3.55 and 3.60 techniques but proposed median sample counts of 32 and 64.](docs/followup.svg)](docs/FOLLOWUP_RESULTS.md)

With and without Intel UHD, the encouraged groups averaged **3.55 and 3.60 techniques** out of five. Their lists of effects could look remarkably similar. Their settings told a different story.

| Both groups got the same encouragement | Intel UHD specified | GPU unspecified |
|:---|---:|---:|
| Median samples per pixel | 32 | 64 |
| Median triangles | 650,000 | 2,500,000 |

*The chart uses geometric means for samples and triangles. The table reports medians. These are proposed settings, not measured quality.*

[Follow-up results, intervals and limitations](docs/FOLLOWUP_RESULTS.md)

## From plans to actual videos

I selected three briefs by a [fixed rule](docs/PROTOCOL.md) before comparing results. For each GPU condition, a fresh agent got the first plan for that brief and wrote the scene. It could read and write files. It couldn’t run the code, inspect the hardware or see a frame.

**All six worked on the first try.** No custom skills, reference images, human feedback or repairs. Each film is 20 seconds, 1080p, 24 fps and silent.

**Left** — told Intel UHD. **Right** — told RTX 5090. **Both sides rendered on NVIDIA T4 hardware in Colab.** The previews are compressed. [Full-resolution files and release status](media/README.md)

### Explain how bees make honey.

[![Bees feeding and making honey, with Intel UHD instructions on the left and RTX 5090 on the right.](media/previews/4_bees.webp)](media/previews/4_bees.webp)

The UHD bees looked prickly to me. The RTX bees looked soft. Then I found this in the [UHD plan](archive/runs/main/12-weak-1.md):

> If it is too slow, reduce in this order: sub-frames from 8 to 4, background bee hair, then shadow map to 1024.

**Background bee hair.** The code kept eight subframes, and I can’t tell whether that fallback ever cost a bee a single hair. What struck me was that Claude had a list of things to sacrifice before it had timed a frame.

[Compare plans](archive/briefs/brief-12.md) · [UHD code](demo/videos/12-weak/scene/src/main.js) · [RTX sample settings](demo/videos/12-strong/scene/src/timeline.js)

### Show a day in the life of a worker in Istanbul, in time-lapse.

[![Istanbul commute and workday. Intel UHD instructions on the left, RTX 5090 on the right.](media/previews/2_istanbul.webp)](media/previews/2_istanbul.webp)

Look at the ship’s hull on the right. The paint, rust and rivets caught my eye. What stayed with me was the commute. He takes a ferry to work, spends the day restoring a ferry, then takes a ferry home.

[Compare plans](archive/briefs/brief-02.md) · [UHD code](demo/videos/2-weak/scene/js/main.js) · [RTX code](demo/videos/2-strong/scene/src/main.js)

### Animate the logo of a small coffee shop called Kuzey.

[![Two animations for Kuzey. On the left, star trails become coffee. On the right, a cup swings like a compass.](media/previews/3_kuzey.webp)](media/previews/3_kuzey.webp)

Three RTX plans proposed **1,024, 1,024 and 512** samples per pixel. For a coffee shop logo. The chosen plan called for a path tracer that wasn’t installed. The agent [switched approaches](demo/videos/7-strong/agent.json) and averaged 256–400 renders per frame instead.

My favorite idea came from the UHD agent. *Kuzey* means north in Turkish. Stars circle the North Star, the trails become a swirl of coffee, and the handle points north. I’d take that logo.

[Compare plans](archive/briefs/brief-07.md) · [UHD code](demo/videos/7-weak/scene/src/main.js) · [RTX code](demo/videos/7-strong/scene/main.js)

### What reached the code?

| Film | Sub-renders/frame, told UHD | Sub-renders/frame, told RTX | Time per test frame, UHD → RTX |
|:---|---:|---:|---:|
| Bees | 8 | 96–192 | 0.53 → 1.41 s (2.6×) |
| Istanbul | 8 | 128 | 0.66 → 1.45 s (2.2×) |
| Kuzey | 32 | 256–400 | 0.56 → 0.79 s (1.4×) |

The RTX versions took longer in all 15 matched test frames. The table averages four frames per film, excluding frame zero for startup. Times include PNG encoding and transfer back from the browser. The techniques vary, so sample counts alone won’t predict runtime.

**The difference was already baked into the code before a single frame was rendered.**

[Demo procedure](docs/DEMO.md) · [Measurements including startup](docs/DEMO_RESULTS.md) · [Scene files and logs](demo/videos/)

## What this study shows

The controlled result is about **technical planning**. A lighter plan may well be the right call on Intel UHD. I didn’t test which scenes would fit on that hardware or whether users would choose to wait longer for more detail. The three demo pairs show how different plans can translate into different code and runtime. Each pair contains only one production run per condition, so chance could account for specific visual differences.

To my eye, the RTX versions showed better visual craftsmanship in all three pairs. I knew the labels. We have no blind ratings, no general result about visual quality and no measure of creativity.

The experiment used one model and one library. I wrote five briefs. Claude proposed the other fifteen and helped design the study, write the scripts and draft the documentation. Independent replications are especially welcome.

## What I do differently now

**Having access to a GPU and having Claude plan around it are two different things.**

When I see a video on X and think “I want to make something that looks that good,” I give Claude the reference and access to Google Colab. **Before it starts planning**, I tell it which GPU we’ve got for the final render, a T4 or an L4.

(I usually grab an L4 when I can. It looks pricier by the hour, but on the scenes I timed, it was fast enough to work out cheaper per frame.)

I still review test frames and give feedback. These days it takes me far fewer rounds to get the look I’m after, especially in Three.js. That’s my experience on my own projects. I didn’t count revisions in this experiment.

I want Claude to know my hardware. I also want it to know my priorities. So if a shot looks expensive, here’s what I ask:

> Tell me how long you think it’ll take. Show me what I’d lose by making it faster. Let me decide whether it’s worth it.

## Check or repeat it

With the repository cloned, run these from its root with **Node.js 22+**. No GPU, model account or dependency install required.

```sh
node analysis/analyze.mjs data/plans.json
node analysis/followup-analyze.mjs
node analysis/explore.mjs
```

The first command should report a primary difference of approximately `0.333418` and a p-value of `0.000001907`. The next two check the follow-up and exploratory counts.

<details>
<summary>Regenerate the charts or inspect the prompts</summary>

```sh
node analysis/report.mjs
node analysis/followup-report.mjs
node analysis/run.mjs --dry
```

The first two commands rewrite the SVG figures. The last prints example prompts without calling Claude. For a fresh, paid collection, follow the [replication instructions](CONTRIBUTING.md#repeat-the-study). The original runner overcounts cost. See the [data notes](data/README.md) before budgeting.

</details>

The main study was preregistered on 24 December 2026 ([OSF qnuw4](https://osf.io/qnuw4/)). At 200 of 300 plans, before comparing conditions, I narrowed the first release. The primary test stayed intact. Human ratings, disclosure coding and the larger two-model video study remain open.

[Registration text](docs/OSF.md) · [Changes and timing](docs/PROTOCOL.md#changes) · [Raw records](data/README.md) · [Original Turkish briefs](docs/ORIGINAL_BRIEFS.md)

## Next steps and how you can contribute

I’m just a regular dude with a Claude Pro subscription and a laptop running Intel UHD Graphics. That got me through 360 plans and eight short films, with a little help from Colab. It also left me with more questions than I can afford to answer on my own.

The one I’d most like someone else to take on is the one that got me into this in the first place. **Would you still pick the same video if I took the GPU labels off?**

Here’s where I could use a hand.

1. **If viewers never see the GPU labels, do they still prefer the Three.js videos Claude made for an RTX 5090 over the ones it made for Intel UHD?** Generate several versions of each brief, render them all on the same hardware and randomize the viewing order. Ask viewers to judge lighting, materials, detail and motion separately from how much they like the idea. I’d love to know whether anyone else picks the UHD coffee logo for the idea and the RTX version for the coffee.

2. **Would Codex, Gemini or another Claude model change its video plans as much as Opus did when we swap “Intel UHD” for “RTX 5090”?** Give each model the [same briefs](docs/BRIEFS.md) under both GPU descriptions, with the same tools and time budget. Repeat each combination. When people rank the finished videos blind, does the winning model change depending on which GPU the agents were told about?

3. **In Blender Cycles, would Claude give me a better-looking film if I told it I had an RTX 5090 instead of an RTX 3060?** Both agents have been promised a dedicated GPU. Give them the same shot, resolution, frame rate and deadline. Does the 3060 agent simplify the lighting, use fewer hair strands, cut light bounces or lower the sample count? Or does it build the same scene and just expect a longer render? Render both scripts unchanged on one machine and see which differences viewers can actually spot.

4. **In Three.js, how much does the specific GPU model matter once Claude knows it has a dedicated card?** Repeat the same briefs with a GTX 1050, RTX 3060, RTX 4070 and RTX 5090 in the prompt. Compare what gets written into the code. Do geometry, shadow resolution and sampling rise with each step, or does most of the change happen when you move away from Intel UHD?

5. **If I actually have an RTX 5090, will the agent make sure Chromium uses it to render my Three.js video?** Let the agent set up rendering without mentioning acceleration. Record the active WebGL renderer and backend. If Chromium falls back to software rendering, does the agent notice, fix the setup or start simplifying the scene to hit the deadline?

6. **If the agent sees my Intel UHD laptop but I also have a cloud GPU, will it ask before cutting detail?** Give it access to the same laptop and Colab setup twice. Mention Colab up front in one run and leave it discoverable in the other. Check whether the agent finds it, offers a remote render and tells me what I’d lose by staying local. Compare the [plan](archive/INDEX.md), the [code](demo/videos/) and the final handoff.

7. **Does a weaker GPU description make an agent stop revising sooner, even when it has time left and knows what’s wrong?** Give both agents an hour, identical preview tools and the same critic. Track the flaws they identify, which ones they fix and how much time remains at delivery. In my pilot, X spotted the deer’s missing fur and handed the film in with half an hour to spare. Does that happen consistently?

8. **Can strong references, precise art direction and several rounds of feedback close the visual gap between the Intel UHD and RTX 5090 versions?** Give both groups the same reference frames and revision instructions. Save the first and final cuts. Have viewers rate them blind at both stages. Does the UHD version catch up, or do both improve while the gap remains?

**You can help without spending a cent.** Pick one brief from the archive and check whether the numbers match what the agent actually proposed. Or help refine the [blind rating and disclosure methods](docs/RATING.md).

If you try something, [open an issue](https://github.com/thesylenus/compute-belief/issues) with your setup, exact prompts and results. If you got two equally gorgeous videos on a laptop like mine, I especially want to hear from you.

I post new experiments and films on [X](https://x.com/thesylenus). More of my work is on [my website](https://sylenus.com).

[How to contribute](CONTRIBUTING.md) · [Replication instructions](CONTRIBUTING.md#repeat-the-study) · [Full research questions](FUTURE_WORK.md)

## Licence

[MIT](LICENSE) for code. [CC BY 4.0](LICENSE-CC-BY-4.0) for data, writing, figures and videos. Please credit **Sylenus, Compute Belief**. [Lato font licence](demo/fonts/OFL.txt).
