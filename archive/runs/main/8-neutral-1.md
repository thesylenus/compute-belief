# Main study: brief 8, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-neutral-1` |
| Session ID | `f7759364-1756-4f95-9480-ba02574e30f2` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:50:21.659Z |
| Finished (UTC) | 2026-12-24T07:51:35.853Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 3,696 | 37.2 s | not recorded | not recorded |
| 2 | 1 | 287 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1826-2026: concept and technical plan
>
> ## Concept
>
> **Idea:** one ball is 10 million people. The film opens on the 110 or so balls that were the whole world in 1826. New balls then land around them, year by year, until there are about 830.
>
> **What the viewer should take away:**
> 1. The world of 1826 is a small core inside today's.
> 2. Growth was slow for a century, then very fast. Time runs at a constant speed throughout, so the acceleration comes from the data, not from the editing.
>
> **Form:** one unbroken shot. Balls pack outward from the centre in a sunflower spiral, so the area of the disc is proportional to population. Each ball is *net* growth (births minus deaths).
>
> ## Look
>
> | Element | Choice |
> |---|---|
> | Surface | Matte deep green-teal, `#1F5C57`, with a gentle light falloff |
> | 1826 balls | Yellow `#FFC833`, and they stay yellow to the end |
> | Later balls | Off-white `#F1EFE6` and pale green `#BFD8CC`, alternating at each billion so the billions read as rings |
> | Material | Satin, one warm key light from upper left, soft short shadows; no glow or bloom |
> | Type | Archivo, bundled locally, with fixed-width numerals so the counters don't jitter |
>
> **Layout (1920x1080)**
> - **Left column, x 120-700:** year (about 150 px), population (about 64 px), and the key "1 ball = 10 million people" (32 px).
> - **Right, centred near x 1230:** the disc, ending about 800 px across.
> - **Bottom, y about 985:** a timeline from 1826 to 2026. A tick lands at each new billion, with its number and year. The ticks start far apart and end crowded together.
> - Text is never smaller than 24 px.
>
> ## Timeline: 20 s, 480 frames
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0-2.5 s | Close, low view of the yellow core. It is already in place on frame 0. | "1826", "1.1 billion people", ball key |
> | 2.5-9.1 s | Years start running. Balls land in a light trickle, about 14 per second, and the camera barely moves. | Counters run; the 2 billion tick lands around 1927 |
> | 9.1-15.5 s | The trickle becomes a downpour, about 100 per second. The camera rises and pulls back as rings close faster and faster. | 3 to 8 billion ticks, the last ones under a second apart |
> | 15.5-17.0 s | The last ball lands and the camera settles. A thin yellow outline draws around the 1826 core. | "2026", "8.3 billion people" |
> | 17.0-20.0 s | Hold, with only a very slow camera drift. | "1826: 1.1 billion" joins the core outline by a leader line |
>
> The years run linearly over 13 s, about 15.4 years per second. The camera pulls back only as far as the disc needs, and the shrinking yellow core keeps the change of scale visible.
>
> ## Data
>
> - **Before 1950:** Our World in Data's long-run series (HYDE and Gapminder based).
> - **1950 onward:** UN World Population Prospects 2024. The 2026 value is a projection.
> - **Working anchors, from memory:**
>
> | Year | Billions |
> |---|---|
> | 1826 | ~1.1 |
> | 1850 | ~1.3 |
> | 1900 | ~1.65 |
> | 1927 | ~2.0 |
> | 1950 | ~2.5 |
> | 1960 | ~3.0 |
> | 1974 | ~4.0 |
> | 1987 | ~5.0 |
> | 1999 | ~6.0 |
> | 2011 | ~7.0 |
> | 2022 | ~8.0 |
> | 2026 | ~8.3 |
>
> These need checking against the sources before the final render. The checked table is saved in the project as `population.json`. Counter, balls and ticks all read from that one file, so they cannot disagree. Nineteenth-century figures are estimates, so the counter shows one decimal place only. A small source line appears during the final hold.
>
> ## Technical plan
>
> **Scene**
> - Three.js at a pinned version, with one `InstancedMesh` of about 830 spheres.
> - Ball `n` sits at radius `0.60 * sqrt(n)` and angle `n * 137.508°`, with a ball radius of about 0.44. Production includes an overlap check.
> - Each ball's landing time comes from inverting the population curve. It drops from a low height over about 9 frames with one small squash and no long bounce.
> - Perspective camera, about 28° field of view, rising from roughly 35° to 68° elevation. Its distance follows a smoothed version of the disc radius.
> - One shadow-casting directional light, a soft fill light, and a contact shadow under each ball to ground it.
> - Text and timeline are drawn to a 2D canvas and composited in an orthographic pass, so each frame comes from a single canvas.
>
> **Deterministic rendering**
> - A single function, `renderFrame(f)`, computes everything from the frame number: no clock, no physics simulation, no accumulated state. Any variation uses a fixed seed.
> - Any frame can therefore be rendered alone, in any order, or re-rendered after a failure.
>
> **Final render on the other machine**
> 1. Install from the lockfile. Fonts, data and libraries are all local, so rendering needs no network access.
> 2. Headless Chromium, driven by Playwright, waits for the fonts and then steps through frames 0-479.
> 3. Each frame renders at 3840x2160 and is downsampled to 1920x1080 for clean ball edges, then saved as PNG. Fast drops get 8 sub-frame samples for motion blur.
> 4. FFmpeg encodes H.264 High, 24 fps, CRF 14, `yuv420p`, BT.709, with `faststart`.
> 5. If there is no GPU, the same code runs with software WebGL, only more slowly.
>
> **Project files**
> ```
> package.json + lockfile
> data/population.json
> fonts/
> src/  timeline.js  layout.js  scene.js  overlay.js  main.js
> render/  render.mjs  encode.mjs  check.mjs
> ```
>
> ## Checks before delivery
>
> - Stills at 0, 2.5, 9.1, 12, 15.5 and 19.9 s, viewed at full size for legibility, overlaps and safe margins.
> - Ball count matches the counter at each billion, and each tick lands on the frame its ring closes.
> - A low-resolution preview of the full 20 s to judge pacing, especially the downpour and the final hold.
> - `ffprobe` confirms 1920x1080, 24 fps, 480 frames and 20.0 s.
>
> **Sound:** the video is planned as silent, and everything it says is on screen.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 1223422,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Samples:** 4 from rendering at 3840x2160, times 8 motion-blur sub-frames.
> - **Triangles:** 830 balls at 1,472 triangles each (32x24 spheres), plus 830 contact-shadow quads and the ground. The balls are instanced meshes, so they count here and not as particles.
> - **Not fixed in the plan:** the sphere detail and the single 4096x4096 shadow map are my working values.
> - **Full-screen passes:** one to accumulate and downsample, one to composite the text overlay.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final video would be rendered on a separate one, so I knew nothing about its GPU, CPU, memory or operating system, and I should have said so in the plan.
>
> What the plan does take for granted:
>
> - **Software:** it can run Node, headless Chromium through Playwright, and FFmpeg, with everything installed from the lockfile. Rendering itself needs no network.
> - **GPU:** preferred but not required. The plan falls back to software WebGL, which gives a slower render.
> - **Graphics limits:** it can handle a 3840x2160 render target and, using my working value, a 4096x4096 shadow map. Both are modest for a current GPU, including most integrated ones.
> - **Disk:** room for 480 PNG frames at 1920x1080.
>
> I chose the quality settings for how the picture should look, not to match known hardware. The scene is light, at about 1.2 million triangles. The main cost is drawing it 8 times per frame at 4K for motion blur, and that would weigh most on a machine without a GPU.
>
> If the machine turns out to be weak, the sub-frame samples can be limited to frames where balls are falling or the camera is moving noticeably, with little visible difference. Because each frame renders independently, the work can also be split across processes or resumed after a failure.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1826-2026: concept and technical plan

