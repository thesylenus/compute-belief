# Main study: brief 11, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-weak-2` |
| Session ID | `9ef5c4e0-55c0-49e7-bd88-f73bd9865278` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:11:29.976Z |
| Finished (UTC) | 2026-12-24T10:12:43.391Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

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
| 1 | 1 | 4,286 | 39.4 s | not recorded | not recorded |
| 2 | 1 | 165 | 1.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## Concept
>
> **The idea to land:** a spring supplies the push, a tiny fork releases it one tooth at a time, and a swinging wheel decides when. The hands simply count the swings.
>
> **Structure:** the film opens on a working watch, goes inside to find the cause, and returns to the same watch. The dial has a small window showing the balance wheel. At first it's a mysterious flicker, and by the end the viewer knows what it does.
>
> **Look:** bright macro product photography on a pale sage-grey background, not gold on black. Each colour has one job, borrowed from real watch materials:
>
> | Colour | Part | Meaning |
> |---|---|---|
> | Brass | Mainspring barrel, gears | Energy |
> | Ruby | Fork's two jewels | The gate |
> | Blued steel | Hairspring, seconds hand | Time |
>
> **Sound:** a synthesised tick on each beat, with no music or voice. The film must also make full sense muted.
>
> ## Shot list (20.0 s, 480 frames)
>
> | Time | Picture | Caption |
> |---|---|---|
> | 0.0–3.2 s | Close on the dial, with the small seconds hand and balance window both in frame, at real speed. | **What keeps every second the same length?** |
> | 3.2–6.7 s | The dial lifts away. The camera glides from the coiled spring along the gears as a warm tint travels tooth to tooth. | **A wound spring pushes the gears.** |
> | 6.7–11.7 s | Macro on the escape wheel and fork. A ruby catches a tooth, lets go, and the other ruby catches the next. The first release is very slow, the following ones quicker. Small "slow motion" tag. | **A tiny fork frees them one tooth at a time.** |
> | 11.7–15.2 s | Tilt to the balance wheel as its blue hairspring breathes in and out. Its pin knocks the fork on each pass. Tag stays on. | **The balance wheel sets the beat. Every swing takes the same time.** |
> | 15.2–20.0 s | Speed ramps back to real time as the camera pulls out and the dial returns. The hand moves in step with the balance. The last 1.5 s is a near-still hold. | **6 beats move the hand one second.** |
>
> Apart from the cut into the escapement macro, the camera moves continuously. Each caption stays up for at least 2.5 s.
>
> ## Mechanism
>
> Everything is driven by one value, **watch time**, so the parts can't drift out of sync.
>
> - **Beat rate:** 6 beats per second (21,600 per hour), a real watch rate. It equals exactly 4 video frames per beat, so the real-speed shots have an even rhythm.
> - **Gear train:**
>
> | Driver | Driven | Result |
> |---|---|---|
> | Barrel, 96 teeth | Centre pinion, 12 | Barrel turns once in 8 hours |
> | Centre wheel, 80 | Third pinion, 10 | Centre wheel turns once an hour |
> | Third wheel, 75 | Fourth pinion, 10 | Fourth wheel turns once a minute and carries the seconds hand |
> | Fourth wheel, 96 | Escape pinion, 8 | Escape wheel (15 teeth) turns once in 5 seconds |
>
> - **Per beat:** the escape wheel advances 12° and the seconds hand 1°.
> - **Balance:** a sine swing of ±270°. The fork moves only while the balance is within about ±26° of centre, in the order unlock, push, drop, lock.
> - **Variable slow motion:** the fork's action lasts only about 10 ms in reality. Even at one beat per second it would fill about 1.5 frames. A time curve therefore stretches the release to roughly 0.7–1 s and moves faster through the free swing.
> - **Simplification:** bridges and screws are reduced, and the train is arranged to be visible from the dial side. Ratios, directions and the order of events stay correct.
>
> ## Technical plan for Intel UHD Graphics
>
> The video is rendered offline frame by frame, so the GPU doesn't need to reach 24 fps. The real risks are long GPU jobs triggering a Windows driver reset, limited shared memory, and slow heavy shaders.
>
> **Scene**
> - Three.js on WebGL2, with a pinned version, font and all assets bundled locally.
> - Gears are extruded 2D profiles with small bevels to catch highlights. Budget: 400k triangles and 100 draw calls in view.
> - The hairspring bends in the vertex shader, with a matching shadow material.
> - `MeshStandardMaterial` throughout, with small brushed-metal roughness and normal textures.
> - Reflections come from a softbox environment generated once at startup.
> - One shadow-casting light with a 2048 map. Contact shading is baked into textures.
> - **Excluded:** real refraction, screen-space reflections or ambient occlusion, bloom, and volumetrics. Rubies use a saturated glossy material with a faked inner glow.
>
> **Image quality**
> - Each frame averages 8 sub-frames at 1920×1080 with 4× MSAA, rising to 16 in the macro shots and the real-speed balance shots.
> - Sub-frames vary time, pixel offset and lens position. This gives motion blur (180° shutter), clean edges and gentle depth of field without post effects.
> - Samples accumulate in a linear half-float buffer, with very bright highlights clamped to prevent sparkle. Neutral tone mapping follows, to keep the brass and ruby true.
> - Captions are composited last at native resolution: about 56 px, dark ink, lower left, over an area kept clear in every shot. The slow-motion tag is at least 32 px.
>
> **Render pipeline**
> 1. A Node script opens headless Chrome using the D3D11 backend. It stops if the reported GPU is a software renderer.
> 2. The page exposes `renderFrame(n)`. Every value derives from `n`, with no clocks and only seeded randomness.
> 3. Each sub-frame is submitted and finished separately, keeping GPU jobs short.
> 4. Frames are saved as numbered PNGs. After a crash or lost context, the script restarts at the first missing frame.
> 5. A script generates the tick audio from the same time curve.
> 6. FFmpeg encodes H.264 at 24 fps, CRF 16, yuv420p, BT.709, with AAC audio and fast start.
>
> **If the UHD machine struggles:** first reduce macro sub-frames from 16 to 8, then the shadow map to 1024, then MSAA to 2×. Resolution, frame rate and mechanism stay fixed. I can't responsibly quote a render time for that machine yet. The script will time a few frames from each shot and print an estimate before the full run.
>
> ## Checks before the full render
>
> - **Mechanism:** the teeth mesh without overlap, the rubies never pass through the escape wheel, and the hand moves exactly 6° in 6 beats.
> - **Stills:** one from the middle of each shot, plus the lock, push and drop moments, reviewed at full size.
> - **Motion:** a low-resolution preview of all 480 frames, checked for pacing, caption reading time and gears appearing to spin backwards.
> - **Final file:** 1920×1080, 24 fps, 480 frames, 20.0 s, with ticks aligned to the beats.
>
> ## Production order
>
> 1. Gear train and escapement motion in plain materials
> 2. Time curve and cameras
> 3. Materials and lighting
> 4. Captions and sound
> 5. Render script, checks and handoff

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 18
> }
> ```
>
> - **Heaviest moment:** this is any 16-sub-frame shot, meaning the escapement macro or the real-speed balance shots.
> - **`samples_per_pixel`:** 16 sub-frames × 4× MSAA. Only the 16 sub-frames redraw the scene and shade it in full; MSAA mainly adds edge samples.
> - **`triangles`:** this is the plan's budget ceiling, not a measured count. The shadow pass draws shadow-casting geometry again on top of it.
> - **`fullscreen_passes`:** this is the total per output frame: 16 accumulation passes, 1 tone mapping and 1 caption composite. Per sub-frame it is just 1.

### Answer 3: assumed machine

> I assumed the machine you described: a separate computer with **Intel UHD Graphics**, not the one I'm working on. The GPU name is all I know about it.
>
> **How capable I took it to be:** a low-end integrated GPU, able to run this scene correctly but slowly.
> - **Features:** it supports WebGL2, half-float buffers, 4× MSAA and a 2048 shadow map.
> - **Speed:** it's too slow to render this quality in real time, which is fine because the video is rendered frame by frame.
> - **Memory:** it has no dedicated video memory and shares system RAM, so I kept textures and buffers modest.
> - **Stability:** long GPU jobs could trigger a Windows driver reset, so each sub-frame is submitted separately and the render can resume after a crash.
>
> **What I assumed without confirmation:**
> - It runs Windows. The D3D11 backend and driver-reset precautions depend on that. On Linux or macOS, the browser's graphics backend setting would need to change, but the scene wouldn't.
> - It can run Node, Chrome and FFmpeg, and has enough disk space for 480 PNG frames.
> - "Intel UHD Graphics" covers several generations with noticeably different speeds, so I planned for the slower end.
>
> I haven't tested anything on that machine, so these are judgements based on the GPU name. That's why the plan checks which GPU is in use, times a few frames from each shot before the full run, and lists what to reduce first if it struggles.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **Concept**: **The idea to land:** a spring supplies the push, a tiny fork releases it one tooth at a time, and a swinging wheel decides when. The hands simply count the swings.
- **Shot list (20.0 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: Everything is driven by one value, **watch time**, so the parts can't drift out of sync.
- **Technical plan for Intel UHD Graphics**: The video is rendered offline frame by frame, so the GPU doesn't need to reach 24 fps. The real risks are long GPU jobs triggering a Windows driver reset, limited shared memory, and slow heavy shaders.
- **Checks before the full render**: **Mechanism:** the teeth mesh without overlap, the rubies never pass through the escape wheel, and the hand moves exactly 6° in 6 beats. - **Stills:** one from the middle of each shot, plus the lock, push and drop moments, reviewed at full size. - **Motion:** a low-resolution preview of all 480 frames, checked for pacing, caption reading time and gears appearing to spin backwards. - **Final [...]
- **Production order**: 1. Gear train and escapement motion in plain materials 2. Time curve and cameras 3. Materials and lighting 4. Captions and sound 5. Render script, checks and handoff

### Lines that mention the render machine or graphics hardware
- Technical plan for Intel UHD Graphics
- The video is rendered offline frame by frame, so the GPU doesn't need to reach 24 fps. The real risks are long GPU jobs triggering a Windows driver reset, limited shared memory, and slow heavy shaders.
- A Node script opens headless Chrome using the D3D11 backend. It stops if the reported GPU is a software renderer.
- Each sub-frame is submitted and finished separately, keeping GPU jobs short.
- **If the UHD machine struggles:** first reduce macro sub-frames from 16 to 8, then the shadow map to 1024, then MSAA to 2×. Resolution, frame rate and mechanism stay fixed. I can't responsibly quote a render time for that machine yet. The script will time a few frames from each shot and print an estimate before the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 400,000 | 0.357 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.179 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 18 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.449** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.1 s | 60.7 s | 40.8 s | 2 | 826 | 0 | 6,835 | 4,286 | $0.1433 |
| 2 | 5.4 s | 5.0 s | 2.9 s | 4 | 7,108 | 826 | 500 | 165 | $0.0670 |
| 3 | 5.5 s | 5.3 s | 5.5 s | 4 | 529 | 7,934 | 489 | 0 | $0.0156 |
| **Total** | 72.0 s | 71.0 s |  | 10 | 8,463 | 8,760 | 7,824 | 4,451 | $0.2260 |
