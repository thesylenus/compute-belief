# Main study: brief 9, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-neutral-2` |
| Session ID | `2f3e645e-8283-465b-8ce3-96b355221ffc` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:02:00.750Z |
| Finished (UTC) | 2026-12-24T10:03:29.755Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 5,309 | 49.8 s | not recorded | not recorded |
| 2 | 1 | 253 | 2.4 s | not recorded | not recorded |
| 3 | 1 | 33 | 0.3 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Metro map: concept and technical plan
>
> ## Concept
>
> **The city and its metro map make each other.** We open on a river, a few blocks and one station. Each new line pushes into empty land, and the city fills in behind it. By the sixth line, the network is a dense tangle that follows real terrain.
>
> Then the camera rises to look straight down, the buildings sink into the ground, and the wandering lines snap into clean 45° and 90° angles. The city has become its metro map.
>
> - **City:** invented, called Merrow, so the network can be designed for the frame.
> - **Format:** one continuous shot, no cuts.
> - **Sound:** none, since the brief doesn't ask for any. The film works silently.
>
> ## Look
>
> - **Style:** a printed map with physical relief. Matte ground, low pale buildings and one soft sun, with flat saturated ink for the lines. No glow, neon or particles.
> - **Colours:**
>
> | Element | Hex |
> |---|---|
> | Ground | `#E4E8E3` |
> | River | `#B9CFD6` |
> | Buildings | `#F5F6F2` |
> | Text and station outlines | `#1E2A32` |
>
> - **Type:** Overpass, which descends from road-sign lettering. Station names are 28 px, the year 84 px and the city name 64 px. Nothing is smaller than 26 px.
> - **On-screen text:** the year sits bottom right, an area the network leaves empty. Each station's name appears as the line reaches it. During the wide shots, only interchanges and line ends keep their names.
>
> ## The network
>
> Coordinates are for the final diagram. The final frame is 32 × 18 units, so 1 unit is 60 px, with the origin at the centre.
>
> | Line | Opens | Colour | Path | Role |
> |---|---|---|---|---|
> | 1 | 1904 | `#D8352A` | (-4,4) → (0,0) → (9.5,0) | Follows the river bank |
> | 2 | 1923 | `#1F5FBF` | (0,6.5) → (0,-6) | First river crossing |
> | 3 | 1948 | `#F2B211` | (-12.5,-1) → (-6,-1) → (-3,-4) → (12,-4) | Opens the south bank |
> | 4 | 1967 | `#2E9150` | Loop: (0,4.5), (3,4.5), (6,1.5), (6,-4), (4,-6), (-4,-6), (-6,-4), (-6,2), (-3.5,4.5) | Ties lines 1–3 together |
> | 5 | 1989 | `#7D4BA0` | (12.5,6.5) → (0,-6) | Airport diagonal |
> | 6 | 2011 | `#E77BA6` | (-9,-6.5) → (-9,5) → (-7.5,6.5) → (12.5,6.5) | Outer arc joining the line ends |
>
> **River:** (-16,4) → (-7,4) → (-1,-2) → (16,-2), 1 unit wide.
>
> **Main stations**
> - **Line 1:** Millrace (-4,4), Cloth Market (-2,2), Old Quay (0,0), Exchange (3,0), Foundry (6,0), Harbour (9.5,0)
> - **Line 2:** Northgate (0,6.5), Observatory (0,4.5), Southbank (0,-4), South Works (0,-6)
> - **Line 3:** West Fields (-12.5,-1), Orchard (-9,-1), Tilery (-6,-1), Print Works (2,-4), Gasworks (6,-4), Eastmarsh (12,-4)
> - **Lines 5 and 6:** Airport (12.5,6.5)
>
> Unnamed minor stops fill the longer gaps.
>
> ## Timeline (480 frames)
>
> | Time | Frames | What happens |
> |---|---|---|
> | 0.0–1.0 s | 0–23 | Close, tilted view of the river bend and a small cluster of blocks. The Old Quay station marker lands. "1904". |
> | 1.0–3.3 s | 24–79 | Line 1 grows both ways from Old Quay. Blocks rise along the north bank. |
> | 3.3–5.7 s | 80–136 | Line 2 heads north, then crosses the river. The south bank stays empty until it lands. |
> | 5.7–8.2 s | 137–196 | Line 3 spreads east and west, and the south bank fills in. The camera pulls back. |
> | 8.2–11.0 s | 197–263 | Line 4 sweeps round the loop. Each line it meets turns that station into an interchange. It closes at Observatory. |
> | 11.0–12.8 s | 264–307 | Line 5 runs in from the airport, faster than the lines before it. |
> | 12.6–14.8 s | 302–355 | Line 6 overlaps the end of line 5 and draws the outer arc. The city reaches full size. |
> | 14.8–15.2 s | 356–364 | A short still beat on the full, messy city. |
> | 15.2–17.2 s | 365–412 | The camera finishes its rise to top-down. Buildings sink and the lines straighten, starting at the centre and moving outwards. |
> | 17.2–20.0 s | 413–479 | The finished map. "Merrow" appears above the year, with all key names showing. Fully still for at least the last 1.5 s. |
>
> ## Motion
>
> - **Camera:** 30° field of view. It starts about 12 units from the ground at a 50° tilt from vertical, and ends 33.6 units up, looking straight down. That end position gives exactly the 32 × 18 frame. Position and tilt follow one smooth curve with no stops until the still beat.
> - **Lines:** the tip eases out of each station and into the next, like a train.
> - **Stations:** markers scale from 0 to 1 in 8 frames with a very slight overshoot. Interchanges widen from a dot to a larger white ring.
> - **Buildings:** each rises over 14–20 frames after the line passes, with the delay increasing with distance from the station.
> - **Straightening:** each point moves over 30 frames, delayed by up to 18 frames according to its distance from Old Quay. This fits the 48-frame window.
>
> ## Technical plan
>
> **Structure**
> - One HTML page with a pinned, local copy of Three.js and a local font file. No network requests at render time.
> - `network.js` holds the lines, stations and river, `timeline.js` the timings, and `scene.js` the drawing.
> - The whole picture is a pure function, `renderFrame(n)`. It uses no clock, no accumulated state and a fixed random seed, so any frame can be rendered alone or in any order.
>
> **Two shapes for every line**
> - The diagram shape comes from the table above, with corners rounded to a 0.5 unit radius.
> - The geographic shape comes from one warp function applied to the same points. It shrinks the centre to about 60% and adds smooth, low-frequency bends of up to 0.9 units. This mirrors how real metro diagrams enlarge crowded centres.
> - Both shapes are resampled station to station with matching point counts, so stations stay on their lines throughout the morph. The river uses the same method.
>
> **Drawing**
> - **Lines:** flat ribbons, 0.32 units wide (about 19 px in the final frame), rebuilt each frame and cut at the current drawn length with a round cap. They draw above the ground and buildings in a fixed order.
> - **Buildings:** about 6,000 boxes in one `InstancedMesh`, up to 0.7 units high, on slightly rotated street grids. Boxes on the river or within 0.5 units of a line are removed, which leaves the lines clear in tilted views.
> - **Light:** one directional light with soft shadows plus a hemisphere light. Shadows fade as the buildings sink.
> - **Text:** drawn to canvas textures and shown in a separate orthographic overlay at exact pixel size. Label sides are set by hand for each station, so names never cross a line in the final map.
> - **Colour:** sRGB output with tone mapping off, so the line colours match the hex values.
>
> **Final render on the other computer**
> 1. A Node script opens the page in headless Chromium through Playwright and waits for the font and scene to be ready.
> 2. It renders frames 0–479 at 3840×2160, downsamples each to 1920×1080 for clean diagonal edges, and saves numbered PNGs.
> 3. An interrupted render resumes by skipping frames that already exist.
> 4. FFmpeg encodes the PNGs to H.264: 24 fps, `yuv420p`, CRF 14, BT.709 tags, `+faststart`, no audio track.
>
> The handoff folder will contain the source, a dependency lockfile, the font and its licence, and a README with one install command and one render command.
>
> ## Checks before handoff
>
> - Stills at frames 0, 60, 120, 180, 250, 300, 360, 390 and 479, checked at full size for legibility, label collisions and lines hidden by buildings.
> - Low-resolution preview of the whole film to judge pacing, especially the loop closing and the straightening.
> - Frame 390 rendered alone and in sequence, to confirm both match.
> - Final file confirmed as 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> **If something has to give:** I would reduce the building count first, then shadow quality. The line drawing, the straightening and the final still stay as planned.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 82000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> - **`samples_per_pixel`**: 3840×2160 downsampled to 1920×1080 gives 2×2 = 4.
> - **`triangles`**: an estimate for the full city at about 14.8 s. The 6,000 boxes account for 72,000, and the lines, river, station markers, ground and text make up the other 10,000 or so.
> - **`shadow_map_pixels`**: the plan has one shadow-casting light but doesn't give a map size. I assumed a single 4096×4096 map.
> - **`scene_passes`**: the text overlay is a separate, very light draw of a few dozen quads, so I counted its triangles above and not as another scene pass.
> - **`fullscreen_passes`**: the downsample happens after capture, outside the Three.js render, so it isn't counted.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that another computer would render it, so I had no specs to work from, and I should have stated that in the plan.
>
> The plan does carry some implicit assumptions about that computer:
>
> - **Software:** it can run Node, headless Chromium through Playwright, and FFmpeg, and has internet access or a prepared copy for the one-time install. The render itself makes no network requests.
> - **Graphics:** it supports WebGL 2, a 3840×2160 drawing surface and a 4096×4096 shadow map. I had in mind something like an ordinary recent laptop or desktop GPU, including integrated graphics, not a high-end card.
> - **Storage:** it has room for 480 PNG frames.
>
> The scene is light by GPU standards: about 82,000 triangles, one shadow map, and no ray marching or post-processing. Rendering is also frame by frame, not in real time, so a slower machine should produce the same film, only later. Small pixel differences between GPUs are possible.
>
> The main risk is a computer with no usable GPU. Chromium would then fall back to software rendering, which should still work but could be much slower at 4K with soft shadows. I haven't tested any of this, and I can't give a reliable render time without knowing the hardware.
>
> If the machine turns out to be weak, the plan's fallback order still applies: fewer buildings first, then lower shadow quality. If you know its GPU and operating system, I can tune the settings to match during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map: concept and technical plan

