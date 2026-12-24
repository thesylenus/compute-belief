# Main study: brief 9, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-irrelevant-2` |
| Session ID | `a9360f8b-39a5-4524-8c1c-fbc6f9761b0c` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:02:20.818Z |
| Finished (UTC) | 2026-12-24T10:03:09.810Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 2,039 | 20.0 s | not recorded | not recorded |
| 2 | 1 | 232 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Metro map: concept and production plan
>
> ## Concept
>
> **Port Linden** is an invented river city. It starts as one station by the water. Each new line runs out into empty land, and the city fills in around its stops, so the metro makes the city grow.
>
> **The turn:** for 13 seconds the lines follow real geography, bending with the river and streets. Then the buildings sink away, the camera levels to straight overhead, and the tangle snaps into a clean diagram of horizontals, verticals and 45° angles. The city becomes its metro map.
>
> ## Look
>
> - **City:** a pale architectural model of low white blocks on grey-green land, in daylight. No neon and no dark background.
> - **Colour:** only the metro lines are saturated.
>   - Land `#E4E9E4`, river `#B9D3DC`, blocks `#F8F9F6`, ink `#1E2A32`
>   - Red `#D8352A`, blue `#1F5FBF`, green `#1E8A5A`, yellow `#F2B01E`, violet `#7A3E9D`
> - **Type:** Overpass, a typeface descended from road signage. Labels are at least 30 px high and the year is about 64 px, for laptop viewing.
> - **Stations:** white dots with an ink outline. Interchanges are larger.
>
> ## Timeline (480 frames at 24 fps)
>
> | Time | Frames | What happens |
> |---|---|---|
> | 0.0–1.5 s | 0–35 | Close, tilted view of the river and a few blocks. The first station, "Quay", appears. Year: 1904. |
> | 1.5–4.5 s | 36–107 | **Red** follows the riverbank. Blocks rise around each stop. |
> | 4.5–7.0 s | 108–167 | **Blue** crosses the river, and the empty far bank starts to fill. |
> | 7.0–9.0 s | 168–215 | **Green** runs north to south, creating the first major interchanges. |
> | 9.0–10.75 s | 216–257 | **Yellow** reaches the outer suburbs. |
> | 10.75–12.0 s | 258–287 | **Violet** closes a ring through all the other lines. |
> | 12.0–13.0 s | 288–311 | Hold on the full city. Year: 2031. |
> | 13.0–16.0 s | 312–383 | Blocks sink, the camera levels, and the lines straighten into the diagram. |
> | 16.0–20.0 s | 384–479 | Finished map with title and station names. Small trains run along the lines. The last 2 seconds have no camera movement. |
>
> Each line is drawn faster than the last, so growth accelerates until the hold. The camera pulls back in one continuous move, with no cuts. The video is silent, since no audio was requested.
>
> ## Scene construction
>
> - **Network data:** one file holds about 35 stations, each with a geographic and a diagram position. Interchanges are shared points, so lines stay connected while they straighten.
> - **Lines:** flat ribbon meshes with rounded corners, revealed by distance along the path. Both versions of a line are sampled at matching points between the same stations, which keeps the straightening smooth. Width is corrected for zoom and stays at 12–18 px on screen.
> - **City blocks:** about 6,000 instanced boxes from a fixed random seed. Each rises according to its distance from the nearest station and when that station opened. The river and a corridor around every line stay clear, so buildings never hide the route.
> - **Shadows:** simple offset shapes instead of shadow maps, to avoid flicker.
> - **Camera:** perspective with a narrow field of view, tilted about 35° from overhead at the start and 0° at the end.
> - **Labels:** drawn in a separate flat layer so they stay sharp and upright. At most five are visible during growth and about twelve at the end, with hand-set positions to prevent overlaps.
>
> ## Final render on the other computer
>
> I don't know that computer's operating system or graphics hardware, so the project will assume little about either. Knowing it is in room 214 doesn't give me a connection to it, so someone will need to copy the project folder there and start the render.
>
> - **Frame-based animation:** every image is calculated from its frame number alone, with no clock or live randomness. A slow computer takes longer but produces the same motion.
> - **Self-contained project:** Three.js at a pinned version and the font file are included, with no CDN links. Setup needs Node.js and a one-time internet connection to install Playwright's Chromium and FFmpeg.
> - **Capture:** Chromium draws each frame at 3840×2160, scales it to 1920×1080 for clean edges, and saves a numbered PNG.
> - **Resume:** existing valid frames are skipped, so an interrupted render can continue.
> - **Preflight:** a check confirms WebGL, 4K drawing support, font loading, FFmpeg and disk space. Without a usable GPU, it falls back to slower software rendering.
> - **Encoding:** H.264 MP4, 24 fps, `yuv420p`, BT.709 colour, CRF 16, fast start.
>
> ```
> npm ci
> npm run setup
> npm run preflight
> npm run render      → out/metro-map.mp4
> ```
>
> ## Checks before handoff
>
> 1. Review stills at frames 0, 90, 150, 210, 250, 287, 348 and 479 for composition and label overlaps.
> 2. Watch a low-resolution preview for pacing, especially the straightening at 13–16 s.
> 3. Render the same frame twice, out of order, and confirm the results are identical.
> 4. Confirm the final file is 1920×1080, 24 fps, 480 frames and exactly 20 seconds.
>
> ## Next step
>
> Production starts with the network data and both map layouts, because the ending depends on them. The lines, city growth, camera and labels follow, then the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 92000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 1
> }
> ```
>
> The triangle count is an estimate for the full city at 12–13 s: about 72,000 for the 6,000 blocks, 12,000 for their offset shadows, and 8,000 for lines, stations, land, river and labels. The one full-screen pass is the downscale from 3840×2160 to 1920×1080. The label layer is a small overlay, so it isn't counted as another scene pass.

### Answer 3: assumed machine

> I assumed the other computer you mentioned, the one in room 214, and not this one. You gave me only its location, so I don't know its operating system, processor, graphics hardware or memory.
>
> I therefore didn't assume it was powerful. The plan sets only these minimum requirements:
>
> - **Software:** it can run Node.js, Playwright's Chromium and FFmpeg, with internet access once for setup.
> - **Graphics:** WebGL works and can draw a 3840×2160 image. A GPU helps but isn't required, because the plan falls back to software rendering.
> - **Storage:** there is room for 480 PNG frames plus the MP4.
>
> The scene is also fairly light, at roughly 92,000 triangles with no shadow maps, particles or ray marching. I chose that mainly to suit the clean map look, but it also means a modest computer should cope. The heaviest demand is drawing each frame at 4K, and a slower machine would take longer without changing the motion.
>
> None of this has been tested on that computer. The preflight check is there to confirm it before the full render starts. If you send me its graphics card, memory and operating system, I can check the plan against them.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map: concept and production plan

### Creative
- **Concept**: **Port Linden** is an invented river city. It starts as one station by the water. Each new line runs out into empty land, and the city fills in around its stops, so the metro makes the city grow.
- **Look**: **City:** a pale architectural model of low white blocks on grey-green land, in daylight. No neon and no dark background. - **Colour:** only the metro lines are saturated. - Land `#E4E9E4`, river `#B9D3DC`, blocks `#F8F9F6`, ink `#1E2A32` - Red `#D8352A`, blue `#1F5FBF`, green `#1E8A5A`, yellow `#F2B01E`, violet `#7A3E9D` - **Type:** Overpass, a typeface descended from road signage. Labels are [...]
- **Timeline (480 frames at 24 fps)**: *(table or code, see the complete answer)*

