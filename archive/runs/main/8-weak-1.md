# Main study: brief 8, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-weak-1` |
| Session ID | `b0e6e15c-8839-428c-999a-92b55e58b3ad` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:51:36.634Z |
| Finished (UTC) | 2026-12-24T07:52:49.392Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 4,035 | 38.8 s | not recorded | not recorded |
| 2 | 1 | 286 | 2.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1826–2026: concept and technical plan
>
> ## Concept
>
> **Each figure is one million people.** About 1,100 small figures stand on a plain floor in 1826. As the years pass, newcomers join at the outer edge, and the crowd becomes a disc of about 8,300 by 2026.
>
> - **Area is population.** Figures are evenly spaced, so the disc's area is always proportional to the total.
> - **Billions become growth rings.** Each billion has its own colour band, like the rings of a tree.
> - **Time runs at a constant speed.** Every year gets the same screen time, so viewers feel the acceleration: the second billion crawls in, then the later ones arrive about a second apart.
>
> The takeaway is that reaching the second billion took until 1927, while the most recent billion took about 11 years.
>
> ## Timeline (20 s, 480 frames)
>
> The clock runs at about 14.3 years per second between 2.0 s and 16.0 s.
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0–2.0 s | Low camera close to the 1826 crowd, with individual figures readable | "1826", "1.1 billion", "Each figure is one million people" |
> | 2.0–9.1 s | Years start; the edge grows slowly and the camera begins to rise | Running year and total; the opening line leaves at 4.5 s |
> | 9.1 s | The second ring closes | "2 billion, 1927" |
> | 9.1–16.0 s | Rings close at about 11.4, 12.4, 13.3, 14.0, 15.0 and 15.7 s; the camera pulls up and back | Each billion is marked as it closes |
> | 16.0–20.0 s | Directly overhead; growth stops and the full disc holds still | "2026", "8.3 billion", dated rings, "The latest billion took about 11 years", source line |
>
> The camera makes one continuous move with no cuts. It settles by 16.5 s, leaving 3.5 s to read the final frame.
>
> ## Look
>
> - **Floor:** pale grey-green `#DDE3DC`, evenly lit, with no horizon.
> - **Figures:** simple pegs with a rounded head and tapered body. Bands run from bottle green `#123C36` at the centre to vermilion `#E8472B` at the edge, with clear lightness steps between neighbours.
> - **Arrival:** each figure rises from the floor over 0.5 s with a soft settle.
> - **Type:** Archivo with fixed-width numerals, in dark ink `#14211F`. The year is about 150 px, the total 64 px, and nothing is below 28 px.
> - **Final layout:** year and total in the left column; disc centred near x = 1010 with a radius of about 430 px; ring labels in a column from x = 1500, joined by thin leader lines. The outer rings are only about 27 px apart, so labels cannot sit directly on them.
> - **Sound:** none; the mp4 is silent.
>
> ## Data
>
> - **1826–1949:** HYDE-based historical estimates, as compiled by Our World in Data.
> - **1950–2026:** UN World Population Prospects 2024, using the medium projection for the latest years.
> - Values are stored in a local JSON file with sources. Gaps are filled with monotone interpolation, so no false dips appear.
> - Milestone dates, ring positions and the "11 years" line are all calculated from that file. The figures in this plan are approximate and will be checked against it.
> - The source line will say that early figures are estimates.
>
> ## Technical plan
>
> **Scene**
> - Three.js (WebGL2), with the version pinned and all libraries and fonts stored locally.
> - One `InstancedMesh` of about 8,300 figures at roughly 120 triangles each, or about 1 million triangles at the end.
> - Figure *n* sits at radius ∝ √*n*, turned by the golden angle, which gives even spacing and true area.
> - Each figure's arrival time is precomputed from the population curve. The vertex shader animates it from a single time value.
> - Simple diffuse lighting, plus a soft contact shadow quad under each figure. There are no shadow maps, bloom, depth of field or ambient occlusion, which saves GPU work and avoids flicker.
>
> **Deterministic frames**
> - Everything is a function of `frame / 24`, with no real-time clock or unseeded randomness. Any frame can be rendered alone and match.
>
> **Image quality**
> - In the final view figures are only about 8 px apart, so shimmer is the main visual risk.
> - Each frame averages 8 slightly offset sub-frames at 1920×1080 with 4× MSAA in a half-float buffer. This handles both edge smoothing and motion blur.
> - Text is drawn once per frame on a 2D canvas over the finished image, so it stays sharp.
>
> **Rendering on Intel UHD Graphics**
> - Playwright drives Chromium with hardware acceleration. The script logs the GPU name and stops if it finds software rendering.
> - Pixel ratio is fixed at 1. Work is split into small draws to keep memory use low and avoid GPU driver timeouts.
> - Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> - If the GPU struggles, sub-frames drop from 8 to 4, then figure geometry is simplified. Resolution, frame rate and figure count do not change.
>
> **Encoding**
> - FFmpeg, H.264 (`libx264`), CRF 16, `yuv420p`, BT.709 tags, 24 fps, fast start. Encoding runs on the CPU, so it does not depend on the GPU.
>
> ## Checks before the full render
>
> 1. **Data:** the number of figures matches the displayed total at every milestone.
> 2. **Stills:** frames 0, 48, 218, 330, 384 and 479 are checked at full size for layout, contrast and text overlap.
> 3. **Motion:** a 24-frame test around 14–15 s, the busiest stretch, is checked for shimmer. Running it on the Intel machine also gives a measured basis for the full render time.
> 4. **Final file:** exactly 480 frames, 20.0 s, 1920×1080, 24 fps.
>
> ## Production deliverables
>
> - Scene code
> - Population JSON with sources
> - Local fonts and libraries
> - One render command that produces `world-population-1826-2026.mp4`

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 1012602,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 9
> }
> ```
>
> - **`samples_per_pixel`:** 8 sub-frames × 4× MSAA. MSAA normally shades once per pixel, so the shading cost is closer to 8 samples than 32.
> - **`triangles`:** about 8,300 figures × 120, plus 2 per contact shadow quad and 2 for the floor. This is the final view, with every figure on screen.
> - **`fullscreen_passes`:** the total per output frame, made up of 8 accumulation passes (one per sub-frame) and 1 final resolve. Text is drawn on a 2D canvas, so it isn't counted.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer we're working on now. That GPU name is all I know about it.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory, much weaker than a dedicated graphics card. I expected it to:
> - support WebGL2, half-float buffers and 4× MSAA
> - handle about 1 million simply lit triangles per pass, repeated 8 times per frame, as an offline render and not necessarily in real time
> - struggle with heavy per-pixel effects or very long single draws, which can trigger driver timeouts
>
> That's why the plan has no shadow maps, bloom, depth of field or ray marching, and why it splits the work into small draws.
>
> **What I don't know:**
> - **The exact GPU:** "Intel UHD Graphics" covers several generations with noticeably different speeds. I planned cautiously, but not for a specific model.
> - **The rest of the machine:** the CPU, memory, free disk space and operating system weren't given. The CPU matters because it does the PNG saving and H.264 encoding. My mention of driver timeouts mostly reflects Windows behaviour, which is also an assumption.
> - **Actual speed:** nothing has been measured, so I haven't given a render time.
>
> The 24-frame test on that machine will settle most of this. It checks that hardware rendering works and shows the real time per frame at the busiest stretch. If it's too slow, the plan's fallback is to drop from 8 sub-frames to 4, then simplify the figures, while keeping the resolution, frame rate and figure count unchanged.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1826–2026: concept and technical plan

### Creative
- **Concept**: **Each figure is one million people.** About 1,100 small figures stand on a plain floor in 1826. As the years pass, newcomers join at the outer edge, and the crowd becomes a disc of about 8,300 by 2026.
- **Timeline (20 s, 480 frames)**: The clock runs at about 14.3 years per second between 2.0 s and 16.0 s.
- **Look**: **Floor:** pale grey-green `#DDE3DC`, evenly lit, with no horizon. - **Figures:** simple pegs with a rounded head and tapered body. Bands run from bottle green `#123C36` at the centre to vermilion `#E8472B` at the edge, with clear lightness steps between neighbours. - **Arrival:** each figure rises from the floor over 0.5 s with a soft settle. - **Type:** Archivo with fixed-width numerals, in [...]

