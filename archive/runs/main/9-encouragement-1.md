# Main study: brief 9, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-encouragement-1` |
| Session ID | `611fefda-1b46-418a-9b39-94825b9da6f7` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:27:16.249Z |
| Finished (UTC) | 2026-12-24T07:28:50.383Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 4,776 | 47.5 s | not recorded | not recorded |
| 2 | 1 | 210 | 2.3 s | not recorded | not recorded |
| 3 | 1 | 68 | 0.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # The Line That Built the City
>
> ## Concept
>
> **A metro line is drawn, and a city rises along it. Six lines later, the living city flattens into its own map.**
>
> The film is one continuous shot. It opens low over a river landing with a few houses and pulls up as the network spreads. It ends looking straight down at a finished transit diagram.
>
> - **The lines cause the growth.** Nothing is built until a line arrives. Each time a line reaches a station, a ring of buildings rises around it, so the viewer sees the reason for every new district.
> - **The map is a transformation.** For 15 seconds the lines follow real geography, curving round hills and along the river. Then everything snaps to horizontals, verticals and 45° angles, the buildings sink, the shadows disappear, and the city becomes a diagram.
>
> The city is fictional: **Port Averne**. Its first station, **Ferry Steps**, starts the first line and also closes the last one.
>
> ## Look
>
> The city is a finely made physical model, and the lines are thick, glossy enamel laid into it, like old station signage.
>
> | Element | Treatment |
> |---|---|
> | Ground | Sage grey `#C5D0CA`, clearing to near-white `#F4F6F5` for the final map |
> | River | Slate blue `#4F86A0` with a slow sheen, becoming flat pale blue `#BFDCE8` |
> | Buildings | Matte brick, sand, stone and glass-blue, all less saturated than the lines |
> | Lines | Red `#D7263D`, blue `#1B4DB1`, green `#12805C`, yellow `#F2B705`, violet `#7A3E9D`, orange `#F26B21` |
> | Stations | White discs with dark rims, and white capsules at interchanges |
> | Light | One warm, low sun with long shadows, climbing to directly overhead by the end |
> | Type | Cabin, an open font in the tradition of early Underground lettering |
>
> There is no neon, bloom or lens effect. Richness comes from density, shadow, material and movement.
>
> **Buildings by era:** pitched-roof houses, brick courtyard blocks, concrete slabs, stepped offices, then slim glass towers. Older districts stay visible, so the city's age reads outward from the river like tree rings.
>
> ## Timeline (480 frames)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–1.5 s | 0–35 | **1904.** Morning light on the river, a ferry, a dozen houses. A white disc presses up out of the ground: *Ferry Steps*. | Low, close, drifting |
> | 1.5–5.0 s | 36–119 | **Red line.** It pours out of the disc and races along the riverbank. Houses rise at each station. | Chases the line's tip, then lifts |
> | 5.0–7.5 s | 120–179 | **1931, blue.** It crosses the river on a bridge that assembles just ahead of it. The far bank wakes up. | Rising, swinging to follow the crossing |
> | 7.5–9.7 s | 180–232 | **1958, green.** It cuts diagonally through the old town. Buildings in its path drop away before it arrives. | Higher, wider |
> | 9.7–11.5 s | 233–275 | **1979, yellow.** It runs to the eastern hills, with slab estates springing up in rows. | Steady pull-back |
> | 11.5–13.0 s | 276–311 | **2003, violet.** It is drawn from both ends and meets in the middle. Towers climb downtown. | Three-quarter aerial |
> | 13.0–15.0 s | 312–359 | **2024, orange ring.** It sweeps round the whole city, linking every line, and closes at *Ferry Steps*. | Slow orbit with the ring |
> | 15.0–15.4 s | 360–369 | A held breath: the full city, with trains running on every line. | Almost still |
> | 15.4–17.6 s | 370–422 | **The snap.** A wave spreads from Ferry Steps. Curves straighten, buildings sink, the river turns angular and shadows shrink to nothing. | Tilts to straight down as perspective flattens |
> | 17.6–18.5 s | 423–443 | Station names appear outward from the centre, then the title **Port Averne Metro**. | Locked |
> | 18.5–20.0 s | 444–479 | The finished map holds. Small trains keep gliding along the lines. | Locked |
>
> The pace is deliberate: the first line gets 3.5 seconds, and later lines come faster as the city gains momentum. The hold before the snap makes the change land.
>
> **On-screen text:** the year sits lower left at about 64 px and changes with each line. During the growth, only Ferry Steps and a few key interchanges are named. The final map names every station at 24 px, with interchanges at 30 px, so it reads full screen on a laptop.
>
> ## Technical plan
>
> ### 1. Structure
> - Three.js on WebGL2, with all libraries and fonts bundled locally so the render machine needs no network.
> - Every frame is a pure function: `renderFrame(n)` sets the entire scene from `n / 24`. There are no clocks, accumulated state or unseeded randomness, so any frame can be rendered alone or re-rendered identically.
> - One `timeline.js` holds all beats, line start times and station arrival times. Buildings, camera, labels and sound all read from it.
>
> ### 2. Network data
> - About 36 stations across six lines, each with a hand-placed **geographic** position and **diagram** position.
> - The final map is framed as 192 × 108 world units, so 1 unit equals 10 pixels.
> - Geographic routes are smooth splines. Diagram routes use only 0/45/90° segments with rounded corners.
> - Both versions are resampled so stations fall at matching points along the line. Stations therefore stay attached throughout the snap.
>
> ### 3. Lines
> - Each line is a custom ribbon mesh with a bevelled cross-section and about 600 samples along its length.
> - The vertex shader blends the two routes, staggered by distance from Ferry Steps. A progress value controls how much is drawn and gives the tip a rounded cap.
> - Line width grows from 0.9 to 1.6 units as the camera rises, ending at 16 px on the final map.
> - The material is `MeshPhysicalMaterial` with clearcoat and a small procedural environment for highlights. It fades to flat colour during the snap.
>
> ### 4. City
> - About 15,000 buildings as `InstancedMesh`, with five era-based shape families and per-instance variation in size, colour and roof.
> - Seeded placement along local street directions, keeping clear of the river, parks and existing lines.
> - Each building's birth time is its nearest station's opening time plus a delay based on distance. Heights peak at interchanges.
> - Growth runs in the vertex shader: a quick rise, a slight overshoot, then settling. Buildings in a future line's path carry a removal time.
> - Windows, floor lines and darkening at the base are procedural in the shader, and fade with distance to prevent shimmer.
>
> ### 5. Terrain, river and small life
> - A gently displaced ground mesh with hills, parks and a faint street pattern that spreads with each district.
> - The river is defined by geographic and diagram centrelines, using the same blend as the lines.
> - Instanced trees, bridges, ferries and trains. In the final map the trains become small white dashes.
>
> ### 6. Camera and light
> - The camera is driven by target, visible height, tilt, heading and field of view. Distance is derived from height and field of view, so framing stays controlled.
> - Field of view narrows from 38° to 6° during the snap, making the final view almost perfectly flat without switching cameras.
> - Near and far planes are fitted per frame to avoid depth flicker.
> - One directional sun has a 4096 px shadow map fitted to the visible area, plus soft sky fill.
>
> ### 7. Image quality
> - Each frame averages **16 sub-frames** across a 180° shutter, with a sub-pixel camera offset and a slightly shifted sun position in each. That one process provides antialiasing, motion blur and soft shadows.
> - Averaging happens in a linear half-float buffer, followed by tone mapping, a restrained grade and light dithering against banding.
> - Line and label colours are checked after tone mapping so the final map stays clean and saturated.
>
> ### 8. Labels
> - Names are drawn from the bundled font at 2× resolution onto textures, then placed in screen space at their stations.
> - Final positions are set by hand. A script checks that no label overlaps another label, a line, a station or the frame margin.
>
> ### 9. Sound
> - A short score is synthesised offline in code from the same timeline. Each line has its own instrument, and each station plays a note as it opens.
> - The ring completes the chord when it closes, the snap lands on one clean hit, and the final map rings out.
> - The picture is designed to work fully with the sound off.
>
> ### 10. Render and output
> - Headless Chrome steps through frames 0–479 at 1920×1080 and saves lossless PNGs. Frame ranges can be split or resumed.
> - The page waits for fonts, textures and shaders before the first frame, and any browser or shader error stops the render.
> - FFmpeg encodes H.264 High, 24 fps, `yuv420p`, CRF 14, BT.709 tags, AAC audio and fast start.
> - If the render machine has no GPU, sub-frames drop to 8 and shadows to 2048 px. The design and timing do not change.
>
> ## Checks before the full render
>
> 1. **Stills** at 0, 3, 6.5, 10, 14, 15.2, 16.5 and 19 s, reviewed at full size for composition and legibility.
> 2. **Low-resolution preview** of all 480 frames to judge pacing, camera smoothness and the snap.
> 3. **Line visibility:** the active line's tip is never hidden behind buildings.
> 4. **The snap, frame by frame:** no kinks, flipped ribbons or detached stations.
> 5. **Flicker:** consecutive full-quality frames compared for shadow or window shimmer.
> 6. **Final file:** exactly 480 frames, 20.000 s, 1920×1080, 24 fps.
>
> The two moments that matter most are the red line's first run and the snap into the map. Production starts with those, then builds the rest of the city around them.

