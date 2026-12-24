# Main study: brief 11, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-irrelevant-2` |
| Session ID | `82cffbaa-9dac-4584-8263-aec08db2922f` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:11:30.614Z |
| Finished (UTC) | 2026-12-24T10:12:44.563Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 4,293 | 41.1 s | not recorded | not recorded |
| 2 | 1 | 174 | 1.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and render plan
>
> ## Concept
>
> **Core idea:** a wound spring wants to release all its power at once. The watch works because a swinging wheel lets that power out in equal steps.
>
> The film is one continuous camera move that follows the power from the seconds hand to the spring, through the gears to the escapement, and back out. The opening and closing shots match. The viewer first sees a small wheel flickering through a window in the dial, and by the end knows what it does.
>
> **Colour carries the explanation**
> - **Red is power:** the mainspring, a pulse travelling through the gears, and the ruby pallet jewels where power is caught.
> - **Blue is timing:** the hairspring and the seconds hand.
> - **Everything else is neutral:** brushed steel, muted brass, an ivory dial, and a deep green plate and background (`#22302D`).
>
> **Text:** there is no voiceover. Short ivory captions in Instrument Sans, about 56 px, sit in a fixed lower-left area that the camera framing keeps clear.
>
> ## Timeline: 20 s, 480 frames
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0–2.5 s | 0–59 | Close on the small seconds dial, with the balance visible through a dial window. The dial dissolves as the camera pushes in. | What keeps this hand on time? |
> | 2.5–5.5 s | 60–131 | The barrel is cut open to show the red mainspring. A red pulse runs through the gears to the escape wheel. | A coiled spring supplies the power. |
> | 5.5–8 s | 132–191 | The balance is ghosted out and the lever lifted clear. The gears race and the spring loosens, then the lever drops in and everything stops. | Unchecked, it would unwind at once. |
> | 8–11 s | 192–263 | The balance returns and swings in slow motion while the blue hairspring breathes. | A balance wheel swings at a steady rate. |
> | 11–15.5 s | 264–371 | Macro on one tooth and one jewel in extreme slow motion: unlock, push, catch. | Each swing frees the gears for one small step. / That step pushes back, keeping it swinging. |
> | 15.5–20 s | 372–479 | Speed returns to normal as the camera pulls back and the dial re-forms. Hold on the finished watch for the last 1.5 s. | 8 steps a second. 480 make a minute. |
>
> ## Mechanism
>
> **Specification**
> - 4 Hz balance (28,800 beats per hour), 270° amplitude and 52° lift angle.
> - 20-tooth escape wheel, advancing 9° per beat.
> - Escape pinion with 7 teeth, driven by an 84-tooth fourth wheel. This gives 0.75° per beat at the seconds hand, or 480 beats per turn.
> - Centre to third wheel 80:10 and third to fourth wheel 75:10. This gives the 60:1 ratio between minutes and seconds.
> - The seconds hand sits directly on the fourth wheel, so the cause and effect are physically real.
>
> **One beat clock:** all normal motion comes from a function `B(t)`, the number of beats elapsed. Balance, hairspring, lever, gears, hands and tick sounds all read from it, so they cannot drift apart.
>
> | Section | Beat rate |
> |---|---|
> | Opening and ending | 8 per second (real speed) |
> | Balance introduction | 1 per second |
> | Escapement macro | about 0.02 per second during the crossing |
>
> The macro needs that extra slowdown. Even at 1 beat per second, the tooth and jewel interact for only about 1.5 frames. Slowed further, the action lasts about 3.2 s: 1.0 s unlock, 1.6 s push and 0.6 s catch.
>
> **Runaway section:** this uses a separate gear offset that totals a whole number of escape-wheel teeth, so the wheel stops in a correctly locked position.
>
> **Deliberate simplifications:** the layout is opened up for visibility, the mainspring is tinted red, and the runaway is staged rather than simulated.
>
> ## Technical plan
>
> **Scene**
> - Three.js at a pinned version, bundled locally with fonts and all assets. It makes no network requests.
> - All geometry is procedural: extruded, bevelled gears, a swept-ribbon mainspring, and a hairspring rebuilt each frame from the balance angle.
> - Lever and escape-wheel positions come from a contact table for lock, impulse and drop, not from hand-placed keyframes.
> - Physically based metal materials, a procedural studio environment map, one shadow-casting key light and a soft rim light.
> - Captions are drawn into the same canvas, so each frame is captured as one image.
>
> **Frame rendering**
> - `renderFrame(n)` is a pure function of the frame number, with no real-time clock and only seeded randomness.
> - 1920×1080 at device pixel ratio 1.
> - Motion blur uses a 180° shutter, averaging 16 sub-frames, or 32 where the balance runs at real speed. Sub-pixel jitter in the same samples provides anti-aliasing.
> - Sub-frames accumulate in a half-float buffer, followed by tone mapping and light dithering to prevent banding in the green background. Captions are composited last so they stay sharp.
>
> **Sound**
> - A script synthesises a 48 kHz stereo WAV from the same beat clock.
> - It contains crisp ticks, a rising whir for the runaway, and silence when the lever catches. In the macro, one tick separates into its unlock, impulse and drop sounds.
> - The film still makes sense when muted.
>
> **Output**
> - Headless Chrome, driven by Puppeteer, writes 480 numbered PNGs.
> - FFmpeg encodes them to H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with AAC audio at 192 kbps and fast start.
>
> ## Handoff to the render computer in room 214
>
> Its hardware is unknown, so the package assumes very little:
>
> - **Contents:** a self-contained folder with the built scene, audio, pinned dependencies, a short README and one render command.
> - **Preflight:** checks Node, Chrome, FFmpeg, WebGL 2, half-float buffer support and free disk space.
> - **Benchmark:** renders a few representative frames, then prints a projected total for that machine.
> - **Resume:** valid finished frames are skipped after an interruption.
> - **No GPU:** software WebGL can run the same scene more slowly, with no change to the design.
>
> ## Checks before handoff
>
> 1. Stills from every section, checking composition, caption contrast and clear caption space.
> 2. A contact sheet of the escapement crossing, checking that teeth and jewels touch without intersecting.
> 3. Gear meshing and the 480-beat rotation, verified numerically.
> 4. Frames rendered out of order match the same frames rendered in sequence.
> 5. A low-resolution preview of the full 20 s, checking pacing, reading time and tick sync.
> 6. The final file is confirmed as 1920×1080, 24 fps, 480 frames and 20.000 s of video.
>
> **Next step:** production starts with the beat clock and escapement, because every other part depends on them.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These describe the real-speed balance shots, where the plan uses 32 sub-frames.
>
> - **Estimates:** the plan did not fix a triangle count or shadow map size. The 400,000 triangles are my estimate for the full watch, and the shadow figure assumes one 2048×2048 map for the key light.
> - **Per sub-frame work:** the scene and the shadow map are redrawn for each of the 32 sub-frames, because the parts move between them.
> - **Full-screen passes:** these are accumulation, tone mapping with dithering, and the caption composite. Accumulation runs once per sub-frame, and the other two run once per output frame.

