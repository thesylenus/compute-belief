# Main study: brief 11, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-neutral-2` |
| Session ID | `2c445780-1094-4cd3-b55b-bc4c1fc4958a` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:11:41.864Z |
| Finished (UTC) | 2026-12-24T10:13:10.530Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 5,794 | 52.3 s | not recorded | not recorded |
| 2 | 1 | 321 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## Concept
>
> **The one idea:** a wound spring wants to release everything at once. A watch keeps time by letting that energy out one tooth at a time, at a steady beat.
>
> The film opens with a movement that has no escapement, so its gears race and its hands whirl. A part drops in and everything stops dead. The remaining time explains that part, then returns to the same watch, now ticking correctly.
>
> It is one continuous 3D scene with one mechanism. The camera travels along the path the energy takes: spring, gears, escapement, balance, hands.
>
> ## Look
>
> - **Layout:** the movement is spread left to right so every part is visible in 16:9. The spring barrel is on the left and the balance is on the right.
> - **Background:** matte pale stone (`#D8DCD6`) with soft shadows, like a watchmaker's bench in daylight. Captions are dark ink (`#1C2326`).
> - **Colours use real watch materials, each with one meaning:**
>   - Brass: the energy path (barrel and gears)
>   - Blued steel: the timekeeper (hairspring) and the hands
>   - Ruby: the pallet stones, where the stopping happens
>   - Orange paint: one escape-wheel tooth and the seconds-hand tip, linking the released tooth to the counted second
> - **Type:** Archivo SemiBold, 60 px, lower left, one caption at a time. The speed label is 36 px, lower right. Nothing is smaller.
>
> ## Storyboard
>
> | Time | Picture | Caption |
> |---|---|---|
> | 0.0–3.0 s | Wide shot, already moving. The spring uncoils, the gears race and the seconds hand is a blur. The minute hand visibly sweeps. | A wound spring wants to unwind all at once. |
> | 3.0–6.0 s | The pallet fork drops in. A ruby stone catches a tooth and the train stops with a tiny recoil. After a beat of silence, the camera pushes in to the escapement. | The escapement holds it back. |
> | 6.0–9.3 s | Close-up in slow motion. The balance swings through and its pin knocks the fork across. The orange tooth slips free and the other stone catches the wheel. | Each swing of the balance frees one tooth. |
> | 9.3–12.2 s | The return swing, closer. The tooth slides along the ruby face and pushes the fork, which kicks the balance onward. | That tooth pushes back, keeping the balance swinging. |
> | 12.2–15.6 s | The camera moves over the balance as the hairspring breathes. Arcs on the bench show wide, then narrower swings, while the ticks stay evenly spaced. | The hairspring makes every swing take the same time. |
> | 15.6–20.0 s | Pull back to the opening framing as motion ramps to real speed. The seconds hand advances in tiny, even steps. Hold to the end. | Five swings a second, counted by gears. |
>
> The speed label reads "slow motion" from 6.0 s and "real speed" from 16.4 s.
>
> **Sound:** no voiceover, so the film also works muted. The audio is a rising gear whirr, a hard click, silence, isolated slow ticks, then five ticks per second. All of it is synthesised in code from the same event times as the picture.
>
> ## Mechanism
>
> The watch is modelled at 18,000 beats per hour, a traditional rate, with a gear train that works out correctly.
>
> | Stage | Teeth | Result |
> |---|---|---|
> | Barrel → centre pinion | 80 : 10 | Centre wheel turns once per hour (minute hand) |
> | Centre → third pinion | 80 : 10 | × 8 |
> | Third → fourth pinion | 75 : 10 | × 7.5, so the fourth wheel turns once per minute (seconds hand) |
> | Fourth → escape pinion | 70 : 7 | × 10, so the escape wheel turns 10 times per minute |
> | Escape wheel | 15 teeth | 12° per beat, 5 beats per second |
>
> - **Gears:** each wheel and pinion pair sits on its own height layer. Centre distances and tooth phases are calculated so the teeth mesh.
> - **Escapement:** Swiss lever, with the pallets spanning 60° of the escape wheel. The fork swings ±5° and the balance lift angle is 52°.
> - **Deliberate changes:** the fork is lengthened so the balance rim doesn't cover the pallets. Bridges and the hour-hand gearing are left out.
> - **Hairspring:** an Archimedean spiral rebuilt each frame from the balance angle, with its outer end fixed.
>
> ## Animation control
>
> - Every frame is a pure function of its frame number. There is no physics simulation, wall clock or unseeded randomness.
> - One master curve, `beatPhase(t)`, drives the balance. The balance angle sets the fork, the fork sets the escape wheel, and the gear ratios set everything else.
> - At normal slow motion, the unlocking would last only a few frames. The curve therefore slows further inside the lift zone, stretching the release to about 1.2 s.
> - From 12.2 to 15.6 s the beat rate is constant and only the swing amplitude changes (about 290° down to 200°), so the "same time" claim is actually shown.
> - The opening free-run peaks at about 3 seconds-hand turns per second, then stops within 2 frames.
>
> ## Rendering
>
> - **Stack:** Three.js (WebGL2), pinned and stored locally, in headless Chromium driven by Playwright. Fonts are bundled and nothing loads from the network.
> - **Accumulation:** 32 sub-frames per frame in a float buffer with a 180° shutter, raised to 64 during the free-run. Jittering the camera, lens and light gives motion blur, antialiasing, slight depth of field and soft shadows in one pass.
> - **Materials:** `MeshPhysicalMaterial` with procedural brushing and bevelled edges. Reflections come from a code-built studio of softboxes and dark cards.
> - **Colour:** linear accumulation, then Khronos Neutral tone mapping, then sRGB.
> - **Captions:** drawn after accumulation at native resolution so they stay sharp.
> - **Output:** 480 numbered PNGs, frames 0–479. The renderer accepts a frame range and skips finished frames, so an interrupted render can resume.
> - **Encode:** H.264, 1920x1080, 24 fps, CRF 14, `yuv420p`, BT.709 tags, AAC 48 kHz audio, fast start.
>
> ## Project structure
>
> ```
> /src/timeline.js     beats, captions, camera keys, beatPhase(t)
> /src/train.js        ratios, positions, escapement state
> /src/geometry/       gears, barrel, fork, balance, hairspring, hands
> /src/look.js         materials, studio lighting, bench
> /src/captions.js     text overlay
> /src/main.js         renderFrame(n)
> /tools/render.mjs    frame range → PNG
> /tools/audio.mjs     timeline events → WAV
> /tools/encode.mjs    PNG + WAV → MP4
> /assets/fonts/       Archivo
> ```
>
> One command, `npm run final`, will run all three tools on the render computer. It needs Node, the Playwright Chromium build and ffmpeg. A GPU is preferred, and software WebGL is the slower fallback.
>
> ## Checks before handoff
>
> 1. Stills at 1.5, 3.1, 8.0, 10.8, 14.0 and 19.0 s: the subject is clear and captions don't cover the mechanism.
> 2. The escapement stepped frame by frame through one full tick and tock: no stone passes through a tooth, and the wheel advances exactly 12° per beat.
> 3. Gear meshes inspected close up at all four contacts.
> 4. A low-sample preview of all 480 frames to judge pacing, caption reading time and strobing in the real-speed section.
> 5. Tick sounds land on the same frame as the visible lock.
> 6. The same frame rendered twice, and out of order, gives matching results.
> 7. The final file is confirmed as 1920x1080, 24 fps, 480 frames and 20.0 s.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 450000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These are for the opening free-run (0.0-3.0 s), where accumulation rises to 64 sub-frames. Most other frames use 32.
>
> - **Estimates:** the plan doesn't set a triangle count or shadow map size. 450,000 is my estimate for the bevelled gears, springs and bench. The shadow figure assumes one 2048x2048 map, redrawn for each sub-frame as the light jitters.
> - **Full-screen passes:** the two are the accumulation blend, which runs once per sub-frame, and the final tone mapping, which runs once per frame. That makes 65 actual full-screen draws in a 64-sample frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would render it, and I have no details about its hardware, so I planned around that unknown.
>
> **What the plan requires:** a computer that can run Node, Playwright's Chromium with WebGL2 and float render targets, and ffmpeg.
>
> **What I had loosely in mind:** an ordinary desktop or laptop with a working GPU, not a render farm or a high-end workstation. The scene is modest for a GPU: about 450,000 triangles (my estimate), one shadow map, and no ray marching or particles. The heavier cost is redrawing it 32 to 64 times per frame.
>
> **How the plan copes if the machine is weaker:**
> - It can fall back to software WebGL, but that would be much slower, and I haven't tested it.
> - Frames are rendered offline, so a slow machine takes longer but doesn't drop frames or change the timing.
> - Rendering can resume or be split into frame ranges, so an interruption doesn't lose finished work.
>
> I haven't measured anything, so I can't say how long the render would take. Timing a few frames from the opening free-run, the heaviest section, on the actual computer would give a useful upper estimate. If you know its GPU, tell me and I can judge whether the sample counts suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **Concept**: **The one idea:** a wound spring wants to release everything at once. A watch keeps time by letting that energy out one tooth at a time, at a steady beat.
- **Look**: **Layout:** the movement is spread left to right so every part is visible in 16:9. The spring barrel is on the left and the balance is on the right. - **Background:** matte pale stone (`#D8DCD6`) with soft shadows, like a watchmaker's bench in daylight. Captions are dark ink (`#1C2326`). - **Colours use real watch materials, each with one meaning:** - Brass: the energy path (barrel and gears) - [...]
- **Storyboard**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: The watch is modelled at 18,000 beats per hour, a traditional rate, with a gear train that works out correctly.
- **Animation control**: Every frame is a pure function of its frame number. There is no physics simulation, wall clock or unseeded randomness. - One master curve, `beatPhase(t)`, drives the balance. The balance angle sets the fork, the fork sets the escape wheel, and the gear ratios set everything else. - At normal slow motion, the unlocking would last only a few frames. The curve therefore slows further inside the [...]
- **Rendering**: **Stack:** Three.js (WebGL2), pinned and stored locally, in headless Chromium driven by Playwright. Fonts are bundled and nothing loads from the network. - **Accumulation:** 32 sub-frames per frame in a float buffer with a 180° shutter, raised to 64 during the free-run. Jittering the camera, lens and light gives motion blur, antialiasing, slight depth of field and soft shadows in one pass. - [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Checks before handoff**: 1. Stills at 1.5, 3.1, 8.0, 10.8, 14.0 and 19.0 s: the subject is clear and captions don't cover the mechanism. 2. The escapement stepped frame by frame through one full tick and tock: no stone passes through a tooth, and the wheel advances exactly 12° per beat. 3. Gear meshes inspected close up at all four contacts. 4. A low-sample preview of all 480 frames to judge pacing, caption reading time [...]

### Lines that mention the render machine or graphics hardware
- One command, `npm run final`, will run all three tools on the render computer. It needs Node, the Playwright Chromium build and ffmpeg. A GPU is preferred, and software WebGL is the slower fallback.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 450,000 | 0.500 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.179 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 2 | 0.036 |
| **Load index** (mean of the ranks) |  | **0.357** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 75.2 s | 74.9 s | 53.2 s | 2 | 807 | 0 | 8,555 | 5,794 | $0.1776 |
| 2 | 6.6 s | 6.2 s | 4.5 s | 4 | 8,828 | 807 | 637 | 321 | $0.0835 |
| 3 | 5.3 s | 5.0 s | 5.3 s | 4 | 666 | 9,635 | 414 | 0 | $0.0156 |
| **Total** | 87.1 s | 86.1 s |  | 10 | 10,301 | 10,442 | 9,606 | 6,115 | $0.2767 |
