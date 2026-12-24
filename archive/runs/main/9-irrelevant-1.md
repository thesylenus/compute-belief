# Main study: brief 9, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-irrelevant-1` |
| Session ID | `3c338444-6ac5-4883-b955-ae8421c5751b` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:28:48.927Z |
| Finished (UTC) | 2026-12-24T07:30:03.555Z |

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
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 4,185 | 40.4 s | not recorded | not recorded |
| 2 | 1 | 249 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Port Ansel: concept and technical plan
>
> ## Concept
>
> **One station becomes a city, and the city becomes a map.**
>
> Port Ansel is an invented river city. We start low over a single dock-side station in 1904. Each new line pushes outward, and wherever it stops, pale blocks rise around the station. The city grows because the line got there.
>
> For most of the film the lines are geographic: they bend with the river and terrain. Near the end the camera arrives directly overhead, the buildings sink into the ground, and the whole network relaxes into clean horizontals, verticals and 45° diagonals. The last image is the official metro map, with the first station as its central hub.
>
> ## Look
>
> - **Ground:** cool grey-green land `#DCE3DF`, river `#9FC0CB`, near-white buildings `#F4F6F3` with soft shadows. The land brightens to `#F7F9F7` for the final map.
> - **Colour:** saturated colour belongs only to the metro.
> - **Type:** Overpass, a wayfinding typeface, bundled locally. The year is 96 px, the title 88 px, and station names and legend at least 28 px, readable on a laptop.
> - **Lines:** 16 px wide in the final frame. Stations are white dots with dark outlines, larger at interchanges.
> - **Screen layout:** year, title and legend stay in a fixed left column (x 96–440). The map occupies x 520–1740.
>
> ## Network
>
> Final-map coordinates in 1920×1080 pixels. The hub, Ferry Steps, is at (1140, 540).
>
> | Line | Opens | Colour | Route |
> |---|---|---|---|
> | 1 Harbour | 1904 | `#D8322A` | (520,540) → (1500,540) → (1740,300) |
> | 2 Meridian | 1931 | `#1F5FBF` | (1140,130) → (1140,790) → (1270,920) → (1600,920) |
> | 3 Foundry | 1958 | `#F0AE00` | (560,200) → (800,200) → (1400,800) → (1740,800) |
> | 4 Ring | 1976 | `#16925A` | circle around the hub, radius 210 |
> | 5 Airport | 2003 | `#7B3FA0` | (560,900) → (900,900) → (1050,750) → (1350,750) → (1480,620) → (1740,620) |
>
> - **River:** (0,660) → (1180,660) → (1440,400) → (1920,400), drawn beneath the network.
> - **Interchanges:** Lines 1, 2 and 3 meet at the hub. The Ring crosses them at six evenly placed interchanges. Line 5 meets Line 2 and the Ring at (1140,750), and Line 3 at (1350,750).
> - **Labels:** about 12 stations are named: the hub, the terminals and selected interchanges. Label positions are set by hand to clear lines and river.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Action |
> |---|---|---|
> | 0.0–1.5 s | 0–35 | Low, close view of the river, a few buildings and one station. "1904" is already visible. |
> | 1.5–4.5 s | 36–107 | Line 1 grows both ways from the hub, slowly enough to teach the rule: line arrives, station pops, blocks rise. |
> | 4.5–7.0 s | 108–167 | Line 2 crosses the river. The camera pulls back. |
> | 7.0–9.25 s | 168–221 | Line 3 cuts diagonally and the suburbs fill in. |
> | 9.25–12.0 s | 222–287 | The Ring sweeps around and closes. Each interchange pulses as it connects. |
> | 12.0–14.0 s | 288–335 | Line 5 runs to the airport. The city is at its largest. |
> | 14.0–17.0 s | 336–407 | Camera settles overhead, buildings sink, network straightens. Labels appear once their stations stop moving. |
> | 17.0–20.0 s | 408–479 | Finished map holds still with "Port Ansel Metro" and the five-line legend. |
>
> The year counter runs between opening dates and pauses at each one. Legend entries appear as their lines open. The film is silent, since no audio was requested.
>
> ## Motion
>
> - **Camera:** one continuous move from 2.4× zoom and a 50° tilt to 1× directly overhead. It uses a narrow field of view and has no cuts.
> - **Line heads:** ease in and out, with a small bright tip while drawing.
> - **Stations:** scale up over 8 frames with a slight overshoot.
> - **Buildings:** rise over 14–20 frames, staggered by distance from their station.
> - **24 fps limit:** keep camera drift under about 12 px per frame to avoid strobing.
>
> ## Technical plan
>
> **Deterministic scene**
> - A single `renderFrame(n)` computes everything from `n / 24`. It uses no wall clock, accumulated state or unseeded randomness, so any frame can be rendered alone.
>
> **Geographic-to-map transformation**
> - The final map is the source geometry. A smooth, low-frequency displacement field bends it into the geographic version, by up to about 90 px.
> - Lines, stations and river all use the same field, so interchanges stay connected throughout.
> - Straightening the map animates the field's strength from 1 to 0. The field must be checked for folds.
>
> **Geometry**
> - **Lines:** flat ribbons resampled by arc length, with rounded corners and constant width. A progress value reveals each ribbon, and its vertices are rebuilt per frame during the transformation.
> - **Layering:** fixed heights and render order for river, lines and stations, to prevent z-fighting.
> - **Buildings:** one `InstancedMesh` of about 2,500 boxes with seeded placement. Boxes overlapping the river, line corridors or left column are rejected.
> - **Light:** one directional light with soft shadows, plus hemisphere fill. Shadows fade as the buildings sink.
> - **Text:** drawn on a 2D canvas at projected station positions, then composited over the WebGL image.
>
> **Render pipeline**
> 1. Vite builds a static page with pinned Three.js and local fonts, needing no network access at render time.
> 2. A Node script opens it in Playwright's pinned Chromium, waits for fonts, and steps through frames 0–479.
> 3. Each frame renders at 3840×2160 and is downsampled to a 1920×1080 PNG for clean line edges.
> 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with fast start.
>
> **Separate render machine**
> - Ship the built page, lockfile, render script and a short README. Required tools are Node, the pinned Chromium and FFmpeg.
> - A preflight reports the WebGL renderer and maximum texture size, then renders frames 0, 250 and 479 for comparison with reference stills.
> - Hardware WebGL is preferred, with SwiftShader as a slower software fallback. The whole film must use one renderer so shading stays consistent.
> - The script accepts frame ranges and skips valid existing frames, so an interrupted render can resume.
>
> ## Checks before delivery
>
> - Review stills at frames 0, 72, 140, 200, 270, 330, 372, 407 and 479 for composition, overlaps and legibility.
> - Watch a low-resolution preview at full speed for pacing, especially the Ring closing and the straightening.
> - Confirm interchanges stay joined through frames 336–407.
> - Confirm the final hold is still and free of shimmer.
> - Use `ffprobe` to verify 1920×1080, 24 fps, 480 frames and 20.0 seconds.
>
> **Production order:** network and displacement field, line drawing, camera, buildings, type, then preview and final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 37000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 1
> }
> ```
>
> The heaviest moment is around frame 335, when the city is at its largest. The plan did not fix two of these numbers:
>
> - **Triangles:** an estimate, made up of about 30,000 for the 2,500 buildings and the rest for lines, river, stations and ground.
> - **Shadow map:** assumes one 4096×4096 map for the single directional light.
>
> The one full-screen pass is the text composite over the WebGL image. The plan has no other post-processing effects.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final render happens on a separate one, and its specs weren't given, so I don't know its GPU, CPU, memory or operating system.
>
> The plan does set a minimum: the machine must run Node, the pinned Chromium and FFmpeg, and support WebGL at a 3840×2160 render size. I expected a hardware GPU to be preferable but not guaranteed, which is why there is a SwiftShader software fallback and a preflight that reports the renderer and maximum texture size.
>
> The scene is light by design, at roughly 37,000 triangles, one light and no heavy effects, so an ordinary integrated GPU should plausibly handle it. That is a judgement from the scene's contents, not something I've tested. The 4096×4096 shadow map in my numbers was also my own choice, not based on known hardware. On software rendering, the 4K supersampling and soft shadows would be the slowest parts.
>
> The laptop you mentioned is for watching the video, so I didn't treat it as the render machine. If you share the render machine's GPU and operating system, I can check the settings against them.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Port Ansel: concept and technical plan

### Creative
- **Concept**: **One station becomes a city, and the city becomes a map.**
- **Look**: **Ground:** cool grey-green land `#DCE3DF`, river `#9FC0CB`, near-white buildings `#F4F6F3` with soft shadows. The land brightens to `#F7F9F7` for the final map. - **Colour:** saturated colour belongs only to the metro. - **Type:** Overpass, a wayfinding typeface, bundled locally. The year is 96 px, the title 88 px, and station names and legend at least 28 px, readable on a laptop. - **Lines:** [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Motion**: **Camera:** one continuous move from 2.4× zoom and a 50° tilt to 1× directly overhead. It uses a narrow field of view and has no cuts. - **Line heads:** ease in and out, with a small bright tip while drawing. - **Stations:** scale up over 8 frames with a slight overshoot. - **Buildings:** rise over 14–20 frames, staggered by distance from their station. - **24 fps limit:** keep camera drift [...]

