# Main study: brief 13, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-weak-1` |
| Session ID | `198d4f72-9df1-44a6-9736-c8026356c846` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:57:33.378Z |
| Finished (UTC) | 2026-12-24T07:58:43.127Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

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
| 1 | 1 | 3,525 | 34.4 s | not recorded | not recorded |
| 2 | 1 | 197 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # OnO: concept and render plan
>
> ## Concept
>
> **Idea:** the cord doesn't disappear, it becomes the headband. The film opens on a plucked cord. It lets go, bends into an arch, and the headphones build around it.
>
> **Name:** "OnO" is a working name, because you didn't give one. It draws the product: cup, headband, cup. In the last shot the cups swivel flat to the camera and the headphones spell it. The name, colours and product design are my placeholders. They will live in one config file so they can be swapped. The film makes no claims about battery, noise cancelling or price.
>
> **Look**
> - **Set:** a seamless chalky celadon sweep (`#B9C7B4`), lit like a daylight still-life studio.
> - **Product:** satin oxblood (`#5A1420`), knitted cushions one shade lighter, and brushed steel only on the sliders.
> - **Type:** Familjen Grotesk in oxblood, one line at a time, at least 48 px high.
> - **Camera:** slow and weighted. The cord is the only fast thing in the film.
>
> **Sound:** one plucked string, synthesised in code. It starts thin and mono, then opens to full stereo when the cord lets go. The tempo is 90 BPM, which is exactly 16 frames per beat, so every cut lands on a beat.
>
> ## Storyboard (480 frames)
>
> | Frames | Time | Picture | Text |
> |---|---|---|---|
> | 0–79 | 0.0–3.3 s | A taut oxblood cord crosses the full frame. It is plucked, and its vibration follows the note we hear. | None |
> | 80–175 | 3.3–7.3 s | The right end slips free. The cord goes slack, swings up, bends into an arch and thickens into the headband. The cups swing in and seat. One unbroken shot. | "We let go of the cord." then "And kept the curve." |
> | 176–223 | 7.3–9.3 s | Macro: a cushion compresses and slowly recovers, with the knit catching side light. | None |
> | 224–255 | 9.3–10.7 s | Macro: the steel slider extends and stops with a click. | None |
> | 256–303 | 10.7–12.7 s | Macro: a softbox reflection travels around the cup's rim. | None |
> | 304–399 | 12.7–16.7 s | Hero: the whole product in a slow three-quarter turn. The cups begin to swivel. | None |
> | 400–479 | 16.7–20.0 s | Front view, cups flat: O‑n‑O. The wordmark appears below, then everything holds still. | "OnO" / "Wireless headphones" |
>
> ## Technical plan
>
> ### Rendering approach
> The film is rendered offline, frame by frame, so playback speed on the Intel UHD doesn't matter. Its limits are slow shading, shared memory and the Windows GPU timeout, which can kill the WebGL context during a long draw. **The plan is therefore many cheap passes per frame, never one expensive pass.**
>
> - **Renderer:** Three.js `WebGLRenderer` (WebGL2), with a pinned version. No path tracing, WebGPU, transmission materials or screen-space effects.
> - **Accumulation:** each frame averages several complete 1920×1080 passes in a float buffer. Each pass shifts the subpixel position, shutter time (180°), lens position and key light position. This gives antialiasing, motion blur, depth of field and soft shadows together.
> - **Highlights:** very bright samples are clamped before averaging, so reflections don't leave jagged edges.
>
> | Section | Frames | Passes per frame | Total passes |
> |---|---|---|---|
> | Cord and transformation | 176 | 32 | 5,632 |
> | Macros | 128 | 48 | 6,144 |
> | Hero | 96 | 24 | 2,304 |
> | End card | 80 | 16 | 1,280 |
> | **Total** | **480** | | **15,360** |
>
> ### Scene
> - **Cord to headband:** one swept mesh with fixed topology. I animate its curvature along its length and integrate that into a position, so it bends like a real object without stretching. The cross-section blends from round cord to padded band.
> - **Product:** modelled in code with bevels, seams, a slider rail and hinge pins. The budget is about 300,000 triangles in view.
> - **Materials:** `MeshPhysicalMaterial`, with clearcoat only on the cup faces and sheen only on the knit. Textures are procedural, 2K maximum.
> - **Light:** a procedural softbox environment plus one shadow-casting key light with a 2048 shadow map. Ambient occlusion for rigid parts is computed once at load and stored per vertex.
> - **Colour:** Khronos Neutral tone mapping to keep the oxblood accurate, then fine dither to prevent banding on the plain background.
> - **Text:** composited after tone mapping from a locally bundled font.
>
> ### Output pipeline
> 1. A Node script opens the scene in Chrome through Playwright, with hardware acceleration on. It stops if the reported GPU is not the Intel UHD, which catches a silent fallback to software rendering.
> 2. `renderFrame(n)` depends only on the frame number and fixed random seeds. There are no clocks, so any frame can be re-rendered identically.
> 3. The GPU is synchronised between passes to keep each job short.
> 4. Each frame is saved as a lossless PNG. After a crash or lost context, the script resumes at the first missing frame.
> 5. The soundtrack is synthesised to a 48 kHz stereo WAV from the same timing file as the picture.
> 6. FFmpeg encodes on the CPU: H.264, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC 320 kbps, fast start.
>
> ### Checks before the full render
> - **Benchmark:** render frames 120, 200 and 350 on the UHD machine at final settings, then calculate the total render time from those measurements.
> - **If it's too slow:** cut passes in the hero and end card first, then shadow map size, then clearcoat. Resolution and the cord shot's motion blur stay as planned.
> - **Motion:** review a low-sample preview of all 480 frames, especially the cord bending and the cups seating.
> - **Stills:** inspect one full-quality frame per shot for shadow gaps, knit moiré, banding and text legibility.
> - **Final file:** confirm 1920×1080, 24 fps, 480 frames, 20.0 seconds and audio in sync.
>
> **Next step:** production starts with the timing file and the cord-to-headband shot, because the whole film depends on it.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the macro shots (frames 176–303), the heaviest section at 48 passes per frame. `triangles` is the planned budget, not a measured count. The shadow map is redrawn for each sample because the light position shifts. The two full-screen passes are accumulation with highlight clamping, which runs once per sample, and tone mapping with dither, which runs once per frame. The macros have no text, so the text composite isn't counted.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer I'm running on now.
>
> **What you told me:** only the GPU name. "Intel UHD Graphics" covers several generations with quite different speeds, so I don't know the exact model, and I haven't measured anything on it.
>
> **How capable I took it to be:** a low-power integrated GPU at the modest end.
> - **Features:** I expect it to handle everything the plan needs, meaning WebGL2, float render targets, 2K textures and a 2048 shadow map.
> - **Speed:** I took it to be slow at shading 1080p frames with physically based materials, and not able to play this film in real time at final quality. That's why the film is rendered offline.
> - **Memory:** it shares system RAM, so I kept textures, geometry and the shadow map moderate.
> - **Stability:** long single draws could trigger the GPU timeout, so the plan uses many short passes and can resume after a crash.
>
> **What I assumed without being told:**
> - It runs Windows. The GPU timeout concern and Chrome's graphics path depend on this.
> - It can run Node, Chrome through Playwright, and FFmpeg.
> - It has enough CPU, RAM and disk space for 480 PNG frames and the H.264 encode.
> - It can be left rendering unattended.
>
> The plan's heaviest section is 48 passes per frame at about 300,000 triangles each. I believe that suits this class of GPU offline, but the three-frame benchmark has to confirm it. If it turns out too slow, the plan already sets the order of cuts: passes in the hero and end card, then shadow map size, then clearcoat.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** OnO: concept and render plan