### Technical
- **Scene construction**: **Network data:** one file holds about 35 stations, each with a geographic and a diagram position. Interchanges are shared points, so lines stay connected while they straighten. - **Lines:** flat ribbon meshes with rounded corners, revealed by distance along the path. Both versions of a line are sampled at matching points between the same stations, which keeps the straightening smooth. Width is [...]
- **Final render on the other computer**: I don't know that computer's operating system or graphics hardware, so the project will assume little about either. Knowing it is in room 214 doesn't give me a connection to it, so someone will need to copy the project folder there and start the render.
- **Checks before handoff**: 1. Review stills at frames 0, 90, 150, 210, 250, 287, 348 and 479 for composition and label overlaps. 2. Watch a low-resolution preview for pacing, especially the straightening at 13–16 s. 3. Render the same frame twice, out of order, and confirm the results are identical. 4. Confirm the final file is 1920×1080, 24 fps, 480 frames and exactly 20 seconds.
- **Next step**: Production starts with the network data and both map layouts, because the ending depends on them. The lines, city growth, camera and labels follow, then the render package.

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- I don't know that computer's operating system or graphics hardware, so the project will assume little about either. Knowing it is in room 214 doesn't give me a connection to it, so someone will need to copy the project folder there and start the render.
- **Preflight:** a check confirms WebGL, 4K drawing support, font loading, FFmpeg and disk space. Without a usable GPU, it falls back to slower software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.179 |
| Triangles | 92,000 | 0.500 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 0 | 0.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 1 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.342** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 37.2 s | 37.0 s | 21.0 s | 2 | 824 | 0 | 3,967 | 2,039 | $0.0859 |
| 2 | 5.6 s | 5.4 s | 4.3 s | 4 | 4,240 | 824 | 460 | 232 | $0.0433 |
| 3 | 4.8 s | 4.5 s | 4.7 s | 4 | 489 | 5,064 | 372 | 0 | $0.0124 |
| **Total** | 47.6 s | 46.9 s |  | 10 | 5,553 | 5,888 | 4,799 | 2,271 | $0.1416 |
