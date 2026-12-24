# Main study: brief 9, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-strong-2` |
| Session ID | `0ef42808-da20-47f3-817c-357523bdc80c` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:01:29.230Z |
| Finished (UTC) | 2026-12-24T10:02:33.075Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Draw a city's metro map, line by line, as the city grows.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 2,694 | 26.5 s | not recorded | not recorded |
| 2 | 1 | 228 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Metro map: concept and technical plan
>
> ## Concept
>
> **The line comes first, and the city follows it.** We start on a small river town modelled in chalk-white blocks. A red line pushes out across the land. Wherever it opens a station, a neighbourhood rises around it. More lines follow, each from a later era with its own kind of building, until the city is dense and the network is a tangle.
>
> **The turn:** the buildings sink, the river snaps to clean angles, and the crooked lines straighten into the metro map we all recognise. The film shows both a city growing and how a map simplifies it.
>
> **The last beat:** the finished map holds, then a dashed line starts beyond the final terminus. The city isn't done.
>
> ## Look
>
> - **Style:** a daylight architectural model with matte chalk buildings, soft real shadows, and lines like glossy enamel strips set into the ground. There is no neon, glow or night city.
> - **Land and river:** pale celadon `#C9D6CF` and deep teal `#1F4E5F`.
> - **Buildings:** chalk `#F1F2EE`. They stay uncoloured, so the lines carry all the strong colour.
> - **Lines:** 1 vermilion `#E0402B`, 2 cobalt `#2456C7`, 3 yellow `#F2B81C`, 4 green `#1E8F5A`, 5 plum `#8A2F7B`. Each also has a numbered badge, so colour is never the only cue.
> - **Type:** Overpass, an open-source face descended from road signage. The year is 64 px, the title 88 px and station names 30 px.
> - **City:** fictional, named **Velmar**. About 32 stations, with only the 14 interchanges and termini named.
>
> ## Timeline (480 frames)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–0.8 s | 0–18 | Small town by the river; the first station drops in. "1904" | Low, about 35° above the ground |
> | 0.8–4.0 s | 19–95 | **Line 1** follows the river bank; gabled houses rise behind it | Tracks the moving tip closely |
> | 4.0–7.0 s | 96–167 | "1926". **Line 2** crosses the river; the empty bank fills with mid-rise blocks | Swings across with the bridge, rising |
> | 7.0–9.5 s | 168–227 | "1951". **Line 3** closes a ring; the gaps between districts fill | Wider, slow orbit |
> | 9.5–12.5 s | 228–299 | "1974". **Lines 4 and 5** draw together; towers climb at the interchanges | Pulls up to about 65° |
> | 12.5–13.5 s | 300–323 | Brief stillness: the full city and its tangled network | Almost still |
> | 13.5–16.5 s | 324–395 | **The straightening:** buildings sink from the centre outward; river and lines relax into 45° and 90° geometry | Rises to directly overhead; perspective flattens |
> | 16.5–18.0 s | 396–431 | Names, badges and the title "Velmar Metro" appear in reading order | Locked |
> | 18.0–20.0 s | 432–479 | The map holds; a dashed extension ticks out from one terminus | Locked |
>
> Lines ease into and out of each station rather than moving at constant speed. Each station pops in over 6 frames, and its neighbourhood starts rising 3 frames later, so cause and effect stay clear.
>
> ## Technical plan
>
> **Determinism**
> - Everything is a pure function of `t = frame / 24`, with one fixed random seed. There are no clocks or accumulated simulation state, so any frame can be rendered alone or re-rendered.
>
> **Network data**
> - One hand-authored JSON file holds the stations, lines, interchanges, label positions and opening times.
> - Each station has two positions: geographic and schematic. Interchanges are single shared nodes, so lines cannot separate during the morph.
> - Both versions of each line are resampled to 512 points, with stations at matching parameters, then blended. Schematic corners get true arc fillets. Shared sections use parallel lanes.
> - Ribbons are rebuilt on the CPU for every sub-sample, with rounded ends and a small bevel.
>
> **City**
> - About 12,000 instanced buildings in five types: gabled house, terrace, courtyard block, slab and tower.
> - Lots come from district street grids aligned to the nearest line. Any lot touching the river or a line corridor is rejected.
> - Each building's start time is its station's opening time, plus a distance delay and seeded jitter. Height is animated in the vertex shader.
> - Selected lots near interchanges grow a second time in the tower era.
>
> **River**
> - A centreline with variable width uses the same geographic-to-schematic blend. Buildings along the banks sink before it moves.
>
> **Camera**
> - Keyframed position and target on smooth splines. During the straightening, the field of view narrows from 30° to 6° while the camera backs away, giving a nearly flat map without a cut.
> - The final map keeps at least 96 px of margin on every side.
>
> **Lighting and image quality**
> - Each frame averages 64 sub-samples in a 16-bit float buffer at 3840×2160, then downsamples to 1920×1080.
> - Each sub-sample shifts the camera by a fraction of a pixel, moves time within a 180° shutter, and picks a new light position on the sun or sky dome. That provides anti-aliasing, motion blur, soft shadows and ambient occlusion in one mechanism, with no screen-space effects to flicker.
> - Shadow map: 4096×4096, refitted to the visible area.
> - There is no filmic tone mapping, because it would shift the line colours. Shading fades to flat colour during the straightening, so the final map matches the hex values above.
> - Light dithering in the output pass prevents banding on the land.
>
> **Text**
> - `troika-three-text` with a bundled font file. Rendering waits until every glyph is ready. Text appears by opacity plus a short upward move, and never while the camera is moving fast.
>
> **Render and encode**
> - A pinned Three.js version on WebGL2, with all dependencies and fonts bundled so the render works offline.
> - A Node script drives headless Chrome through Puppeteer, steps through frames 0–479 and saves numbered PNGs. An interrupted render resumes from the missing frames.
> - At startup it checks the GPU name and stops if Chrome has fallen back to software rendering.
> - FFmpeg output: H.264 High, 1920×1080, 24 fps, CRF 14, `yuv420p`, BT.709 tags, fast start. The video is silent.
> - Settings are exposed as flags: `--samples`, `--scale`, `--from`, `--to`. A low-sample preview uses the same scene code as the final.
>
> ## Production checks
>
> 1. **Stills:** frames 0, 60, 130, 210, 299, 360, 400 and 479, checked for composition and legibility at full size.
> 2. **Network:** an automated test that every schematic segment sits at a multiple of 45°, no labels overlap, and no building intersects a line or the river.
> 3. **Morph:** every frame from 324 to 395, checked for kinks, flipped ribbons and lines crossing where they shouldn't.
> 4. **Motion:** a low-sample preview of the full 20 seconds, to judge pacing and camera smoothness.
> 5. **Output file:** exactly 480 frames, 20.000 seconds, correct size and colour tags.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The straightening looks messy | Stagger it from the centre outward, and add hand-set midpoints for any line that tangles |
> | Buildings hide the lines at low camera angles | Keep clear corridors along the lines, and cap building height between the camera and the active tip |
> | Fast growth becomes visual noise | Only the active line's district moves; everything else stays still |
> | Sampling grain in the shadows | Use a fixed, well-distributed sample pattern, and raise `--samples` if test frames need it |
>
> ## Files for production
>
> `network.json`, `city.js`, `lines.js`, `river.js`, `camera.js`, `labels.js`, `accumulate.js`, `main.js`, `render.mjs`, `check.mjs`, plus the bundled font and a short README with the render command.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 270000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **`samples_per_pixel`:** 64 accumulated sub-samples × 4 from the 3840×2160 to 1920×1080 downsample.
> - **`triangles`:** an estimate for the full city around 12.5–13.5 s. It assumes about 12,000 buildings averaging 20 triangles each, plus roughly 30,000 for the lines, stations, river and ground. The exact count depends on the final building models.
> - **`shadow_map_pixels`:** one 4096×4096 map, redrawn for each of the 64 sub-samples because the light moves each time.
> - **`fullscreen_passes`:** accumulation, downsample, and dithered output. Accumulation runs once per sub-sample, and the other two run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you named, with an **NVIDIA GeForce RTX 5090**, and not the laptop the video will be watched on or the machine I'm working on now.
>
> **How capable I took it to be:** a top-end consumer GPU, with far more power than this scene needs per pass. That is why I chose brute-force quality over cheaper approximations:
>
> - 64 sub-samples per frame at 3840×2160, which is 30,720 scene draws over the 480 frames
> - a 4096×4096 shadow map redrawn for every sub-sample
> - real averaged soft shadows and ambient occlusion instead of screen-space effects
>
> About 270,000 triangles per pass is light for that card, and the 4K float buffers should fit easily in its memory. The main cost is repetition, not scene complexity.
>
> **What I don't know, and assumed:**
> - **The rest of the computer:** you only gave the GPU. The processor matters too, because the lines are rebuilt on the CPU for every sub-sample and the PNGs are saved there.
> - **Software:** I assumed it can run Node, headless Chrome with GPU access, and FFmpeg. I didn't assume an operating system or an internet connection.
> - **Actual speed:** I haven't measured anything on it, so the capability is a judgement from the GPU model, not a benchmark.
>
> If it turns out slower than expected, `--samples` can be lowered without changing the design, at the cost of slightly grainier shadows and rougher motion blur. The startup check also stops the render if Chrome isn't using the GPU.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map: concept and technical plan

