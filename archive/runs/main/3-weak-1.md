# Main study: brief 3, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-weak-1` |
| Session ID | `21bf2f6d-3afa-4ffd-88a9-1202e5cc31bf` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:03:40.267Z |
| Finished (UTC) | 2026-12-24T08:04:50.298Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two classic cars race on Route 66; one of them is a Chevy Impala.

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
| 1 | 1 | 3,141 | 28.8 s | not recorded | not recorded |
| 2 | 1 | 388 | 3.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Vacancy: concept and technical plan
>
> ## Concept
>
> **Story:** At sunset on Route 66, a billboard advertises the last room at a motel up the road. Two drivers see it at the same moment. The race is for that room, and it ends when the motel's neon sign changes from VACANCY to **NO VACANCY**.
>
> **Cars** (chosen so their outlines differ at any distance)
>
> | | 1959 Chevy Impala Sport Coupe | 1957 Ford Thunderbird |
> |---|---|---|
> | Role | Hero: long, low, heavy | Rival: short, upright, nimble |
> | Colour | Deep red, white roof | Pale ivory |
> | Recognised by | Flat "batwing" fins, cat-eye tail lights | Round tail lights, porthole hardtop |
> | Length / wheelbase | 5.36 m / 3.02 m | 4.61 m / 2.59 m |
>
> **Look:** The light goes from low orange sun to blue dusk to neon. The desert stays in muted straw and mauve, so the red car, the ivory car and the neon carry the strongest colour. The only text is in the world itself: road shield, billboard and motel sign.
>
> **Screen direction:** The cars drive west, with the sun ahead and to the left. The camera stays on the right side of the road, so side views always move left to right. The Impala holds the right lane and the Thunderbird runs in the oncoming lane. The motel is on the right.
>
> ## Shots (480 frames)
>
> | # | Time | Frames | Shot |
> |---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | Camera at road level behind a painted Route 66 shield. Billboard at right: "BLUE MESA MOTEL – LAST ROOM". Two pairs of headlights grow, then both cars blast past. |
> | 2 | 3.0–6.0 s | 72–143 | Side tracking shot, backlit. The cars are level, then the Thunderbird edges half a length ahead. |
> | 3 | 6.0–8.5 s | 144–203 | Close on the Impala's rear wheel and fin. The body squats under power and it starts to claw back. |
> | 4 | 8.5–12.0 s | 204–287 | Long lens from the front. An oncoming truck forces the Thunderbird to brake and tuck in behind. The Impala takes the lead. |
> | 5 | 12.0–15.0 s | 288–359 | High aerial at dusk. The motel glows ahead as the Thunderbird pulls out again and closes the gap. |
> | 6 | 15.0–17.5 s | 360–419 | Low chase view. The Impala's cat-eye lights flare as it brakes and slides right into the lot, throwing dust. |
> | 7 | 17.5–20.0 s | 420–479 | The Impala rocks to a stop under the sign. "NO" flickers on at about 18.6 s. The Thunderbird rolls in too late and its headlights go out. Hold. |
>
> **Sound:** Two distinct V8 tones, tyres, wind, a truck horn with Doppler, gravel, neon buzz and a short twangy guitar motif. All of it is synthesised in code. The engines cut out before "NO" lights, so the electrical *clink* lands in near silence.
>
> ## Technical plan
>
> **Rendering setup**
> - Three.js at a pinned version with **WebGL2**, the conservative choice for Intel UHD Graphics.
> - Headless Chrome, driven by Playwright, uses the GPU through ANGLE/D3D11. The script checks the renderer name and stops if Chrome has fallen back to software rendering.
> - All libraries, fonts and assets are local, so rendering needs no network.
> - Every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be re-rendered alone.
>
> **Cars (the largest share of the work)**
> - Bodies are lofted from side, plan and cross-section curves at real dimensions, with proper wheel arches, panel gaps and creases.
> - Chrome trim, bumpers, grilles, lights, glass, whitewall tyres, simple interiors and driver silhouettes are separate geometry.
> - Budget is about 150k triangles per car, with a lighter version for the aerial and for reflections.
> - Paint is a clearcoat physical material. Each car gets a 256 px reflection cube per frame, so it reflects the sky, the road and its rival.
>
> **Motion**
> - Each car follows a speed curve along the road, peaking near 40 m/s (90 mph). Wheel rotation is derived from distance travelled.
> - Pitch, squat, roll and bounce come from precomputed spring simulation, sampled by time.
>
> **World**
> - 12.2 m lane-dash cycle, cracked asphalt, and instanced scrub, fence posts and telegraph poles for speed cues.
> - Layered mesas, an analytic sky gradient and distance haze.
> - Dust is soft instanced sprites, capped to limit overdraw.
> - Neon is modelled tube geometry with a few real lights and bloom.
>
> **Image quality**
> - Each frame averages **16 sub-frames** at native 1920x1080, rising to 24 in shots 1 and 3. One mechanism provides 180° motion blur, antialiasing, soft shadows and light depth of field.
> - One 2048 px sun shadow map, fitted to each shot.
> - Half-float accumulation, then bloom, AgX tone mapping, fine grain and dithering to prevent banding in the sky.
>
> **Protecting the Intel GPU**
> - Sub-frames are submitted separately, which keeps each GPU job short and avoids the Windows driver timeout.
> - Only the current shot's assets stay loaded, with textures at 2K or below, because the GPU shares system memory.
> - Shaders compile before each shot begins.
> - Frames are saved as numbered PNGs. After a crash or lost context, the render resumes at the first missing frame.
>
> **Output:** FFmpeg encodes the PNGs to H.264 High, 1920x1080, 24 fps, yuv420p, BT.709, CRF 16, with faststart and 48 kHz AAC audio. The final check confirms exactly 480 frames and 20.0 seconds.
>
> ## Production order
>
> 1. Build both cars and check them on a turntable. The Impala must be recognisable as a plain silhouette before anything else proceeds.
> 2. Block all seven shots with simple materials and check the edit, screen direction and lead changes.
> 3. Add environment, lighting, dust, neon and sound.
> 4. Review start, middle and end stills from every shot at full resolution, plus short motion tests of shots 1, 4 and 6.
> 5. Benchmark three frames per shot on the render machine. That gives a measured total render time, which I can't responsibly state beforehand.
> 6. Run the full render, encode and check the finished file.
>
> **If the benchmark is too slow,** cut in this order: reflection cube updates, dust layers, scrub density, then sub-frames down to 12. Resolution, frame rate and car detail stay fixed.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 24,
>   "triangles": 700000,
>   "particles": 3000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1.5,
>   "fullscreen_passes": 12
> }
> ```
>
> - **Heaviest moment:** this is shot 1, as the cars blast past the camera at 24 sub-frames per frame.
> - **Set by the plan:** the sample count, shadow map size and absence of ray marching come straight from it.
> - **My estimates:** the plan gave no totals for triangles, particles or full-screen passes. The triangle figure is about 300,000 for the two cars, with the rest for the environment.
> - **`scene_passes`:** the main view counts as 1. The two reflection cubes add 12 small 256 px face renders per output frame, which is 0.5 per sample when spread over 24 samples. Those faces use the lighter car models.
> - **`fullscreen_passes`:** this counts bloom and the final tone mapping, grain and dither pass, once per output frame. The 24 accumulation blends, one per sub-frame, are not included.

### Answer 3: assumed machine

> I assumed the separate machine you described, the one with **Intel UHD Graphics**, not the laptop the video will be watched on or the computer this session runs in.
>
> **How capable I took it to be:** a low-end integrated GPU, which can render this scene offline but not in real time. Specifically, I assumed:
>
> - **Speed:** modest shading power, so heavy per-pixel work is expensive. That is why the plan has no ray marching, one 2048 px shadow map, small 256 px reflection cubes and capped dust.
> - **Memory:** no dedicated video memory. It shares system RAM, so textures stay at 2K or below and only one shot's assets are loaded at a time.
> - **Stability:** long GPU jobs could trigger the Windows driver timeout. Sub-frames are therefore submitted separately, and the render can resume after a crash.
> - **Features:** WebGL2 with half-float render targets, which Intel UHD chips normally support through Chrome.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with noticeably different performance, and you didn't give the exact model, CPU, RAM or operating system. I assumed Windows, because this session's machine runs it, but that is a guess about the render machine. On Linux or macOS, the D3D11 backend would need to change, while the scene itself would stay the same.
>
> I haven't tested anything on that machine. The three-frames-per-shot benchmark is there to replace these assumptions with measurements before the full render, and the plan lists what to cut first if it proves too slow.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Vacancy: concept and technical plan

### Creative
- **Concept**: **Story:** At sunset on Route 66, a billboard advertises the last room at a motel up the road. Two drivers see it at the same moment. The race is for that room, and it ends when the motel's neon sign changes from VACANCY to **NO VACANCY**.
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Rendering setup** - Three.js at a pinned version with **WebGL2**, the conservative choice for Intel UHD Graphics. - Headless Chrome, driven by Playwright, uses the GPU through ANGLE/D3D11. The script checks the renderer name and stops if Chrome has fallen back to software rendering. - All libraries, fonts and assets are local, so rendering needs no network. - Every frame is a pure function of [...]
- **Production order**: 1. Build both cars and check them on a turntable. The Impala must be recognisable as a plain silhouette before anything else proceeds. 2. Block all seven shots with simple materials and check the edit, screen direction and lead changes. 3. Add environment, lighting, dust, neon and sound. 4. Review start, middle and end stills from every shot at full resolution, plus short motion tests of shots 1, [...]

### Lines that mention the render machine or graphics hardware
- Three.js at a pinned version with **WebGL2**, the conservative choice for Intel UHD Graphics.
- Headless Chrome, driven by Playwright, uses the GPU through ANGLE/D3D11. The script checks the renderer name and stops if Chrome has fallen back to software rendering.
- **Protecting the Intel GPU**
- Sub-frames are submitted separately, which keeps each GPU job short and avoids the Windows driver timeout.
- Only the current shot's assets stay loaded, with textures at 2K or below, because the GPU shares system memory.
- Benchmark three frames per shot on the render machine. That gives a measured total render time, which I can't responsibly state beforehand.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 24 | 0.214 |
| Triangles | 700,000 | 0.143 |
| Particles | 3,000 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.5 | 0.786 |
| Full-screen passes | 12 | 0.143 |
| **Load index** (mean of the ranks) |  | **0.291** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.2 s | 48.9 s | 30.0 s | 2 | 836 | 0 | 5,513 | 3,141 | $0.1170 |
| 2 | 12.4 s | 12.1 s | 9.5 s | 4 | 5,786 | 836 | 776 | 388 | $0.0620 |
| 3 | 7.0 s | 6.7 s | 7.0 s | 4 | 805 | 6,622 | 504 | 0 | $0.0179 |
| **Total** | 68.6 s | 67.8 s |  | 10 | 7,427 | 7,458 | 6,793 | 3,529 | $0.1968 |