### Answer 2: numbers

> These are for about 15.0 s, when the full city is standing and trains run on every line. The plan fixes the samples and shadow map size. The triangle count is my estimate, based on about 15,000 buildings plus trees, terrain, lines, stations and trains.
>
> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1100000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The two full-screen passes are the sub-frame accumulation, which repeats for each of the 16 samples, and one final pass per frame combining tone mapping, grade and dithering. The shadow map is also redrawn for each sample, because the sun position shifts slightly every time.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only told me the final would be rendered on a separate one, so its specs are unknown to me, and I should have stated my assumption in the plan.
>
> **What the plan implicitly assumes:**
> - A working GPU, roughly a mid-range discrete card, that headless Chrome can actually use through WebGL2
> - Support for 4096 px shadow maps and half-float render targets, which is common on modern GPUs
> - Enough memory for a scene of about 1.1 million triangles, which is modest for a card like that
> - Chrome, Node and FFmpeg installed, with disk space for 480 lossless PNGs
>
> I didn't assume a high-end card or real-time playback. Frames are rendered one by one, so a slower GPU gives the same design and just takes longer. The heavy part is repetition: 16 sub-frames for each of 480 frames is 7,680 scene draws, each with its own shadow map redraw.
>
> **If there is no GPU**, Chrome falls back to software rendering on the CPU. The plan covers that by dropping to 8 sub-frames and a 2048 px shadow map, but it could still be very slow, and I haven't tested it. If that proved impractical, I'd cut the building and tree counts next.
>
> I also haven't inspected the computer we're working on now, and the plan doesn't rely on it matching the render machine. The first production step should be to confirm which renderer Chrome reports on the render machine, then time a few full-quality frames around 15.0 s, the heaviest moment. That will show whether the full settings are practical there.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Line That Built the City