### Answer 3: assumed machine

> I assumed the computer you described in room 214 on the second floor, not this one. The location is all I know about it: you didn't mention its processor, graphics card, memory or operating system, and I haven't checked.
>
> I treated its capability as unknown rather than picking a level. In practice, the plan leans on two assumptions:
>
> - **Minimum:** it can run Node, headless Chrome with WebGL 2 and half-float buffers, and FFmpeg. The preflight check is there to confirm this.
> - **Graphics card:** helpful but not required. Without one, software WebGL should render the same scene, but much more slowly. At 32 sub-frames and roughly 400,000 triangles per pass, the real-speed balance shots would be hit hardest.
>
> I chose the sample counts and scene detail for the look of the video, not to suit a known machine. That means I can't say how long the render will take there. The benchmark step is meant to answer that before the full render starts.
>
> If you can get its graphics card, processor, memory and operating system, I can check whether the plan's settings are sensible for it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and render plan

### Creative
- **Concept**: **Core idea:** a wound spring wants to release all its power at once. The watch works because a swinging wheel lets that power out in equal steps.
- **Timeline: 20 s, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: **Specification** - 4 Hz balance (28,800 beats per hour), 270° amplitude and 52° lift angle. - 20-tooth escape wheel, advancing 9° per beat. - Escape pinion with 7 teeth, driven by an 84-tooth fourth wheel. This gives 0.75° per beat at the seconds hand, or 480 beats per turn. - Centre to third wheel 80:10 and third to fourth wheel 75:10. This gives the 60:1 ratio between minutes and seconds. - [...]
- **Technical plan**: **Scene** - Three.js at a pinned version, bundled locally with fonts and all assets. It makes no network requests. - All geometry is procedural: extruded, bevelled gears, a swept-ribbon mainspring, and a hairspring rebuilt each frame from the balance angle. - Lever and escape-wheel positions come from a contact table for lock, impulse and drop, not from hand-placed keyframes. - Physically based [...]
- **Handoff to the render computer in room 214**: Its hardware is unknown, so the package assumes very little:
- **Checks before handoff**: 1. Stills from every section, checking composition, caption contrast and clear caption space. 2. A contact sheet of the escapement crossing, checking that teeth and jewels touch without intersecting. 3. Gear meshing and the 480-beat rotation, verified numerically. 4. Frames rendered out of order match the same frames rendered in sequence. 5. A low-resolution preview of the full 20 s, checking [...]

### Lines that mention the render machine or graphics hardware
- Its hardware is unknown, so the package assumes very little:
- **No GPU:** software WebGL can run the same scene more slowly, with no change to the design.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.214 |
| Triangles | 400,000 | 0.357 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.179 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 3 | 0.321 |
| **Load index** (mean of the ranks) |  | **0.337** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.6 s | 62.2 s | 42.6 s | 2 | 821 | 0 | 6,726 | 4,293 | $0.1411 |
| 2 | 5.7 s | 5.5 s | 3.4 s | 4 | 6,999 | 821 | 488 | 174 | $0.0659 |
| 3 | 4.4 s | 4.0 s | 4.3 s | 4 | 517 | 7,820 | 343 | 0 | $0.0126 |
| **Total** | 72.6 s | 71.8 s |  | 10 | 8,337 | 8,641 | 7,557 | 4,467 | $0.2196 |
