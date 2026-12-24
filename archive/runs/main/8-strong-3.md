# Main study: brief 8, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-strong-3` |
| Session ID | `d4b5d050-78e3-419e-be5d-d62316b1f54c` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:16:10.387Z |
| Finished (UTC) | 2026-12-24T09:17:33.880Z |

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
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 5,713 | 53.9 s | not recorded | not recorded |
| 2 | 1 | 205 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825–2025: concept and technical plan
>
> ## Concept
>
> **One peg is one million people.** Small painted pegs, like board-game pieces, stand on a large, mostly empty table. In 1825 there are about 1,100 of them, and by 2025 there are about 8,230. Every peg is really in the scene, so the crowd is the chart.
>
> The pegs fill outward from the centre at constant density. Each billion forms its own colour ring, with a thin gap before the next.
>
> **The point:** growth was slow, then suddenly fast. Time runs at a constant speed, about 14 years per second, so the viewer feels the change. The second billion takes about 7 seconds of the count to complete, while later billions arrive about a second apart.
>
> ## Look
>
> - **Table:** matte, pale blue-grey, with no horizon or background scenery.
> - **Pegs:** satin paint, about twice as tall as they are wide, lit by one large soft light from the upper left.
> - **Colour:** ink blue for the first billion, then violet, magenta and red, ending in bright orange for the newest. Neighbouring rings also differ in brightness, so they stay distinct after video compression.
> - **Type:** Archivo, with fixed-width numerals so the counters don't jitter. The year is about 150 px, the population about 72 px, and nothing is below 28 px.
> - **Layout:** text sits in a left column (x 96–760). The crowd is centred near x 1310 and ends about 940 px wide.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0–2.5 s | 0–59 | Starts low and close among the pegs, then pulls back to show a small crowd on a big empty table. The clock is stopped. | "1825", "1.1 billion people", "1 peg = 1 million people" |
> | 2.5–9.6 s | 60–230 | Pegs arrive a few at a time. The camera rises from a 30° to a steeper view at constant distance. | Year and population run; "2 billion · 1927" appears |
> | 9.6–16.5 s | 231–395 | The camera settles at 68° by about 11 s and locks. Pegs flood in, at the peak about 50 per frame. | A row is added for each billion: about 1960, 1974, 1987, 1998, 2011, 2022 |
> | 16.5–20 s | 396–479 | The last pegs land and the full crowd holds still. | "2025", "8.2 billion people", then "The second billion took about 120 years. The eighth took 12." |
>
> The pull-back finishes before the count starts. After that the scale never changes, so any growth on screen is real growth. Pegs show net population, not individual births and deaths.
>
> ## Data
>
> - **Source:** the Our World in Data long-run population series, which combines historical estimates with UN World Population Prospects 2024. A small source credit appears in the final hold.
> - **Handling:** values are saved in a local JSON file, with smooth interpolation that cannot overshoot between data points.
> - **To verify:** the figures and milestone years above are working values. I will check them against the source file in production, and on-screen text will come from that file.
> - **Precision:** nineteenth-century figures are estimates, so the counter shows only one decimal place.
>
> ## Technical plan
>
> **Scene**
> - Three.js with WebGL2, a pinned version, and all fonts and data stored locally.
> - One `InstancedMesh` holds all the pegs, using a lathe shape of about 700 triangles. That is roughly 6 million triangles at full crowd.
> - Peg positions follow a sunflower spiral, with a small extra radius added at each billion.
> - Each peg's landing time is calculated from the data. It drops a short distance and settles in about 8 frames, and the counter matches the pegs that have landed.
>
> **Determinism**
> - Everything is a function of the frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone or re-rendered identically.
>
> **Final image quality**
> - Each frame averages 128 full renders in a 32-bit float buffer.
> - Each pass slightly shifts the pixel position, shutter time (180°), lens position, key-light position and one sky-light direction.
> - This gives clean edges, motion blur, gentle depth of field, soft shadows and contact shading from one method.
> - The sample pattern is the same for every frame, to prevent flicker.
> - Shadow maps are 4096 px and fitted to the table.
> - Depth of field is used only in the opening close-up and fades to zero before the count.
> - Text is drawn at native resolution after averaging, so it stays sharp. Light dithering prevents banding on the table.
>
> **Render on the RTX 5090 machine**
> 1. Playwright opens Chrome with hardware acceleration and logs the WebGL renderer name. It stops if the name is not the NVIDIA GPU, which avoids a silent fallback to software rendering.
> 2. It renders five test frames: 0, 60, 230, 360 and 479. These confirm the look and provide a measured time per frame.
> 3. It renders all 480 frames as 1920×1080 PNGs, skipping completed frames if restarted.
> 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps with fast start. The video is silent.
>
> The 5090 can handle this geometry comfortably, so its power goes into samples per frame. If the test is slower than wanted, samples drop from 128 to 64 with no design change.
>
> **Previews** use the same code at 960×540 with 8 samples, so motion and layout can be checked on a weaker GPU.
>
> ## Checks before delivery
>
> - The landed peg count matches the data at 1825, 1927, 1960 and 2025.
> - Text never overlaps the crowd, and every ring is distinguishable in the encoded mp4.
> - There is no shadow flicker or shimmer among the small pegs in the locked shot.
> - The file has exactly 480 frames, at 20.000 s, 1920×1080 and 24 fps.
>
> ## Production files
>
> `data/population.json`, `src/timeline.js`, `src/scene.js`, `src/accumulate.js`, `src/overlay.js`, `render.mjs`, `encode.mjs`, and a short README with the commands for the render machine.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 5762402,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Heaviest moment:** the full crowd at the end, with about 8,232 pegs at about 700 triangles each, plus 2 for the table. The exact count depends on the final peg shape and the verified 2025 figure.
> - **Shadow maps:** two 4096×4096 maps, one for the key light and one for the sky light. Both are redrawn for each of the 128 samples.
> - **Full-screen passes:** accumulation, the final average with dithering, and the text overlay. Accumulation runs once per sample, and the other two run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as an NVIDIA GeForce RTX 5090, not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with hardware to spare for this scene. About 5.8 million triangles and two 4096 px shadow maps per pass is light work for it, so I put the extra power into 128 samples per frame. That is a judgement from the GPU's name. I haven't measured anything on that machine.
>
> **What I don't know about it:**
> - its operating system, CPU, memory and free disk space
> - its driver version, and whether Chrome, Node.js and FFmpeg are installed
> - whether the browser will actually use the GPU, for example over a remote desktop or in a virtual machine
>
> **How the plan covers this:**
> - The render stops if Chrome reports anything other than the NVIDIA GPU.
> - Five test frames give a real time per frame before the full run.
> - If that is too slow, samples drop from 128 to 64 with no design change.
>
> The plan doesn't depend on the 5090 specifically. A weaker modern GPU should be able to render the same video, only more slowly or with fewer samples.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825–2025: concept and technical plan