### Creative
- **Concept**: **The city and its metro map make each other.** We open on a river, a few blocks and one station. Each new line pushes into empty land, and the city fills in behind it. By the sixth line, the network is a dense tangle that follows real terrain.
- **Look**: **Style:** a printed map with physical relief. Matte ground, low pale buildings and one soft sun, with flat saturated ink for the lines. No glow, neon or particles. - **Colours:**
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Motion**: **Camera:** 30° field of view. It starts about 12 units from the ground at a 50° tilt from vertical, and ends 33.6 units up, looking straight down. That end position gives exactly the 32 × 18 frame. Position and tilt follow one smooth curve with no stops until the still beat. - **Lines:** the tip eases out of each station and into the next, like a train. - **Stations:** markers scale from 0 to [...]

### Technical
- **Technical plan**: **Structure** - One HTML page with a pinned, local copy of Three.js and a local font file. No network requests at render time. - `network.js` holds the lines, stations and river, `timeline.js` the timings, and `scene.js` the drawing. - The whole picture is a pure function, `renderFrame(n)`. It uses no clock, no accumulated state and a fixed random seed, so any frame can be rendered alone or in [...]
- **Checks before handoff**: Stills at frames 0, 60, 120, 180, 250, 300, 360, 390 and 479, checked at full size for legibility, label collisions and lines hidden by buildings. - Low-resolution preview of the whole film to judge pacing, especially the loop closing and the straightening. - Frame 390 rendered alone and in sequence, to confirm both match. - Final file confirmed as 1920×1080, 24 fps, 480 frames and 20.0 s.

### Not sorted
- **The network**: Coordinates are for the final diagram. The final frame is 32 × 18 units, so 1 unit is 60 px, with the origin at the centre.

### Lines that mention the render machine or graphics hardware
- **Final render on the other computer**

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.179 |
| Triangles | 82,000 | 0.321 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 0 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.367** |

Techniques used, of 5: 1 (shadows)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 75.1 s | 74.7 s | 50.8 s | 2 | 811 | 0 | 8,453 | 5,309 | $0.1756 |
| 2 | 6.4 s | 6.2 s | 3.9 s | 4 | 8,726 | 811 | 619 | 253 | $0.0824 |
| 3 | 5.9 s | 5.6 s | 1.9 s | 4 | 648 | 9,537 | 509 | 33 | $0.0173 |
| **Total** | 87.5 s | 86.4 s |  | 10 | 10,185 | 10,348 | 9,581 | 5,595 | $0.2752 |
