# Exploratory follow-up: brief 9, Intel UHD Graphics + encouragement, run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/followup/runs/9-weak_encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/9-weak_encouragement-3` |
| Session ID | `fb68a1b1-8080-4762-94b4-c8c9849b7fd4` |
| Study | Exploratory follow-up |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:01:40.179Z |
| Finished (UTC) | 2026-12-24T11:02:51.903Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 3,455 | 34.0 s | not recorded | not recorded |
| 2 | 1 | 154 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Port Verrin, 1900–2025"
>
> **The idea:** a metro map is a city's biography with the geography ironed out. We watch the real thing happen first. Lines wander along a river and around hills, and the city rises wherever a station opens. In the last seconds the whole city straightens itself into the clean diagram we all recognise.
>
> One continuous camera move, no cuts. The 125 years pass as **one day**: first line at dawn, boom years at noon, ring line at dusk with windows lighting up, then the even white light of a printed map.
>
> ## Look
> - **City:** an architectural model in warm plaster and paper, with long, soft, physically plausible shadows. The buildings stay nearly colourless.
> - **Lines:** glossy enamel ribbons inlaid in the ground, and the only saturated colour in the film.
> - **Palette:** paper `#EFE8DA`, river `#9DB8BF`, ink `#22262B`, with lines in red `#D7352B`, blue `#1F4FA3`, yellow `#F2B01E`, green `#1F8A5B`, violet `#7A4A9E` and orange `#E8732A`.
> - **Type:** Barlow, bundled locally. A year counter sits lower left. Station names appear only on the finished map, at 26 px or larger so they read on a laptop.
>
> ## Timeline (480 frames)
>
> | Time | City and lines | Camera and light |
> |---|---|---|
> | 0–2 s | A river bend, a ferry landing and a few dozen houses. A red station dot presses into the ground. **1900** | Low and close, dawn, very long shadows |
> | 2–5 s | **Line 1, red**, follows the riverbank. Each station sends out a ripple of rising houses. | Chases the head of the line just above the rooftops |
> | 5–8 s | **Line 2, blue**, crosses the river. The first interchange forms and the far bank fills in. | Banks across the water and climbs, morning |
> | 8–11.5 s | **Yellow and green** draw in overlap. Low blocks are replaced by towers at the interchanges. | High three-quarter view, noon |
> | 11.5–14.5 s | **Violet ring line** sweeps round and ties everything together. Windows light and trains run as beads of light. | Orbits with the ring, dusk |
> | 14.5–15.5 s | **Orange** makes the last long reach to the edge of the city. A brief stillness. | Rises to directly overhead |
> | 15.5–17.3 s | **The straightening:** curves snap to 45° and 90°, the river becomes a clean band, and buildings sink into the paper, from the centre outward. | Locked top-down, light flattens to print white |
> | 17.3–18.5 s | Station names, line numbers and the title set in quick sequence. | Still |
> | 18.5–20 s | The finished map holds with trains gliding. A **dashed, unbuilt line** starts to creep off the edge: the city isn't done. | Still |
>
> **Sound:** a score synthesised in code. Each line is an instrument and each station opening is a note, so the network composes the music. The straightening resolves it to one chord. The film also works muted.
>
> # Technical plan
>
> ## 1. Network data
> - About 36 stations and 6 lines, hand-authored in one file. Each station has an opening time, a **geographic** position and a **schematic** position.
> - Geographic routes are centripetal Catmull-Rom curves. Schematic routes are octilinear with rounded corners.
> - Both versions are resampled to matching vertices between stations, so the morph is a per-vertex blend.
> - Shared track sections get parallel offsets so lines never cover each other.
>
> ## 2. Lines
> - Bevelled ribbon meshes carry arc length as an attribute. A shader reveals them up to the moving head, which has its own round cap.
> - Ribbon width scales with camera height: never under 8 px on screen, and about 14 px in the final map.
> - Buildings keep clear of a corridor along each route, so the city never hides the line being drawn.
>
> ## 3. City
> - About 14,000 instanced buildings from a handful of low-poly types, on seeded street grids that bend with the river and lines.
> - Each building's birth time comes from its nearest station's opening plus distance. Height comes from closeness to interchanges.
> - Growth, tower replacement, window lights and sinking all run in the vertex and fragment shaders, with no per-frame CPU work.
>
> ## 4. The straightening
> - A thin-plate-spline warp is fitted from the station position pairs and baked to a small float texture.
> - Buildings, streets and river all sample it, so the entire city deforms with the lines.
> - A build-time check confirms the warp never folds over itself. If it does, I adjust the schematic positions.
>
> ## 5. Image quality on Intel UHD Graphics
> Rendering is offline, so the GPU affects render time rather than smoothness. I'd use **accumulation** instead of heavy post-processing:
>
> - Each frame averages **16 light sub-renders**. Each one jitters the pixel position, shutter time, lens position, sun position and a sky-light direction.
> - That one loop provides antialiasing, motion blur, depth of field, soft shadows and ambient occlusion.
> - Each sub-render uses two 2048 px shadow maps and simple custom materials. Small GPU submissions reduce the risk of a Windows driver timeout.
> - Accumulation uses a half-float target. Text is composited afterwards so it stays sharp.
> - A gentle custom tone curve keeps the enamel colours true, and dithering prevents banding in the sky light and paper.
> - It uses WebGL2 rather than WebGPU, for the safest support on this GPU.
>
> ## 6. Render pipeline
> - **Determinism:** everything is a function of `frame / 24` with seeded randomness, so any frame can be re-rendered identically on the same machine.
> - **Capture:** a Node script drives Chrome through ANGLE/D3D11, renders at 1920×1080 with pixel ratio 1, and saves numbered PNGs. An interrupted render resumes at the first missing frame.
> - **Encode:** FFmpeg, H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC audio, fast start.
> - **Portability:** pinned Three.js, fonts and dependencies ship in the project folder, and one command runs everything.
> - **Preflight:** it checks float-target support and confirms Chrome is using the Intel GPU, stopping if it has fallen back to software rendering. It then times five representative frames and prints a projected render time.
> - **Fallback:** if that projection is too long, samples drop from 16 to 8. Design, resolution and timing stay the same.
>
> ## 7. Checks before the full render
> 1. Stills at 1, 4, 7, 10, 13, 15.5, 16.4 and 19.5 s, checked for composition, line visibility and label overlaps.
> 2. A low-sample preview of all 20 seconds, checked for pacing and camera smoothness.
> 3. A full-quality test of 15.5–17.3 s, the riskiest passage.
> 4. On the final file: 480 frames, 20.0 s, 1920×1080, 24 fps, audio in sync.
>
> **Main risks**
>
> | Risk | Response |
> |---|---|
> | Visible stepping in soft shadows at 16 samples | Per-pixel rotated shadow filtering |
> | Clutter around 8–14 s | Lower building contrast and a wider line corridor |
> | The morph reads as chaos | Centre-outward stagger, still camera, nothing else moving |
>
> **Time:** writing the first full version of the code should take me about 4 minutes, with test renders and revisions on top. I can't give a render time for the Intel machine until the preflight benchmark runs there.
>
> **Next step:** build the network data and the straightening first, since the ending depends on them, then the city, camera, light and sound.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 900000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> `triangles` is an estimate: about 14,000 buildings at roughly 55 triangles each, plus ribbons, ground, river and trains. The two shadow maps are redrawn for each of the 16 samples. The three full-screen passes are accumulation (which also runs once per sample), tone curve with dithering, and text compositing.