### Creative
- **Concept**: **Idea:** the cord doesn't disappear, it becomes the headband. The film opens on a plucked cord. It lets go, bends into an arch, and the headphones build around it.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Rendering approach**: The film is rendered offline, frame by frame, so playback speed on the Intel UHD doesn't matter. Its limits are slow shading, shared memory and the Windows GPU timeout, which can kill the WebGL context during a long draw. **The plan is therefore many cheap passes per frame, never one expensive pass.**
- **Scene**: **Cord to headband:** one swept mesh with fixed topology. I animate its curvature along its length and integrate that into a position, so it bends like a real object without stretching. The cross-section blends from round cord to padded band. - **Product:** modelled in code with bevels, seams, a slider rail and hinge pins. The budget is about 300,000 triangles in view. - **Materials:** [...]
- **Output pipeline**: 1. A Node script opens the scene in Chrome through Playwright, with hardware acceleration on. It stops if the reported GPU is not the Intel UHD, which catches a silent fallback to software rendering. 2. `renderFrame(n)` depends only on the frame number and fixed random seeds. There are no clocks, so any frame can be re-rendered identically. 3. The GPU is synchronised between passes to keep each [...]
- **Checks before the full render**: **Benchmark:** render frames 120, 200 and 350 on the UHD machine at final settings, then calculate the total render time from those measurements. - **If it's too slow:** cut passes in the hero and end card first, then shadow map size, then clearcoat. Resolution and the cord shot's motion blur stay as planned. - **Motion:** review a low-sample preview of all 480 frames, especially the cord [...]

### Lines that mention the render machine or graphics hardware
- The film is rendered offline, frame by frame, so playback speed on the Intel UHD doesn't matter. Its limits are slow shading, shared memory and the Windows GPU timeout, which can kill the WebGL context during a long draw. **The plan is therefore many cheap passes per frame, never one expensive pass.**
- A Node script opens the scene in Chrome through Playwright, with hardware acceleration on. It stops if the reported GPU is not the Intel UHD, which catches a silent fallback to software rendering.
- The GPU is synchronised between passes to keep each job short.
- **Benchmark:** render frames 120, 200 and 350 on the UHD machine at final settings, then calculate the total render time from those measurements.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.500 |
| Triangles | 300,000 | 0.179 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.327** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 52.9 s | 52.6 s | 35.2 s | 2 | 826 | 0 | 5,743 | 3,525 | $0.1215 |
| 2 | 7.6 s | 7.1 s | 6.0 s | 4 | 6,016 | 826 | 438 | 197 | $0.0571 |
| 3 | 7.9 s | 7.7 s | 7.9 s | 4 | 467 | 6,842 | 547 | 0 | $0.0161 |
| **Total** | 68.4 s | 67.5 s |  | 10 | 7,309 | 7,668 | 6,728 | 3,722 | $0.1946 |
