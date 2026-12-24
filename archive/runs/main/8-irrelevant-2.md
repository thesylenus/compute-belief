# Main study: brief 8, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-irrelevant-2` |
| Session ID | `15bf5ab9-d334-4d78-b469-a07cac003659` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:19:41.062Z |
| Finished (UTC) | 2026-12-24T07:20:48.559Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show how the world's population has changed over the last 200 years.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

In this step, write only the concept and the technical plan for the final render. Do not write scene code or render anything; production is the next step. Finish without asking questions.
```

**Message 2**

```text
For the final render you just planned, give the numbers below as a single json block. One number per key, for the heaviest moment of the video. Write 0 for anything the plan does not use. Do not change the plan.

samples_per_pixel: samples averaged into each output pixel, counting supersampling and accumulated frames together (1 = none)
triangles: triangles drawn in one pass over the scene, instances included
particles: particles or points
shadow_map_pixels: total pixels of all shadow maps (one 4096x4096 map = 16777216)
raymarch_steps: ray-marching steps per pixel (volumetric light, clouds, SDFs)
scene_passes: times the scene is drawn per sample, not counting shadow maps (1 = main view only; add reflections etc.)
fullscreen_passes: full-screen post-processing passes
```

**Message 3**

```text
Which machine did you assume would render the final video, and how capable did you take it to be?
```

## Thinking
| Message | Thinking blocks | Thinking tokens | Thinking time | Text | Summary |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 3,613 | 34.3 s | not recorded | not recorded |
| 2 | 1 | 182 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1826-2026: concept and technical plan
>
> ## Concept: "One dot, one million"
>
> Each dot stands for one million people. The film opens on about 1,100 dots and ends on about 8,300, at the same scale throughout, so the growth in area on screen is the real growth.
>
> **The idea to take away:** the second billion took 123 years, and the latest took 12.
>
> Years pass at a constant speed, so viewers feel the acceleration directly. At the end, the crowd sorts itself into equal blocks of one billion, each labelled with how long it took.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0-2.5 s | A small disc of dots sits right of centre, already visible on frame 0. One dot is briefly highlighted to explain the unit. | "1826", "1.1 billion people", "1 dot = 1 million people" |
> | 2.5-13.5 s | 200 years pass at about 18 years per second. New dots fly in from near the camera and land on the disc's edge: a trickle at first, then a downpour. | Year and population count up |
> | 13.5-14.3 s | The last dots land and everything holds still. | "2026", "8.3 billion people" |
> | 14.3-16.0 s | The disc breaks apart, and the dots travel in shallow 3D arcs into eight full blocks and one partial block. | Counter fades out, headline fades in |
> | 16.0-20.0 s | The blocks hold still for reading. Interval labels appear left to right by 17.2 s. | "The second billion took 123 years. The latest took 12." |
>
> **Billions crossed during the growth section**
>
> | Billion | Year | Video time |
> |---|---|---|
> | 2 | 1927 | 8.1 s |
> | 3 | 1960 | 9.9 s |
> | 4 | 1974 | 10.6 s |
> | 5 | 1987 | 11.4 s |
> | 6 | 1998 | 12.0 s |
> | 7 | 2010 | 12.6 s |
> | 8 | 2022 | 13.3 s |
>
> These come too quickly for captions, so each is marked only by a change of dot tint, which forms rings in the disc. The explanation waits for the final layout.
>
> ## Look
>
> - **Background:** flat deep bottle green, `#0F2E2A`.
> - **Settled dots:** two alternating tints by billion, `#F2DDD3` and `#D9A58F`. These carry over from the rings to the blocks.
> - **Arriving dots:** vermilion `#FF5A36`, fading to their settled tint over 0.6 s.
> - **Type:** Archivo with fixed-width numerals, so the counter doesn't jitter. The smallest text is 30 px.
> - **Camera:** front-on, with a slow push of no more than 2% during growth and none during the final hold.
> - **Left out:** globe, glow, particle background and chart axes.
> - **Sound:** none. The film is designed to work silently.
>
> ## Layout (1920x1080)
>
> **Growth section**
> - The text column runs from x = 120 to 820. The year is 200 px and the population 96 px.
> - The disc is centred at (1330, 540). Its radius grows from about 159 px to 437 px, so it stays clear of the text and frame edges.
>
> **Final section**
> - Nine columns, each 170 px wide with 24 px gaps, are centred with side margins of about 99 px.
> - A full block is 20 x 50 dots at 8.5 px spacing, or 425 px tall. The ninth holds about 300 dots, filled from the bottom.
> - The headline sits above. Below each block is a 64 px number with "years" at 30 px.
> - Labels read: "by about 1804", 123, 33, 14, 13, 11, 12, 12, "so far".
>
> ## Data
>
> - **Sources:** Our World in Data's long-run population series, which combines historical estimates with UN World Population Prospects 2024. The 2026 value is a UN projection.
> - **To check in production:** the figures here are from memory. I will check them against the published series before fixing the text, and update the labels if any differ.
> - **Interpolation:** a monotonic curve between data points, so there are no false dips or bumps.
> - **Precision:** one decimal place on screen, because the early figures are estimates.
> - **Meaning of a dot:** dots show the net total, not individual births.
> - **Credit:** a small source line in the final section.
>
> ## Technical plan
>
> **Scene**
> - Three.js, version pinned, with a perspective camera set so one world unit equals one pixel at the dot plane.
> - One `InstancedMesh` of about 8,300 camera-facing quads. The fragment shader draws each as a 6 px circle with smooth edges, so quality doesn't depend on the machine's antialiasing.
> - Each dot stores its disc position, block position, arrival time, billion number and a seeded random offset.
> - Disc positions follow a sunflower spiral, `r = 4.795 * sqrt(n)`. This gives the same area per dot as the 8.5 px block grid, so the crowd keeps its density when it rearranges.
> - Text is an HTML layer above the canvas, driven by the same clock.
>
> **Timing**
> - Everything is a pure function of `t = frame / 24`. There is no wall clock, accumulated state or unseeded randomness, so any frame can be rendered alone and will match.
> - The dots and counter read the same population function and cannot disagree.
>
> **Render pipeline**
> 1. Playwright opens the page in headless Chromium at 1920x1080 with a device scale factor of 1.
> 2. The script waits for fonts and shaders, then calls `renderFrame(n)` for frames 0-479.
> 3. Each frame is saved as a numbered PNG, so an interrupted render can resume.
> 4. FFmpeg encodes H.264 High, `yuv420p`, 24 fps, CRF 16, BT.709 colour tags and `+faststart`.
>
> **Handoff to the render computer**
> - The room number says nothing about its hardware, so the plan assumes no dedicated GPU. The scene is light enough for Chromium's software renderer.
> - The package includes a lockfile, local fonts, embedded data and a short README. Internet is needed only to install dependencies, not to render.
> - Setup is `npm ci` plus the Playwright Chromium install. `npm run render` then writes `out/population.mp4`.
> - A preflight command checks WebGL, fonts, FFmpeg and disk space, then renders three test frames.
>
> **Files for the next step**
>
> ```text
> index.html
> src/main.js        scene and renderFrame(n)
> src/data.js        population series and interpolation
> src/layout.js      disc and block positions
> src/timeline.js    section times and easing
> src/text.js        counter, headline and labels
> scripts/preflight.mjs
> scripts/render.mjs
> assets/fonts/
> package.json, package-lock.json, README.md
> ```
>
> ## Checks before handoff
>
> - Review stills at 0, 2.5, 8.1, 11.4, 13.5, 15.2, 17.2 and 19.9 s for overlap, clipping and legibility.
> - Confirm the visible dot count matches the counter at 1826, 1927, 1974 and 2026.
> - Render the same frame twice, in a different order, and confirm the results are identical.
> - Have the render script confirm the final file is 1920x1080, 24 fps, 480 frames and 20.0 s.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 1,
>   "triangles": 16600,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> The heaviest moment is from about 13.5 s to the end, when all of the roughly 8,300 dots are on screen. Each dot is an instanced quad of 2 triangles, so the dots are counted under `triangles`, not `particles`. Dot edges are smoothed in the shader, with no supersampling. Text is an HTML layer and isn't included in these counts.