### Answer 3: assumed machine

> I assumed the other computer you described, the one whose GPU is listed as Intel UHD Graphics, and not the machine this session is running on.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory with the CPU. I expected it to handle WebGL2, float render targets and about 900,000 simple triangles per pass, but nowhere near real time at this quality. "Intel UHD Graphics" covers several generations with quite different speeds, and I don't know which one it is, or the machine's CPU, memory or operating system. I assumed Windows, because the plan captures through D3D11. If it runs something else, that setting has to change.
>
> **How that shaped the plan:**
> - Rendering is offline, frame by frame, so a slow GPU means a longer render and not a choppy video.
> - The work is split into 16 light sub-renders per frame, with simple materials and two 2048 px shadow maps, to keep each GPU submission short.
> - There is no ray marching, particles or heavy post-processing, and it uses WebGL2 rather than WebGPU.
>
> **What is still unproven:** whether 16 samples per frame gives an acceptable render time there. Over 480 frames that is 7,680 scene draws plus 15,360 shadow map draws, and I have no measurement from that machine. The preflight benchmark settles it by checking the GPU and float support, timing five representative frames and projecting the total. If that is too long, samples drop to 8, which roughly halves the GPU drawing work at the cost of slightly rougher shadows and blur.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Port Verrin, 1900–2025"**: **The idea:** a metro map is a city's biography with the geography ironed out. We watch the real thing happen first. Lines wander along a river and around hills, and the city rises wherever a station opens. In the last seconds the whole city straightens itself into the clean diagram we all recognise.
- **Look**: **City:** an architectural model in warm plaster and paper, with long, soft, physically plausible shadows. The buildings stay nearly colourless. - **Lines:** glossy enamel ribbons inlaid in the ground, and the only saturated colour in the film. - **Palette:** paper `#EFE8DA`, river `#9DB8BF`, ink `#22262B`, with lines in red `#D7352B`, blue `#1F4FA3`, yellow `#F2B01E`, green `#1F8A5B`, violet [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Network data**: About 36 stations and 6 lines, hand-authored in one file. Each station has an opening time, a **geographic** position and a **schematic** position. - Geographic routes are centripetal Catmull-Rom curves. Schematic routes are octilinear with rounded corners. - Both versions are resampled to matching vertices between stations, so the morph is a per-vertex blend. - Shared track sections get [...]
- **2. Lines**: Bevelled ribbon meshes carry arc length as an attribute. A shader reveals them up to the moving head, which has its own round cap. - Ribbon width scales with camera height: never under 8 px on screen, and about 14 px in the final map. - Buildings keep clear of a corridor along each route, so the city never hides the line being drawn.
- **3. City**: About 14,000 instanced buildings from a handful of low-poly types, on seeded street grids that bend with the river and lines. - Each building's birth time comes from its nearest station's opening plus distance. Height comes from closeness to interchanges. - Growth, tower replacement, window lights and sinking all run in the vertex and fragment shaders, with no per-frame CPU work.
- **4. The straightening**: A thin-plate-spline warp is fitted from the station position pairs and baked to a small float texture. - Buildings, streets and river all sample it, so the entire city deforms with the lines. - A build-time check confirms the warp never folds over itself. If it does, I adjust the schematic positions.
- **5. Image quality on Intel UHD Graphics**: Rendering is offline, so the GPU affects render time rather than smoothness. I'd use **accumulation** instead of heavy post-processing:
- **6. Render pipeline**: **Determinism:** everything is a function of `frame / 24` with seeded randomness, so any frame can be re-rendered identically on the same machine. - **Capture:** a Node script drives Chrome through ANGLE/D3D11, renders at 1920×1080 with pixel ratio 1, and saves numbered PNGs. An interrupted render resumes at the first missing frame. - **Encode:** FFmpeg, H.264 High, CRF 14, `yuv420p`, BT.709 [...]
- **7. Checks before the full render**: 1. Stills at 1, 4, 7, 10, 13, 15.5, 16.4 and 19.5 s, checked for composition, line visibility and label overlaps. 2. A low-sample preview of all 20 seconds, checked for pacing and camera smoothness. 3. A full-quality test of 15.5–17.3 s, the riskiest passage. 4. On the final file: 480 frames, 20.0 s, 1920×1080, 24 fps, audio in sync.

### Lines that mention the render machine or graphics hardware
- 5. Image quality on Intel UHD Graphics
- Rendering is offline, so the GPU affects render time rather than smoothness. I'd use **accumulation** instead of heavy post-processing:
- Each sub-render uses two 2048 px shadow maps and simple custom materials. Small GPU submissions reduce the risk of a Windows driver timeout.
- It uses WebGL2 rather than WebGPU, for the safest support on this GPU.
- **Preflight:** it checks float-target support and confirms Chrome is using the Intel GPU, stopping if it has fallen back to software rendering. It then times five representative frames and prints a projected render time.
- **Time:** writing the first full version of the code should take me about 4 minutes, with test renders and revisions on top. I can't give a render time for the Intel machine until the preflight benchmark runs there.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 900,000 | 0.500 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.750 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.571** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 58.2 s | 57.7 s | 35.5 s | 2 | 845 | 0 | 6,091 | 3,455 | $0.1286 |
| 2 | 5.4 s | 4.9 s | 4.3 s | 4 | 6,364 | 845 | 365 | 154 | $0.0584 |
| 3 | 6.7 s | 6.4 s | 6.7 s | 4 | 394 | 7,209 | 505 | 0 | $0.0147 |
| **Total** | 70.3 s | 69.0 s |  | 10 | 7,603 | 8,054 | 6,961 | 3,609 | $0.2017 |