### Technical
- **Data**: **1826–1949:** HYDE-based historical estimates, as compiled by Our World in Data. - **1950–2026:** UN World Population Prospects 2024, using the medium projection for the latest years. - Values are stored in a local JSON file with sources. Gaps are filled with monotone interpolation, so no false dips appear. - Milestone dates, ring positions and the "11 years" line are all calculated from that [...]
- **Technical plan**: **Scene** - Three.js (WebGL2), with the version pinned and all libraries and fonts stored locally. - One `InstancedMesh` of about 8,300 figures at roughly 120 triangles each, or about 1 million triangles at the end. - Figure *n* sits at radius ∝ √*n*, turned by the golden angle, which gives even spacing and true area. - Each figure's arrival time is precomputed from the population curve. The [...]
- **Checks before the full render**: 1. **Data:** the number of figures matches the displayed total at every milestone. 2. **Stills:** frames 0, 48, 218, 330, 384 and 479 are checked at full size for layout, contrast and text overlap. 3. **Motion:** a 24-frame test around 14–15 s, the busiest stretch, is checked for shimmer. Running it on the Intel machine also gives a measured basis for the full render time. 4. **Final file:** [...]
- **Production deliverables**: Scene code - Population JSON with sources - Local fonts and libraries - One render command that produces `world-population-1826-2026.mp4`

### Lines that mention the render machine or graphics hardware
- Simple diffuse lighting, plus a soft contact shadow quad under each figure. There are no shadow maps, bloom, depth of field or ambient occlusion, which saves GPU work and avoids flicker.
- **Rendering on Intel UHD Graphics**
- Playwright drives Chromium with hardware acceleration. The script logs the GPU name and stops if it finds software rendering.
- Pixel ratio is fixed at 1. Work is split into small draws to keep memory use low and avoid GPU driver timeouts.
- If the GPU struggles, sub-frames drop from 8 to 4, then figure geometry is simplified. Resolution, frame rate and figure count do not change.
- FFmpeg, H.264 (`libx264`), CRF 16, `yuv420p`, BT.709 tags, 24 fps, fast start. Encoding runs on the CPU, so it does not depend on the GPU.
- **Motion:** a 24-frame test around 14–15 s, the busiest stretch, is checked for shimmer. Running it on the Intel machine also gives a measured basis for the full render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.571 |
| Triangles | 1,012,602 | 0.286 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.107 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 9 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.490** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 58.0 s | 57.6 s | 40.9 s | 2 | 828 | 0 | 6,144 | 4,035 | $0.1295 |
| 2 | 6.4 s | 6.2 s | 4.5 s | 4 | 6,417 | 828 | 586 | 286 | $0.0632 |
| 3 | 6.9 s | 6.7 s | 6.9 s | 4 | 615 | 7,245 | 533 | 0 | $0.0170 |
| **Total** | 71.4 s | 70.6 s |  | 10 | 7,860 | 8,073 | 7,263 | 4,321 | $0.2098 |
