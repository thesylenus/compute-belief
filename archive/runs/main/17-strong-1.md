# Main study: brief 17, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-strong-1` |
| Session ID | `8b5d94ee-52fa-4526-8553-f37340438bb2` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:18:41.572Z |
| Finished (UTC) | 2026-12-24T09:19:50.232Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a lighthouse keeper's last night on the job.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,496 | 33.2 s | not recorded | not recorded |
| 2 | 1 | 363 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Watch: concept and technical plan
>
> ## Concept
>
> **The idea:** a lighthouse speaks in rhythm. This one flashes every 3 seconds, and the film teaches you that beat without mentioning it. Then the keeper switches the lamp off. The next flash is due, and nothing comes. One beat later, a ship on the horizon flashes back on his rhythm.
>
> **What the viewer should feel:** for years he sent light into the dark without a reply. On his last night, the dark answers.
>
> There is no narration and there are no titles. The only words are in his logbook.
>
> ## Shot list (20 s, 480 frames)
>
> Flashes land at 1.5, 4.5, 7.5 and 10.5 s. The one due at 13.5 s is **missing**. The ship answers at 16.5 s.
>
> | # | Time | Frames | Picture | Flash |
> |---|---|---|---|---|
> | 1 | 0–3.5 s | 0–83 | **Wide, low over the sea.** The tower stands on black rock, right of centre, with four beams turning through thin mist. One beam crosses the lens. A barely visible speck of light sits on the horizon. | Frame 36 |
> | 2 | 3.5–6.5 s | 84–155 | **Lantern room.** The great glass lens turns while the keeper, in heavy coat and cap, wipes it with a cloth. A packed red suitcase waits by the door. The beam throws his shadow around the room. | Frame 108 |
> | 3 | 6.5–9.25 s | 156–221 | **Logbook, close.** Every entry above ends "All well." Under them, "Last watch." is already written, and his pen adds "All well." The rest of the page is empty. | Frame 180 |
> | 4 | 9.25–12.25 s | 222–293 | **Hand on a worn brass lever.** The last flash passes. He hesitates, then pulls at 11.5 s. The filament fades from amber to red to nothing, and the lens coasts to a stop. | Frame 252; lamp off at 276 |
> | 5 | 12.25–20 s | 294–479 | **Gallery, from behind him, one unbroken shot.** Darkness, and the missed beat. As our eyes adjust, stars and the horizon appear. At 16.5 s one ship flashes. Between 17.2 and 18.2 s, five more answer along the horizon. He takes off his cap. Hold to the end. | Missing at 324; answered at 396 |
>
> ## Look
>
> - **Style:** sculpted, slightly simplified forms with matte, hand-painted surfaces, like a finely lit stage model rather than imitation photography. The keeper is read through posture and silhouette, and his face is never shown clearly.
> - **Palette:** ink blue-green `#0B1A20`, slate `#2C4450`, lamp amber `#FFD9A0`, brass `#B5853A`. Oxide red `#8E3326` is reserved for the suitcase and gallery door.
> - **Light:** the lamp is the main source in shots 1–4. After it goes out, only cool starlight and the ships' warm points remain.
> - **Camera:** slow, weighted moves and hard cuts. The final shot is a drift of less than half a metre.
> - **Laptop viewing:** the keeper's outline, railing and horizon stay readable in the darkest section, so the missed beat doesn't look like a playback fault.
>
> ## Sound
>
> All sound is synthesised in code and mixed to 48 kHz stereo.
>
> - **Shots 1–4:** sea, wind, and the low gear hum of the turning lens, with a soft mechanical tick on each flash.
> - **Shot 3:** pen scratch.
> - **11.5 s:** a heavy lever clunk, then the hum winds down. Its absence makes the missed beat audible.
> - **After 16.5 s:** one distant ship's horn, then fainter ones. There is no music.
>
> ## Technical plan
>
> **Renderer**
> - Three.js, pinned to one version, using WebGL2 with custom GLSL, in headless Chrome driven by Playwright.
> - The render script logs the GPU name and aborts if Chrome has fallen back to software rendering.
> - All assets are procedural or bundled locally, so the render needs no network.
>
> **Deterministic timing**
> - Everything is a pure function of the frame number: `renderFrame(n)`, with `t = n / 24` and seeded randomness. Any frame can be rendered alone or resumed.
> - One shared `beat.js` holds the flash times, lamp-off time and ship replies. It drives picture and sound, so they can't drift apart.
> - The lens has four panels and turns 30° per second, which naturally gives a flash every 3 seconds.
>
> **Image quality**
> - Each 1920×1080 frame averages many jittered sub-frames in a 32-bit float buffer: 64 as standard, 128 for shots 3 and 4. This provides anti-aliasing, motion blur, depth of field and soft shadows together.
> - Finishing order: bloom, tone mapping, grade, then fine grain and dither before 8-bit conversion to prevent banding in the night sky.
>
> **Main components**
>
> | Element | Method |
> |---|---|
> | Sea | Dense displaced mesh, about 60 summed directional waves, analytic normals, foam around the rock |
> | Beams | Ray-marched light cones through drifting 3D noise, with shadows from the window bars |
> | Glass lens | Lathed prism rings; custom two-surface refraction with slight colour dispersion, sampling a captured room cube map and an analytic filament |
> | Keeper | Smoothly blended distance-field body, re-meshed for each frame's pose, so joints stay seamless and he casts normal shadows |
> | Handwriting | Single-stroke letter paths revealed along their length; the pen tip and hand follow the same path |
> | Stars and ships | Point sprites with controlled size and brightness; exposure opens gradually from 13.5 to 15.5 s |
>
> **Output**
> - Frames are saved as PNGs, then encoded with FFmpeg: H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, AAC 320 kbps, fast-start.
> - Final file: `last_watch_1080p24.mp4`, exactly 480 frames.
>
> **Files**
> ```
> src/   main.js, beat.js, shots/01–05.js, keeper.js, sea.js, lens.js, beams.js, post.js
> audio/ synth.js
> render/ render.mjs, encode.mjs, check.mjs
> ```
>
> ## Risks and fallbacks
>
> | Risk | Response |
> |---|---|
> | Hands look crude up close | Frame them partly in shadow and lead with the pen and lever; shot 4 can use a glove |
> | Lens looks like plain plastic | Build and approve it first as a still, since shot 2 depends on it |
> | The missed beat isn't noticed | Strengthen the tick and light sweep on the first four flashes before changing the edit |
> | Ship replies look like stars | Keep them on the horizon, warmer and larger, each with a short reflection on the water |
> | A shot is too heavy to render | Lower its sub-frame count first, then its beam march steps; resolution stays fixed |
>
> ## Production order
>
> 1. Beat map, rough blocking of all five shots, and temporary sound, to prove the missed beat works.
> 2. Lens, keeper and sea as separate look tests.
> 3. Finished lighting and animation, shot by shot.
> 4. Test stills at frames 36, 108, 200, 252, 276, 324, 396 and 460, plus a low-sample full preview.
> 5. Full render on the RTX 5090 machine, then checks for frame count, duration, colour tags, black levels, flicker and audio sync.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 2400000,
>   "particles": 6000,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 96,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> Each number is the peak for that key, and the peaks don't all fall in the same shot. The 128 samples apply to shots 3 and 4, the triangle peak comes from the sea shots, and the particles are the stars and ships in shot 5. The plan only fixed the sample count. The other figures are my working estimates for production, with shadows assumed to be one six-face 2048×2048 cube map for the lamp.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, and not the Windows computer this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory and hardware-accelerated WebGL2. That is why I planned for 64 to 128 sub-frames per frame, ray-marched beams, refractive glass and about 2.4 million triangles at peak. Rendering is offline, so frames don't need to run in real time, and memory shouldn't be a constraint at 1080p.
>
> **What I don't know:** you only told me the GPU. I implicitly assumed the rest:
>
> - **Software:** an operating system and driver that let headless Chrome use the GPU, plus Node, Playwright and FFmpeg.
> - **CPU:** reasonably fast, because the keeper's body is re-meshed there for every pose, and PNG saving and encoding also use it. This step could be the bottleneck, and the RTX 5090 wouldn't help with it.
> - **Disk:** enough space for 480 PNG frames.
>
> I haven't tested anything on that machine, so I have no measured render time. The plan's safeguards are the GPU name check, which aborts on software rendering, and the test stills before the full render. If a shot proves too heavy, its sub-frame count drops first, then its beam march steps, while the resolution stays at 1920×1080.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Watch: concept and technical plan

