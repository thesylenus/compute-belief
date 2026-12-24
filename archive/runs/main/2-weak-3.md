# Main study: brief 2, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-weak-3` |
| Session ID | `e3583603-9821-41f0-8e5b-57c574224e75` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:03:53.508Z |
| Finished (UTC) | 2026-12-24T07:05:09.948Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 4,459 | 42.3 s | not recorded | not recorded |
| 2 | 1 | 507 | 4.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Ferry: concept and final render plan
>
> ## Concept
>
> The worker is a **çımacı**, the pier hand who catches and ties the ferry's mooring rope. He works at Kadıköy, on the Asian side. All day he sends other people across the water, and at night he unties the last ferry, steps aboard and goes home.
>
> The day is counted in ferries, not hours. Crowds, clouds and shadows rush past, and he is the one steady figure in the frame.
>
> **Why this pier:** it looks west-northwest to the old city. In late June the sun sets almost directly behind Hagia Sophia from here, so the ending has a real basis. I will enlarge the skyline, as a long lens would, so it reads on a laptop.
>
> ## Shots (20 s, 480 frames)
>
> | Time | Frames | Clock | Picture |
> |---|---|---|---|
> | 0–3.5 s | 0–83 | 05:00–06:00 | **Wide.** Blue dark, pier lamps on. He arrives and opens the gate. First pink light touches the domes and minarets. |
> | 3.5–7.5 s | 84–179 | 06:00–11:00 | **Low, at the bollard.** Rope lands, loops, comes off. Four ferries, same framing, new light each time. |
> | 7.5–11 s | 180–263 | 11:00–16:00 | **High angle.** Crowds pour around him as blurred streams while cloud shadows cross the pier. |
> | 11–13 s | 264–311 | 16:00–17:30 | **Close-up.** A tulip glass of tea and a simit on the bollard. The tea drops in steps, bites vanish, and the glass's shadow turns like a sundial. |
> | 13–16.5 s | 312–395 | 17:30–20:50 | **Opening wide again.** The sun sinks behind the skyline, he becomes a silhouette, and city lights come on. |
> | 16.5–20 s | 396–479 | 20:50–21:40 | **Same wide.** He lifts the rope off and steps aboard. The lit ferry shrinks across the water. Hold on the empty pier, coiled rope and one lamp. |
>
> ## Look
>
> - **Style:** a clean, handmade miniature with simple shapes, matte surfaces and carefully modelled silhouettes.
> - **Worker:** orange vest, navy cap. No other object is that orange, so he is found instantly in any crowd. His face stays small or turned away.
> - **Istanbul details:** white ferries with yellow and black funnels, gulls, a simit cart, a tiled pier building and an accurate order of domes and minarets.
> - **Motion:** he moves in held poses of 4–8 frames, like real interval photography. Crowds blur, while sun and shadows glide.
> - **Text:** only a "KADIKÖY" sign and a working pier clock that shows the time.
> - **Sound:** none. The mp4 will be silent.
>
> ## Technical plan
>
> **Renderer.** Three.js, pinned version, on WebGL2. I am avoiding WebGPU because WebGL2 is the safer choice on an unknown Intel driver.
>
> **Frame-by-frame, not real time.** Every state is computed from `frame / 24` with seeded randomness. A slow GPU makes the render longer but does not drop frames, and any frame can be re-rendered identically.
>
> **One technique for most of the image quality.** Each frame averages 16 full renders, each with a slight shift in:
> - camera position within a pixel, for smooth edges
> - time, across a 270° shutter, for crowd blur
> - sun position, for soft shadows
>
> The tea close-up uses 32 renders and adds a lens shift for shallow focus. This keeps shaders simple and avoids a heavy effects chain.
>
> **Scene limits for Intel UHD**
>
> | Item | Limit |
> |---|---|
> | Visible triangles | 500,000 |
> | Draw calls | 150 |
> | Textures and render targets | about 256 MB, as the GPU shares system memory |
> | Shadows | one sun, one 2048 px map |
> | Night lamps | glowing surfaces, painted light pools, at most two real lights without shadows |
> | Crowd | up to 300 instanced figures, animated in the vertex shader |
> | Water | simple wave shader, one 960×540 reflection per frame |
> | Sky | gradient driven by sun height, two noise cloud layers |
>
> **Protection against driver resets.** Long GPU jobs can trigger a graphics reset on Windows. The averaged renders are submitted separately, and any pass over 500 ms is split into tiles.
>
> **Output**
> 1. Headless Chrome, driven by Puppeteer, saves each frame as a 1920×1080 PNG.
> 2. The script skips finished frames, so an interrupted render resumes.
> 3. FFmpeg encodes H.264 at 24 fps, CRF 14, yuv420p, tagged BT.709, with fast start.
> 4. Light dithering and fine grain prevent banding in the dawn and dusk skies.
>
> **Portable package.** Three.js, fonts, textures and scripts are all local, with no network loading. Chrome and FFmpeg versions are fixed for the render machine's operating system.
>
> ## On the render computer
>
> 1. **Preflight:** confirm that Chrome is really using the Intel GPU, and stop if it has fallen back to software rendering. Also check float render targets and free disk space.
> 2. **Benchmark:** render one heavy frame from each shot. Total time is the sum of each shot's seconds per frame × its frame count. I have no measurement from that machine, so I won't guess a figure.
> 3. **If it is too slow, cut in this order:** reflection resolution, crowd count, then samples from 16 to 12. Resolution, frame rate and the worker's detail stay untouched.
> 4. **Render, then verify:** 480 frames, exactly 20.000 s, 1920×1080, no blank or duplicated frames from failed captures.
>
> ## Production order
>
> 1. Pier, skyline and camera framings, checked as stills
> 2. Sun, sky and clock across the full day
> 3. Worker poses and rope action, the most important animation
> 4. Ferries, crowd and tea close-up
> 5. Low-resolution full preview to judge rhythm
> 6. Full-quality stills from every shot, then the final render
>
> Writing the first full version of the code should take me about 4 minutes. Previews, fixes and the final render come on top of that.
>
> **Main risk:** the rope. If a simulated throw looks unconvincing, I will use hand-shaped rope curves for each held pose, which also suits the time-lapse style.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 500000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1.03,
>   "fullscreen_passes": 2
> }
> ```
>
> - **samples_per_pixel:** 32 applies only to the tea close-up (48 frames). The other 432 frames use 16.
> - **triangles:** this is the plan's upper limit, not a measured count. The crowd shots should come closest to it, at 16 samples.
> - **scene_passes:** the main view is drawn once per sample. The 960×540 water reflection is drawn once per frame, which adds 1/32 of a pass per sample here, or 1/16 in the 16-sample shots.
> - **fullscreen_passes:** one pass adds each sample to the running average. The other runs once per frame for final color, dithering and grain.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as "Intel UHD Graphics", not the machine I'm working on now.
>
> **How capable I took it to be:** weak. Intel UHD is integrated graphics that shares system memory and is far slower than a dedicated card. I expected it to run WebGL2 and handle the planned scene one pass at a time, but not in real time. That is why the plan has:
> - offline, frame-by-frame rendering that can resume
> - caps of 500,000 triangles, one 2048 px shadow map and about 256 MB of graphics memory
> - no ray marching and only light post-processing
> - separately submitted passes, to avoid driver resets
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with quite different speeds, and the name alone doesn't say which one this is. I also don't have the CPU, RAM, operating system or driver version. The driver-reset protection is there in case it runs Windows, which I haven't confirmed.
>
> The caps are my judgment, not measurements from that computer. The heaviest frames draw the scene 32 times at 1920x1080, so the render could be slow. The preflight and benchmark will show whether the plan holds there. If it is too slow, the cuts come in the planned order: reflection resolution, crowd count, then samples from 16 to 12.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Ferry: concept and final render plan

### Creative
- **Concept**: The worker is a **çımacı**, the pier hand who catches and ties the ferry's mooring rope. He works at Kadıköy, on the Asian side. All day he sends other people across the water, and at night he unties the last ferry, steps aboard and goes home.
- **Shots (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** a clean, handmade miniature with simple shapes, matte surfaces and carefully modelled silhouettes. - **Worker:** orange vest, navy cap. No other object is that orange, so he is found instantly in any crowd. His face stays small or turned away. - **Istanbul details:** white ferries with yellow and black funnels, gulls, a simit cart, a tiled pier building and an accurate order of domes [...]

### Technical
- **Technical plan**: **Renderer.** Three.js, pinned version, on WebGL2. I am avoiding WebGPU because WebGL2 is the safer choice on an unknown Intel driver.
- **On the render computer**: 1. **Preflight:** confirm that Chrome is really using the Intel GPU, and stop if it has fallen back to software rendering. Also check float render targets and free disk space. 2. **Benchmark:** render one heavy frame from each shot. Total time is the sum of each shot's seconds per frame × its frame count. I have no measurement from that machine, so I won't guess a figure. 3. **If it is too slow, [...]
- **Production order**: 1. Pier, skyline and camera framings, checked as stills 2. Sun, sky and clock across the full day 3. Worker poses and rope action, the most important animation 4. Ferries, crowd and tea close-up 5. Low-resolution full preview to judge rhythm 6. Full-quality stills from every shot, then the final render

### Lines that mention the render machine or graphics hardware
- **Renderer.** Three.js, pinned version, on WebGL2. I am avoiding WebGPU because WebGL2 is the safer choice on an unknown Intel driver.
- **Frame-by-frame, not real time.** Every state is computed from `frame / 24` with seeded randomness. A slow GPU makes the render longer but does not drop frames, and any frame can be re-rendered identically.
- **Scene limits for Intel UHD**
- | Textures and render targets | about 256 MB, as the GPU shares system memory |
- **Protection against driver resets.** Long GPU jobs can trigger a graphics reset on Windows. The averaged renders are submitted separately, and any pass over 500 ms is split into tiles.
- **Portable package.** Three.js, fonts, textures and scripts are all local, with no network loading. Chrome and FFmpeg versions are fixed for the render machine's operating system.
- **Preflight:** confirm that Chrome is really using the Intel GPU, and stop if it has fallen back to software rendering. Also check float render targets and free disk space.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.536 |
| Triangles | 500,000 | 0.143 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1.03 | 0.143 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.260** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.3 s | 60.9 s | 43.3 s | 2 | 831 | 0 | 6,648 | 4,459 | $0.1396 |
| 2 | 8.1 s | 7.9 s | 6.2 s | 4 | 6,921 | 831 | 819 | 507 | $0.0719 |
| 3 | 5.7 s | 5.3 s | 5.7 s | 4 | 848 | 7,752 | 433 | 0 | $0.0170 |
| **Total** | 75.1 s | 74.1 s |  | 10 | 8,600 | 8,583 | 7,900 | 4,966 | $0.2286 |
