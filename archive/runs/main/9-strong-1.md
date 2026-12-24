# Main study: brief 9, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-strong-1` |
| Session ID | `e7ff5116-b835-49c6-aa73-fc65cd2a6dc1` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:28:35.089Z |
| Finished (UTC) | 2026-12-24T07:30:11.883Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 5,897 | 58.6 s | not recorded | not recorded |
| 2 | 1 | 207 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Metro map: concept and technical plan
>
> ## Concept
>
> **The city becomes its own map.** We begin low over a river bend with a few houses and one station. Each metro line is drawn across the land as a thick coloured band, and the city rises around its stations. After six lines, the camera is directly overhead. The buildings sink away, the wandering lines straighten into clean 45° angles, and the living city becomes the diagram on the station wall.
>
> Everything is one continuous shot. The city is fictional and called **Orrin**.
>
> ### Look
> - **City:** a white architectural model in soft daylight. Ground is `#E4E8E5`, buildings are `#F4F5F2` and the river is `#A9C4D4`.
> - **Colour:** only the metro lines are saturated, so the eye always follows the newest one. There is no glow, neon or particles.
> - **Lines:** slightly raised, smooth bands like enamel inlay. Stations are white discs with dark rings, and interchanges are larger.
> - **Type:** Hammersmith One, for its transit-signage character. A year counter sits lower left at about 64 px. Final station names are at least 28 px, readable full screen on a laptop.
>
> ### Timeline (480 frames)
>
> | Time | Frames | What happens |
> |---|---|---|
> | 0:00–0:01.5 | 0–35 | Low view of the river, a few houses and one station. Year: 1900. |
> | 0:01.5–0:05 | 36–119 | **Line 1, red** follows the south bank. The camera travels with its tip, and buildings rise as each station opens. |
> | 0:05–0:07.5 | 120–179 | **Line 2, blue** makes the first river crossing and the first interchange. The far bank starts to fill. |
> | 0:07.5–0:09.5 | 180–227 | **Line 3, yellow** cuts diagonally through the centre, where towers begin to grow. |
> | 0:09.5–0:11 | 228–263 | **Line 4, green** draws a ring and closes on its own start point. |
> | 0:11–0:13.25 | 264–317 | **Line 5, violet** (west) and **Line 6, ink** (east) overlap as growth reaches its fastest. |
> | 0:13.25–0:14.25 | 318–341 | A breath: the full city, small trains moving, camera almost overhead. |
> | 0:14.25–0:16.75 | 342–401 | **The turn.** Buildings sink first, then the lines and river straighten outward from the centre. |
> | 0:16.75–0:17.75 | 402–425 | Station names and the title "Orrin Metro" appear. |
> | 0:17.75–0:20 | 426–479 | The finished map holds. In the last second or so, a dashed seventh line starts eastward: the city isn't done. |
>
> **Sound:** a quiet synthesised track. Each line adds one musical part, each station opening is a soft mallet note, and the parts resolve to one chord as the map straightens. The film must also work muted.
>
> ## Technical plan
>
> ### 1. Map data
> The world is 160 × 90 units, so one unit equals 12 px in the final view. I will author only the schematic map:
>
> | Element | Colour | Starting waypoints (x, y) |
> |---|---|---|
> | River, 5 units wide | `#A9C4D4` | (-80,22) (-30,22) (-10,2) (20,2) (44,-22) (80,-22) |
> | Line 1 | `#D7263D` | (-64,8) (-28,8) (-14,-6) (16,-6) (38,-28) (62,-28) |
> | Line 2 | `#1F5FBF` | (0,36) (0,-36) |
> | Line 3 | `#F2B705` | (-52,-30) (-24,-30) (24,18) (62,18) |
> | Line 4, closed ring | `#1E9E6A` | (±26,10) (±14,22) (±14,-30) (±26,-18) |
> | Line 5 | `#7A3E9D` | (-44,38) (-44,-38) |
> | Line 6 | `#22282E` | (48,34) (48,-36) |
> | Line 7, dashed | `#C2578A` | (26,4) (70,4) |
>
> **The geographic version is the same map passed through a smooth 2D warp**, about 5.5 units of displacement at a 60-unit wavelength plus 1.2 units at 25. The final morph reduces that warp to zero. Interchanges stay joined and river crossings stay correct throughout, because everything moves through the same field. The gradient is kept below 1 so the map cannot fold.
>
> ### 2. Scene components
> - **Lines and river:** ribbons with 512 samples along their length, rebuilt on the CPU for each time slice. Lines are 1.5 units wide with a bevelled profile and a round drawing tip. Small height offsets keep crossings clean.
> - **Buildings:** about 9,000 instanced boxes in seeded street blocks, excluded from the river and line corridors. Each has up to three growth events, triggered by nearby station openings, so the centre gets denser and taller over time. The shadow pass uses the same growth code.
> - **Trains:** small white capsules moving along completed lines, removed before the morph.
> - **Text:** `troika-three-text` with a locally bundled font. Rendering waits until all text is ready. Only termini and interchanges are labelled, with hand-set label positions.
> - **Camera:** a 20° perspective lens on one smooth path, from about 38° pitch to straight down. Looking straight down at a flat map, perspective has no visible distortion, so no camera swap is needed. The final height is about 255 units.
>
> ### 3. Light and image quality
> The RTX 5090 allows a multi-sample accumulation render instead of screen-space effects:
> - **128 samples per frame:** 16 time slices × 8 jittered samples, averaged in a linear floating-point buffer.
> - Each sample shifts the pixel position, the sun position and a second light drawn from the sky dome. This gives antialiasing, soft shadows, true ambient occlusion and 180° motion blur together.
> - Two 4096² shadow maps are updated per sample. The same sample pattern is used on every frame to prevent flicker.
> - Lighting fades to flat colour during the morph, so the final map uses the exact line colours. There is no tone mapping, and light dithering prevents banding.
>
> ### 4. Deterministic rendering
> - Three.js uses `WebGLRenderer`, with package versions pinned and all assets local.
> - `renderFrame(n)` depends only on the frame number and a fixed seed. It uses no clock or accumulated state, so any frame can be rendered alone.
> - One `timeline.js` file drives lines, buildings, camera, text and sound.
> - Playwright runs Chrome with hardware acceleration. The script reads the GPU name and **stops if it finds a software renderer**.
> - Frames are saved as numbered PNGs, so an interrupted render can resume.
>
> ### 5. Output
> - FFmpeg encodes 480 frames at 1920×1080 and 24 fps to H.264 High, `yuv420p`, CRF 14, preset slow, with explicit BT.709 conversion and tags and `+faststart`.
> - Audio is synthesised offline from the timeline as 48 kHz stereo and encoded as AAC at 320 kbps.
>
> ```
> /src     timeline.js  map-data.js  warp.js  ribbons.js  city.js
>          camera.js  labels.js  accumulate.js  main.js
> /audio   synth.js
> /render  render.mjs  encode.mjs  verify.mjs
> /assets  fonts/
> /out     frames/  orrin-metro.mp4
> ```
>
> ### 6. Production order and checks
> 1. **Flat map first:** approve the final composition as a still, checking label collisions, margins and line contrast.
> 2. **Motion preview:** grey-box city at low sample count, to set the pace of the lines, camera and morph.
> 3. **City and light:** add building growth, materials and accumulation.
> 4. **Type and sound:** add the labels, year counter and soundtrack.
> 5. **Test stills:** frames 0, 90, 170, 260, 330, 370, 400 and 479 at full quality.
> 6. **Final render and verification:** confirm 480 frames, 20.0 seconds, resolution, frame rate and colour tags, then watch the whole film.
>
> **Main points to watch:**
> - Buildings must be fully down before the lines move through their space.
> - The newest line's tip must never be hidden behind a tower. Heights along its path are capped until the camera is high enough.
> - The finished map needs at least two seconds on screen to be read.
>
> If sampling needs to be reduced, the count drops from 128 to 64 with no change to the design.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 180000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the full city at about 0:13–0:14. The triangle count is an estimate: about 108,000 for the 9,000 buildings, with the rest for lines, river, stations and trains. The two full-screen passes are the accumulation blend, which runs once per sample, and the final resolve with dithering, which runs once per frame.

