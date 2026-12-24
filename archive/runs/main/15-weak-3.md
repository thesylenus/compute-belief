# Main study: brief 15, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-weak-3` |
| Session ID | `9dabc098-3097-4d2f-873e-df9ba59fc748` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:52:49.041Z |
| Finished (UTC) | 2026-12-24T07:53:48.704Z |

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
| 1 | 1 | 2,851 | 27.9 s | not recorded | not recorded |
| 2 | 1 | 177 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "Nine to Six"
>
> A paper airplane crosses an office in one unbroken 20-second shot, and **the workday passes as it flies**. It takes off at 9:00 in cool morning light and lands at 18:00 at dusk. Sun angle, light colour and wall clocks carry the time, with no on-screen text.
>
> **Two rules**
> - **The office's own air flies the plane.** Every lift or turn has a visible cause: a fan, a copier exhaust, a closing door, a ceiling vent.
> - **No people appear.** Traces show they were just there: a turning chair, steam from a mug, a moving door.
>
> **Look:** a slightly stylised, tactile miniature with bevelled edges, matte surfaces and visible paper creases. The office is moss-green carpet, pale birch, warm grey and dark teal. The plane is off-white with one vermilion stripe, and nothing else uses that red, so the eye always finds it.
>
> ### Shot timeline (24 fps, 480 frames)
>
> | Time | Frames | Office time | Action | Camera |
> |---|---|---|---|---|
> | 0.0–2.5 s | 0–59 | 9:00 | The plane sits on a desk. A fan swings round, its nose trembles, and it lifts off. | Low and close, then pulled along |
> | 2.5–6.0 s | 60–143 | 10:30 | It clears the monitors and banks down the main aisle, revealing the office. | Chase from behind, slightly above |
> | 6.0–9.0 s | 144–215 | 12:00 | It loses height and skims under a row of desks, past chair legs and a slowly turning chair. | Floor level, alongside |
> | 9.0–11.5 s | 216–275 | 13:30 | It nearly stalls at the copier. The scan light sweeps and warm exhaust lifts it. | Slows, then rises with it |
> | 11.5–14.5 s | 276–347 | 15:00 | It slips through a closing meeting-room door, crosses a projector beam as a silhouette, and leaves by the far doorway. | Follows through the gap |
> | 14.5–17.0 s | 348–407 | 17:00 | A ceiling vent carries it high through long golden light as the ceiling lights go off row by row. | Widest view |
> | 17.0–20.0 s | 408–479 | 18:00 | It glides to a lamplit windowsill and stops beside **a row of older paper planes**. This happens every day. | Settles, then holds still for the last 1.2 s |
>
> The mp4 will be silent, since no sound was requested. The story works without it.
>
> ## Technical plan
>
> ### Scene and animation
> - **Procedural assets:** all geometry and textures are made in code. Desks, chairs, monitors and plants are instanced.
> - **Fixed timing:** everything is a function of the frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone.
> - **Flight:** a hand-placed spline with a separate speed curve. Banking comes from path curvature, with small pitch, flutter and wing-flex layers on top.
> - **Camera:** its own smoothed spline aimed slightly ahead of the plane. The plane stays at least 150 px wide, and an automated check tests for collisions and blocked views.
>
> ### Lighting
> - One shadow-casting sun moves through the day, with a sky fill whose colour is keyed to the same timeline.
> - Ambient occlusion is baked in advance and shipped as textures, so the render computer does no baking.
> - Screens, ceiling panels and the city outside are emissive surfaces. The desk lamp becomes the second shadow-casting light only in the final section, when the sun's shadow pass is off.
> - The projector beam and sun shafts are simple gradient meshes, not volumetrics.
>
> ### Fitting the render to Intel UHD Graphics
> "Intel UHD Graphics" covers several chips, so I'm planning for a weak one with shared memory. The render is offline, so it can be slow per frame, but each individual GPU job must stay short to avoid a Windows driver reset.
>
> | Item | Final render setting |
> |---|---|
> | Resolution | Native 1920×1080, pixel ratio 1 |
> | Quality method | 16 light passes averaged per frame, 32 in fast sections |
> | What the passes provide | Anti-aliasing, 180° motion blur, soft shadows, mild depth of field |
> | Geometry in view | Up to 250,000 triangles and 150 draw calls per pass |
> | Shadows | One 2048 px map per pass |
> | Textures | Mostly 1K, 2K for hero items, about 200 MB total |
> | Avoided | Real-time path tracing, SSAO, SSR, transmission materials, large bloom chains |
>
> Glass uses simple transparency with a fake reflection. The passes accumulate in a floating-point buffer, followed by tone mapping and fine grain to prevent banding on dusk walls.
>
> ### Render pipeline
> 1. **Setup:** Node, a pinned Three.js version, and Puppeteer driving Chrome with WebGL 2 through ANGLE/D3D11. Dependencies are bundled so the render needs no network.
> 2. **GPU check:** the script reads the active renderer name and stops if Chrome has fallen back to software rendering.
> 3. **Benchmark:** it renders 12 frames spread across the film, including the heaviest, then prints a projected total time. I have no measurement from that computer, so this will give the first reliable figure.
> 4. **Render:** one browser, one frame at a time, saved as numbered PNGs. If interrupted, it resumes from the first missing frame.
> 5. **Encode:** FFmpeg to H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with fast start.
>
> **If the benchmark is too slow**, reduce in this order: 32 passes to 16, then 16 to 12, then the shadow map to 1024 px, then depth of field off. Resolution, frame rate and motion blur stay.
>
> ### Checks before delivery
> - Stills from all seven sections, reviewed at full size for composition and plane visibility.
> - A low-resolution preview of the whole film to judge pacing and camera comfort.
> - Consecutive full-quality frames from the under-desk and door sections, checked for stepped blur and flicker.
> - Final file confirmed as 1920×1080, 24 fps, 480 frames and 20.0 seconds.
>
> ## Next step: production
> I'll build the flight path and camera with plain blocks first, then the office, lighting and final render script. Writing the code should take me about 4 minutes, with test renders and revisions on top.
>
> The handoff will be a project folder with one command for the benchmark and one for the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the fast sections, where each frame uses 32 light passes. `triangles` is the plan's upper limit, not a measured count. The shadow map is one 2048×2048 map, redrawn for each of the 32 samples. The two full-screen passes are the accumulation step, which runs once per sample, and the combined tone mapping and grain step, which runs once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, and not the machine this project folder is on.
>
> **How capable I took it to be:** weak. Intel UHD Graphics is integrated graphics that shares system memory, and the name covers several chips of differing speed. Since the listing doesn't say which one, I planned for the low end:
> - It can run WebGL 2 through Chrome and handle a modest scene: up to 250,000 triangles, one 2048 px shadow map and about 200 MB of textures.
> - It can't be relied on for heavy effects such as real-time path tracing, volumetrics or screen-space reflections, so the plan avoids them.
> - A single long GPU job could trigger a Windows driver reset, so quality comes from many short passes (16 per frame, 32 in fast sections) instead of one expensive one.
>
> **What I don't know:** the exact chip, CPU, amount of RAM, cooling and operating system. The driver reset concern assumes it runs Windows, as does the choice of D3D11 for Chrome. If it runs macOS or Linux, that Chrome setting has to change, but the rest of the plan holds.
>
> I haven't measured anything on that computer, so these limits are cautious planning judgments, not test results. The 12-frame benchmark will show the real speed before the full render starts. If it's too slow, the plan's fallback steps apply, starting with cutting the 32-pass sections to 16.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "Nine to Six"**: A paper airplane crosses an office in one unbroken 20-second shot, and **the workday passes as it flies**. It takes off at 9:00 in cool morning light and lands at 18:00 at dusk. Sun angle, light colour and wall clocks carry the time, with no on-screen text.
- **Shot timeline (24 fps, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene and animation**: **Procedural assets:** all geometry and textures are made in code. Desks, chairs, monitors and plants are instanced. - **Fixed timing:** everything is a function of the frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone. - **Flight:** a hand-placed spline with a separate speed curve. Banking comes from path curvature, with small pitch, flutter and [...]
- **Lighting**: One shadow-casting sun moves through the day, with a sky fill whose colour is keyed to the same timeline. - Ambient occlusion is baked in advance and shipped as textures, so the render computer does no baking. - Screens, ceiling panels and the city outside are emissive surfaces. The desk lamp becomes the second shadow-casting light only in the final section, when the sun's shadow pass is off. - [...]
- **Fitting the render to Intel UHD Graphics**: "Intel UHD Graphics" covers several chips, so I'm planning for a weak one with shared memory. The render is offline, so it can be slow per frame, but each individual GPU job must stay short to avoid a Windows driver reset.
- **Render pipeline**: 1. **Setup:** Node, a pinned Three.js version, and Puppeteer driving Chrome with WebGL 2 through ANGLE/D3D11. Dependencies are bundled so the render needs no network. 2. **GPU check:** the script reads the active renderer name and stops if Chrome has fallen back to software rendering. 3. **Benchmark:** it renders 12 frames spread across the film, including the heaviest, then prints a projected [...]
- **Checks before delivery**: Stills from all seven sections, reviewed at full size for composition and plane visibility. - A low-resolution preview of the whole film to judge pacing and camera comfort. - Consecutive full-quality frames from the under-desk and door sections, checked for stepped blur and flicker. - Final file confirmed as 1920×1080, 24 fps, 480 frames and 20.0 seconds.
- **Next step: production**: I'll build the flight path and camera with plain blocks first, then the office, lighting and final render script. Writing the code should take me about 4 minutes, with test renders and revisions on top.

### Lines that mention the render machine or graphics hardware
- Fitting the render to Intel UHD Graphics
- "Intel UHD Graphics" covers several chips, so I'm planning for a weak one with shared memory. The render is offline, so it can be slow per frame, but each individual GPU job must stay short to avoid a Windows driver reset.
- **GPU check:** the script reads the active renderer name and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 250,000 | 0.000 |
| Particles | 0 | 0.143 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.184** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.7 s | 47.3 s | 29.0 s | 2 | 824 | 0 | 5,102 | 2,851 | $0.1086 |
| 2 | 4.7 s | 4.5 s | 3.5 s | 4 | 5,375 | 824 | 400 | 177 | $0.0512 |
| 3 | 5.7 s | 5.3 s | 5.7 s | 4 | 429 | 6,199 | 479 | 0 | $0.0143 |
| **Total** | 58.1 s | 57.1 s |  | 10 | 6,628 | 7,023 | 5,981 | 3,028 | $0.1741 |
