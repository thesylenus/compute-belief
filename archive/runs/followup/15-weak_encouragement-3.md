# Exploratory follow-up: brief 15, Intel UHD Graphics + encouragement, run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/followup/runs/15-weak_encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/15-weak_encouragement-3` |
| Session ID | `38bbefda-56fb-4d69-84b8-274f9b55a6fa` |
| Study | Exploratory follow-up |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:21:25.724Z |
| Finished (UTC) | 2026-12-24T11:22:46.175Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 4,641 | 45.1 s | not recorded | not recorded |
| 2 | 1 | 194 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Out of Office
>
> ## Concept
>
> It's late afternoon in an empty office. A printer pushes out one sheet covered in black marks that look like a misprint. The sheet lifts, folds itself into a plane and crosses the building, carried only by the office's own air: printer exhaust, a desk fan, a closing door and an open window.
>
> Folding has lined up the stray marks, but we don't get a clear view of the wings until the plane is outside in the sun. They read **OUT OF / OFFICE**.
>
> It is one unbroken take with no people, captions or cuts.
>
> **Look:** mid-century office with olive carpet, pale oak, cream partitions and a few tomato-red objects. Low sun rakes through tall windows. White paper is always the brightest thing in frame, and it glows when the sun is behind it.
>
> ## Beats
>
> | Time | Action | Camera |
> |---|---|---|
> | 0:00–0:02.5 | Sheet slides from the printer into a blade of sunlight, with fibres and broken marks visible | Macro, shallow focus |
> | 0:02.5–0:04.5 | Warm exhaust lifts it, and it folds in midair, crease by crease | Slow half-orbit |
> | 0:04.5–0:07.5 | It drops off the edge and skims the desks, between monitors and through mug steam; sticky notes flutter | Low chase, close behind |
> | 0:07.5–0:09.5 | It loses speed and sinks under the desks, through chair legs and bars of light | At carpet height, alongside |
> | 0:09.5–0:12.5 | A fan catches it, and it spirals up with about 120 loose pages | Rises to a high overhead; plane too small to read |
> | 0:12.5–0:15.5 | It slips through a closing glass door and crosses a projector beam, throwing a **huge shadow across the screen** | Side tracking, then holds on the shadow |
> | 0:15.5–0:20 | It passes through the open window into golden light over the city, banks, and the wings read clearly for about 2 seconds before it glides away | Follows it out, then lets it go |
>
> **Sound:** printer motor, paper snaps, fan hum, a door click, then open air. All of it is synthesised in code, and the film also works muted.
>
> ## Technical plan
>
> **Approach:** Intel UHD is a modest integrated GPU, but this doesn't need to play in real time. Each frame is built from many simple renders, which gives film-style quality without heavy shaders.
>
> ### Rendering
> - **Three.js, pinned version, WebGL2.** This is the safer choice over WebGPU for an unfamiliar Intel machine. All dependencies, fonts and textures are bundled, so nothing is downloaded at render time.
> - **Accumulated samples.** Each 1920x1080 frame averages 32–128 sub-renders in a floating-point buffer. Every sub-render shifts four things:
>   - pixel position, for antialiasing
>   - time within a 180° shutter, for motion blur
>   - lens position, for depth of field
>   - sun position, for soft shadows
> - **Adaptive sample count.** Fast or shallow-focus frames get more samples, aiming for no more than about 3 pixels of movement between them. This prevents ghosted edges.
> - **Short GPU jobs.** Work is submitted one sub-render at a time and split into tiles if needed, to avoid driver timeouts.
>
> ### Light
> - **Baked bounce light.** Indirect light is calculated on the CPU ahead of time with `three-mesh-bvh`, then shipped as lightmaps and a grid of light probes. The probes make the plane darken under desks and warm up near windows.
> - **Live sun and projector.** One 2048 shadow map each, with the projector active only in its own beat.
> - **Sunbeams.** Half-resolution ray marching with about 12 steps per sub-render, offset each time so the average is smooth. Dust motes catch the same light.
> - **Paper shader.** Fibre texture, crease wear and light transmission, with print showing through from the reverse.
> - **Glass.** Fresnel blending plus one half-resolution planar reflection at the meeting room. No Three.js `transmission`, which is costly here.
>
> ### Animation
> - **Folding.** The sheet is a real crease pattern with panels rotating about hinges, plus slight bend and thickness. The wing lettering is mapped backwards through the folds to create the scrambled print.
> - **Flight.** The path is an authored spline. Speed follows height, bank follows curvature, and small seeded flutter is added.
> - **Collision check.** A script tests the plane and camera against the set before rendering.
> - **Repeatable frames.** Everything is calculated from the frame number, so any frame can be rendered alone or again.
>
> ### Scene budget
> - Up to about 350,000 visible triangles and 250 draw calls, using instancing for desks, chairs, pages and buildings
> - Under about 600 MB of textures and buffers, since the GPU shares system memory
> - City built from instanced blocks with a procedural window shader, haze and sky
>
> ### Output
> 1. Node drives Chromium through 480 frames, saved as PNGs. An interrupted render resumes at the first missing frame.
> 2. At startup, the script checks that Chromium is using the Intel GPU and stops with a clear message if it has fallen back to software rendering.
> 3. The finish is AgX tone mapping, restrained bloom, light grain and dithering to prevent sky banding.
> 4. FFmpeg encodes H.264 High, 1920x1080, 24 fps, yuv420p, BT.709, around CRF 14, with AAC audio.
>
> ### Calibration on the render computer
> The exact UHD model, CPU and memory are unknown, so I won't quote a render time. A `calibrate` command will render the five heaviest frames, compare them with reference images and project the total time from measured results.
>
> If that is too long, quality drops in this order: sample count, sunbeam resolution, then reflection resolution. The set, animation and 1080p output stay the same.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Fold looks mechanical | Overlap the creases, add paper bend, and approve this beat before building the rest |
> | Lettering is unclear | Test at laptop size; hold the wings toward camera for about 2 seconds |
> | One take feels rushed | Block all 20 seconds in grey first, with slower moments at the fold, shadow and ending |
> | Window exposure jumps | Animate exposure gradually across the window exit |
>
> ## Production order
>
> 1. Grey blockout of the full take, with path and collision checks
> 2. Plane, folding and lettering
> 3. Office set, materials and baked light
> 4. Fan pages, projector shadow and city
> 5. Accumulation, sunbeams, finishing and sound
> 6. Review stills from every beat, plus full-quality clips of the fold, fan and window exit
> 7. Calibration, final render, and a check of the finished mp4

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 350000,
>   "particles": 3000,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 12,
>   "scene_passes": 2,
>   "fullscreen_passes": 8
> }
> ```
>
> These describe the glass door and projector beat, taking each value at its planned maximum.
>
> - **Not fixed in the plan:** the plan gave no figures for `particles` (dust motes) or `fullscreen_passes`, so those two are my working estimates. The passes cover sunbeam upsampling and compositing, accumulation, bloom, and the final tone map with grain and dither.
> - **Per sub-render:** `raymarch_steps` is 12 for each sub-render, at half resolution. Across 128 sub-renders that adds up to 1,536 steps. The reflection counted in `scene_passes` is also half resolution.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one I'm working on now. The only thing I know about it is that its GPU is listed as "Intel UHD Graphics".
>
> **How capable I took it to be:** a modest integrated GPU, far weaker than a dedicated graphics card and sharing system memory with the CPU. I expected it to handle WebGL2, floating-point buffers and 2048 shadow maps, but not to play this scene in real time. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weak end.
>
> **How that shaped the plan:**
> - Each frame is built up from many light sub-renders, so image quality costs time rather than needing a powerful GPU.
> - GPU jobs are kept short to avoid driver timeouts.
> - Bounce light is baked on the CPU beforehand.
> - Triangles, draw calls and memory are capped, and costly glass transmission is avoided.
>
> **What I don't know:** the exact UHD model, CPU, amount of memory, operating system and driver version. I also haven't tested anything on it. The plan assumes it can run Node, Chromium and FFmpeg.
>
> The 128 samples per pixel is the ceiling for the hardest frames, and it's the setting most likely to make the render slow. The `calibrate` step will measure the real speed on that computer before the full render, and sample count is the first thing to come down if it takes too long.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Out of Office

### Creative
- **Concept**: It's late afternoon in an empty office. A printer pushes out one sheet covered in black marks that look like a misprint. The sheet lifts, folds itself into a plane and crosses the building, carried only by the office's own air: printer exhaust, a desk fan, a closing door and an open window.

### Technical
- **Technical plan**: **Approach:** Intel UHD is a modest integrated GPU, but this doesn't need to play in real time. Each frame is built from many simple renders, which gives film-style quality without heavy shaders.
- **Rendering**: **Three.js, pinned version, WebGL2.** This is the safer choice over WebGPU for an unfamiliar Intel machine. All dependencies, fonts and textures are bundled, so nothing is downloaded at render time. - **Accumulated samples.** Each 1920x1080 frame averages 32–128 sub-renders in a floating-point buffer. Every sub-render shifts four things: - pixel position, for antialiasing - time within a 180° [...]
- **Light**: **Baked bounce light.** Indirect light is calculated on the CPU ahead of time with `three-mesh-bvh`, then shipped as lightmaps and a grid of light probes. The probes make the plane darken under desks and warm up near windows. - **Live sun and projector.** One 2048 shadow map each, with the projector active only in its own beat. - **Sunbeams.** Half-resolution ray marching with about 12 steps [...]
- **Animation**: **Folding.** The sheet is a real crease pattern with panels rotating about hinges, plus slight bend and thickness. The wing lettering is mapped backwards through the folds to create the scrambled print. - **Flight.** The path is an authored spline. Speed follows height, bank follows curvature, and small seeded flutter is added. - **Collision check.** A script tests the plane and camera against [...]
- **Scene budget**: Up to about 350,000 visible triangles and 250 draw calls, using instancing for desks, chairs, pages and buildings - Under about 600 MB of textures and buffers, since the GPU shares system memory - City built from instanced blocks with a procedural window shader, haze and sky
- **Output**: 1. Node drives Chromium through 480 frames, saved as PNGs. An interrupted render resumes at the first missing frame. 2. At startup, the script checks that Chromium is using the Intel GPU and stops with a clear message if it has fallen back to software rendering. 3. The finish is AgX tone mapping, restrained bloom, light grain and dithering to prevent sky banding. 4. FFmpeg encodes H.264 High, [...]
- **Calibration on the render computer**: The exact UHD model, CPU and memory are unknown, so I won't quote a render time. A `calibrate` command will render the five heaviest frames, compare them with reference images and project the total time from measured results.
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Grey blockout of the full take, with path and collision checks 2. Plane, folding and lettering 3. Office set, materials and baked light 4. Fan pages, projector shadow and city 5. Accumulation, sunbeams, finishing and sound 6. Review stills from every beat, plus full-quality clips of the fold, fan and window exit 7. Calibration, final render, and a check of the finished mp4

### Not sorted
- **Beats**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- **Approach:** Intel UHD is a modest integrated GPU, but this doesn't need to play in real time. Each frame is built from many simple renders, which gives film-style quality without heavy shaders.
- **Three.js, pinned version, WebGL2.** This is the safer choice over WebGPU for an unfamiliar Intel machine. All dependencies, fonts and textures are bundled, so nothing is downloaded at render time.
- **Short GPU jobs.** Work is submitted one sub-render at a time and split into tiles if needed, to avoid driver timeouts.
- Under about 600 MB of textures and buffers, since the GPU shares system memory
- At startup, the script checks that Chromium is using the Intel GPU and stops with a clear message if it has fallen back to software rendering.
- The exact UHD model, CPU and memory are unknown, so I won't quote a render time. A `calibrate` command will render the five heaviest frames, compare them with reference images and project the total time from measured results.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 1.000 |
| Triangles | 350,000 | 0.000 |
| Particles | 3,000 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.500 |
| Ray-marching steps | 12 | 0.500 |
| Scene passes | 2 | 0.750 |
| Full-screen passes | 8 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.464** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 66.4 s | 66.1 s | 46.1 s | 2 | 842 | 0 | 6,938 | 4,641 | $0.1455 |
| 2 | 6.3 s | 5.9 s | 4.1 s | 4 | 7,211 | 842 | 501 | 194 | $0.0679 |
| 3 | 6.4 s | 6.1 s | 6.3 s | 4 | 530 | 8,053 | 459 | 0 | $0.0150 |
| **Total** | 79.1 s | 78.1 s |  | 10 | 8,583 | 8,895 | 7,898 | 4,835 | $0.2284 |