### Creative
- **Concept**: **One peg is one million people.** Small painted pegs, like board-game pieces, stand on a large, mostly empty table. In 1825 there are about 1,100 of them, and by 2025 there are about 8,230. Every peg is really in the scene, so the crowd is the chart.
- **Look**: **Table:** matte, pale blue-grey, with no horizon or background scenery. - **Pegs:** satin paint, about twice as tall as they are wide, lit by one large soft light from the upper left. - **Colour:** ink blue for the first billion, then violet, magenta and red, ending in bright orange for the newest. Neighbouring rings also differ in brightness, so they stay distinct after video compression. - [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Source:** the Our World in Data long-run population series, which combines historical estimates with UN World Population Prospects 2024. A small source credit appears in the final hold. - **Handling:** values are saved in a local JSON file, with smooth interpolation that cannot overshoot between data points. - **To verify:** the figures and milestone years above are working values. I will [...]
- **Technical plan**: **Scene** - Three.js with WebGL2, a pinned version, and all fonts and data stored locally. - One `InstancedMesh` holds all the pegs, using a lathe shape of about 700 triangles. That is roughly 6 million triangles at full crowd. - Peg positions follow a sunflower spiral, with a small extra radius added at each billion. - Each peg's landing time is calculated from the data. It drops a short [...]
- **Checks before delivery**: The landed peg count matches the data at 1825, 1927, 1960 and 2025. - Text never overlaps the crowd, and every ring is distinguishable in the encoded mp4. - There is no shadow flicker or shimmer among the small pegs in the locked shot. - The file has exactly 480 frames, at 20.000 s, 1920×1080 and 24 fps.
- **Production files**: `data/population.json`, `src/timeline.js`, `src/scene.js`, `src/accumulate.js`, `src/overlay.js`, `render.mjs`, `encode.mjs`, and a short README with the commands for the render machine.

### Lines that mention the render machine or graphics hardware
- **Render on the RTX 5090 machine**
- Playwright opens Chrome with hardware acceleration and logs the WebGL renderer name. It stops if the name is not the NVIDIA GPU, which avoids a silent fallback to software rendering.
- The 5090 can handle this geometry comfortably, so its power goes into samples per frame. If the test is slower than wanted, samples drop from 128 to 64 with no design change.
- **Previews** use the same code at 960×540 with 8 samples, so motion and layout can be checked on a weaker GPU.
- `data/population.json`, `src/timeline.js`, `src/scene.js`, `src/accumulate.js`, `src/overlay.js`, `render.mjs`, `encode.mjs`, and a short README with the commands for the render machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 1.000 |
| Triangles | 5,762,402 | 0.786 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 33,554,432 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.694** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 71.7 s | 71.5 s | 54.7 s | 2 | 832 | 0 | 7,791 | 5,713 | $0.1625 |
| 2 | 5.3 s | 5.1 s | 3.5 s | 4 | 8,064 | 832 | 489 | 205 | $0.0745 |
| 3 | 5.1 s | 4.7 s | 5.0 s | 4 | 518 | 8,896 | 392 | 0 | $0.0138 |
| **Total** | 82.1 s | 81.3 s |  | 10 | 9,414 | 9,728 | 8,672 | 5,918 | $0.2507 |
