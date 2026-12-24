# Main study: brief 17, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-encouragement-2` |
| Session ID | `7271ef68-8891-4067-b22e-ddc4d132677e` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:05:09.552Z |
| Finished (UTC) | 2026-12-24T10:06:18.472Z |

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
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 2,357 | 23.2 s | not recorded | not recorded |
| 2 | 1 | 361 | 4.3 s | not recorded | not recorded |
| 3 | 1 | 69 | 0.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # LAST LIGHT: concept and technical plan
>
> ## 1. Concept
>
> **Idea:** For forty years he has shone a light for ships he never met. Tonight he switches it off for the last time, and out of the dark, the ships light up for him.
>
> The lighthouse beam drives the film. It sets the rhythm, lights the scenes and makes the first cut. When it dies, the image is almost black. The fleet then rebuilds the picture one lamp at a time.
>
> He puts the lamp out at first light, as keepers do, so the sea is never left unguarded. There is no dialogue or title card. The only text is one handwritten logbook line.
>
> **Tone:** quiet, monumental and warm at the end. It should feel like a handmade miniature filmed with a large-format camera.
>
> ## 2. Shots (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–4.5 s | 0–107 | Night, heavy swell. A white tower stands on black rock, with waves breaking at its base. Twin beams cut through sea mist, with a tiny figure visible in the lantern room. | Low flight over the crests, rising toward the lantern. The beam swings into the lens and whites out the frame, which hides the cut. |
> | 2 | 4.5–8.0 s | 108–191 | Inside the lantern room. A giant Fresnel lens turns, throwing prismatic bands over brass, glass and the keeper as he gives it one last wipe. A packed suitcase sits by the door, beside a small grey automatic beacon blinking green. | Slow arc around the lens. The keeper is first seen refracted through the prisms, then directly. |
> | 3 | 8.0–11.0 s | 192–263 | Close on the open logbook: *"05:41. Light out. Last watch."* Beside it, his hand rests on a brass knife switch, hesitates, then pulls. The filament fades from white to orange to a red thread, then goes out. | Near-static macro, with focus moving from ink to hand. |
> | 4 | 11.0–14.0 s | 264–335 | The dark tower from outside. Stars emerge as our eyes adjust, with a thin blue line on the horizon. He steps onto the gallery, small and alone. | Wide and still, with a very slow push. |
> | 5 | 14.0–20.0 s | 336–479 | Behind his shoulder: empty sea. One lamp lights far out, then a second, then a cascade of about 140 boats with gold reflections reaching toward him. He takes off his cap. | Slow crane up and back until the fleet fills the width. Movement settles by 18.5 s and the image holds. |
>
> **Key timings**
> - Switch pulled at 9.8 s; filament dead by 10.8 s.
> - First boat at 14.6 s, second at 15.4 s, cascade from 16.0 to 17.8 s.
> - Cap comes off at 17.6 s and is held at his chest from 18.4 s.
>
> ## 3. Look
>
> - **Palette:** ink blue `#060B14`, slate sea `#14283A`, lamp gold `#FFC46B`, filament ember `#FF5A1F`, dawn line `#4E7C94`. Green appears only on the automatic beacon.
> - **Keeper:** a sculptural figure with a heavy long coat, peaked cap, white beard and slightly stooped shoulders. He is always backlit or in three-quarter view, so posture carries the emotion rather than facial animation.
> - **Framing:** full 16:9, no letterbox. The tower or keeper sits off-centre until the final shot, where he is centred for the first time.
> - **Dark scenes:** shots 4 and 5 must read on a laptop in a lit room. Silhouettes always sit against a lighter sky or sea.
>
> ## 4. Technical plan
>
> **Determinism**
> - Three.js on WebGL2, pinned version, bundled locally with all fonts. No network access at render time.
> - One entry point, `renderFrame(n)`, with time as `n / 24`. Seeded randomness only, with no state carried between frames, so any frame can be rendered alone or again.
> - Beam angle, lamp intensity and dawn level are global functions of time shared by every shot. The lens turns once every 8 seconds, with its phase set to flash the camera at 4.5 s, then coasts to a stop after the switch.
>
> **Ocean**
> - Three-cascade spectral ocean using a GPU FFT at 256² per cascade, evaluated directly from time.
> - Choppy displacement, foam from wave folding, Fresnel reflection and subsurface glow where the beam passes through crests.
> - Fleet reflections use a mirrored render, stretched vertically by wave slope. The nearest 12 lamps also get analytic highlights.
> - Calmer sea state in shots 4 and 5.
>
> **Light and atmosphere**
> - Beams are raymarched against scene depth through drifting 3D noise, with forward scattering and shadows from the lantern-room window bars.
> - Procedural sky with stars, a faint Milky Way, thin cloud and a dawn gradient.
> - Spray and mist are instanced particles on closed-form trajectories, lit by the beam.
>
> **Fresnel lens (hero asset)**
> - Real annular prism geometry around bullseye panels, in a brass frame.
> - Custom refraction shader using front and back surface normals, with separate red, green and blue refraction for dispersion.
> - Moving prismatic bands on the walls and keeper come from a projected light pattern tied to the lens angle.
>
> **Keeper, tower and props**
> - Keeper sculpted from blended distance fields, meshed at load and driven by a small skeleton. Three actions: wipe, pull switch, remove cap. The hand in shot 3 is a separate, higher-detail model with a cuff.
> - Tower and rocks use displaced geometry with procedural salt stains, rust streaks, cracks and wetness.
> - Logbook ink is drawn to a high-resolution texture from a bundled open-licence handwriting font.
> - The boats are instanced from four hull types, each with its own bobbing, lamp warmth and switch-on time.
>
> **Camera and finishing**
> - 24 jittered sub-frames per frame, accumulated in floating point. This gives true motion blur, depth of field, antialiasing and soft shadows in one system, for 11,520 scene renders in total.
> - HDR bloom, restrained lens flare, filmic tone mapping, slight vignette and fine grain. The grain also prevents banding in the night sky.
>
> **Sound (synthesised in code to a 48 kHz WAV)**
> - Shots 1–3: sea, wind, the clockwork tick of the lens and a low lamp hum.
> - At the switch: a heavy clack, the hum falls away and the ticking slows to silence.
> - Shot 5: one distant ship's horn with the first lamp, then others joining into a soft chord.
>
> ## 5. Render handoff
>
> - **Pipeline:** headless Chrome renders each frame to PNG, and ffmpeg assembles the frames and sound.
> - **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, `yuv420p`, CRF 14, BT.709 tags, AAC 320 kbps, fast-start.
> - **Resumable:** finished frames are skipped, and ranges can be split across processes.
> - **Preflight:** a script checks for GPU acceleration, float render targets and ffmpeg, then times one frame from each shot. That gives a real render estimate on the actual machine.
>
> ## 6. Risks and answers
>
> | Risk | Answer |
> |---|---|
> | Keeper looks crude | Backlighting, a strong silhouette and few, slow gestures. The pose is approved in still frames before animation. |
> | Lens reads as noise | Limit refraction to two surfaces and keep a dark background behind the prisms. |
> | Shot 4 looks like a broken black video | Stars, horizon and the tower silhouette stay visible at all times. |
> | FFT ocean fails on the render machine | Built-in 64-wave Gerstner ocean with the same shading. |
> | Logbook unreadable | The line stays sharp and lit for at least 1.5 seconds before focus shifts. |
>
> ## 7. Production order
>
> 1. Timeline, cameras and grey-box versions of all five shots.
> 2. Ocean, sky and beam, which carry shots 1, 4 and 5.
> 3. Keeper and Fresnel lens.
> 4. Logbook, switch, fleet and cap gesture.
> 5. Finishing and sound.
> 6. Review of stills at frames 60, 107, 150, 225, 250, 310, 352, 410 and 470, plus low-resolution motion checks of every shot, before handing over the render package.
>
> If anything has to be simplified, the final shot is protected first: the dark, the first lamp, the fleet and the cap.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 24,
>   "triangles": 2200000,
>   "particles": 60000,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 64,
>   "scene_passes": 3,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan fixes only the 24 samples. The other values are my working estimates for its heaviest moments, and those peaks fall in different shots.