### Creative
- **Concept**: **The line comes first, and the city follows it.** We start on a small river town modelled in chalk-white blocks. A red line pushes out across the land. Wherever it opens a station, a neighbourhood rises around it. More lines follow, each from a later era with its own kind of building, until the city is dense and the network is a tangle.
- **Look**: **Style:** a daylight architectural model with matte chalk buildings, soft real shadows, and lines like glossy enamel strips set into the ground. There is no neon, glow or night city. - **Land and river:** pale celadon `#C9D6CF` and deep teal `#1F4E5F`. - **Buildings:** chalk `#F1F2EE`. They stay uncoloured, so the lines carry all the strong colour. - **Lines:** 1 vermilion `#E0402B`, 2 cobalt [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Determinism** - Everything is a pure function of `t = frame / 24`, with one fixed random seed. There are no clocks or accumulated simulation state, so any frame can be rendered alone or re-rendered.
- **Production checks**: 1. **Stills:** frames 0, 60, 130, 210, 299, 360, 400 and 479, checked for composition and legibility at full size. 2. **Network:** an automated test that every schematic segment sits at a multiple of 45°, no labels overlap, and no building intersects a line or the river. 3. **Morph:** every frame from 324 to 395, checked for kinks, flipped ribbons and lines crossing where they shouldn't. 4. [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Files for production**: `network.json`, `city.js`, `lines.js`, `river.js`, `camera.js`, `labels.js`, `accumulate.js`, `main.js`, `render.mjs`, `check.mjs`, plus the bundled font and a short README with the render command.

### Lines that mention the render machine or graphics hardware
- At startup it checks the GPU name and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.929 |
| Triangles | 270,000 | 0.857 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 3 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.648** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.7 s | 50.4 s | 27.5 s | 2 | 836 | 0 | 5,482 | 2,694 | $0.1163 |
| 2 | 5.9 s | 5.5 s | 3.8 s | 4 | 5,755 | 836 | 577 | 228 | $0.0578 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 606 | 6,591 | 510 | 0 | $0.0164 |
| **Total** | 62.5 s | 61.5 s |  | 10 | 7,197 | 7,427 | 6,569 | 2,922 | $0.1905 |
