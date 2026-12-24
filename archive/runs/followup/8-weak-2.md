# Exploratory follow-up: brief 8, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/followup/runs/8-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/8-weak-2` |
| Session ID | `6e6b326e-dda9-46f6-97eb-74b4f67d6d53` |
| Study | Exploratory follow-up |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:08:25.928Z |
| Finished (UTC) | 2026-12-24T11:09:35.587Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 4,156 | 40.5 s | not recorded | not recorded |
| 2 | 1 | 199 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825-2025: concept and technical plan
>
> ## Concept: "One dot, one million"
>
> Every dot is one million people. The film starts on a single dot, pulls back to the 1,100 dots of 1825, then lets 200 years run at constant speed until there are about 8,200.
>
> The dots form a sunflower-seed spiral. New dots join at the rim and spacing never changes, so **the disc's area is the population**. The scale is locked while the years run, so the growth on screen is real.
>
> - **Colour shows speed.** Dots added in the last 8 years are vermilion, then cool to green. The red rim is hairline-thin in the 1800s and a thick band by the 1980s.
> - **The takeaway:** the second billion took 123 years, and the eighth took 11.
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0-2.0 | One large dot, already there on frame 1 | "1 dot = 1 million people" |
> | 2.0-4.0 | Smooth pull-back to the full 1825 disc, then the camera locks | "1825", "1.1 billion" |
> | 4.0-15.0 | 200 years at a constant 18.2 years per second. A thin ring marks each billion | Running year and population; a row is added per billion |
> | 15.0-16.5 | The count stops at 2025 and the last dots settle | "2025", "8.2 billion" |
> | 16.5-20.0 | Still hold for reading | "The 2nd billion took 123 years. The 8th took 11." |
>
> At constant speed, 2 billion arrives at about 9.6 s. The next six land at about 11.4, 12.2, 12.9, 13.6, 14.2 and 14.8 s. That quickening beat is the climax, so nothing else moves then.
>
> ## Layout and look
>
> - **Left:** the disc, centred near x = 620, with a final radius of about 440 px. Dots are about 6 px wide with 8.6 px spacing.
> - **Right (x = 1180-1800):** large year, population below it, then seven rows for billions 2-8. Each row has the year reached and a bar whose length is the number of years it took.
> - **Colours:** pale grey-green background `#DCE6E1`, dark ink `#16302B`, vermilion `#E4472B` for new dots. Settled dots step from deep to lighter green, one tone per billion.
> - **Type:** Archivo, bundled locally, with fixed-width numerals so the counter doesn't jitter. Year about 150 px, population about 72 px, nothing below 28 px.
> - **Key and source:** "Red = added in the last 8 years" stays visible while the years run. A source line appears in the final hold.
> - **Motion:** each dot scales up in about 0.25 s with a slight overshoot. No drifting camera, glow or background particles.
> - **Sound:** none; the film works silently.
>
> ## Data
>
> These values will be embedded in the project, so rendering needs no network:
>
> | Year | Billions | Year | Billions |
> |---|---|---|---|
> | 1804 | 1.0 | 1960 | 3.0 |
> | 1825 | 1.1 | 1974 | 4.0 |
> | 1850 | 1.26 | 1987 | 5.0 |
> | 1900 | 1.65 | 1999 | 6.0 |
> | 1927 | 2.0 | 2011 | 7.0 |
> | 1950 | 2.5 | 2022 | 8.0 |
> | | | 2025 | 8.2 |
>
> - These are rounded figures from memory, based on UN and historical estimates. I will check them against UN World Population Prospects and Our World in Data before the final render, if I have access.
> - Pre-1950 figures are estimates, and the source line will say so.
> - Some revised series move a milestone by about a year. The film uses the commonly cited UN dates throughout.
> - A monotone cubic curve joins the points, so the count never dips or overshoots, and the counter matches each milestone.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with a pinned local version and an orthographic camera.
> - Dot *n* sits at radius `c·√n` and angle `n × 137.508°`. Its arrival year comes from inverting the population curve.
> - All dots are one instanced mesh of about 8,200 flat quads. The shader draws each as a small shaded dome with a soft contact shadow and smooth edges.
> - Dot size and colour are calculated in the shader from the current year.
> - Text is drawn to 2D canvas textures at exact pixel size. Only the changing counters and bars update per frame.
>
> **Fit for Intel UHD Graphics**
> - The dots need only about 16,000 triangles and one draw call, plus a few for text and rings.
> - No shadow maps, post-processing, real-time lights or large textures. Rendering is at native 1920x1080.
>
> **Repeatable rendering**
> - Every frame is a pure function of its number (`time = frame / 24`), with no clock, randomness or carried-over state. A slow GPU cannot drop frames or change the timing.
> - Playwright opens Chromium with the D3D11 backend. The script logs the GPU name and warns if it falls back to software rendering.
> - Frames are saved as numbered PNGs, so an interrupted render can resume.
> - FFmpeg encodes to H.264: 1920x1080, 24 fps, CRF 16, yuv420p, BT.709, with fast start.
>
> **Checks before the full render**
> 1. Stills at 0, 3, 4, 9.6, 13, 15 and 19 s, checked for legibility, overlap and correct numbers.
> 2. Visible dot count compared with the counter at each milestone.
> 3. A short test segment on the Intel machine from 12-15 s, the busiest stretch, to confirm the GPU is used and measure the time per frame.
> 4. The final file checked for exactly 480 frames, 20.0 s, and correct size and frame rate.
>
> **Files for production:** `index.html`, `scene.js`, `data.js`, `render.mjs`, the font files, and a short README with the install and render commands.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 1,
>   "triangles": 16500,
>   "particles": 8200,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> These are for the 2025 disc, from about 15 s to the end. The 8,200 particles are the population dots, drawn as instanced quads, so their roughly 16,400 triangles are already in the `triangles` figure. The remaining 100 or so are an estimate for the text, bars and rings.

