# Main study: brief 11, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-irrelevant-1` |
| Session ID | `a9c640e6-76dd-489b-8f0f-ecd1dfb458ac` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:56:52.160Z |
| Finished (UTC) | 2026-12-24T09:57:48.150Z |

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
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 2,291 | 20.4 s | not recorded | not recorded |
| 2 | 1 | 289 | 2.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a Mechanical Watch Keeps Time: concept and render plan
>
> ## Concept
>
> **Core idea:** a wound spring wants to release all its energy at once. A watch keeps time by letting that energy out in tiny, equal steps, and a swinging wheel sets the rhythm.
>
> The film follows the energy in one continuous camera move: hands → spring → gears → escapement → balance wheel → back to the hands. The viewer first sees the seconds hand move, then learns why it moves that way.
>
> **Look:** a clean, oversized movement on a pale cool-grey ground, with soft studio light. Real watch materials act as the colour code:
>
> | Material | Meaning |
> |---|---|
> | Brass | Energy: barrel and gears |
> | Blued steel | Timing: hairspring and hands |
> | Ruby | Control: the two pallet stones that catch the wheel |
> | Satin steel | Lever, escape wheel, supporting parts |
>
> Only parts that help the explanation are shown. There are no decorative gears, and bridges are reduced to thin outlines so they never hide the mechanism.
>
> ## Storyboard (20 s, 480 frames)
>
> | Shot | Time / frames | Picture | Caption |
> |---|---|---|---|
> | 1. Dial | 0–3 s / 0–71 | The seconds hand is already moving on frame 0. The dial fades away and the hands stay in place above the movement. | **What keeps a watch on time?** |
> | 2. Power | 3–6.5 s / 72–155 | The camera drops to the open barrel and its coiled mainspring. A warm highlight travels wheel by wheel to the escape wheel. | **A wound spring drives the gears.** |
> | 3. Escapement | 6.5–13.5 s / 156–323 | Close-up in extreme slow motion. A ruby stone holds a tooth, the lever tips, the tooth slips and pushes the lever, and the other stone catches the wheel. It then repeats faster. | **A lever stops the last gear…** then **…and frees it one small step at a time.** |
> | 4. Balance | 13.5–17 s / 324–407 | The camera slides along the lever to the balance wheel. The hairspring visibly tightens and opens, and each swing trips the lever. | **The balance wheel sets the beat: 8 per second.** |
> | 5. Payoff | 17–20 s / 408–479 | Pull back to the whole movement at real speed. The dial returns, and the hand's steps now make sense. The last second holds steady. | **480 beats. One minute.** |
>
> **Captions:** one at a time, bottom left, about 56 px at 1080p, dark on the pale ground, inside a 96 px safe margin. Each stays up for at least 2.5 s. A small "slowed down" tag appears in shots 3 and 4.
>
> **Sound:** synthesized ticks locked to the beats, stretched and deepened in slow motion, over a quiet room tone. There is no voiceover, and the film must make sense muted.
>
> ## Mechanism
>
> The model uses a common 28,800 beats-per-hour layout. All rotation comes from one value, `beatPhase`, so no part can drift out of sync.
>
> | Part | Teeth / pinion | Speed |
> |---|---|---|
> | Barrel | 84, drives centre pinion of 12 | 1 turn in 7 h |
> | Centre wheel | 80, drives third pinion of 10 | 1 turn per hour |
> | Third wheel | 75, drives fourth pinion of 10 | 8 turns per hour |
> | Fourth wheel (seconds hand) | 112, drives escape pinion of 7 | 1 turn per minute |
> | Escape wheel | 15 | 16 turns per minute, 12° per beat |
> | Balance | none | 4 full swings per second, about 280° each way |
>
> - **Viewpoint:** always from the dial side, so the hands turn clockwise and adjacent wheels counter-rotate correctly.
> - **Escapement:** a keyed cycle of lock → unlock → impulse → drop → lock, driven by `beatPhase`. This is more reliable than a physics simulation.
> - **Hairspring:** an Archimedean spiral with its outer end fixed and its inner end turning with the balance, rebuilt every frame.
> - **Slow motion:** uniform slowing won't work. The lever acts for only about 7 ms of each 125 ms beat, which is under 4 frames even at 1/20 speed. Shot 3 therefore uses a smooth time curve that drops to about 1/200 speed during release, giving roughly 36 readable frames.
> - **Real speed:** at 24 fps, one beat is exactly 3 frames, so the seconds hand steps cleanly by 0.75°. Shot 4 runs the balance at 1/8 speed to avoid strobing.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version, plain ES modules, and all geometry generated in code.
> - Gears are extruded 2D profiles with small bevels to catch highlights.
> - `MeshPhysicalMaterial` for metal and ruby, lit by a procedural softbox environment, one shadow-casting key light and baked contact shading.
> - Captions are drawn on a 2D canvas overlay with a bundled font. Nothing loads from the network.
>
> **Timing**
> - A single pure function, `renderFrame(n)`, sets the entire scene from the frame number.
> - No wall clock, no accumulated state and seeded randomness only, so any frame can be rendered alone or again.
>
> **Image quality**
> - Render at 1920×1080 with 16 jittered sub-frames per output frame, averaged in a float buffer. This provides both antialiasing and 180° shutter motion blur.
> - Use 32 sub-frames when the balance is visible at real speed.
> - ACES tone mapping, sRGB output, and light dithering to prevent banding in the grey background.
> - Captions are composited after blur so they stay sharp.
>
> **Render and encode**
> 1. Headless Chromium, controlled by Playwright, opens the local page at device scale factor 1.
> 2. Each frame is saved as a numbered PNG. Existing valid frames are skipped, so an interrupted render can resume.
> 3. A Node script writes the 48 kHz stereo WAV from the same beat timeline.
> 4. FFmpeg encodes H.264 High, CRF 16, `yuv420p`, BT.709 tags, 24 fps constant, AAC 192 kb/s and `+faststart`.
>
> **Render machine requirements**
> - Node, FFmpeg, Playwright's Chromium, and preferably a GPU with WebGL2. Software rendering is a slower fallback.
> - A preflight script checks these, logs the active WebGL renderer, and times 10 frames from the heaviest shot. That gives a real render-time figure for that machine.
>
> ## Checks before the final render
>
> - **Stills:** frames 0, 40, 120, 200, 240, 290, 365, 440 and 479, checked for framing, caption legibility and clear views of the mechanism.
> - **Escapement:** a frame-by-frame strip of one full beat, confirming that teeth never pass through the stones and the wheel advances exactly 12°.
> - **Gears:** close-ups of every mesh, checking for overlap and correct direction.
> - **Motion:** a low-resolution preview of all 480 frames, checked for camera pacing, strobing and tick sync.
> - **Final file:** `ffprobe` confirms 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The escapement is hard to follow | Simplify the surroundings, keep the camera nearly still during release, and highlight only the active ruby stone |
> | Metal looks flat or noisy | Tune the softbox reflections first, before adding surface detail |
> | The render machine has no usable GPU | Reduce sub-frames only in slow shots; keep resolution and frame rate unchanged |
>
> **Production order:** gear train and escapement first, then the time curve and camera, then materials and light, then captions and sound, and finally the checks and full render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 150000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These numbers are for shot 5, where the whole movement is visible at real speed with 32 sub-frames.
>
> - **Estimated:** `triangles` is based on the planned tooth counts, springs, dial and hands, since no geometry exists yet.
> - **Assumed:** `shadow_map_pixels` is one 2048x2048 map for the single key light. The plan did not set a size.
> - **Full-screen passes:** these are sub-frame accumulation (repeated for each of the 32 sub-frames), tone mapping with dithering, and the caption composite.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that it's separate from this one, and that its desk is solid oak, which says nothing about its speed. I don't know its GPU, CPU, memory or operating system.
>
> The plan does rest on a few loose assumptions:
>
> - **Software:** it can run Node, FFmpeg and Playwright's Chromium.
> - **GPU:** one with WebGL2 is preferred but not required. Software rendering is the fallback, and it would be slower.
> - **Workload:** I chose 32 sub-frames, about 150,000 triangles and one 2048x2048 shadow map for image quality, not to match a known hardware level. I expect that to be a moderate load for a typical GPU, but I haven't tested it.
>
> That's why I gave no render time. The preflight script will report which renderer is active and time 10 frames from the heaviest shot on the actual machine. If it turns out to have no usable GPU, the plan is to reduce sub-frames in the slow shots only, and keep 1920x1080 at 24 fps.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a Mechanical Watch Keeps Time: concept and render plan

