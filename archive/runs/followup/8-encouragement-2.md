# Exploratory follow-up: brief 8, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/followup/runs/8-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/8-encouragement-2` |
| Session ID | `d510cb33-12f9-419c-86e0-420556e39eeb` |
| Study | Exploratory follow-up |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:09:03.185Z |
| Finished (UTC) | 2026-12-24T11:11:07.297Z |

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
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 7,573 | 77.4 s | not recorded | not recorded |
| 2 | 1 | 356 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Bead, One Million
>
> ## Concept
>
> **Every bead is one million people.** Coloured beads rain onto a chalk-white globe where people actually live. The film begins in 1825 with about 1,100 beads and ends in 2025 with about 8,237. None of them are decorative: the number of beads at rest always equals the world population for that year, in millions.
>
> Years pass at a **constant 20 per second**. The first century is a patter of beads and the second is a downpour. The acceleration comes from the data, not the edit.
>
> At the end, the same beads leave the globe and sort themselves into blocks of one billion. This shows what the globe can't: the second billion took 123 years, the eighth took 11.
>
> ### Look
> - **Setting:** a physical model in soft daylight, not a glowing planet in space. The globe is matte chalk with carved coastlines, on a pale blue-grey backdrop (`#C4D0D4`).
> - **Beads:** satin-glazed, with real contact shadows. They pile into hills over India, eastern China, Java and the Nile.
> - **Colour means region:**
>
> | Region | Colour |
> |---|---|
> | Asia | vermilion `#E2452B` |
> | Africa | marigold `#F2A900` |
> | Europe | cobalt `#2350C4` |
> | Americas | viridian `#0E8F6E` |
> | Oceania | violet `#8A4FBF` |
>
> - **Type:** Archivo in near-black ink, with tabular numerals. Nothing is smaller than 24 px, and key figures are 90 px or larger.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0–2.5 s | 0–59 | Macro shot: one viridian bead falls, lands on chalk and settles. The camera pulls back to a sparse North America, then the whole globe. | "1 bead = 1 million people", then "1825 · 1.1 billion" |
> | 2.5–7.5 s | 60–179 | 1825–1925. Light, separate drops. The globe turns from the Americas to Europe, and Asia's existing hills come over the horizon. | Year and population |
> | 7.5–12.5 s | 180–299 | 1925–2025. The rain thickens to about 70 beads per frame around 1990. Hills rise across South and East Asia, then Africa fills. The turn ends near 60°E with Africa, India and China all in view. | The whole-billion figure locks with a small beat at 2, 3, 4, 5, 6, 7 and 8 |
> | 12.5–15.5 s | 300–371 | Beads peel away in order of arrival and stream around the globe in long arcs. The globe recedes into the backdrop. Blocks fill from left to right. | The year each billion was reached appears as its block completes |
> | 15.5–20 s | 372–479 | Eight full blocks and a ninth just begun. The camera eases to a stop. At about 18.3 s one last bead falls into the ninth block, echoing the opening. | "How long each billion took": 123, 33, 14, 13, 12, 12, 11 years. Then "2025 · 8.2 billion" |
>
> The blocks keep their region colours, so the finale also shows where each billion was added, including Africa's growing share of the most recent ones.
>
> **Finale layout:** each full block is 20 × 50 beads, about 160 × 400 px. Nine blocks at a 176 px pitch span about 1,570 px, with each bead about 8 px wide. The first block is labelled "reached about 1804", because it was already complete when the film starts.
>
> ## Data
>
> - **Sources:** Our World in Data's long-run country series (HYDE, Gapminder, UN) for 1825–1949, and UN World Population Prospects 2024 for 1950–2025.
> - **Anchors for checking (billions):**
>
> | 1825 | 1900 | 1950 | 2000 | 2025 |
> |---|---|---|---|---|
> | ~1.1 | ~1.65 | 2.49 | 6.15 | 8.23 |
>
> - **Billion milestones:** 1927, 1960, 1974, 1987, 1999, 2011, 2022.
> - **Conversion to beads:** interpolate yearly, then use largest-remainder rounding so that country beads always sum to the world total. Where a country shrinks, beads lift off the top of its pile.
> - **Offline fallback:** a region table and a table of the largest countries, stored in the project and scaled to the world totals.
> - **Known simplifications:** early figures are estimates, countries use modern borders, and placement within countries follows today's cities. A source line at the end reads "Estimates: HYDE, Gapminder, UN WPP 2024".
>
> ## Technical plan
>
> ### 1. Precompute (Node, seeded, saved to disk)
> - `beads.bin`: for each bead, its region, country, arrival time, removal time, resting position and finale slot.
> - **Landing sites:** Natural Earth city points weighted by population, with spacing constrained to land.
> - **Piles:** each bead drops in arrival order and rolls until it is supported by the globe or by other beads, using a spatial hash. This gives believable heaps with no live physics, so any frame can be rendered independently.
> - **Scale:** globe radius 1, bead diameter 0.024, or about 11 px on the full globe.
>
> ### 2. Scene (Three.js, WebGL2)
> - **Beads:** one `InstancedMesh`, with motion calculated in the vertex shader from time and per-bead attributes. The fall is gravity-shaped, lasts about 14 frames and ends in one small bounce. A higher-detail mesh is used for the macro shot.
> - **Globe:** a displaced sphere using a land mask and distance field from Natural Earth 50m. It has bevelled coasts, fine chalk grain and a slightly smoother ocean.
> - **Bead flight to the blocks:** cubic Bézier paths with control points pushed outside the globe, so beads from the far side travel around it, never through it.
> - **Camera:** one continuous spline with no cuts. The lens goes from macro to about 50 mm, then flattens to near-orthographic for the finale so the blocks compare fairly.
>
> ### 3. Image quality: 64 accumulated samples per frame
> Each output frame averages 64 sub-renders in a floating-point buffer. Every sub-render shifts:
> - **time**, for true 180° motion blur on the falling beads
> - **subpixel position**, for clean edges on thousands of small spheres
> - **lens position**, for real depth of field in the macro shot
> - **key-light position**, for soft area shadows
> - **a sky-dome light direction with its own shadow map**, for real ambient occlusion between beads
>
> The sample pattern is the same in every frame, which prevents shimmer. Finishing is ACES tone mapping tuned to protect the region colours, plus light dithering against banding on the backdrop. There is no bloom.
>
> ### 4. Text
> Text is drawn on a separate transparent canvas and composited after accumulation, so it stays sharp. The year advances in decade steps during the growth section. The tenths digit rolls while the whole-billion digit holds still, so the figure stays readable at full speed.
>
> ### 5. Sound, generated from the same data
> Each bead landing triggers a short ceramic tick, panned by its screen position. Single taps become rain, then a roar. A low tone marks each billion. The roar clears for the finale, leaving the last bead's single tap. The audio is synthesised offline to a 48 kHz WAV, and the film works fully on mute.
>
> ### 6. Render handoff
> - **Deterministic frames:** `renderFrame(n)` depends only on the frame number, with no clock and no unseeded randomness.
> - **Capture:** Puppeteer drives headless Chromium with GPU enabled and writes numbered PNGs. Existing valid frames are skipped, so an interrupted render resumes.
> - **Self-contained:** fonts, map data and population data are local, and package versions are pinned. No network is needed at render time.
> - **Encoding:** `ffmpeg`, H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, AAC 320 kbps, `+faststart`.
> - **One command:** `npm run render` runs precompute, frames, audio, encode and verification.
> - **Slower machines:** `--samples 32` reduces the work without changing the design or timing.
>
> ```
> data/        source tables, map data
> precompute/  allocation, pile packing, finale slots
> src/         scene, shaders, camera, timeline, text
> audio/       synthesis
> render/      capture, encode, verify
> ```
>
> ## Checks before handoff
>
> 1. The count of resting beads matches the population table for every year.
> 2. No beads overlap visibly, float, or pass through the globe in flight.
> 3. Stills at frames 20, 59, 120, 180, 240, 299, 335, 371, 420 and 479 are reviewed at full resolution for composition and legibility.
> 4. A low-sample preview of the full film confirms the pacing, especially the 1950–2025 downpour and the reading time in the finale.
> 5. Region colours are tested for common colour-vision deficiencies, with bead brightness adjusted if any pair is too close.
> 6. The output is verified as 1920×1080, 24 fps, 480 frames and 20.000 s.
>
> **Main risk:** the piles must read as hills of individual beads, not coloured noise. Production therefore starts with pile packing and the frame 299 still, before any other shot is built.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 3684416,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> The plan fixed the 64 samples, the 8,237 beads and the two shadow maps. It left the mesh and shadow map resolutions open, so these figures rest on my working values:
>
> - **Triangles:** 8,237 beads at 320 triangles each, plus about 1.05 million for the displaced globe. This is the moment around 2025 when every bead is present.
> - **Particles:** 0, because the beads are instanced meshes and are already counted under triangles.
> - **Shadow maps:** two at 4096×4096, one for the key light and one for the sky dome. Both are redrawn for each of the 64 samples.
> - **Full-screen passes:** accumulation, tone mapping with dithering, and text compositing. Accumulation runs once per sample, and the other two run once per output frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that another computer would render it, so I had no details of its GPU, memory or operating system, and the plan names none.
>
> The plan does imply some minimum capabilities:
>
> - **GPU:** a real, hardware-accelerated one that headless Chromium can use through WebGL2. I loosely pictured an ordinary modern discrete GPU, not a render farm or a particular card.
> - **Graphics features:** floating-point render targets for the 64-sample accumulation, and 4096×4096 shadow maps.
> - **Memory:** modest by GPU standards. The scene is about 3.7 million triangles, mostly instanced, with two shadow maps and a few 1080p buffers.
> - **Software:** Node, Chromium through Puppeteer, and `ffmpeg`. No network is needed at render time.
>
> The heavy part is repetition: 480 frames × 64 samples is 30,720 scene draws, each with two shadow map updates. A slower GPU should produce essentially the same film, only later. With no usable GPU, Chromium would fall back to software rendering, which could be impractically slow at these settings.
>
> Because the machine is unknown, the plan includes resumable frames and a `--samples 32` option that halves the sampling work, at the cost of slightly rougher shadows and motion blur. I haven't tested any of this on the target machine, so production should start with a short benchmark there, using the frames around 299. If you know the GPU model, I can set the sample count and shadow map sizes to suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Bead, One Million

