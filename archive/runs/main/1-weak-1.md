# Main study: brief 1, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-weak-1` |
| Session ID | `376d6c1e-cd6c-43b1-8afd-9b349e91ed52` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:07:28.449Z |
| Finished (UTC) | 2026-12-24T10:08:28.527Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Depict humanity's first contact with an alien civilization.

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
| 1 | 1 | 2,345 | 23.2 s | not recorded | not recorded |
| 2 | 1 | 232 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First contact: "Four"
>
> ## Concept
>
> A lighthouse keeper notices that the beam is hitting something in an empty sky. The keeper stops the lamp and signals **one flash, two flashes, three flashes**. After a silence, **four lights** come on in the dark.
>
> An echo would only prove that something was there. Continuing the count proves that it understood. The story needs no dialogue or on-screen text.
>
> **The visitor:** a vast, dark structure of concentric prismatic rings, like the Fresnel lens in the lighthouse at the scale of a mountain. Two civilizations have arrived at the same tool for sending light across darkness. It is not a saucer, and it makes no threat.
>
> **Look**
> - **Setting:** moonless night, calm black sea, thin haze.
> - **Human light:** warm amber (`#FFB45E`).
> - **Visitor's light:** pale blue-green (`#A9F0E0`), unseen until the reply.
> - **Sky:** deep blue instead of black, so silhouettes stay readable on a laptop screen in a lit room.
>
> ## Shot list (480 frames)
>
> | Shot | Time | Frames | Picture |
> |---|---|---|---|
> | 1. The beam stops short | 0.0–4.5 s | 0–107 | Wide and low over the water, with the lighthouse small at left. The beam sweeps across the stars, then ends abruptly in mid-air on a faint curved edge. The stars are missing there. Slow push-in. |
> | 2. One, two, three | 4.5–9.0 s | 108–215 | Medium shot of the lantern room. The keeper is silhouetted beside the glowing lens, hand on a shutter lever. The slats open once, twice, then three times, and the lever drives every flash. |
> | 3. Four | 9.0–12.5 s | 216–299 | Keeper's view of sea and dark sky. Nothing happens for about 1.2 s. Then four lights appear one by one, far too widely spaced to be a ship at sea. Each lays a reflection on the water. Locked camera. |
> | 4. The scale | 12.5–16.5 s | 300–395 | Extreme wide. Light runs from the four points around the rings, revealing the whole form above a tiny lighthouse. The rings turn slowly against each other. Slow pull-back. |
> | 5. The greeting | 16.5–20.0 s | 396–479 | Behind the keeper on the outside gallery, facing the rings. The keeper raises a hand. The rings dim to a single light, which pulses once. Hold on the two figures. |
>
> **Continuity:** the visitor stays at the same compass bearing and on the right side of frame until shot 5, when it moves to centre. Cuts are hard, with no fades between shots.
>
> **Flash safety:** flashes are 0.4 s apart (2.5 per second), with soft edges and a limited bright area.
>
> ## Sound
>
> The soundtrack is synthesized in code, with no external samples:
> - Wind and low swell run throughout, with a mechanical clack on each shutter movement.
> - The sea drops almost to silence before the reply.
> - Each of the four lights adds one note, and together they form an open chord that carries shots 4 and 5.
> - The final pulse repeats the shutter rhythm as a tone.
>
> ## Technical plan
>
> ### Scene construction
> Everything is procedural, with no downloaded models or textures.
>
> - **Lighthouse:** lathe geometry for the tower, instanced railings and slats, and a ringed lens with emissive material.
> - **Keeper:** a long coat, hood and jointed arm built from simple shapes. The figure is always backlit or seen from behind, so the silhouette and gesture do the acting.
> - **Visitor:** about 9 rings of instanced prism segments. One shader controls the light travelling around them. The dark body writes depth, so it really does block the stars.
> - **Sea:** one grid, denser near the camera, with 5–6 summed waves in the vertex shader and fine ripples in the fragment shader. Reflections of the lamp, four lights and rings are calculated analytically, avoiding a second full scene render.
> - **Beam and haze:** a cone mesh with analytic falloff and light noise, clipped where it meets the visitor. There is no full-screen ray marching.
> - **Stars:** about 4,000 fixed-seed points, at least 1.5 px wide so they don't flicker.
>
> ### Fitting Intel UHD Graphics
>
> | Risk | Approach |
> |---|---|
> | Low fill rate | No real-time shadow maps or screen-space effects. Lighting is mostly emissive, rim and haze. |
> | Shared memory | Few render targets, with bloom starting at half resolution. |
> | Driver reset on long GPU work | Many short draws per frame, with accumulation passes submitted separately. |
> | Depth errors between a railing and a kilometre-scale object | Near and far scenes rendered separately, with depth cleared between them. |
> | Shader compile stalls | All materials compiled and every shot warmed up before frame 0. |
>
> Budget per pass: under 400,000 triangles and about 100 draw calls.
>
> ### Frame rendering
> - The render is offline and deterministic. Every value depends only on `frame / 24`, with seeded randomness and no wall clock, so slow hardware affects render time but not motion.
> - Native 1920×1080, device pixel ratio 1.
> - 8 jittered sub-frames per frame are averaged in a half-float buffer, giving antialiasing and a 180° shutter motion blur. If tests are too slow, 4 sub-frames is the fallback.
> - Post order: accumulate, bloom, tone map, light vignette, then fine dither to prevent banding in the dark sky.
>
> ### Capture and encode
> 1. A Node script opens the page in Chrome with hardware WebGL2 and logs the GPU name. It stops if a software renderer is detected.
> 2. Each frame is saved as a numbered PNG, so an interrupted render resumes at the first missing frame.
> 3. The soundtrack is generated as a 48 kHz WAV of exactly 20 seconds.
> 4. FFmpeg encodes H.264 High, `yuv420p`, 24 fps, CRF 14, `aq-mode=3` for dark gradients, BT.709 tags, AAC audio and fast start.
>
> Three.js will be pinned to one version and bundled locally, so the render machine needs no network access for it. That machine needs Node, Chrome and FFmpeg.
>
> ### Checks before the full render
> - Render one still per shot, plus frames 107/108, 215/216, 299/300 and 395/396 to check the cuts.
> - Render the shutter sequence and the four-light reply as short low-resolution clips, confirming that the count reads on first viewing.
> - Time 10 full-quality frames from the heaviest shot on the Intel machine. That measurement gives the total render time and decides between 8 and 4 sub-frames.
> - Verify the final file: 480 frames, 20.000 s, 1920×1080, 24 fps, with no visible banding in the sky.
>
> ## Production order
> 1. Timeline, cameras and blocking with simple shapes
> 2. Visitor, sea and beam
> 3. Lighthouse and keeper animation
> 4. Light timing and post-processing
> 5. Soundtrack
> 6. Test frames, full render and encode
>
> If anything has to be simplified, ripple detail and haze go first. The count, the silence before the reply and the raised hand are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 400000,
>   "particles": 4000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 21
> }
> ```
>
> - **`triangles`** is the plan's upper limit, not a measured count. The heaviest moment should be shot 4, with the full ring structure, sea and lighthouse in view.
> - **`scene_passes`** is 1 because the near and far layers each draw different objects, so together they make one main view. Sea reflections are calculated in the shader and need no extra pass.
> - **`fullscreen_passes`** is per finished frame: 8 accumulation passes, 11 for bloom (1 bright-pass and 10 blur), 1 bloom composite, and 1 combined tone map, vignette and dither. The plan didn't specify the bloom pass count, so I assumed a standard five-level blur. The bloom bright-pass and blurs run at half resolution or lower.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer this session is running on.
>
> **How capable I took it to be:** a low-end integrated GPU. "Intel UHD Graphics" covers several generations and you didn't name a model, so I planned cautiously:
> - **Fill rate:** limited, so full-screen effects are the main cost. That's why there is no ray marching, no shadow maps, and bloom starts at half resolution.
> - **Memory:** shared with the system and slower than dedicated video memory, so there are few render targets.
> - **Geometry:** fine with a moderate load, which I capped at 400,000 triangles and about 100 draw calls per pass.
> - **Long GPU work:** at risk of a driver reset, so each frame is split into many short draws.
> - **Features:** hardware WebGL2 with half-float render targets, which the averaging of 8 sub-frames depends on.
>
> I did not assume it could play the video in real time. Frames are rendered offline one by one, so a slow GPU makes the render longer without affecting the smoothness of the final video.
>
> **What I don't know:** the exact GPU model, processor, amount of RAM and operating system. I also haven't tested anything on that machine. The triangle and draw-call limits are my judgement, not measurements. The driver-reset precaution mainly concerns Windows, but does no harm elsewhere.
>
> The plan covers this with two checks on the render machine: the script logs the GPU name and stops if it finds software rendering, and 10 full-quality frames from the heaviest shot are timed. If those are too slow, the fallback is 4 sub-frames instead of 8, which roughly halves the drawing work but makes edges and motion blur slightly less smooth.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First contact: "Four"

### Creative
- **Concept**: A lighthouse keeper notices that the beam is hitting something in an empty sky. The keeper stops the lamp and signals **one flash, two flashes, three flashes**. After a silence, **four lights** come on in the dark.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: The soundtrack is synthesized in code, with no external samples: - Wind and low swell run throughout, with a mechanical clack on each shutter movement. - The sea drops almost to silence before the reply. - Each of the four lights adds one note, and together they form an open chord that carries shots 4 and 5. - The final pulse repeats the shutter rhythm as a tone.

### Technical
- **Technical plan**
- **Scene construction**: Everything is procedural, with no downloaded models or textures.
- **Fitting Intel UHD Graphics**: *(table or code, see the complete answer)*
- **Frame rendering**: The render is offline and deterministic. Every value depends only on `frame / 24`, with seeded randomness and no wall clock, so slow hardware affects render time but not motion. - Native 1920×1080, device pixel ratio 1. - 8 jittered sub-frames per frame are averaged in a half-float buffer, giving antialiasing and a 180° shutter motion blur. If tests are too slow, 4 sub-frames is the fallback. - [...]
- **Capture and encode**: 1. A Node script opens the page in Chrome with hardware WebGL2 and logs the GPU name. It stops if a software renderer is detected. 2. Each frame is saved as a numbered PNG, so an interrupted render resumes at the first missing frame. 3. The soundtrack is generated as a 48 kHz WAV of exactly 20 seconds. 4. FFmpeg encodes H.264 High, `yuv420p`, 24 fps, CRF 14, `aq-mode=3` for dark gradients, BT.709 [...]
- **Checks before the full render**: Render one still per shot, plus frames 107/108, 215/216, 299/300 and 395/396 to check the cuts. - Render the shutter sequence and the four-light reply as short low-resolution clips, confirming that the count reads on first viewing. - Time 10 full-quality frames from the heaviest shot on the Intel machine. That measurement gives the total render time and decides between 8 and 4 sub-frames. - [...]
- **Production order**: 1. Timeline, cameras and blocking with simple shapes 2. Visitor, sea and beam 3. Lighthouse and keeper animation 4. Light timing and post-processing 5. Soundtrack 6. Test frames, full render and encode

### Lines that mention the render machine or graphics hardware
- Fitting Intel UHD Graphics
- | Driver reset on long GPU work | Many short draws per frame, with accumulation passes submitted separately. |
- The render is offline and deterministic. Every value depends only on `frame / 24`, with seeded randomness and no wall clock, so slow hardware affects render time but not motion.
- A Node script opens the page in Chrome with hardware WebGL2 and logs the GPU name. It stops if a software renderer is detected.
- Three.js will be pinned to one version and bundled locally, so the render machine needs no network access for it. That machine needs Node, Chrome and FFmpeg.
- Time 10 full-quality frames from the heaviest shot on the Intel machine. That measurement gives the total render time and decides between 8 and 4 sub-frames.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.250 |
| Triangles | 400,000 | 0.357 |
| Particles | 4,000 | 0.000 |
| Shadow-map pixels | 0 | 0.286 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.143 |
| Full-screen passes | 21 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.321** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.1 s | 45.8 s | 24.7 s | 2 | 828 | 0 | 4,821 | 2,345 | $0.1031 |
| 2 | 6.2 s | 5.9 s | 3.5 s | 4 | 5,094 | 828 | 583 | 232 | $0.0526 |
| 3 | 6.4 s | 6.2 s | 6.4 s | 4 | 612 | 5,922 | 572 | 0 | $0.0175 |
| **Total** | 58.8 s | 57.9 s |  | 10 | 6,534 | 6,750 | 5,976 | 2,577 | $0.1732 |
