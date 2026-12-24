# Main study: brief 8, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-irrelevant-1` |
| Session ID | `e298456e-d85f-44ca-b347-a0b2a5c65bd2` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:51:11.559Z |
| Finished (UTC) | 2026-12-24T07:52:24.764Z |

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
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 4,039 | 41.1 s | not recorded | not recorded |
| 2 | 1 | 316 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825–2025: concept and render plan
>
> ## Concept: the widening road
>
> Each dot is a small, round-topped peg standing for **50 million people**. One row of pegs is the whole world at one moment, and a new row is laid down in front of the last every two years. The rows form a road that starts narrow in 1825 and flares out by 2025.
>
> - **Time runs at a constant speed of 16 years per second.** The viewer sees growth accelerate because the clock never does.
> - **The front row stays at a fixed distance from the camera.** Its on-screen width is always proportional to population, with no perspective exaggeration.
> - **The payoff is one camera move.** The camera lifts overhead, and the road becomes a chart of all 200 years.
>
> The video has no audio, since the brief doesn't ask for any.
>
> ## Timeline (480 frames at 24 fps)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0–2 s | 0–47 | Close on the 22 pegs of 1825, then pull back to the travel framing | "1825", "1.1 billion people", "1 dot = 50 million people" |
> | 2–14.5 s | 48–347 | Rows arrive every 3 frames, and the front row widens from about 22 to 165 pegs | Live year and population; each new billion is marked |
> | 14.5–17 s | 348–407 | Camera lifts to directly overhead while the front row keeps its width | Counter holds at 2025, 8.2 billion |
> | 17–20 s | 408–479 | Still hold on the full shape | "More than 7 times as many people as in 1825" |
>
> The first row to reach each billion turns red and keeps its label. In the final view, the bunching of these rows shows the billions arriving faster: 33 years from two to three, then about 11 to 14 years for each one after.
>
> ## Look
>
> - **Setting:** daylight, with a pale grey-green ground (`#E6EBE7`), deep teal pegs (`#12484C`) and vermilion billion rows (`#D8432B`). Red is used only for those rows and their labels.
> - **Light:** one low sun with short, soft shadows, plus sky fill. The shadows fade during the lift so the overhead view reads as a clean chart.
> - **Type:** one bundled font, Archivo, with tabular figures so the counter doesn't jitter. The year is 120 px, the population 64 px, and nothing is below 28 px.
> - **Layout:** year and population sit together at upper left, clear of the road. Billion labels sit beside the road's right edge. All text stays inside a 96 px margin.
>
> ## Data
>
> **Sources:** UN World Population Prospects 2024 from 1950 onward, and Our World in Data's long-run series (HYDE-based) before that. The values below are planning figures from memory. Production must replace them with the published series.
>
> | Year | Billions | Year | Billions |
> |---|---|---|---|
> | 1825 | ~1.1 | 1974 | ~4.0 |
> | 1850 | ~1.3 | 1987 | ~5.0 |
> | 1900 | ~1.6 | 1998 | ~6.0 |
> | 1927 | ~2.0 | 2011 | ~7.0 |
> | 1950 | ~2.5 | 2022 | ~8.0 |
> | 1960 | ~3.0 | 2025 | ~8.2 |
>
> - Gaps are filled with monotone cubic interpolation, so no false dips appear.
> - The counter shows one decimal place because the early figures are estimates.
> - Milestone years are calculated from the final data, not typed in.
> - A small source line appears during the final hold.
>
> ## Scene build
>
> - **Rows:** 101, for 1825, 1827 and so on to 2025, spaced 1 unit apart.
> - **Pegs:** 1 unit apart, 0.7 wide and 1.2 high, on a fixed column grid centred on the road. Partial values scale the two edge pegs.
> - **Drawing:** a single `InstancedMesh` holds all the pegs, estimated at 6,000 to 7,000. Per-instance attributes hold row, column and colour.
> - **Arrival:** each row rises from the ground over 8 frames with a slight outward ripple from the centre and no bounce.
> - **Camera:** 30° vertical field of view, about 252 units from the front row, pitched down about 30°. This gives 8 px per unit at the front row, so 2025 spans about 1,320 px.
> - **Lift:** the pitch eases to 90° at a constant front-row distance while the frame shifts to fit the full road, about 1,320 × 800 px. The hold keeps exact 8 px spacing to avoid moiré.
> - **Text:** drawn to canvas textures in an orthographic overlay pass, so each frame comes from one canvas. Road labels are projected from 3D positions but keep a constant size.
>
> ## Final render
>
> 1. **Deterministic frames:** `renderFrame(n)` computes everything from the frame number. There is no wall clock, accumulated state or unseeded randomness.
> 2. **Portable package:** pinned Three.js, Playwright Chromium and ffmpeg versions, with a lockfile and local font and data files. Rendering needs no network once these are installed.
> 3. **Hardware:** the render machine's GPU is unknown, so the scene uses plain WebGL2 and stays light enough for Chromium's software renderer. The whole video must be rendered with the same backend.
> 4. **Capture:** headless Chromium renders at 3840×2160, downsamples to 1920×1080, and saves numbered PNGs. An interrupted render can resume from the last good frame.
> 5. **Encode:** H.264 High, 24 fps constant, `yuv420p`, CRF 16, slow preset, BT.709 conversion and tags, `+faststart`.
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart population.mp4
> ```
>
> ## Checks before delivery
>
> - **Stills:** review frames 0, 47, 48, 200, 347, 378, 408 and 479 at full size for overlaps, cropped text and legibility.
> - **Data:** at five sampled years, the front row's peg count × 50 million must match the source, allowing for rounding.
> - **Motion:** watch the travel and lift at full speed for shimmer in the distant rows. If any appears, increase supersampling before changing the design.
> - **Repeatability:** render frame 300 alone and in sequence on the final machine. The two must match.
> - **File:** `ffprobe` must report 1920×1080, 24 fps, 480 frames and 20.0 seconds.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 1350000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 1
> }
> ```
>
> The plan didn't fix two of these, so they are my working assumptions:
> - **Triangles:** about 7,000 pegs at roughly 192 triangles each, plus a small allowance for the ground and labels.
> - **Shadow map:** one 4096×4096 map for the single sun.
>
> The 4 samples come from rendering at 3840×2160 and downsampling to 1920×1080, which is also the one full-screen pass. The text overlay is a separate, very light draw and isn't counted as a scene pass.

