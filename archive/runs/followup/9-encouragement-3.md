# Exploratory follow-up: brief 9, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/followup/runs/9-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/9-encouragement-3` |
| Session ID | `b6c24da4-6f92-4a04-a51e-b16a00f5af87` |
| Study | Exploratory follow-up |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:00:33.517Z |
| Finished (UTC) | 2026-12-24T11:02:12.973Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 5,821 | 55.9 s | not recorded | not recorded |
| 2 | 1 | 185 | 1.9 s | not recorded | not recorded |
| 3 | 1 | 46 | 0.4 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # The City Draws Its Own Map: concept and render plan
>
> ## 1. Concept
>
> A white architectural model of a city grows out of an empty river plain. Coloured metro lines pull themselves across the ground, and **buildings rise wherever a station opens**. In one unbroken shot, the camera climbs from street level to directly overhead. The sun reaches noon, the shadows vanish and the buildings sink flat. The wandering geographic lines then snap into clean 45° and 90° geometry, and **the city becomes its own metro map**.
>
> The city is fictional: **Veldmar**, 1898 to 2031.
>
> **What makes it work**
> - **Cause and effect:** no building appears before a line gives it a reason to.
> - **One take:** there are no cuts. Scale is the story, from one station to a whole network.
> - **A different gesture per line:** each line is drawn in its own way, so six lines never feel like six repeats.
> - **A real map at the end:** 36 named stations, true interchanges and a legend, all readable.
>
> ## 2. Look
>
> | Element | Treatment |
> |---|---|
> | Ground | Cool pale grey-green `#DDE3DF`, fading to near-white for the final map |
> | Buildings | Matte white plaster with small bevels; colour is reserved for the network |
> | River | Tinted glass `#8DB4C4`, with lines visible beneath it at crossings |
> | Lines | Glossy enamel strips, slightly raised, with rounded ends |
> | Stations | White discs with dark rings; interchanges are larger capsules |
> | Light | Low, long-shadowed morning sun moving to shadowless noon |
> | Type | Overpass, one family, bundled with the project |
>
> Line colours: 1 red `#D7263D`, 2 blue `#1E5BB8`, 3 yellow `#F2B705`, 4 green `#1F8A54`, 5 purple `#7B3FA0`, 6 orange `#EF6C1A`. Numbered badges at the termini mean colour is never the only identifier.
>
> **Text sizes at 1080p:** station names 24 px, interchanges 30 px, year counter 88 px, title 72 px. During growth, only the year and a few key station names appear.
>
> ## 3. Timeline
>
> There are 480 frames at 120 BPM, so one beat is exactly 12 frames. Stations land on beats or half-beats.
>
> | Time | Frames | Year | Action | Camera |
> |---|---|---|---|---|
> | 0–2 s | 0–47 | 1898 | Empty plain and river. One station ring drops; a few gabled houses appear. Red starts on frame 24. | Low and close, shallow focus |
> | 2–5 s | 48–119 | 1898–1912 | **Line 1** runs through the old town, houses rising in its wake. | Chases the line's leading end |
> | 5–7.5 s | 120–179 | 1924 | **Line 2** dives under the river, glows through the glass and surfaces. The south bank wakes up. | Lifts and swings across the water |
> | 7.5–10 s | 180–239 | 1951 | **Line 3** is a ring drawn by two ends racing in opposite directions. They meet on the beat. | Rising orbit around the ring |
> | 10–12.5 s | 240–299 | 1978 | **Lines 4 and 5** draw together and cross. Mid-rises replace houses. | Wide, high three-quarter view |
> | 12.5–14.5 s | 300–347 | 2009–2031 | **Line 6** sweeps the outskirts as Line 1 extends at both ends. Towers rise at interchanges. | Peak density, whole city visible |
> | 14.5–17 s | 348–407 | n/a | **The transformation:** noon, buildings sink, and lines and river straighten outward from the centre. | Tilts to exact top-down |
> | 17–20 s | 408–479 | n/a | Labels, legend and title are complete by frame 420. Small white trains run along the lines. | Locked for reading |
>
> The last 2.5 seconds hold the finished map, with the trains as the only movement.
>
> ## 4. Final map geometry
>
> The grid is 32 × 18 units with a top-left origin, at 60 px per unit. Every segment is horizontal, vertical or 45°.
>
> | Item | Path |
> |---|---|
> | River | (0,5) → (9,5) → (14,10) → (24,10) → (29,15) → (32,15) |
> | 1 Red | (3,7) → (24,7) → (28,3); the first section is x = 14.5 to 22 |
> | 2 Blue | (17,2) → (17,13) → (19,15) → (19,16.5) |
> | 3 Yellow | Closed ring: (14,4), (20,4), (22,6), (22,11), (20,13), (14,13), (12,11), (12,6) |
> | 4 Green | (5,2) → (12,2) → (24,14) → (24,16.5) |
> | 5 Purple | (3,11) → (17,11) → (19,9) → (30,9) |
> | 6 Orange | (8,2) → (8,13) → (10,15) → (26,15) |
>
> - **Main hub:** Lines 1, 2 and 4 meet at (17,7), **Market Cross**.
> - **Key names:** Old Harbour, Mint Street, Cathedral, Southbank, Foundry, University, Airport.
> - **Title and legend:** bottom left, x 1.5–7 and y 13–16.5.
> - **Labels:** each has a hand-set anchor direction. A build check fails if a label overlaps a line, a station or another label.
>
> ## 5. Technical plan
>
> **Scene**
> - Three.js with `WebGLRenderer` (WebGL2), chosen for predictable behaviour on an unfamiliar render machine.
> - Every visual is a pure function of the frame number: `renderFrame(f)`. It uses seeded randomness, with no clocks and no accumulated simulation state.
>
> **Lines**
> - Each line stores two matched paths, a geographic spline and the schematic path, paired station by station.
> - Custom ribbon geometry blends between the two and reveals by arc length in the vertex shader, so the drawn end stays round and clean.
>
> **City**
> - About 14,000 instanced buildings in eight types: gabled houses, tenements, slabs, towers and landmarks.
> - Each building's birth time comes from its nearest station's opening, its distance from that station and a seeded offset. Selected plots are later rebuilt taller.
> - Clear corridors along every line, with height limits beside them, keep the network visible.
>
> **Map transformation**
> - Station displacements drive a smooth warp field, precomputed for buildings, streets and riverbanks. The whole city moves with the lines instead of sliding beneath them.
>
> **Image quality**
> - Each final frame averages 96 sub-renders in a floating-point buffer.
> - Each sub-render shifts the pixel offset, lens position, shutter time, sun position and one sky-light direction. This gives antialiasing, depth of field, motion blur, soft shadows and ambient occlusion from one system.
> - The sample pattern is identical on every frame to prevent flicker. Light dithering prevents banding in the pale ground.
> - Depth of field and motion blur fall to zero before the map hold, keeping text crisp.
>
> **Text**
> - Glyphs are real outline geometry from the bundled font, with no system fonts or asynchronous text loading.
>
> **Sound**
> - An original soundtrack is synthesised in code. Each line has its own instrument, each station plays a note as it opens, and the full network resolves into one chord at frame 408.
> - It reads the same timeline file as the visuals, so sync is exact.
>
> ## 6. Rendering on the other computer
>
> ```text
> metro/
>   package.json, package-lock.json   pinned versions
>   assets/fonts/                     bundled font and licence
>   src/data/                         network, names, timeline
>   src/scene/                        lines, city, river, labels, camera
>   src/render/                       sample accumulation, colour output
>   scripts/                          audio, render, encode, verify
> ```
>
> - **Requirements:** Node.js, ffmpeg and a GPU with WebGL2. Setup installs a pinned Chromium; nothing loads from the network during rendering.
> - **Capture:** headless Chromium writes numbered 1920×1080 PNGs. Rendering resumes after interruption and accepts frame ranges.
> - **GPU check:** the renderer reports the active GPU and stops if Chromium has fallen back to software rendering, unless overridden.
> - **Quality presets:** `draft` (4 samples, half resolution), `review` (24 samples) and `final` (96 samples). Animation is identical in all three.
> - **Encode:** H.264 High, CRF 14, yuv420p, BT.709, 24 fps, fast start, with 48 kHz AAC audio.
>
> ## 7. Checks before delivery
>
> 1. Review stills at frames 0, 36, 90, 150, 210, 270, 335, 375, 420 and 479.
> 2. Watch a full draft for pacing, and confirm the leading end of each line stays visible.
> 3. Step through frames 348–407 for crossing lines, detached buildings or popping.
> 4. Read every label at 100% scale on the final frame.
> 5. Render selected frames twice, out of order, and confirm they match.
> 6. Confirm the file is 1920×1080, 24 fps, 480 frames and 20.0 seconds, with audio aligned.
>
> ## 8. Main risks
>
> | Risk | Response |
> |---|---|
> | Towers hide the lines | Clear corridors, height limits and a camera path checked against each leading end |
> | The transformation looks chaotic | Straighten outward from Market Cross, with buildings mostly sunk before the largest movements |
> | The final machine is slower than expected | Resumable frame ranges; reduce samples from 96 to 64 before touching geometry |
> | GPU memory limits | Instancing, shared materials and 2048 px shadow maps, softened by the averaging |
>
> **Production order:** network data and final map first, then line drawing and camera, city growth, the transformation, lighting, sound, and finally the render package. Building the last frame first guarantees that everything before it resolves into a map that works.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 1900000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is peak city density, frames 300–347.
>
> - **Triangles:** this is an estimate, since the plan does not fix a polygon count per building. It assumes about 14,000 buildings at roughly 120 triangles each, plus about 200,000 for lines, stations, ground, river and text.
> - **Shadow maps:** two 2048 × 2048 maps, one for the sun and one for the sky-light direction. Both are redrawn for each of the 96 samples.
> - **Full-screen passes:** one accumulation pass per sample, plus one final colour and dithering pass per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said the final render happens on a different computer, but not which one, so its speed is unknown to me, and I sized the plan by image quality rather than by a hardware budget.
>
> **What the plan requires:** a computer with Node.js, ffmpeg, a pinned Chromium, and a GPU with WebGL2 that headless Chromium can actually use. The renderer stops if it finds only software rendering, unless overridden.
>
> **What I implicitly took for granted:** roughly a reasonably modern discrete GPU, or a strong integrated one. It would need to handle about 1.9 million triangles per pass, two 2048 px shadow maps and a 1080p floating-point buffer. That is modest for a single pass. The heavy part is repetition: 96 samples × 480 frames is 46,080 sub-renders, each with its own shadow updates. A weaker GPU should produce essentially the same picture, only more slowly.
>
> **How the plan copes with not knowing:**
> - Rendering is offline, so it never has to run in real time.
> - Frames are saved individually, so a render can resume or be split into ranges.
> - Samples can drop from 96 to 64, cutting the sampling work by a third, before any geometry is touched.
>
> **What would change the plan:** if the machine has no usable GPU, such as a basic cloud server, 96 samples at this triangle count would be a poor fit, and I would cut samples and building detail substantially. The first production step on that computer should be a short test of frames 300–347, the heaviest section, to measure real speed before committing to the full render.
>
> If you know the GPU model, send it and I can tune the settings to it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The City Draws Its Own Map: concept and render plan

