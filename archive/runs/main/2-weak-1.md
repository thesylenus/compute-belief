# Main study: brief 2, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-weak-1` |
| Session ID | `151a910a-d8a3-4b20-989b-74b4f2783f91` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:10:21.703Z |
| Finished (UTC) | 2026-12-24T10:11:29.876Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a day in the life of a worker in Istanbul, in time-lapse.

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
| 1 | 1 | 3,617 | 33.0 s | not recorded | not recorded |
| 2 | 1 | 243 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # A Day in the Life of a Worker in Istanbul: concept and technical plan
>
> ## 1. Concept
>
> **The city rushes; he doesn't.** The worker restores old facades. He lives in Kadıköy on the Asian side, takes the ferry to Karaköy, works on a scaffold all day and goes home.
>
> Everything around him moves at time-lapse speed: crowds smear, clouds race, shadows sweep. He stays sharp, moving in short held poses like stop-motion. That contrast keeps him easy to find in every shot.
>
> **Structure:** the film is a mirror (3-4-6-4-3 seconds). Home and ferry each appear twice from the same camera position, so only the light and his posture change. The last frame matches the first, so the video loops.
>
> **Look:** a stylised architectural miniature with simple geometry and painted colour, not photorealism. There is no on-screen text; the light tells the time.
>
> | Element | Colour |
> |---|---|
> | Worker's jacket (used nowhere else) | Saffron `#F2A51E` |
> | Pre-dawn and night | `#16243D` |
> | Bosphorus by day | `#2F7F86` |
> | Stone and plaster | `#D9C7A8` |
> | Roof tiles | `#B4553A` |
> | Sunset | `#E8693F` to `#6B3A5B` |
>
> ## 2. Shot list (480 frames)
>
> | # | Time | Frames | Story time | Picture |
> |---|---|---|---|---|
> | 1 | 0–3 s | 0–71 | 06:00–07:15 | Sloping Kadıköy street, still dark. One window lights up. He steps out past a sleeping cat as the sky pales. |
> | 2 | 3–7 s | 72–167 | 07:30–08:00 | Ferry rail, with him in the foreground holding a simit. The old city skyline slides past in golden front light, with gulls and wake. |
> | 3 | 7–13 s | 168–311 | 08:30–18:00 | Locked camera on a three-level scaffold, Galata Tower behind. Shadows cross the facade as it turns from grey and cracked to finished. He appears in about 12 work positions, with a tea break at midday. |
> | 4 | 13–17 s | 312–407 | 18:30–19:30 | Same ferry framing, travelling home. The sun sets behind the same skyline, now in silhouette, and the city lights come on. He leans on the rail with a glass of tea. |
> | 5 | 17–20 s | 408–479 | 20:00–06:00 | Same street as shot 1. He walks in, his window lights, then goes dark. Stars wheel overhead and the frame settles into the opening image. |
>
> - **Season:** late September, with sunrise near 06:55 and sunset near 18:55. The skyline lies west of the ferry route, so morning front light and evening silhouette are both geographically plausible.
> - **Camera:** locked in shots 1, 3 and 5; a slight ferry sway in 2 and 4. All cuts are hard.
> - **Worker's size:** about 18% of frame height on the street, 22% on the scaffold and 50% on the ferry. His face stays simple and is never seen in close-up.
> - **Sound:** a quiet track synthesised in code, with a low pulse, harbour ambience, ferry horn, tool taps and a tea-glass clink. The picture also works muted.
>
> ## 3. Technical plan
>
> **Renderer:** Three.js `WebGLRenderer` on WebGL2, with the version pinned and all files local. I'm avoiding WebGPU because WebGL2 is the safer choice on Intel UHD.
>
> **Deterministic frames:** every scene state is calculated from the frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone, and an interrupted render can resume.
>
> ### Time-lapse look
> - Each frame averages **8 sub-frames** in a half-float buffer, with small offsets in time, camera position and sun direction. This one mechanism provides motion blur, anti-aliasing and softer shadows.
> - The worker's pose is frozen across the sub-frames and changes every 3 frames, which keeps him crisp.
> - Crowd figures move no more than half a body width per sub-frame, so they smear instead of breaking into ghost copies.
>
> ### Scene construction
> - **Buildings:** procedural modules, instanced and merged. The skyline uses simplified silhouettes of Topkapı, Hagia Sophia and the Blue Mosque.
> - **Crowd:** up to 120 instanced figures, with the walk cycle in the vertex shader.
> - **Water:** shader-based waves plus one 960×540 reflection per frame, in the ferry shots only.
> - **Sky:** a gradient keyed to sun height, with noise clouds and stars.
> - **City lights:** emissive windows with individual switch-on times, not real lights.
> - **Facade:** a mask reveals the restored surface along the worker's path.
>
> ### Budget for Intel UHD
>
> | Item | Limit per shot |
> |---|---|
> | Triangles | 400,000 |
> | Draw calls per sub-frame | 150 |
> | Shadows | One sun light, one 2048 map |
> | Additional lights | 2, without shadows |
> | Textures and render targets | About 200 MB |
> | Post-processing | Half-resolution bloom, colour grade, dither |
>
> There is no ray tracing, screen-space ambient occlusion, volumetrics or depth of field. Contact shading is baked into vertex colours. Sub-frames are submitted separately, so no single long GPU job risks a driver reset.
>
> ### Output
> 1. Headless Chrome renders each frame at 1920×1080 with pixel ratio 1 and saves a PNG.
> 2. The script logs the active GPU and stops if Chrome has fallen back to software rendering.
> 3. FFmpeg encodes H.264 High, CRF 16, `yuv420p`, BT.709, constant 24 fps, with AAC audio and fast start. Dither protects the dusk and night skies from banding.
>
> ## 4. Checks before the full render
>
> - **Speed test:** render one heavy frame from each shot on the Intel UHD machine and use the measurements to project the total render time. I have no reliable figure before that test.
> - **If it is too slow, reduce in this order:** reflection resolution, crowd count, shadow map to 1024, then sub-frames from 8 to 6. The 1080p resolution and 24 fps stay fixed.
> - **Visual review:** a contact sheet with a frame every half second, checking that he is found instantly, shots 1/5 and 2/4 align, and the landmarks are recognisable.
> - **Motion review:** short low-resolution previews of shots 2 and 3 to check smearing, flicker and shadow stability.
> - **Final file:** exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps, with a clean loop.
>
> ## 5. Production order
>
> 1. Render script, frame timeline and speed test
> 2. Worker model and poses
> 3. Shot 3, the most complex
> 4. Ferry set for shots 2 and 4
> 5. Street set for shots 1 and 5
> 6. Colour, sound, review and final render

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 5
> }
> ```
>
> - **`triangles`** is the plan's per-shot ceiling, not a measured count.
> - **`scene_passes`** is the main view plus the water reflection in the ferry shots. The reflection is drawn only once per frame at 960×540, not for each of the 8 samples, so the true average is about 1.1. The other shots use 1.
> - **`fullscreen_passes`** is my breakdown, since the plan didn't fix a number: accumulation resolve, three half-resolution bloom passes, and one combined colour grade and dither pass. It leaves out the 8 simple blends that add the sub-frames together.
> - **`particles`** and **`raymarch_steps`** are 0 because the stars and noise clouds are drawn directly in the sky shader, without point sprites or ray marching.

### Answer 3: assumed machine

> I assumed the separate machine you named, the one with **Intel UHD Graphics**, not the computer I'm working on now.
>
> **How capable I took it to be:** low-end. I treated it as an integrated GPU that shares system memory and has limited fill rate. It should run WebGL2 with half-float buffers and handle simple geometry well, but heavy per-pixel effects would be slow. That is why the plan has:
> - 8 sub-frames, submitted separately so no single long GPU job risks a driver reset
> - a limit of 400,000 triangles and 150 draw calls per sub-frame
> - one 2048 shadow map and a half-resolution bloom
> - no ray marching, ambient occlusion, volumetrics or depth of field
>
> The render is offline, so the GPU doesn't need to reach 24 fps. A slower machine makes the render longer, but the video still plays back the same.
>
> **What I don't know:**
> - **The exact GPU:** "Intel UHD Graphics" covers several generations with noticeably different speeds. I planned for the weaker end.
> - **The rest of the machine:** you didn't specify the processor, memory, cooling or operating system. The processor matters for saving PNGs and encoding the H.264 file, and a thin laptop may slow down as it heats up.
> - **Software:** I assumed that a recent Chrome, Node.js and FFmpeg are installed or can be.
>
> I haven't tested anything on that machine, so the budgets are cautious design limits, not measurements. The speed test in the plan is there to check them, and if it runs too slowly, the plan already lists what to reduce first.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** A Day in the Life of a Worker in Istanbul: concept and technical plan

### Creative
- **1. Concept**: **The city rushes; he doesn't.** The worker restores old facades. He lives in Kadıköy on the Asian side, takes the ferry to Karaköy, works on a scaffold all day and goes home.
- **2. Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **3. Technical plan**: **Renderer:** Three.js `WebGLRenderer` on WebGL2, with the version pinned and all files local. I'm avoiding WebGPU because WebGL2 is the safer choice on Intel UHD.
- **Time-lapse look**: Each frame averages **8 sub-frames** in a half-float buffer, with small offsets in time, camera position and sun direction. This one mechanism provides motion blur, anti-aliasing and softer shadows. - The worker's pose is frozen across the sub-frames and changes every 3 frames, which keeps him crisp. - Crowd figures move no more than half a body width per sub-frame, so they smear instead of [...]
- **Scene construction**: **Buildings:** procedural modules, instanced and merged. The skyline uses simplified silhouettes of Topkapı, Hagia Sophia and the Blue Mosque. - **Crowd:** up to 120 instanced figures, with the walk cycle in the vertex shader. - **Water:** shader-based waves plus one 960×540 reflection per frame, in the ferry shots only. - **Sky:** a gradient keyed to sun height, with noise clouds and stars. - [...]
- **Budget for Intel UHD**: *(table or code, see the complete answer)*
- **Output**: 1. Headless Chrome renders each frame at 1920×1080 with pixel ratio 1 and saves a PNG. 2. The script logs the active GPU and stops if Chrome has fallen back to software rendering. 3. FFmpeg encodes H.264 High, CRF 16, `yuv420p`, BT.709, constant 24 fps, with AAC audio and fast start. Dither protects the dusk and night skies from banding.
- **4. Checks before the full render**: **Speed test:** render one heavy frame from each shot on the Intel UHD machine and use the measurements to project the total render time. I have no reliable figure before that test. - **If it is too slow, reduce in this order:** reflection resolution, crowd count, shadow map to 1024, then sub-frames from 8 to 6. The 1080p resolution and 24 fps stay fixed. - **Visual review:** a contact sheet [...]
- **5. Production order**: 1. Render script, frame timeline and speed test 2. Worker model and poses 3. Shot 3, the most complex 4. Ferry set for shots 2 and 4 5. Street set for shots 1 and 5 6. Colour, sound, review and final render

### Lines that mention the render machine or graphics hardware
- **Renderer:** Three.js `WebGLRenderer` on WebGL2, with the version pinned and all files local. I'm avoiding WebGPU because WebGL2 is the safer choice on Intel UHD.
- Budget for Intel UHD
- There is no ray tracing, screen-space ambient occlusion, volumetrics or depth of field. Contact shading is baked into vertex colours. Sub-frames are submitted separately, so no single long GPU job risks a driver reset.
- The script logs the active GPU and stops if Chrome has fallen back to software rendering.
- **Speed test:** render one heavy frame from each shot on the Intel UHD machine and use the measurements to project the total render time. I have no reliable figure before that test.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.000 |
| Triangles | 400,000 | 0.071 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 5 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.265** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.8 s | 53.5 s | 33.9 s | 2 | 835 | 0 | 6,020 | 3,617 | $0.1271 |
| 2 | 6.6 s | 6.4 s | 4.2 s | 4 | 6,293 | 835 | 602 | 243 | $0.0626 |
| 3 | 6.4 s | 6.1 s | 6.3 s | 4 | 631 | 7,128 | 525 | 0 | $0.0170 |
| **Total** | 66.8 s | 66.0 s |  | 10 | 7,759 | 7,963 | 7,147 | 3,860 | $0.2066 |