### Answer 3: assumed machine

> I assumed the separate render machine you described, with an NVIDIA GeForce RTX 5090, not the laptop the video will be watched on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory. That is why the plan uses brute-force quality: 128 samples per pixel, with two 4096² shadow maps redrawn for every sample. The scene itself is light for that card, at roughly 180,000 triangles, no ray marching and only two full-screen passes. I expect GPU memory to be a non-issue.
>
> **What I don't know:** you only specified the GPU, so the rest is unconfirmed:
> - **CPU:** this matters because the plan rebuilds the line ribbons on the CPU for each of the 16 time slices per frame, and also uses it for PNG saving and x264 encoding. These steps could be the bottleneck instead of the GPU.
> - **Operating system and drivers:** I haven't assumed these match your Windows machine. Chrome also has to actually use the GPU, so the render script stops if it finds a software renderer.
> - **RAM and disk:** I assumed ordinary workstation levels, enough for 480 PNG frames at 1920×1080.
>
> I haven't measured anything on that machine, so its capability is my expectation, not a benchmark. The full-quality test stills in the production order will show the real cost per frame. If it's too slow, the plan's fallback is 64 samples, with no change to the design.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map: concept and technical plan

### Creative
- **Concept**: **The city becomes its own map.** We begin low over a river bend with a few houses and one station. Each metro line is drawn across the land as a thick coloured band, and the city rises around its stations. After six lines, the camera is directly overhead. The buildings sink away, the wandering lines straighten into clean 45° angles, and the living city becomes the diagram on the station wall.
- **Look**: **City:** a white architectural model in soft daylight. Ground is `#E4E8E5`, buildings are `#F4F5F2` and the river is `#A9C4D4`. - **Colour:** only the metro lines are saturated, so the eye always follows the newest one. There is no glow, neon or particles. - **Lines:** slightly raised, smooth bands like enamel inlay. Stations are white discs with dark rings, and interchanges are larger. - [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Map data**: The world is 160 × 90 units, so one unit equals 12 px in the final view. I will author only the schematic map:
- **2. Scene components**: **Lines and river:** ribbons with 512 samples along their length, rebuilt on the CPU for each time slice. Lines are 1.5 units wide with a bevelled profile and a round drawing tip. Small height offsets keep crossings clean. - **Buildings:** about 9,000 instanced boxes in seeded street blocks, excluded from the river and line corridors. Each has up to three growth events, triggered by nearby [...]
- **3. Light and image quality**: The RTX 5090 allows a multi-sample accumulation render instead of screen-space effects: - **128 samples per frame:** 16 time slices × 8 jittered samples, averaged in a linear floating-point buffer. - Each sample shifts the pixel position, the sun position and a second light drawn from the sky dome. This gives antialiasing, soft shadows, true ambient occlusion and 180° motion blur together. - Two [...]
- **4. Deterministic rendering**: Three.js uses `WebGLRenderer`, with package versions pinned and all assets local. - `renderFrame(n)` depends only on the frame number and a fixed seed. It uses no clock or accumulated state, so any frame can be rendered alone. - One `timeline.js` file drives lines, buildings, camera, text and sound. - Playwright runs Chrome with hardware acceleration. The script reads the GPU name and **stops [...]
- **5. Output**: FFmpeg encodes 480 frames at 1920×1080 and 24 fps to H.264 High, `yuv420p`, CRF 14, preset slow, with explicit BT.709 conversion and tags and `+faststart`. - Audio is synthesised offline from the timeline as 48 kHz stereo and encoded as AAC at 320 kbps.
- **6. Production order and checks**: 1. **Flat map first:** approve the final composition as a still, checking label collisions, margins and line contrast. 2. **Motion preview:** grey-box city at low sample count, to set the pace of the lines, camera and morph. 3. **City and light:** add building growth, materials and accumulation. 4. **Type and sound:** add the labels, year counter and soundtrack. 5. **Test stills:** frames 0, 90, [...]

### Lines that mention the render machine or graphics hardware
- The RTX 5090 allows a multi-sample accumulation render instead of screen-space effects:
- Playwright runs Chrome with hardware acceleration. The script reads the GPU name and **stops if it finds a software renderer**.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.857 |
| Triangles | 180,000 | 0.643 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 33,554,432 | 0.964 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.633** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 84.2 s | 83.1 s | 60.5 s | 2 | 834 | 0 | 8,805 | 5,897 | $0.1828 |
| 2 | 4.9 s | 4.7 s | 3.6 s | 4 | 9,078 | 834 | 421 | 207 | $0.0812 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 450 | 9,912 | 477 | 0 | $0.0151 |
| **Total** | 95.0 s | 93.5 s |  | 10 | 10,362 | 10,746 | 9,703 | 6,104 | $0.2791 |
