# Main study: brief 6, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-weak-2` |
| Session ID | `a74d8151-e152-4074-b2bf-1741ca3bafc7` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:47:34.454Z |
| Finished (UTC) | 2026-12-24T07:48:56.537Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Create the opening titles of a detective series using only typography.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 5,135 | 49.3 s | not recorded | not recorded |
| 2 | 1 | 266 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: opening titles, concept and render plan
>
> ## Concept
>
> **The letters give their statement, and their shadows contradict it.**
>
> Black letters stand upright like small monuments on a legal-pad yellow floor under one hard light. In each credit after the first, one shadow is wrong, so the viewer starts investigating before the story begins.
>
> The series title is my invention: **ALIBI**. At eye level it reads normally. Then the camera rises until the letters are only thin strokes seen from above, and what stays readable is their shadow: **A LIE**. The B casts an E, the A's shadow stands slightly apart, and the last I casts nothing.
>
> There are no props, figures, textures or icons. Everything on screen is a letter or the shadow of one.
>
> ## Look
>
> | Element | Decision |
> |---|---|
> | Floor | Legal-pad yellow `#E0B030`, filling the frame with no horizon line |
> | Letters | Near-black `#12110E`, extruded, with slightly lighter side faces |
> | Shadows | Dark umber `#4A3208`, sharp at the base and softer towards the tip |
> | Typeface | Archivo ExtraCondensed Bold for names and title, SemiBold for roles (open licence, bundled locally) |
> | Sizes at 1080p | Names at least 130 px cap height, roles at least 34 px, title about 60% of frame width |
> | Finish | Slight light falloff and very fine grain, with no glow, vignette or lens effects |
>
> Daylight yellow keeps it away from the usual black, rain and red string. In this series the lie happens in full light.
>
> ## Timeline: 20 s, 480 frames
>
> The names are fictional placeholders, kept in one editable list.
>
> | Frames | Time | On screen | The clue |
> |---|---|---|---|
> | 0–77 | 0.0–3.2 s | Seen from above, there are only black strokes on yellow. The light clicks on, the camera drops, and the strokes stand up as **NORA ASHDOWN**. | None: every shadow is honest, which teaches the rule |
> | 78–135 | 3.2–5.7 s | **IDRIS VANE** | The V's shadow falls the opposite way |
> | 136–193 | 5.7–8.1 s | **TOMAS REIK** | The O has no shadow |
> | 194–251 | 8.1–10.5 s | Written by **HELEN MARSH** | The light swings, and the M's shadow follows half a second late |
> | 252–309 | 10.5–12.9 s | Directed by **JONAS ADLER** | There is one extra shadow, with no letter casting it |
> | 310–371 | 12.9–15.5 s | **ALIBI**, low camera, almost still | The false shadows are already there, but too foreshortened to read |
> | 372–407 | 15.5–17.0 s | The camera rises overhead in one continuous move | The letters thin into strokes as the shadows open up |
> | 408–461 | 17.0–19.2 s | **A LIE**, held still | The reveal |
> | 462–479 | 19.2–20.0 s | The light clicks off and the shadows vanish | Five strokes remain, echoing the first frame |
>
> **Motion:** credits change with hard cuts on the beat, with a slow camera drift inside each shot. The two large camera moves are saved for the opening and the reveal. Each name is fully readable for at least 1.5 seconds.
>
> **Sound:** a sparse plucked bass note on each cut, a light-switch click at the start and end, and near silence under "A LIE". It is synthesised in code, so no samples need licensing.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version, and all files local so the render computer needs no internet.
> - opentype.js reads the font outlines and kerning, and `ExtrudeGeometry` builds each letter as its own mesh.
> - Every position, camera angle and light angle is a pure function of the frame number. There is no clock, and grain uses a fixed seed.
>
> **Shadows**
> - I will not use shadow maps. Each shadow is a second letter mesh flattened onto the floor by a projection matrix.
> - This gives clean edges at low cost. It also makes the concept simple to build, because any shadow can use a different letter, angle or delay, or be left out.
> - Shadows are opaque and one colour, so overlaps do not darken. Draw order prevents flicker against the floor.
> - Light comes from the camera side, so shadows fall away from the viewer and "A LIE" reads upright and unmirrored from above.
>
> **Image quality on Intel UHD Graphics**
> - Each frame is the average of 16 light passes at 1920x1080 with 4x MSAA, accumulated in a half-float buffer.
> - Those passes provide three things at once: motion blur (180° shutter), extra edge smoothing and soft shadow tips.
> - Materials are unlit, with no reflections, ambient occlusion or large textures. This suits an integrated GPU's shared memory and keeps individual draw calls short.
> - If the GPU struggles, the fallback is 8 passes on static shots, keeping 16 for camera moves. Resolution stays the same.
>
> **Render and output**
> 1. Playwright opens Chrome with hardware WebGL through ANGLE/D3D11. The script stops if it detects software rendering instead of the Intel GPU.
> 2. Frames are stepped one at a time and saved as numbered PNGs. Playback speed therefore does not affect the result, and an interrupted render resumes from the last finished frame.
> 3. FFmpeg encodes H.264 High, 1920x1080, 24 fps, yuv420p, CRF 16, BT.709, with AAC audio and fast start.
> 4. One command runs everything. It first times a few test frames and prints an estimated render time for that computer.
>
> ## Checks before the full render
>
> - **Stills:** frames 0, 50, 110, 165, 225, 285, 340, 390, 430 and 475.
> - **Reveal:** "A LIE" must read immediately at frame 430, with a clear gap after the A. At frame 340, "ALIBI" must read first.
> - **Clues:** each wrong shadow must be noticeable at laptop size without hurting the name's legibility.
> - **Edges:** no shimmer on thin strokes during the camera rise, and no banding in the yellow.
> - **File:** exactly 480 frames, 20.0 s, 1920x1080, 24 fps.
>
> ## Production deliverables
>
> The next step produces the scene code, the editable credits list, the bundled fonts, the sound generator, the render script and a short run guide for the render computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 10000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 17
> }
> ```
>
> - **samples_per_pixel:** 16 accumulated light passes × 4x MSAA.
> - **triangles:** an estimate, since the geometry isn't built yet. It is for the "Directed by JONAS ADLER" shot, with about 20 letters and 21 flattened shadow meshes.
> - **scene_passes:** the shadows are ordinary meshes drawn in the main view, so they need no extra pass. The scene is drawn 16 times per output frame, which is already counted in the samples.
> - **fullscreen_passes:** the total per output frame, made up of 16 accumulation blends plus 1 final pass for averaging, light falloff and grain.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, and not the machine I'm working on now. The GPU name is all I know about it.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory with the processor. I expected it to handle simple geometry and flat shading at 1920x1080 well, but to struggle with memory-heavy work such as large shadow maps, volumetric light or long effect chains. "Intel UHD Graphics" covers several generations of differing speed, so I planned for the weaker end.
>
> **How that shaped the plan:**
> - Unlit materials, about 10,000 triangles, no shadow maps and no ray marching.
> - 16 light passes per frame, kept as many short draws because one long draw can trigger a Windows GPU timeout.
> - Frames are saved one by one, so a slow GPU lengthens the render but doesn't cause dropped frames or stutter.
>
> The flat, graphic look was also a creative choice: the idea needs only letters, shadows and one light.
>
> **What I also assumed, without confirmation:** the computer runs Windows (the plan uses ANGLE with D3D11), can run Chrome with hardware WebGL, and has Node.js, FFmpeg and enough disk space for 480 PNG frames. If it runs macOS or Linux, the graphics backend setting changes, but the design doesn't.
>
> I haven't tested anything on that computer, so I can't say how long the render will take. The timed test frames at the start of the render will give an estimate, and if the GPU struggles, static shots drop to 8 passes.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: opening titles, concept and render plan

### Creative
- **Concept**: **The letters give their statement, and their shadows contradict it.**
- **Look**: *(table or code, see the complete answer)*
- **Timeline: 20 s, 480 frames**: The names are fictional placeholders, kept in one editable list.

### Technical
- **Technical plan**: **Scene** - Three.js with a pinned version, and all files local so the render computer needs no internet. - opentype.js reads the font outlines and kerning, and `ExtrudeGeometry` builds each letter as its own mesh. - Every position, camera angle and light angle is a pure function of the frame number. There is no clock, and grain uses a fixed seed.
- **Checks before the full render**: **Stills:** frames 0, 50, 110, 165, 225, 285, 340, 390, 430 and 475. - **Reveal:** "A LIE" must read immediately at frame 430, with a clear gap after the A. At frame 340, "ALIBI" must read first. - **Clues:** each wrong shadow must be noticeable at laptop size without hurting the name's legibility. - **Edges:** no shimmer on thin strokes during the camera rise, and no banding in the yellow. - [...]
- **Production deliverables**: The next step produces the scene code, the editable credits list, the bundled fonts, the sound generator, the render script and a short run guide for the render computer.

### Lines that mention the render machine or graphics hardware
- **Image quality on Intel UHD Graphics**
- Materials are unlit, with no reflections, ambient occlusion or large textures. This suits an integrated GPU's shared memory and keeps individual draw calls short.
- If the GPU struggles, the fallback is 8 passes on static shots, keeping 16 for camera moves. Resolution stays the same.
- Playwright opens Chrome with hardware WebGL through ANGLE/D3D11. The script stops if it detects software rendering instead of the Intel GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 10,000 | 0.286 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 17 | 0.893 |
| **Load index** (mean of the ranks) |  | **0.454** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 68.7 s | 68.4 s | 51.0 s | 2 | 826 | 0 | 7,323 | 5,135 | $0.1531 |
| 2 | 5.8 s | 5.5 s | 3.7 s | 4 | 7,596 | 826 | 584 | 266 | $0.0726 |
| 3 | 6.2 s | 5.9 s | 6.2 s | 4 | 613 | 8,422 | 521 | 0 | $0.0170 |
| **Total** | 80.7 s | 79.8 s |  | 10 | 9,035 | 9,248 | 8,428 | 5,401 | $0.2427 |