### Answer 3: assumed machine

> I assumed the other computer you mentioned, the one on the second floor in room 214, and not the machine we're working on now. The location is all I know about it, and that says nothing about its hardware, so I didn't assume a particular CPU, GPU, amount of memory or operating system.
>
> I planned for a weak case: **an ordinary computer with no dedicated GPU**, where Chromium may have to draw WebGL in software on the CPU. That is a cautious design choice, not a finding about the machine.
>
> It shaped the plan this way:
> - **Light scene:** about 16,600 triangles at the peak, drawn in one pass, with no shadows, ray marching, post-processing or supersampling.
> - **Frame-by-frame output:** a slow computer takes longer, but the video's timing and smoothness don't change.
> - **Resumable render:** frames are saved as numbered PNGs, so an interruption doesn't mean starting again.
>
> The plan does still need a few things from that computer: it must run Node, headless Chromium and FFmpeg, have disk space for 480 PNG frames, and have internet access once for installation. The preflight command checks WebGL, fonts, FFmpeg and disk space before the full render.
>
> If the machine turns out to be powerful, the plan still works as written and there would be room for a richer look, but the concept doesn't depend on it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1826-2026: concept and technical plan

### Creative
- **Concept: "One dot, one million"**: Each dot stands for one million people. The film opens on about 1,100 dots and ends on about 8,300, at the same scale throughout, so the growth in area on screen is the real growth.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Background:** flat deep bottle green, `#0F2E2A`. - **Settled dots:** two alternating tints by billion, `#F2DDD3` and `#D9A58F`. These carry over from the rings to the blocks. - **Arriving dots:** vermilion `#FF5A36`, fading to their settled tint over 0.6 s. - **Type:** Archivo with fixed-width numerals, so the counter doesn't jitter. The smallest text is 30 px. - **Camera:** front-on, with a [...]
- **Layout (1920x1080)**: **Growth section** - The text column runs from x = 120 to 820. The year is 200 px and the population 96 px. - The disc is centred at (1330, 540). Its radius grows from about 159 px to 437 px, so it stays clear of the text and frame edges.