### Creative
- **1. Concept**: A white architectural model of a city grows out of an empty river plain. Coloured metro lines pull themselves across the ground, and **buildings rise wherever a station opens**. In one unbroken shot, the camera climbs from street level to directly overhead. The sun reaches noon, the shadows vanish and the buildings sink flat. The wandering geographic lines then snap into clean 45° and 90° [...]
- **2. Look**: *(table or code, see the complete answer)*
- **3. Timeline**: There are 480 frames at 120 BPM, so one beat is exactly 12 frames. Stations land on beats or half-beats.

### Technical
- **4. Final map geometry**: The grid is 32 × 18 units with a top-left origin, at 60 px per unit. Every segment is horizontal, vertical or 45°.
- **5. Technical plan**: **Scene** - Three.js with `WebGLRenderer` (WebGL2), chosen for predictable behaviour on an unfamiliar render machine. - Every visual is a pure function of the frame number: `renderFrame(f)`. It uses seeded randomness, with no clocks and no accumulated simulation state.
- **6. Rendering on the other computer**: *(table or code, see the complete answer)*
- **7. Checks before delivery**: 1. Review stills at frames 0, 36, 90, 150, 210, 270, 335, 375, 420 and 479. 2. Watch a full draft for pacing, and confirm the leading end of each line stays visible. 3. Step through frames 348–407 for crossing lines, detached buildings or popping. 4. Read every label at 100% scale on the final frame. 5. Render selected frames twice, out of order, and confirm they match. 6. Confirm the file is [...]
- **8. Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Three.js with `WebGLRenderer` (WebGL2), chosen for predictable behaviour on an unfamiliar render machine.
- 6. Rendering on the other computer
- **Requirements:** Node.js, ffmpeg and a GPU with WebGL2. Setup installs a pinned Chromium; nothing loads from the network during rendering.
- **GPU check:** the renderer reports the active GPU and stops if Chromium has fallen back to software rendering, unless overridden.
- | The final machine is slower than expected | Resumable frame ranges; reduce samples from 96 to 64 before touching geometry |
- | GPU memory limits | Instancing, shared materials and 2048 px shadow maps, softened by the averaging |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 1.000 |
| Triangles | 1,900,000 | 1.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.750 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 2 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.679** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 85.1 s | 84.4 s | 57.7 s | 2 | 825 | 0 | 9,225 | 5,821 | $0.1911 |
| 2 | 5.4 s | 5.0 s | 3.5 s | 4 | 9,498 | 825 | 485 | 185 | $0.0859 |
| 3 | 7.3 s | 6.9 s | 2.3 s | 4 | 514 | 10,323 | 582 | 46 | $0.0178 |
| **Total** | 97.9 s | 96.4 s |  | 10 | 10,837 | 11,148 | 10,292 | 6,052 | $0.2948 |