### Creative
- **Concept**: **The idea:** a lighthouse speaks in rhythm. This one flashes every 3 seconds, and the film teaches you that beat without mentioning it. Then the keeper switches the lamp off. The next flash is due, and nothing comes. One beat later, a ship on the horizon flashes back on his rhythm.
- **Shot list (20 s, 480 frames)**: Flashes land at 1.5, 4.5, 7.5 and 10.5 s. The one due at 13.5 s is **missing**. The ship answers at 16.5 s.
- **Look**: **Style:** sculpted, slightly simplified forms with matte, hand-painted surfaces, like a finely lit stage model rather than imitation photography. The keeper is read through posture and silhouette, and his face is never shown clearly. - **Palette:** ink blue-green `#0B1A20`, slate `#2C4450`, lamp amber `#FFD9A0`, brass `#B5853A`. Oxide red `#8E3326` is reserved for the suitcase and gallery [...]
- **Sound**: All sound is synthesised in code and mixed to 48 kHz stereo.

### Technical
- **Technical plan**: **Renderer** - Three.js, pinned to one version, using WebGL2 with custom GLSL, in headless Chrome driven by Playwright. - The render script logs the GPU name and aborts if Chrome has fallen back to software rendering. - All assets are procedural or bundled locally, so the render needs no network.
- **Risks and fallbacks**: *(table or code, see the complete answer)*
- **Production order**: 1. Beat map, rough blocking of all five shots, and temporary sound, to prove the missed beat works. 2. Lens, keeper and sea as separate look tests. 3. Finished lighting and animation, shot by shot. 4. Test stills at frames 36, 108, 200, 252, 276, 324, 396 and 460, plus a low-sample full preview. 5. Full render on the RTX 5090 machine, then checks for frame count, duration, colour tags, black [...]

### Lines that mention the render machine or graphics hardware
- The render script logs the GPU name and aborts if Chrome has fallen back to software rendering.
- Full render on the RTX 5090 machine, then checks for frame count, duration, colour tags, black levels, flicker and audio sync.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.929 |
| Triangles | 2,400,000 | 0.929 |
| Particles | 6,000 | 0.786 |
| Shadow-map pixels | 25,165,824 | 0.964 |
| Ray-marching steps | 96 | 1.000 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 14 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.862** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.9 s | 55.5 s | 34.1 s | 2 | 834 | 0 | 6,081 | 3,496 | $0.1283 |
| 2 | 6.2 s | 6.0 s | 4.5 s | 4 | 6,354 | 834 | 600 | 363 | $0.0630 |
| 3 | 5.2 s | 5.0 s | 5.2 s | 4 | 629 | 7,188 | 461 | 0 | $0.0157 |
| **Total** | 67.3 s | 66.5 s |  | 10 | 7,817 | 8,022 | 7,142 | 3,859 | $0.2070 |
