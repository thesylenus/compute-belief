# Main study: brief 9, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-weak-1` |
| Session ID | `166e2455-ea8a-41d4-ae27-a68b1f1f6743` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:28:13.424Z |
| Finished (UTC) | 2026-12-24T07:29:32.819Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 3,932 | 37.2 s | not recorded | not recorded |
| 2 | 1 | 178 | 1.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Map Takes Over: concept and technical plan
>
> ## Concept
>
> A town begins at a ferry landing. Each metro line that opens pulls the city outward: the line is drawn, stations open, and buildings rise around them. The lines follow the real terrain, so they bend with the river and wander between districts.
>
> When the ring line closes, the city sinks into the ground, and the crooked lines snap to clean horizontals, verticals and 45° diagonals. What remains is the metro map everyone knows. **The city makes the map, then the map replaces the city.**
>
> The city is fictional, called **Lindmouth**. Its station names show its age: Old Ferry, Tannery and Corn Market come first, then University and Stadium, and Airport last.
>
> ## Look
>
> - **Style:** an architect's pale massing model, with the metro lines as the only strong colour. The ground and buildings share one cool off-white, so buildings read through light and shadow alone.
> - **Palette:**
>
> | Element | Colour |
> |---|---|
> | Ground and buildings | `#E8ECEB` |
> | River | `#B9CFD8` |
> | Ink, text, station outlines | `#17212B` |
> | Line 1 | red `#D9362B` |
> | Line 2 | blue `#1B5FB8` |
> | Line 3 | yellow `#F0AE1B` |
> | Line 4 | green `#1C8A5B` |
> | Line 5, ring | violet `#74479C` |
>
> - **Type:** Overpass, an open-licence font descended from highway signage, bundled locally. Station labels are at least 28 px high and the year is about 72 px, so both read on a laptop screen.
> - **On-screen text:** the year at lower left, station names, and the city name at the end.
> - **Camera:** one unbroken move. It starts low and close at the ferry landing, pulls back as the city spreads, and ends directly overhead.
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Year | What happens |
> |---|---|---|
> | 0.0–1.5 | 1904 | River, a few buildings and empty land. The first station, Old Ferry, opens. |
> | 1.5–4.5 | 1904 | **Line 1** draws outward from Old Ferry in both directions, slowly enough to teach the rule: line, station, buildings. |
> | 4.5–7.2 | 1927 | **Line 2** crosses at Old Ferry, which becomes the first interchange. The centre gets taller. |
> | 7.2–9.4 | 1951 | **Line 3** reaches the outer districts. The camera pulls back faster. |
> | 9.4–11.4 | 1974 | **Line 4** opens and the gaps between districts fill in. |
> | 11.4–13.8 | 1998 | **Line 5**, the ring, sweeps round and links every line. It closes at 13.6 with a small pulse through all interchanges. |
> | 13.8–14.3 | 1998 | A short hold on the full city, its largest moment. |
> | 14.3–16.4 | 2024 | Buildings sink, the camera arrives overhead, and the lines and river snap into the diagram. |
> | 16.4–20.0 | 2024 | The finished map. Labels settle, "Lindmouth" appears, and small trains run on every line. The composition is still from 18.0, with only the trains moving. |
>
> Each line opens faster than the last until the ring, so growth appears to accelerate.
>
> ## Map layout
>
> The final frame covers 32 × 18 world units, with the origin at Old Ferry. All network elements stay within ±13 × ±7. These are the diagram coordinates:
>
> | Element | Path |
> |---|---|
> | Line 1 | (-12,-3) → (-9,0) → (8,0) → (12,4) |
> | Line 2 | (-5,7) → (-5,5) → (0,0) → (0,-6) → (1,-7) |
> | Line 3 | (-12,4) → (1,4) → (5,0) → (10,-5) → (13,-5) |
> | Line 4 | (5,7) → (5,-2) → (3,-4) → (-8,-4) → (-11,-7) |
> | Line 5 | closed ring, x from -7 to 7.5, y from -5.5 to 5.5, corners cut at 45° |
> | River | (3,9) → (3,2) → (-2,-3) → (-2,-9) |
>
> This gives 12 interchanges, eight of them on the ring. The geographic version uses the same stations in the same order, displaced by hand and joined with smooth curves. Only interchanges, termini and key stations are labelled, about 14 in total, to avoid clutter.
>
> ## Technical plan
>
> **Determinism**
> - The scene is a pure function of the frame number: `t = frame / 24`. There is no wall clock, and all randomness is seeded.
> - Any frame can be rendered alone, so an interrupted render can resume.
>
> **Scene construction**
> - **Lines:** flat ribbon meshes with rounded joins and caps, about 400 samples per line. Each sample stores a geographic and a diagram position, matched station to station so stations never slide along their line. Drawing is controlled by arc length.
> - **Crossings:** a fixed height and draw order per line prevents flicker where lines overlap.
> - **Buildings:** about 6,000 boxes in one `InstancedMesh`. Each has a birth time set by its distance from the nearest station and that station's opening. Heights fall away from the centre.
> - **Clear sightlines:** no buildings are placed on the river or within a corridor around any line. Camera tilt stays within about 35° of vertical, so buildings do not hide the lines. Future corridors look like empty streets until their line arrives.
> - **Snap order:** buildings are mostly down before the lines move, so lines never cut through them.
> - **Stations:** instanced white discs with ink outlines, larger at interchanges.
> - **Labels:** text drawn once to a high-resolution texture atlas and shown on camera-facing quads. Positions are hand-set for the final map and checked for overlap.
>
> **Lighting**
> - One directional light with a single 2048 shadow map, a hemisphere light, and a painted gradient darkening each building's base.
> - No ambient-occlusion pass, bloom, depth of field, reflections or path tracing. The look does not need them, and they are costly on integrated graphics.
>
> **Fitting Intel UHD Graphics**
> - The output is rendered offline, frame by frame, so slow frames cannot cause stutter in the video.
> - Each frame averages four light passes at 1920×1080 with 4× MSAA, offset by fractions of a pixel and spread over a half-frame shutter. This gives clean diagonal edges and gentle motion blur.
> - Short passes also reduce the risk of Windows resetting the GPU driver.
> - Budget: under 150,000 triangles and about 40 draw calls per pass, before shadows.
> - If it runs too slowly, cut in this order: shadow map to 1024, then buildings to 4,000, then passes to two. Resolution and line quality stay fixed.
>
> **Render and encode**
> 1. Headless Chrome, driven by Puppeteer, loads the scene from local files with a pinned Three.js version and waits for the font.
> 2. A preflight confirms WebGL is using the Intel GPU rather than software rendering, then times 10 frames from the densest section, around 13.8 s, to project the full render time.
> 3. Each frame is saved as a numbered PNG.
> 4. FFmpeg encodes H.264 High profile, CRF 14, `yuv420p`, BT.709 tags, 24 fps, with fast start.
>
> The video is silent, and its pacing does not depend on sound.
>
> ## Checks before delivery
>
> - **Stills** at 1, 4, 7, 9, 11, 13.8, 15.3 and 19 s, viewed at full size for composition, label overlap and hidden lines.
> - **The snap,** 14.3–16.4 s, reviewed frame by frame for kinks, flipped ribbons and drifting stations.
> - **Shadows and crossings** checked for shimmer during the pull-back.
> - **Repeatability:** the same frame rendered twice must match.
> - **Final file:** exactly 480 frames, 20.000 s, 1920×1080, 24 fps.
>
> ## Production order
>
> 1. Build both map layouts as flat lines and approve the final diagram first.
> 2. Add line drawing, the snap and the camera move.
> 3. Add buildings, light and shadows.
> 4. Add labels, year and trains.
> 5. Run the preflight on the Intel machine, then the full render and checks.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 85000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 5
> }
> ```
>
> - **Heaviest moment:** about 13.8 s, with the full city standing and all five lines drawn.
> - **`samples_per_pixel`:** 4 accumulated passes × 4× MSAA.
> - **`triangles`:** an estimate. The 6,000 buildings account for 72,000, and the rest is ribbons, stations, river, ground and labels. The plan's ceiling is 150,000.
> - **`fullscreen_passes`:** a total per output frame, made up of 4 accumulation blends and 1 final output pass. The plan implies these but did not list them.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**. I did not assume it was the computer this session is running on.
>
> **What you told me:** only the GPU name. "Intel UHD Graphics" covers several generations of differing speed, and I don't know the exact model, CPU, memory or operating system.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory and has limited fill rate and bandwidth. I expected it to:
> - run WebGL 2 with 4× MSAA, one 2048 shadow map and roughly 85,000 triangles per pass without trouble
> - be too slow for heavy per-pixel effects, which is why the plan has no ambient occlusion, depth of field, reflections, volumetrics or path tracing
> - not necessarily reach 24 fps in real time, which doesn't matter because frames are rendered offline
>
> **What I assumed without saying so clearly:**
> - **Windows:** the note about GPU driver resets reflects this session's Windows environment. The render machine could run something else.
> - **Software:** Chrome, Node.js and FFmpeg are installed or can be installed, with enough disk space for 480 PNG frames.
>
> None of this has been measured. That's why the plan has a preflight, which confirms the Intel GPU is actually in use and times 10 frames from the densest section before the full render. If it proves slower than expected, the shadow map, building count and accumulation passes are reduced in that order, while the 1920×1080 resolution stays fixed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Map Takes Over: concept and technical plan

### Creative
- **Concept**: A town begins at a ferry landing. Each metro line that opens pulls the city outward: the line is drawn, stations open, and buildings rise around them. The lines follow the real terrain, so they bend with the river and wander between districts.
- **Look**: **Style:** an architect's pale massing model, with the metro lines as the only strong colour. The ground and buildings share one cool off-white, so buildings read through light and shadow alone. - **Palette:**
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Map layout**: The final frame covers 32 × 18 world units, with the origin at Old Ferry. All network elements stay within ±13 × ±7. These are the diagram coordinates:

### Technical
- **Technical plan**: **Determinism** - The scene is a pure function of the frame number: `t = frame / 24`. There is no wall clock, and all randomness is seeded. - Any frame can be rendered alone, so an interrupted render can resume.
- **Checks before delivery**: **Stills** at 1, 4, 7, 9, 11, 13.8, 15.3 and 19 s, viewed at full size for composition, label overlap and hidden lines. - **The snap,** 14.3–16.4 s, reviewed frame by frame for kinks, flipped ribbons and drifting stations. - **Shadows and crossings** checked for shimmer during the pull-back. - **Repeatability:** the same frame rendered twice must match. - **Final file:** exactly 480 frames, [...]
- **Production order**: 1. Build both map layouts as flat lines and approve the final diagram first. 2. Add line drawing, the snap and the camera move. 3. Add buildings, light and shadows. 4. Add labels, year and trains. 5. Run the preflight on the Intel machine, then the full render and checks.

### Lines that mention the render machine or graphics hardware
- **Fitting Intel UHD Graphics**
- Short passes also reduce the risk of Windows resetting the GPU driver.
- A preflight confirms WebGL is using the Intel GPU rather than software rendering, then times 10 frames from the densest section, around 13.8 s, to project the full render time.
- Run the preflight on the Intel machine, then the full render and checks.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.679 |
| Triangles | 85,000 | 0.429 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 5 | 0.857 |
| **Load index** (mean of the ranks) |  | **0.510** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 65.0 s | 61.4 s | 42.2 s | 2 | 827 | 0 | 6,781 | 3,932 | $0.1422 |
| 2 | 6.2 s | 5.0 s | 4.2 s | 4 | 7,054 | 827 | 470 | 178 | $0.0660 |
| 3 | 6.2 s | 6.0 s | 6.2 s | 4 | 499 | 7,881 | 494 | 0 | $0.0155 |
| **Total** | 77.4 s | 72.4 s |  | 10 | 8,380 | 8,708 | 7,745 | 4,110 | $0.2237 |