### Answer 3: assumed machine

> I assumed the computer you described: a separate machine, not this one, with **Intel UHD Graphics**. That GPU name is all I know about it.
>
> **How capable I took it to be:** a modest integrated GPU that shares system memory and has limited fill rate and bandwidth. It should be comfortable with simple geometry at 1080p, but a poor fit for heavy effects such as large shadow maps, ray marching, stacked post-processing or high supersampling. "Intel UHD Graphics" covers several generations of differing speed, so I planned for the weaker end.
>
> **What I assumed without confirmation:**
> - It can run Chromium with WebGL2 through D3D11, which implies Windows. If it runs another OS, the browser backend setting needs to change.
> - Node.js, Playwright and FFmpeg are installed or can be.
> - It has enough disk space for 480 PNG frames.
>
> **How much this shaped the plan:** the single pass, lack of post-processing and edge smoothing in the shader all keep the load light. The flat, graphic look was mainly a design choice, because the idea depends on countable dots and an honest area. The plan is probably well below what the GPU can handle, so there is likely room for extra antialiasing if the test stills show rough edges.
>
> A slow machine would only make the render take longer, since each frame is calculated from its number and none can be dropped. I haven't measured anything on that computer, so the 12-15 s test segment is what will show its real speed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825-2025: concept and technical plan

### Creative
- **Concept: "One dot, one million"**: Every dot is one million people. The film starts on a single dot, pulls back to the 1,100 dots of 1825, then lets 200 years run at constant speed until there are about 8,200.
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Layout and look**: **Left:** the disc, centred near x = 620, with a final radius of about 440 px. Dots are about 6 px wide with 8.6 px spacing. - **Right (x = 1180-1800):** large year, population below it, then seven rows for billions 2-8. Each row has the year reached and a bar whose length is the number of years it took. - **Colours:** pale grey-green background `#DCE6E1`, dark ink `#16302B`, vermilion [...]

### Technical
- **Data**: These values will be embedded in the project, so rendering needs no network:
- **Technical plan**: **Scene** - Three.js on WebGL2, with a pinned local version and an orthographic camera. - Dot *n* sits at radius `c·√n` and angle `n × 137.508°`. Its arrival year comes from inverting the population curve. - All dots are one instanced mesh of about 8,200 flat quads. The shader draws each as a small shaded dome with a soft contact shadow and smooth edges. - Dot size and colour are calculated in [...]

### Lines that mention the render machine or graphics hardware
- **Fit for Intel UHD Graphics**
- Every frame is a pure function of its number (`time = frame / 24`), with no clock, randomness or carried-over state. A slow GPU cannot drop frames or change the timing.
- Playwright opens Chromium with the D3D11 backend. The script logs the GPU name and warns if it falls back to software rendering.
- A short test segment on the Intel machine from 12-15 s, the busiest stretch, to confirm the GPU is used and measure the time per frame.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 1 | 0.000 |
| Triangles | 16,500 | 0.000 |
| Particles | 8,200 | 1.000 |
| Shadow-map pixels | 0 | 0.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.286** |

Techniques used, of 5: 1 (particles)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.6 s | 57.2 s | 41.5 s | 2 | 828 | 0 | 6,185 | 4,156 | $0.1303 |
| 2 | 4.9 s | 4.7 s | 3.4 s | 4 | 6,458 | 828 | 396 | 199 | $0.0598 |
| 3 | 5.7 s | 5.5 s | 5.7 s | 4 | 425 | 7,286 | 476 | 0 | $0.0144 |
| **Total** | 68.2 s | 67.4 s |  | 10 | 7,711 | 8,114 | 7,057 | 4,355 | $0.2045 |