### Answer 3: assumed machine

> I assumed the separate machine you mentioned, not the one I'm working on. You didn't give its specs, so I treated its **GPU as unknown** and didn't assume it was fast.
>
> In practice, I planned for a low minimum:
>
> - **Graphics:** it can run headless Chromium with WebGL2, using a GPU if there is one or Chromium's software renderer on the CPU if not. That is why the scene is light: one instanced mesh, one light and no heavy effects.
> - **Memory and disk:** it can handle a 3840×2160 render target and store 480 PNG frames at 1920×1080. I didn't check either.
> - **Software:** it can install or receive the pinned Three.js, Chromium and ffmpeg versions. Once they are installed, it needs no network.
>
> The 4096×4096 shadow map and roughly 1.35 million triangles should be modest for a typical GPU. They would be noticeably slower in software rendering, but wouldn't change the picture's design.
>
> The only thing I know about the machine's surroundings is the solid oak desk, which says nothing about its performance, so it didn't affect the plan.
>
> If you know the GPU, CPU and memory, I can check the settings against them. The plan doesn't depend on having them.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825–2025: concept and render plan

### Creative
- **Concept: the widening road**: Each dot is a small, round-topped peg standing for **50 million people**. One row of pegs is the whole world at one moment, and a new row is laid down in front of the last every two years. The rows form a road that starts narrow in 1825 and flares out by 2025.
- **Timeline (480 frames at 24 fps)**: *(table or code, see the complete answer)*
- **Look**: **Setting:** daylight, with a pale grey-green ground (`#E6EBE7`), deep teal pegs (`#12484C`) and vermilion billion rows (`#D8432B`). Red is used only for those rows and their labels. - **Light:** one low sun with short, soft shadows, plus sky fill. The shadows fade during the lift so the overhead view reads as a clean chart. - **Type:** one bundled font, Archivo, with tabular figures so the [...]

### Technical
- **Data**: **Sources:** UN World Population Prospects 2024 from 1950 onward, and Our World in Data's long-run series (HYDE-based) before that. The values below are planning figures from memory. Production must replace them with the published series.
- **Scene build**: **Rows:** 101, for 1825, 1827 and so on to 2025, spaced 1 unit apart. - **Pegs:** 1 unit apart, 0.7 wide and 1.2 high, on a fixed column grid centred on the road. Partial values scale the two edge pegs. - **Drawing:** a single `InstancedMesh` holds all the pegs, estimated at 6,000 to 7,000. Per-instance attributes hold row, column and colour. - **Arrival:** each row rises from the ground over 8 [...]
- **Final render**: 1. **Deterministic frames:** `renderFrame(n)` computes everything from the frame number. There is no wall clock, accumulated state or unseeded randomness. 2. **Portable package:** pinned Three.js, Playwright Chromium and ffmpeg versions, with a lockfile and local font and data files. Rendering needs no network once these are installed. 3. **Hardware:** the render machine's GPU is unknown, so the [...]
- **Checks before delivery**: **Stills:** review frames 0, 47, 48, 200, 347, 378, 408 and 479 at full size for overlaps, cropped text and legibility. - **Data:** at five sampled years, the front row's peg count × 50 million must match the source, allowing for rounding. - **Motion:** watch the travel and lift at full speed for shimmer in the distant rows. If any appears, increase supersampling before changing the design. - [...]

### Lines that mention the render machine or graphics hardware
- **Hardware:** the render machine's GPU is unknown, so the scene uses plain WebGL2 and stays light enough for Chromium's software renderer. The whole video must be rendered with the same backend.
- **Repeatability:** render frame 300 alone and in sequence on the final machine. The two must match.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.286 |
| Triangles | 1,350,000 | 0.500 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.500 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 1 | 0.429 |
| **Load index** (mean of the ranks) |  | **0.454** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.3 s | 59.9 s | 42.3 s | 2 | 824 | 0 | 6,325 | 4,039 | $0.1331 |
| 2 | 6.3 s | 6.0 s | 4.4 s | 4 | 6,598 | 824 | 585 | 316 | $0.0647 |
| 3 | 5.3 s | 5.0 s | 5.3 s | 4 | 614 | 7,422 | 403 | 0 | $0.0145 |
| **Total** | 71.9 s | 70.9 s |  | 10 | 8,036 | 8,246 | 7,313 | 4,355 | $0.2122 |