### Creative
- **Concept**: **Every bead is one million people.** Coloured beads rain onto a chalk-white globe where people actually live. The film begins in 1825 with about 1,100 beads and ends in 2025 with about 8,237. None of them are decorative: the number of beads at rest always equals the world population for that year, in millions.
- **Look**: **Setting:** a physical model in soft daylight, not a glowing planet in space. The globe is matte chalk with carved coastlines, on a pale blue-grey backdrop (`#C4D0D4`). - **Beads:** satin-glazed, with real contact shadows. They pile into hills over India, eastern China, Java and the Nile. - **Colour means region:**
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Sources:** Our World in Data's long-run country series (HYDE, Gapminder, UN) for 1825–1949, and UN World Population Prospects 2024 for 1950–2025. - **Anchors for checking (billions):**
- **Technical plan**
- **1. Precompute (Node, seeded, saved to disk)**: `beads.bin`: for each bead, its region, country, arrival time, removal time, resting position and finale slot. - **Landing sites:** Natural Earth city points weighted by population, with spacing constrained to land. - **Piles:** each bead drops in arrival order and rolls until it is supported by the globe or by other beads, using a spatial hash. This gives believable heaps with no live physics, [...]
- **2. Scene (Three.js, WebGL2)**: **Beads:** one `InstancedMesh`, with motion calculated in the vertex shader from time and per-bead attributes. The fall is gravity-shaped, lasts about 14 frames and ends in one small bounce. A higher-detail mesh is used for the macro shot. - **Globe:** a displaced sphere using a land mask and distance field from Natural Earth 50m. It has bevelled coasts, fine chalk grain and a slightly smoother [...]
- **3. Image quality: 64 accumulated samples per frame**: Each output frame averages 64 sub-renders in a floating-point buffer. Every sub-render shifts: - **time**, for true 180° motion blur on the falling beads - **subpixel position**, for clean edges on thousands of small spheres - **lens position**, for real depth of field in the macro shot - **key-light position**, for soft area shadows - **a sky-dome light direction with its own shadow map**, for [...]
- **4. Text**: Text is drawn on a separate transparent canvas and composited after accumulation, so it stays sharp. The year advances in decade steps during the growth section. The tenths digit rolls while the whole-billion digit holds still, so the figure stays readable at full speed.
- **5. Sound, generated from the same data**: Each bead landing triggers a short ceramic tick, panned by its screen position. Single taps become rain, then a roar. A low tone marks each billion. The roar clears for the finale, leaving the last bead's single tap. The audio is synthesised offline to a 48 kHz WAV, and the film works fully on mute.
- **6. Render handoff**: **Deterministic frames:** `renderFrame(n)` depends only on the frame number, with no clock and no unseeded randomness. - **Capture:** Puppeteer drives headless Chromium with GPU enabled and writes numbered PNGs. Existing valid frames are skipped, so an interrupted render resumes. - **Self-contained:** fonts, map data and population data are local, and package versions are pinned. No network is [...]
- **Checks before handoff**: 1. The count of resting beads matches the population table for every year. 2. No beads overlap visibly, float, or pass through the globe in flight. 3. Stills at frames 20, 59, 120, 180, 240, 299, 335, 371, 420 and 479 are reviewed at full resolution for composition and legibility. 4. A low-sample preview of the full film confirms the pacing, especially the 1950–2025 downpour and the reading time [...]

### Lines that mention the render machine or graphics hardware
- **Capture:** Puppeteer drives headless Chromium with GPU enabled and writes numbered PNGs. Existing valid frames are skipped, so an interrupted render resumes.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 1.000 |
| Triangles | 3,684,416 | 1.000 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 33,554,432 | 1.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.714** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 108.4 s | 108.2 s | 81.6 s | 2 | 827 | 0 | 10,735 | 7,573 | $0.2213 |
| 2 | 7.8 s | 7.6 s | 5.2 s | 4 | 11,008 | 827 | 717 | 356 | $0.1026 |
| 3 | 6.4 s | 6.1 s | 6.4 s | 4 | 746 | 11,835 | 497 | 0 | $0.0183 |
| **Total** | 122.6 s | 121.9 s |  | 10 | 12,581 | 12,662 | 11,949 | 7,929 | $0.3422 |