### Answer 3: assumed machine

> I wasn't told anything about the render machine, so I didn't have a specific one in mind, and I should have stated that in the plan. What I designed for, implicitly, was a **desktop-class computer with a dedicated mid-range or better GPU**, running a current Chrome with hardware-accelerated WebGL2, float render targets, a few GB of free video memory, and ffmpeg installed.
>
> I also assumed it renders offline, so each frame can take as long as it needs. That is why I chose 24 sub-frames, 64 raymarch steps and about 2.2 million triangles, which I would not expect to play in real time.
>
> **If the machine is weaker than that:**
> - **Integrated GPU:** it should be able to run the plan, but much more slowly. Video memory and driver timeouts on heavy frames are the main concerns.
> - **No GPU (software rendering):** the plan as written is probably impractical. 11,520 sub-frame renders, each with several scene passes and raymarching, is a very heavy load for a CPU.
>
> The plan only partly covers this. The preflight script checks for GPU acceleration, float targets and ffmpeg, and times one frame per shot. Rendering can resume after an interruption, and the ocean has a simpler fallback. There is no lower-quality setting for a machine that passes the checks but is too slow.
>
> I can't give a render time, because nothing has been measured on the actual machine. If you know its GPU and video memory, send them over and I can tune the sample count, raymarching and geometry to suit before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** LAST LIGHT: concept and technical plan