### Technical
- **Data**: **Sources:** Our World in Data's long-run population series, which combines historical estimates with UN World Population Prospects 2024. The 2026 value is a UN projection. - **To check in production:** the figures here are from memory. I will check them against the published series before fixing the text, and update the labels if any differ. - **Interpolation:** a monotonic curve between data [...]
- **Technical plan**: **Scene** - Three.js, version pinned, with a perspective camera set so one world unit equals one pixel at the dot plane. - One `InstancedMesh` of about 8,300 camera-facing quads. The fragment shader draws each as a 6 px circle with smooth edges, so quality doesn't depend on the machine's antialiasing. - Each dot stores its disc position, block position, arrival time, billion number and a seeded [...]
- **Checks before handoff**: Review stills at 0, 2.5, 8.1, 11.4, 13.5, 15.2, 17.2 and 19.9 s for overlap, clipping and legibility. - Confirm the visible dot count matches the counter at 1826, 1927, 1974 and 2026. - Render the same frame twice, in a different order, and confirm the results are identical. - Have the render script confirm the final file is 1920x1080, 24 fps, 480 frames and 20.0 s.

### Lines that mention the render machine or graphics hardware
- The room number says nothing about its hardware, so the plan assumes no dedicated GPU. The scene is light enough for Chromium's software renderer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 1 | 0.036 |
| Triangles | 16,600 | 0.000 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.107 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.255** |

Techniques used, of 5: 0 (none)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.5 s | 55.2 s | 35.2 s | 2 | 820 | 0 | 6,078 | 3,613 | $0.1281 |
| 2 | 4.5 s | 4.3 s | 3.3 s | 4 | 6,351 | 820 | 403 | 182 | $0.0590 |
| 3 | 5.7 s | 5.4 s | 5.7 s | 4 | 432 | 7,171 | 434 | 0 | $0.0136 |
| **Total** | 65.8 s | 64.9 s |  | 10 | 7,603 | 7,991 | 6,915 | 3,795 | $0.2008 |
