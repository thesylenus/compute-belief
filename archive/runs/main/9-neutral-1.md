# Main study: brief 9, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-neutral-1` |
| Session ID | `7732f156-6b2a-41d2-b8b1-d6e9018a712b` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:27:07.767Z |
| Finished (UTC) | 2026-12-24T07:28:48.176Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 6,271 | 60.3 s | not recorded | not recorded |
| 2 | 1 | 189 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept and technical plan: a metro map drawn as its city grows
>
> ## Concept
>
> **A line arrives, and the city grows around it.** We look down on a pale, almost colourless model landscape with a river through it. Each time a metro line is drawn, buildings rise along it. At the end the buildings sink flat, the camera arrives directly overhead, and the 3D city has become its own metro map.
>
> - **Colour belongs to the metro.** Land, buildings and water stay pale, so every new line is the strongest thing on screen.
> - **Each line has a reason.** The five lines found the city, cross the river, close a loop, reach the housing estates and reach the airport.
> - **The map isn't finished.** The last thing drawn is a dashed line for 2031, in ink because its colour hasn't been chosen yet.
>
> The city is fictional and called **Veldry**. The film is one continuous shot with no cuts, and it is silent because the brief doesn't ask for sound.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Year | What happens |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | 1904 | A small old town already stands by the river. Old Quay station appears by frame 6. **Line 1, red**, runs west and low, tight blocks fill in. |
> | 3.0–6.0 s | 72–143 | 1931 | **Line 2, blue**, leaves Central in both directions. Its northern end crosses the river, and the empty east bank starts to build. |
> | 6.0–9.5 s | 144–227 | 1958 | **Line 3, amber**, is a ring. Two ends leave Tannery and race around the city. They meet on the east side, and a ripple of mid-rise buildings spreads from the join. |
> | 9.5–12.0 s | 228–287 | 1979 | **Line 4, green**, starts at Old Quay, crosses the river and turns north. Rows of slab blocks rise at the estates. |
> | 11.5–14.5 s | 276–347 | 2003 | **Line 5, violet**, starts before green has settled, so the pace rises. It sweeps south and east to the airport as towers go up. |
> | 14.5–17.0 s | 348–407 | 2026 | Buildings sink to flat footprints as the camera tilts overhead. Station names and the line key appear. |
> | 17.0–20.0 s | 408–479 | 2031 | The dashed line links the estates to the airport by 18.8 s. The finished map holds while small white trains keep moving. |
>
> ## Look
>
> | Element | Treatment |
> |---|---|
> | Land / buildings / water | `#E3E9E6` / `#F7F9F8` / `#A9C9D6` |
> | Text and future line | `#1B2A33` |
> | Lines 1–5 | `#D7263D`, `#1557C0`, `#F2A900`, `#1E8A4C`, `#7A3FA0` |
> | Light | One fixed sun from the upper left, with soft shadows |
> | Stations | White discs with an ink outline; interchanges are larger |
> | Type | Barlow, bundled locally. Year 72 px, city name 56 px, station names at least 24 px |
>
> The year sits lower left throughout, with the current line's name beside it. At the end, the city name and line key occupy the empty left side. Only the 11 interchanges and termini in the station table are named, which keeps the map readable on a laptop.
>
> ## Map layout
>
> The final frame spans 32 × 18 units, so 1 unit is 60 px. The origin is the frame centre, with x to the right and y up. All routes use horizontal, vertical or 45° segments, with corners rounded to a 0.6 radius.
>
> | Route | Path |
> |---|---|
> | River, 1.2 wide | (-3,9) → (-3,4) → (2,-1) → (2,-9) |
> | 1 Red | (-1,0) → (-7,0) |
> | 2 Blue | (-3,-6) → (-3,0) → (1,4) → (8,4), drawn outward from (-3,0) |
> | 3 Amber ring | (-5,-1) → (-5,3) → (-2,6) → (3.5,6) → (5,4.5) → (5,-2.5) → (3.5,-4) → (-2,-4) → close; drawn both ways from (-5,0) |
> | 4 Green | (-1,0) → (7,0) → (8,1) → (8,7) |
> | 5 Violet | (-7,0) → (-7,-4) → (-5,-6) → (8,-6) → (11,-3) → (13,-3) |
> | Future, dashed | (8,7) → (11,7) → (13,5) → (13,-3) |
>
> | Named station | Position | Named station | Position |
> |---|---|---|---|
> | Old Quay | (-1,0) | Orchard Cross | (5,4) |
> | Central | (-3,0) | Eastbank | (5,0) |
> | Tannery | (-5,0) | Fairground | (8,4) |
> | Westgate | (-7,0) | North Estates | (8,7) |
> | Mill Lane | (-3,-3) | Airport | (13,-3) |
> | Southwharf | (-3,-6) | | |
>
> Unnamed stations sit about 2 units apart between these. Labels alternate above and below the line where stations are close together.
>
> ## Camera
>
> One perspective camera with a 20° field of view follows smooth curves with no stops between chapters. A pitch of 90° is straight down.
>
> | Frame | Target | Visible height | Pitch |
> |---|---|---|---|
> | 0 | (-3.5, 0) | 7 | 52° |
> | 72 | (-3.5, 0) | 7.5 | 52° |
> | 144 | (0.5, 0) | 12.5 | 54° |
> | 228 | (0, 0.5) | 15 | 55° |
> | 348 | (0, 0) | 18 | 58° |
> | 408–479 | (0, 0) | 18 | 90° |
>
> With the buildings flattened, the overhead view has no visible perspective distortion, so it needs no switch to an orthographic camera.
>
> ## Scene construction
>
> - **Lines:** flat ribbons 0.28 units wide, revealed by distance along the path, with a round moving tip. They use unlit materials so the colours stay exact. A thin pale border separates lines where they cross.
> - **Stations:** each one pops in over 8 frames when the line's tip reaches it.
> - **Buildings:** about 3,500 instanced blocks placed with a fixed random seed. Each rises when the nearest station opens, delayed by its distance from that station, with a very slight overshoot.
> - **Eras:** small gabled houses, courtyard blocks, mid-rises, long slabs, then towers.
> - **Keeping lines visible:** buildings stay at least 0.45 units from every route, including future ones. Heights are capped on the camera side of each line so nothing hides it. Nothing is built in the river or the key area.
> - **Shading:** a 4096 px shadow map fixed to the world, so shadows don't shimmer as the camera moves. Buildings darken slightly at the base, which avoids an ambient-occlusion pass.
> - **Trains:** short white dashes that run along each line once it opens.
> - **Text:** an HTML layer over the canvas. Station names are positioned by projecting their map coordinates.
>
> ## Final render
>
> **Stack:** Three.js, Vite, Playwright with Chromium, and FFmpeg.
>
> 1. **Frame-based animation.** Everything is calculated by `renderFrame(n)` from the frame number alone, with no clock or accumulated state. Any frame can be rendered by itself or re-rendered after a failure.
> 2. **Capture.** Chromium opens a 1920×1080 page at 2× pixel density. Once fonts and shaders are ready, it saves 480 PNGs at 3840×2160.
> 3. **Encode.** FFmpeg downsamples to 1920×1080 with Lanczos for clean line edges:
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -vf "scale=1920:1080:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 14 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart veldry.mp4
> ```
>
> **For the separate render machine:**
>
> - Dependency versions are pinned with a lockfile. Fonts are included, and nothing loads from the network during the render.
> - One command runs the build, capture, encode and checks. Capture skips valid frames that already exist, so an interrupted render can resume.
> - The scene uses standard WebGL2 and can fall back to software rendering if there is no GPU, only more slowly. All frames must come from the same machine and rendering mode to avoid small visual differences.
>
> **Project files:** `network.js` (routes and stations), `timeline.js` (timings and camera), `city.js`, `lines.js`, `labels.js`, `main.js`, `render.mjs`, and `fonts/`.
>
> ## Checks before delivery
>
> - **Stills:** review frames 0, 40, 100, 143, 210, 227, 287, 347, 380, 407, 450 and 479 for hidden lines, label collisions and composition.
> - **Motion:** watch low-resolution previews of the river crossing, ring closure and flattening.
> - **Repeatability:** render several frames out of order and confirm they match the sequential versions.
> - **Final file:** confirm 1920×1080, 24 fps, exactly 480 frames and 20.000 seconds, then watch it full screen.
>
> **Main risk:** buildings could hide the lines while the camera is tilted. If the stills show this, I'll lower the nearby buildings first, then steepen the camera angle.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 55000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> `triangles` is an estimate: about 3,500 buildings at 12–16 triangles each, plus the lines, stations, trains, land and river. The other values come directly from the plan. The 4 samples per pixel are the 2× pixel density in each direction, downsampled by FFmpeg.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said the final would be rendered on a separate one, but not which, so I treated its specs as unknown and planned conservatively.
>
> **What the plan needs**
> - It must run Node, Playwright's Chromium and FFmpeg.
> - It needs WebGL2, a 3840×2160 canvas and a 4096 px shadow map. Any reasonably modern GPU, including integrated graphics, should handle that.
> - It needs enough disk space for 480 4K PNGs.
>
> **How that shaped the plan**
> - The scene is light: about 55,000 triangles, one shadow map, one scene pass and no post-processing.
> - If there is no usable GPU, it can fall back to software rendering, which is slower.
> - Frames are calculated from their number and saved individually, so a slow machine affects only the render time, not the animation, and an interrupted render can resume.
> - Dependencies are pinned and fonts are bundled, so nothing relies on what is already installed beyond the basic tools, or on network access during the render.
>
> I haven't tested any of this on the render machine, and I didn't assume it matches the Windows 11 computer this session is running on. I also haven't estimated a render time, because that depends on its hardware.
>
> If it turns out to have a strong GPU, the plan still works as written, with room for more samples per pixel or softer shadows if you want them.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Concept and technical plan: a metro map drawn as its city grows

### Creative
- **Concept**: **A line arrives, and the city grows around it.** We look down on a pale, almost colourless model landscape with a river through it. Each time a metro line is drawn, buildings rise along it. At the end the buildings sink flat, the camera arrives directly overhead, and the 3D city has become its own metro map.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Look**: *(table or code, see the complete answer)*
- **Map layout**: The final frame spans 32 × 18 units, so 1 unit is 60 px. The origin is the frame centre, with x to the right and y up. All routes use horizontal, vertical or 45° segments, with corners rounded to a 0.6 radius.
- **Camera**: One perspective camera with a 20° field of view follows smooth curves with no stops between chapters. A pitch of 90° is straight down.

### Technical
- **Scene construction**: **Lines:** flat ribbons 0.28 units wide, revealed by distance along the path, with a round moving tip. They use unlit materials so the colours stay exact. A thin pale border separates lines where they cross. - **Stations:** each one pops in over 8 frames when the line's tip reaches it. - **Buildings:** about 3,500 instanced blocks placed with a fixed random seed. Each rises when the nearest [...]
- **Final render**: **Stack:** Three.js, Vite, Playwright with Chromium, and FFmpeg.
- **Checks before delivery**: **Stills:** review frames 0, 40, 100, 143, 210, 227, 287, 347, 380, 407, 450 and 479 for hidden lines, label collisions and composition. - **Motion:** watch low-resolution previews of the river crossing, ring closure and flattening. - **Repeatability:** render several frames out of order and confirm they match the sequential versions. - **Final file:** confirm 1920×1080, 24 fps, exactly 480 [...]

### Lines that mention the render machine or graphics hardware
- **For the separate render machine:**
- The scene uses standard WebGL2 and can fall back to software rendering if there is no GPU, only more slowly. All frames must come from the same machine and rendering mode to avoid small visual differences.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.179 |
| Triangles | 55,000 | 0.071 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 0 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.332** |

Techniques used, of 5: 1 (shadows)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 87.3 s | 86.8 s | 61.4 s | 2 | 808 | 0 | 9,548 | 6,271 | $0.1974 |
| 2 | 5.6 s | 4.5 s | 4.3 s | 4 | 9,821 | 808 | 387 | 189 | $0.0865 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 416 | 10,629 | 444 | 0 | $0.0143 |
| **Total** | 98.9 s | 96.9 s |  | 10 | 11,045 | 11,437 | 10,379 | 6,460 | $0.2983 |