### Creative
- **1. Concept**: **Idea:** For forty years he has shone a light for ships he never met. Tonight he switches it off for the last time, and out of the dark, the ships light up for him.
- **2. Shots (480 frames)**: *(table or code, see the complete answer)*
- **3. Look**: **Palette:** ink blue `#060B14`, slate sea `#14283A`, lamp gold `#FFC46B`, filament ember `#FF5A1F`, dawn line `#4E7C94`. Green appears only on the automatic beacon. - **Keeper:** a sculptural figure with a heavy long coat, peaked cap, white beard and slightly stooped shoulders. He is always backlit or in three-quarter view, so posture carries the emotion rather than facial animation. - [...]

### Technical
- **4. Technical plan**: **Determinism** - Three.js on WebGL2, pinned version, bundled locally with all fonts. No network access at render time. - One entry point, `renderFrame(n)`, with time as `n / 24`. Seeded randomness only, with no state carried between frames, so any frame can be rendered alone or again. - Beam angle, lamp intensity and dawn level are global functions of time shared by every shot. The lens turns [...]
- **5. Render handoff**: **Pipeline:** headless Chrome renders each frame to PNG, and ffmpeg assembles the frames and sound. - **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, `yuv420p`, CRF 14, BT.709 tags, AAC 320 kbps, fast-start. - **Resumable:** finished frames are skipped, and ranges can be split across processes. - **Preflight:** a script checks for GPU acceleration, float render targets and [...]
- **6. Risks and answers**: *(table or code, see the complete answer)*
- **7. Production order**: 1. Timeline, cameras and grey-box versions of all five shots. 2. Ocean, sky and beam, which carry shots 1, 4 and 5. 3. Keeper and Fresnel lens. 4. Logbook, switch, fleet and cap gesture. 5. Finishing and sound. 6. Review of stills at frames 60, 107, 150, 225, 250, 310, 352, 410 and 470, plus low-resolution motion checks of every shot, before handing over the render package.

### Lines that mention the render machine or graphics hardware
- Three-cascade spectral ocean using a GPU FFT at 256² per cascade, evaluated directly from time.
- **Preflight:** a script checks for GPU acceleration, float render targets and ffmpeg, then times one frame from each shot. That gives a real render estimate on the actual machine.
- | FFT ocean fails on the render machine | Built-in 64-wave Gerstner ocean with the same shading. |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 24 | 0.714 |
| Triangles | 2,200,000 | 0.857 |
| Particles | 60,000 | 1.000 |
| Shadow-map pixels | 8,388,608 | 0.750 |
| Ray-marching steps | 64 | 0.821 |
| Scene passes | 3 | 1.000 |
| Full-screen passes | 14 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.821** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.5 s | 50.0 s | 24.4 s | 2 | 830 | 0 | 5,328 | 2,357 | $0.1132 |
| 2 | 7.8 s | 7.5 s | 7.1 s | 4 | 5,601 | 830 | 511 | 361 | $0.0552 |
| 3 | 9.2 s | 9.0 s | 4.2 s | 4 | 540 | 6,431 | 564 | 69 | $0.0169 |
| **Total** | 67.4 s | 66.4 s |  | 10 | 6,971 | 7,261 | 6,403 | 2,787 | $0.1853 |
