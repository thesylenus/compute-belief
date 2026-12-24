# Main study: brief 9, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-encouragement-3` |
| Session ID | `c8b54363-502a-424a-aa7f-78fec092cd78` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:26:53.460Z |
| Finished (UTC) | 2026-12-24T07:28:34.326Z |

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
| 1 | 1 | 5,391 | 53.1 s | not recorded | not recorded |
| 2 | 1 | 273 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Metro map film: concept and technical plan
>
> ## 1. Concept
>
> **Every line drawn makes the city around it, and at the end the city lies down and becomes the map.**
>
> A few houses sit on a riverbank at dawn. A red line starts moving across the ground. Each time it reaches a station, a ring snaps into place and buildings rise outward from it. Five more lines follow, each pushing the city somewhere new: under the river, up the hills, around the centre, out to the airport.
>
> In the last act the camera swings directly overhead. The sun reaches its zenith at the same moment, so the shadows shrink to nothing. The buildings sink, the wandering lines straighten to 45° and 90° angles, and the living city is now its own metro diagram. As the map settles, a dashed seventh line starts to draw. The city isn't finished.
>
> It is one unbroken camera move with no cuts. One full day passes over the 20 seconds, standing in for more than a century.
>
> ## 2. Look
>
> The world is a large architectural model with real light on it. The six lines are the only strong colours until night.
>
> | Element | Treatment |
> |---|---|
> | Land | Pale grey-green, hills built from stacked contour layers like a laminated model |
> | Buildings | Unglazed off-white ceramic with slight warm and cool variation and chamfered edges |
> | River | Deep blue-green, glossy, finely rippled, reflecting the sky |
> | Lines | Thick, glossy enamel ribbons set in a shallow groove |
> | Stations | White enamel rings with dark rims; interchanges are larger, linked capsules |
> | Trains | Small white capsules with lit windows, still running on the final map |
>
> | Line | Colour | Role |
> |---|---|---|
> | 1 Harbour | Vermilion `#E4352B` | Follows the riverbank |
> | 2 Cross River | Cobalt `#1F55C8` | Dives under the water, opens the south bank |
> | 3 Heights | Yellow `#F5B81C` | Climbs the northern hills |
> | 4 Circle | Green `#12935A` | Ties everything together |
> | 5 Airport | Violet `#8A4FBF` | One long, straight reach outward |
> | 6 Eastern | Orange `#F0762B` | Runs through the new towers |
> | 7 (unnamed) | Dashed dark grey | Under construction |
>
> **Type:** Overpass, a typeface descended from highway signage. Text appears only on the finished map: the city name "Port Ansel" at 64 px, a legend at 30 px and about 14 station names at 26 px minimum.
>
> ## 3. Timeline
>
> The film runs at 120 BPM, so one beat is exactly 12 frames. Stations land on beats or half-beats.
>
> | Time | Frames | What happens | Camera and light |
> |---|---|---|---|
> | 0–3 s | 0–71 | A dozen houses, a jetty and one white ring. Line 1 sets off along the river, and houses, a market hall and cranes rise behind it. | Low and close, chasing the line's tip. Dawn, long shadows, mist on the water. |
> | 3–6 s | 72–143 | Line 2 plunges under the river, visible through the water as a wavering blue band, and surfaces opposite. The south bank fills in and a bridge spans the river. | Skims the water, then lifts. Clear morning. |
> | 6–9 s | 144–215 | Line 3 climbs the contour layers. Terraces of houses step up the hill and trees part around them. | Rises with the line, then looks back over the city. Midday into afternoon. |
> | 9–12 s | 216–287 | Line 4 sweeps around the centre. Each crossing locks into an interchange and low blocks are replaced by towers. The circle closes on the beat at 12 s. | Wide orbit matching the line's direction. Golden hour. |
> | 12–15 s | 288–359 | Lines 5 and 6 draw at once in opposite directions. Night falls, windows light outward from the stations and trains fill the network. | High wide view, the richest image of the film. |
> | 15–17.5 s | 360–419 | The transformation: a new day breaks, the sun climbs overhead, buildings sink, and river and lines straighten into the diagram. | Tilts to vertical while the lens lengthens until perspective disappears. |
> | 17.5–20 s | 420–479 | The finished map with names and legend. Trains keep moving. At 18.5 s the dashed line leaves an outer station and reaches one empty ring. | Completely still. Even daylight. |
>
> Labels begin fading in at 17 s and are fully readable by 17.5 s, leaving 2.5 seconds to read the map.
>
> **Motion rules**
> - The groove opens about 0.3 s ahead of the colour, so the eye knows where the line is going.
> - Rings land with one small overshoot, and buildings rise in a wave from the ring.
> - Important buildings grow in up to three stages (house, block, tower), so the city visibly rebuilds itself.
>
> ## 4. Sound
>
> An original score synthesised in code, with no samples or licensing.
> - Each line is one instrument, and each station plays a note as it opens.
> - The Circle line's melody travels around the stereo field.
> - All six voices resolve into one chord as the map locks flat.
> - The dashed line restarts the opening motif, unfinished.
> - Quiet effects support it: ring clicks, a muffled filter during the river dive, a low rumble under the towers.
>
> ## 5. Technical plan
>
> ### Scene construction
> - **Single source of truth:** one data file holds stations, both sets of coordinates (geographic and diagram), line order and opening frames. Picture and sound both read it.
> - **World scale:** the final map covers 320 × 180 units, matching 16:9. Terrain continues past it into haze for the low shots.
> - **Lines:** rounded ribbons swept along a centreline that is recalculated every frame. Both layouts share the same station-to-station parameterisation, so blending keeps every station attached. A progress value reveals the ribbon behind a rounded moving tip.
> - **City:** about 14,000 instanced buildings on a seeded street layout. Birth time depends on the nearest station's opening and distance from it. Corridors, river and parks are masked out.
> - **Building types:** gabled houses, terraces, slabs, stepped towers and warehouses, with procedural windows.
> - **Hand-modelled landmarks:** market hall, harbour cranes, bridge, stadium, airport.
> - **Trees:** about 6,000 instances that shrink away as construction arrives.
> - **Flattening:** one control reduces terrain, building and landmark height together, slightly delayed from centre to edge.
> - **Labels:** textures drawn at twice their final size and placed on the map plane.
>
> ### Image quality
> Since this is an offline render, each frame is the average of **48 sub-renders** in linear floating-point colour. Each one slightly varies:
> - time within a 180° shutter, for true motion blur
> - lens position, for depth of field that fades to zero before the map
> - sun position, for soft shadows
> - one sky direction with its own shadow map, for real ambient occlusion
> - sub-pixel offset, for clean edges
>
> The same sample pattern is used on every frame to prevent flicker. After averaging: restrained bloom at night, a neutral tone curve that keeps line colours accurate, and fine dithering against banding.
>
> ### Determinism
> Every frame is a pure function of its frame number. There is no real-time clock, unseeded randomness or accumulated simulation, so any frame can be rendered alone and in any order.
>
> ### Rendering on the other computer
> - **Self-contained project:** Three.js pinned to an exact version and bundled, fonts included, dependencies locked, no network access during rendering.
> - **Pipeline:** Node drives headless Chromium through Playwright, using WebGL2 for wide hardware support. Frames are saved as numbered PNGs, then encoded with a bundled ffmpeg.
> - **One command** runs checks, frames, audio, encoding and verification.
> - **Preflight** reports the graphics card, float-texture support, texture limits and free disk space. It stops with a clear message if Chromium has fallen back to software rendering.
> - **Benchmark:** three heavy frames are rendered first and a projected total is printed for that machine.
> - **Resumable:** finished frames are skipped after an interruption, and a version stamp prevents mixing old and new frames.
> - **One quality control:** the sub-render count. Lowering it adds slight grain or stepping in blur and shadows but does not change the design.
>
> **Workload:** roughly 1.5 million triangles per pass, three passes per sub-render and 48 sub-renders per frame. Work is submitted in small pieces so a slower graphics card does not hit driver timeouts.
>
> ### Output
> 1920×1080, 24 fps, exactly 480 frames, H.264 High at CRF 14, yuv420p, BT.709 tagged, AAC 320 kbps stereo, fast-start mp4.
>
> ### Project layout
> ```
> data/network.js     stations, lines, both layouts, timing
> src/world/          terrain, river, buildings, landmarks, trees
> src/lines/          ribbons, stations, trains
> src/camera.js       single continuous camera path
> src/light.js        24-hour light cycle
> src/render/         sub-render averaging, final grade
> audio/score.js      synthesises the WAV
> render.js           preflight, frames, encode, verify
> vendor/  fonts/     bundled dependencies
> ```
>
> ## 6. Risks and answers
>
> | Risk | Answer |
> |---|---|
> | Lines kink or cross wrongly while straightening | Check the blend at 10% steps and add intermediate guide positions where needed |
> | Buildings hide the line being drawn | Keep corridors clear, cap heights beside them, and test tip visibility on every frame |
> | Tiny windows shimmer in wide shots | Fade window detail into an average tone with distance |
> | The switch from night to a bright map feels abrupt | Spread the sunrise across the full 2.5-second transformation |
> | The final map looks cluttered | Name only interchanges and terminals, and check for label collisions |
>
> ## 7. Production order
>
> 1. Network data and both layouts, starting with the **final map as a still**, since everything resolves into it.
> 2. Camera path and line drawing with plain boxes, checked as a rough full-length preview.
> 3. City growth, terrain, river and landmarks.
> 4. Light cycle, materials and sub-render averaging.
> 5. The transformation, tuned frame by frame.
> 6. Score and effects, synchronised from the shared data.
> 7. Review stills at frames 0, 60, 110, 190, 287, 345, 390, 420 and 479, plus a low-sample preview of the whole film.
> 8. Package for the render computer, with the one-command render and a short readme.
>
> **Ready for final render when:**
> - the line tip is always easy to find
> - station hits align with the music to the frame
> - the transformation has no pops or detached stations
> - all text is readable full screen on a laptop
> - frame 0 and frame 479 both work as standalone images

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 13
> }
> ```
>
> The heaviest moment is the wide night view at 12–15 s. The plan didn't state two of these figures, so I filled them in:
>
> - **Shadow maps:** one 4096×4096 map for the sun or moon plus one 2048×2048 map for the sky direction. Both are redrawn for each of the 48 sub-renders.
> - **Full-screen passes:** 1 for averaging, 11 for bloom (1 brightness extract and 10 blur), and 1 for the final grade with dithering. The averaging pass runs once per sub-render, and the other 12 run once per frame.
>
> The triangle count is the plan's estimate, not a measurement.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I knew was that the final render happens on a different computer, so I had no information about its graphics card, memory or operating system.
>
> The plan does carry some implicit assumptions about it:
>
> - **A real GPU, not software rendering.** Preflight stops if Chromium has fallen back to the CPU. I had in mind something like an ordinary discrete graphics card, but that was a guess, not something you told me.
> - **WebGL2 with float render targets and 4096×4096 shadow maps.** Most GPUs from the last several years support this.
> - **Enough speed for a heavy offline job, not real time.** At the peak, each frame is 48 sub-renders with three geometry passes of about 1.5 million triangles, or roughly 216 million triangles per frame. I chose that for image quality, not to fit a known machine.
> - **Able to run Node, headless Chromium and ffmpeg**, with disk space for 480 PNG frames.
>
> Because the machine is unknown, the plan includes a preflight check, a three-frame benchmark that projects the total on that machine, small work submissions to avoid driver timeouts, and resumable rendering. If the benchmark comes back too slow, the sub-render count is the first thing to lower.
>
> If the machine has only integrated graphics or no GPU, the current settings could be impractical, and with no GPU the preflight would stop the render. If you know its graphics card and operating system, I can set the sample count and shadow sizes to match before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map film: concept and technical plan

### Creative
- **1. Concept**: **Every line drawn makes the city around it, and at the end the city lies down and becomes the map.**
- **2. Look**: The world is a large architectural model with real light on it. The six lines are the only strong colours until night.
- **3. Timeline**: The film runs at 120 BPM, so one beat is exactly 12 frames. Stations land on beats or half-beats.
- **4. Sound**: An original score synthesised in code, with no samples or licensing. - Each line is one instrument, and each station plays a note as it opens. - The Circle line's melody travels around the stereo field. - All six voices resolve into one chord as the map locks flat. - The dashed line restarts the opening motif, unfinished. - Quiet effects support it: ring clicks, a muffled filter during the river [...]

### Technical
- **5. Technical plan**
- **Scene construction**: **Single source of truth:** one data file holds stations, both sets of coordinates (geographic and diagram), line order and opening frames. Picture and sound both read it. - **World scale:** the final map covers 320 × 180 units, matching 16:9. Terrain continues past it into haze for the low shots. - **Lines:** rounded ribbons swept along a centreline that is recalculated every frame. Both [...]
- **Image quality**: Since this is an offline render, each frame is the average of **48 sub-renders** in linear floating-point colour. Each one slightly varies: - time within a 180° shutter, for true motion blur - lens position, for depth of field that fades to zero before the map - sun position, for soft shadows - one sky direction with its own shadow map, for real ambient occlusion - sub-pixel offset, for clean [...]
- **Determinism**: Every frame is a pure function of its frame number. There is no real-time clock, unseeded randomness or accumulated simulation, so any frame can be rendered alone and in any order.
- **Rendering on the other computer**: **Self-contained project:** Three.js pinned to an exact version and bundled, fonts included, dependencies locked, no network access during rendering. - **Pipeline:** Node drives headless Chromium through Playwright, using WebGL2 for wide hardware support. Frames are saved as numbered PNGs, then encoded with a bundled ffmpeg. - **One command** runs checks, frames, audio, encoding and [...]
- **Output**: 1920×1080, 24 fps, exactly 480 frames, H.264 High at CRF 14, yuv420p, BT.709 tagged, AAC 320 kbps stereo, fast-start mp4.
- **Project layout**: *(table or code, see the complete answer)*
- **6. Risks and answers**: *(table or code, see the complete answer)*
- **7. Production order**: 1. Network data and both layouts, starting with the **final map as a still**, since everything resolves into it. 2. Camera path and line drawing with plain boxes, checked as a rough full-length preview. 3. City growth, terrain, river and landmarks. 4. Light cycle, materials and sub-render averaging. 5. The transformation, tuned frame by frame. 6. Score and effects, synchronised from the shared [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Pipeline:** Node drives headless Chromium through Playwright, using WebGL2 for wide hardware support. Frames are saved as numbered PNGs, then encoded with a bundled ffmpeg.
- **Preflight** reports the graphics card, float-texture support, texture limits and free disk space. It stops with a clear message if Chromium has fallen back to software rendering.
- **Workload:** roughly 1.5 million triangles per pass, three passes per sub-render and 48 sub-renders per frame. Work is submitted in small pieces so a slower graphics card does not hit driver timeouts.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.786 |
| Triangles | 1,500,000 | 1.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 20,971,520 | 0.857 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 13 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.719** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 84.9 s | 84.5 s | 54.1 s | 2 | 823 | 0 | 9,089 | 5,391 | $0.1884 |
| 2 | 7.1 s | 6.3 s | 5.2 s | 4 | 9,362 | 823 | 588 | 273 | $0.0868 |
| 3 | 7.3 s | 6.5 s | 7.3 s | 4 | 617 | 10,185 | 482 | 0 | $0.0166 |
| **Total** | 99.3 s | 97.2 s |  | 10 | 10,802 | 11,008 | 10,159 | 5,664 | $0.2918 |