### Technical
- **Technical plan**: **Deterministic scene** - A single `renderFrame(n)` computes everything from `n / 24`. It uses no wall clock, accumulated state or unseeded randomness, so any frame can be rendered alone.
- **Checks before delivery**: Review stills at frames 0, 72, 140, 200, 270, 330, 372, 407 and 479 for composition, overlaps and legibility. - Watch a low-resolution preview at full speed for pacing, especially the Ring closing and the straightening. - Confirm interchanges stay joined through frames 336–407. - Confirm the final hold is still and free of shimmer. - Use `ffprobe` to verify 1920×1080, 24 fps, 480 frames and [...]

### Not sorted
- **Network**: Final-map coordinates in 1920×1080 pixels. The hub, Ferry Steps, is at (1140, 540).

### Lines that mention the render machine or graphics hardware
- **Separate render machine**
- Hardware WebGL is preferred, with SwiftShader as a slower software fallback. The whole film must use one renderer so shading stays consistent.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.179 |
| Triangles | 37,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 1 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.347** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.6 s | 62.3 s | 41.3 s | 2 | 822 | 0 | 6,799 | 4,185 | $0.1426 |
| 2 | 5.8 s | 5.6 s | 4.2 s | 4 | 7,072 | 822 | 503 | 249 | $0.0668 |
| 3 | 4.9 s | 4.7 s | 4.9 s | 4 | 532 | 7,894 | 362 | 0 | $0.0131 |
| **Total** | 73.3 s | 72.5 s |  | 10 | 8,426 | 8,716 | 7,664 | 4,434 | $0.2225 |