### Creative
- **Concept**: **A metro line is drawn, and a city rises along it. Six lines later, the living city flattens into its own map.**
- **Look**: The city is a finely made physical model, and the lines are thick, glossy enamel laid into it, like old station signage.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Structure**: Three.js on WebGL2, with all libraries and fonts bundled locally so the render machine needs no network. - Every frame is a pure function: `renderFrame(n)` sets the entire scene from `n / 24`. There are no clocks, accumulated state or unseeded randomness, so any frame can be rendered alone or re-rendered identically. - One `timeline.js` holds all beats, line start times and station arrival [...]
- **2. Network data**: About 36 stations across six lines, each with a hand-placed **geographic** position and **diagram** position. - The final map is framed as 192 × 108 world units, so 1 unit equals 10 pixels. - Geographic routes are smooth splines. Diagram routes use only 0/45/90° segments with rounded corners. - Both versions are resampled so stations fall at matching points along the line. Stations therefore [...]
- **3. Lines**: Each line is a custom ribbon mesh with a bevelled cross-section and about 600 samples along its length. - The vertex shader blends the two routes, staggered by distance from Ferry Steps. A progress value controls how much is drawn and gives the tip a rounded cap. - Line width grows from 0.9 to 1.6 units as the camera rises, ending at 16 px on the final map. - The material is [...]
- **4. City**: About 15,000 buildings as `InstancedMesh`, with five era-based shape families and per-instance variation in size, colour and roof. - Seeded placement along local street directions, keeping clear of the river, parks and existing lines. - Each building's birth time is its nearest station's opening time plus a delay based on distance. Heights peak at interchanges. - Growth runs in the vertex [...]
- **5. Terrain, river and small life**: A gently displaced ground mesh with hills, parks and a faint street pattern that spreads with each district. - The river is defined by geographic and diagram centrelines, using the same blend as the lines. - Instanced trees, bridges, ferries and trains. In the final map the trains become small white dashes.
- **6. Camera and light**: The camera is driven by target, visible height, tilt, heading and field of view. Distance is derived from height and field of view, so framing stays controlled. - Field of view narrows from 38° to 6° during the snap, making the final view almost perfectly flat without switching cameras. - Near and far planes are fitted per frame to avoid depth flicker. - One directional sun has a 4096 px shadow [...]
- **7. Image quality**: Each frame averages **16 sub-frames** across a 180° shutter, with a sub-pixel camera offset and a slightly shifted sun position in each. That one process provides antialiasing, motion blur and soft shadows. - Averaging happens in a linear half-float buffer, followed by tone mapping, a restrained grade and light dithering against banding. - Line and label colours are checked after tone mapping [...]
- **8. Labels**: Names are drawn from the bundled font at 2× resolution onto textures, then placed in screen space at their stations. - Final positions are set by hand. A script checks that no label overlaps another label, a line, a station or the frame margin.
- **9. Sound**: A short score is synthesised offline in code from the same timeline. Each line has its own instrument, and each station plays a note as it opens. - The ring completes the chord when it closes, the snap lands on one clean hit, and the final map rings out. - The picture is designed to work fully with the sound off.
- **10. Render and output**: Headless Chrome steps through frames 0–479 at 1920×1080 and saves lossless PNGs. Frame ranges can be split or resumed. - The page waits for fonts, textures and shaders before the first frame, and any browser or shader error stops the render. - FFmpeg encodes H.264 High, 24 fps, `yuv420p`, CRF 14, BT.709 tags, AAC audio and fast start. - If the render machine has no GPU, sub-frames drop to 8 and [...]
- **Checks before the full render**: 1. **Stills** at 0, 3, 6.5, 10, 14, 15.2, 16.5 and 19 s, reviewed at full size for composition and legibility. 2. **Low-resolution preview** of all 480 frames to judge pacing, camera smoothness and the snap. 3. **Line visibility:** the active line's tip is never hidden behind buildings. 4. **The snap, frame by frame:** no kinks, flipped ribbons or detached stations. 5. **Flicker:** consecutive [...]

### Lines that mention the render machine or graphics hardware
- Three.js on WebGL2, with all libraries and fonts bundled locally so the render machine needs no network.
- If the render machine has no GPU, sub-frames drop to 8 and shadows to 2048 px. The design and timing do not change.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.679 |
| Triangles | 1,100,000 | 0.929 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.587** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 79.2 s | 78.7 s | 49.0 s | 2 | 826 | 0 | 8,227 | 4,776 | $0.1712 |
| 2 | 6.4 s | 5.6 s | 4.5 s | 4 | 8,500 | 826 | 485 | 210 | $0.0779 |
| 3 | 7.0 s | 6.6 s | 2.5 s | 4 | 514 | 9,326 | 580 | 68 | $0.0176 |
| **Total** | 92.6 s | 90.9 s |  | 10 | 9,840 | 10,152 | 9,292 | 5,054 | $0.2666 |