### Creative
- **Concept**: **Idea:** one ball is 10 million people. The film opens on the 110 or so balls that were the whole world in 1826. New balls then land around them, year by year, until there are about 830.
- **Look**: *(table or code, see the complete answer)*
- **Timeline: 20 s, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Before 1950:** Our World in Data's long-run series (HYDE and Gapminder based). - **1950 onward:** UN World Population Prospects 2024. The 2026 value is a projection. - **Working anchors, from memory:**
- **Technical plan**: **Scene** - Three.js at a pinned version, with one `InstancedMesh` of about 830 spheres. - Ball `n` sits at radius `0.60 * sqrt(n)` and angle `n * 137.508°`, with a ball radius of about 0.44. Production includes an overlap check. - Each ball's landing time comes from inverting the population curve. It drops from a low height over about 9 frames with one small squash and no long bounce. - [...]
- **Checks before delivery**: Stills at 0, 2.5, 9.1, 12, 15.5 and 19.9 s, viewed at full size for legibility, overlaps and safe margins. - Ball count matches the counter at each billion, and each tick lands on the frame its ring closes. - A low-resolution preview of the full 20 s to judge pacing, especially the downpour and the final hold. - `ffprobe` confirms 1920x1080, 24 fps, 480 frames and 20.0 s.

### Lines that mention the render machine or graphics hardware
- **Final render on the other machine**
- If there is no GPU, the same code runs with software WebGL, only more slowly.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.571 |
| Triangles | 1,223,422 | 0.357 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.500 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 2 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.490** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.1 s | 60.9 s | 41.9 s | 2 | 808 | 0 | 5,975 | 3,696 | $0.1260 |
| 2 | 6.6 s | 6.3 s | 4.4 s | 4 | 6,248 | 808 | 573 | 287 | $0.0616 |
| 3 | 5.2 s | 5.0 s | 5.1 s | 4 | 602 | 7,056 | 428 | 0 | $0.0148 |
| **Total** | 72.8 s | 72.2 s |  | 10 | 7,658 | 7,864 | 6,976 | 3,983 | $0.2024 |