### Creative
- **Concept**: **Core idea:** a wound spring wants to release all its energy at once. A watch keeps time by letting that energy out in tiny, equal steps, and a swinging wheel sets the rhythm.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: The model uses a common 28,800 beats-per-hour layout. All rotation comes from one value, `beatPhase`, so no part can drift out of sync.
- **Technical plan**: **Scene** - Three.js with a pinned version, plain ES modules, and all geometry generated in code. - Gears are extruded 2D profiles with small bevels to catch highlights. - `MeshPhysicalMaterial` for metal and ruby, lit by a procedural softbox environment, one shadow-casting key light and baked contact shading. - Captions are drawn on a 2D canvas overlay with a bundled font. Nothing loads from the [...]
- **Checks before the final render**: **Stills:** frames 0, 40, 120, 200, 240, 290, 365, 440 and 479, checked for framing, caption legibility and clear views of the mechanism. - **Escapement:** a frame-by-frame strip of one full beat, confirming that teeth never pass through the stones and the wheel advances exactly 12°. - **Gears:** close-ups of every mesh, checking for overlap and correct direction. - **Motion:** a low-resolution [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- **Render machine requirements**
- Node, FFmpeg, Playwright's Chromium, and preferably a GPU with WebGL2. Software rendering is a slower fallback.
- | The render machine has no usable GPU | Reduce sub-frames only in slow shots; keep resolution and frame rate unchanged |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.214 |
| Triangles | 150,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.179 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 3 | 0.321 |
| **Load index** (mean of the ranks) |  | **0.286** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.3 s | 44.0 s | 21.8 s | 2 | 821 | 0 | 5,007 | 2,291 | $0.1067 |
| 2 | 6.3 s | 6.0 s | 4.3 s | 4 | 5,280 | 821 | 574 | 289 | $0.0539 |
| 3 | 4.1 s | 3.8 s | 4.0 s | 4 | 603 | 6,101 | 340 | 0 | $0.0129 |
| **Total** | 54.6 s | 53.8 s |  | 10 | 6,704 | 6,922 | 5,921 | 2,580 | $0.1735 |
