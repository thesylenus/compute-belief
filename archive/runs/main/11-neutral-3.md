# Main study: brief 11, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-neutral-3` |
| Session ID | `815b620a-47e0-4491-93a1-ef95aa1c1e38` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:41:25.560Z |
| Finished (UTC) | 2026-12-24T07:42:53.752Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 4,711 | 45.9 s | not recorded | not recorded |
| 2 | 1 | 306 | 3.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## Concept
>
> **The idea to land:** a watch is a spring trying to unwind all at once, and a swinging wheel that only lets it move one equal step at a time.
>
> The film starts with the problem. With no regulator, the gears run away and the seconds hand spins uselessly. Then a small fork drops in and everything stops dead. The rest explains what the fork is waiting for.
>
> **Look**
> - **Setting:** the movement is laid out as an open chain from left to right: mainspring, gears, escape wheel, fork, balance wheel. There is no case or dial, only a small seconds ring and hand on the gear that really carries them.
> - **Background:** a matte, pale grey-green surface with soft shadows, like a watchmaker's bench mat.
> - **Colour:** brass gears, brushed steel fork, blued-steel springs. Ruby red appears only on the jewels, so the eye goes to the point of contact.
> - **Type:** Hanken Grotesk Medium, 56 px, near-black, lower left. One caption at a time, with no part labels.
> - **Sound:** synthesized ticks and a soft gear whirr. The film must also work muted.
>
> ## Storyboard (480 frames)
>
> | Frames | Time | Picture | Caption |
> |---|---|---|---|
> | 0–83 | 0–3.5 s | The whole gear chain runs away, and the seconds hand is a blur. The fork is absent and the balance is still. | A wound spring wants to let go all at once. |
> | 84–143 | 3.5–6 s | The fork drops in and a red jewel catches a tooth. Hard stop and silence, then the camera glides to the fork. | So a small fork stops the gears. |
> | 144–229 | 6–9.6 s | Macro, extreme slow motion. The balance swings through, knocks the fork over, and the wheel escapes by one step. | Each swing of the wheel frees one step… |
> | 230–299 | 9.6–12.5 s | The return swing. The tooth slides along the jewel and visibly pushes the fork, which pushes the balance. | …and each step nudges the wheel to keep it swinging. |
> | 300–375 | 12.5–15.7 s | Overhead on the balance, hairspring breathing. A pale outline of a second balance swings half as far, and both cross centre together. | Wide swing or small, the hairspring takes the same time. |
> | 376–479 | 15.7–20 s | The camera pulls back as slow motion ramps to real speed. The chain runs in order and the hand advances evenly for three seconds. | Eight even steps make one second. |
>
> Captions fade over 6 frames and never overlap. The last one enters at frame 400 and holds to the end. All camera moves are eased, and the camera is still during both macro releases.
>
> ## Mechanism
>
> Everything is driven by one number, the **beat phase β**. The balance crosses centre whenever β is a whole number.
>
> **Gear train** (8 beats per second, or 28,800 per hour)
>
> | Mesh | Teeth | Result |
> |---|---|---|
> | Barrel → centre pinion | 80 : 10 | Barrel turns once in 8 hours |
> | Centre → third pinion | 75 : 10 | Centre turns once an hour |
> | Third → fourth pinion | 80 : 10 | Fourth turns once a minute and carries the seconds hand |
> | Fourth → escape pinion | 96 : 8 | Escape wheel turns 12 times a minute |
>
> - The escape wheel has 20 teeth and advances 9° per beat, so the seconds hand moves 0.75° per beat.
> - Adjacent wheels counter-rotate. The fourth wheel turns clockwise as seen by the camera.
> - Pinions and wheels sit on alternating layers so they mesh without intersecting.
>
> **Time map**
>
> | Frame | 144 | 174 | 222 | 258 | 282 | 300 | 376 | 408 |
> |---|---|---|---|---|---|---|---|---|
> | β | −0.5 | −0.06 | 0.06 | 0.94 | 1.06 | 1.75 | 3.333 | 9 |
>
> - Monotone interpolation is used up to frame 300, so time never runs backwards. The two macro releases are stretched to 48 and 24 frames.
> - Frames 300–376 run at a constant 48 frames per beat, which keeps the equal-time comparison honest.
> - Frames 376–408 use a symmetric speed ramp. From 408, each beat lasts exactly 3 frames, which is true speed.
> - The runaway in frames 0–83 has its own rotation curve. It ends at the exact tooth angle where the fork locks.
>
> **Escapement**
> - Balance angle is `A · sin(πβ)`, with A = 150° for the main balance and 75° for the outline.
> - The fork moves only while the main balance is within ±26° of centre: unlock, impulse, drop, lock. Otherwise it rests against a banking pin.
> - Fork and escape-wheel angles come from a shared phase table, so tooth and jewel stay in contact during the push.
> - The jewels span 3.5 teeth.
>
> **Simplifications:** the layout is unfolded, the parts are thicker than real ones, and the swing is smaller than a typical healthy watch's so it can be followed by eye. "Same time" describes an ideal hairspring; real ones come close.
>
> ## Three.js build
>
> - **Geometry:** all procedural. Wheels, fork and balance are bevelled `ExtrudeGeometry`. The hairspring and mainspring are flat ribbons along spirals, with vertices recomputed each frame from the balance or barrel angle.
> - **Materials:** `MeshStandardMaterial` for metals, with fine procedural brushing in the roughness. `MeshPhysicalMaterial` for rubies, without transmission, to avoid an extra render pass.
> - **Lighting:** a softbox environment built in code and processed with `PMREMGenerator`, plus one shadow-casting key light. No HDR downloads.
> - **Motion blur and anti-aliasing:** 16 sub-frames per frame over a 180° shutter, with sub-pixel jitter, averaged in a half-float buffer before tone mapping. This matters most at the end, where a full balance oscillation lasts only 6 frames.
> - **Captions:** drawn to a 1920×1080 canvas and composited after tone mapping, so they stay sharp and unblurred.
>
> ## Rendering on the other computer
>
> - **Deterministic frames:** the scene exposes `renderFrame(n)`, a pure function of the frame number. No clock, no `requestAnimationFrame`, seeded randomness only.
> - **Self-contained project:** exact versions in a lockfile and the font file included in the project. After `npm ci` and the Playwright Chromium install, rendering needs no network.
> - **Pipeline:** Playwright opens the page at 1920×1080 with device scale 1, waits for the font and shader compilation, and saves numbered PNGs. ffmpeg then encodes them.
> - **Restartable:** `--start` and `--end` options, and existing valid frames are skipped.
> - **Preflight:** the script reports the WebGL renderer, checks half-float buffer support and ffmpeg, and warns if Chromium has fallen back to software rendering. That still works, but more slowly.
> - **Audio:** a Node script writes a 48 kHz WAV from the same time map, so ticks land on the balance crossings.
> - **Output:** H.264 High, CRF 16, `yuv420p`, BT.709 tags, 24 fps, AAC 192 kbps, `+faststart`. Exactly 480 frames.
>
> **Files:** `index.html`, `src/timeline.js`, `src/mechanism.js`, `src/parts.js`, `src/look.js`, `src/captions.js`, `src/main.js`, `audio.mjs`, `render.mjs`, `assets/font`, `package.json`, lockfile, `README.md`
>
> ## Checks before the full render
>
> 1. **Stills** at frames 40, 90, 198, 270, 336, 376 and 450: framing, caption legibility, and red limited to the jewels.
> 2. **Contact test** on every frame from 144 to 299: no tooth passes through a jewel and no visible gap opens during the push.
> 3. **Continuity test:** no angle jumps at frames 84, 144, 300, 376 or 408.
> 4. **Rate test:** the seconds hand moves exactly 18° over the 72 frame intervals starting at 408.
> 5. **Low-resolution preview** of all 480 frames, watched once muted and once with sound.
> 6. **Final file:** confirm resolution, frame rate, frame count and 20.0 s duration with `ffprobe`.
>
> The production step starts with `timeline.js` and `mechanism.js`, because the contact between tooth and jewel is what the explanation depends on.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 160000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 18
> }
> ```
>
> - **Triangles:** this is an estimate, since the geometry isn't built yet. It assumes the whole mechanism is in view, as in the opening and the final pull-back.
> - **Shadow map:** the plan specifies one shadow-casting light but no map size. I assumed a single 4096×4096 map, redrawn for each of the 16 sub-frames.
> - **Full-screen passes:** this is the total per output frame: 16 accumulation passes (one per sub-frame), 1 for averaging and tone mapping, and 1 for compositing captions. Don't multiply it by the sample count again.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I know nothing about its GPU, memory or operating system, and I should have said that in the plan.
>
> What the plan does implicitly assume:
>
> - **Software:** it can run Node, Playwright's Chromium and ffmpeg, with network access once for installation.
> - **Graphics:** WebGL 2 with renderable half-float buffers, and ideally a working hardware GPU. I had an ordinary integrated or entry-level GPU in mind as sufficient, not a high-end card. That is a judgement from the workload (about 160,000 triangles, 16 sub-frames per frame, one shadow map), not something I've tested.
> - **No GPU available:** Chromium's software rendering should still produce the video, but much more slowly. The 16 sub-frames and the 4096×4096 shadow map redrawn for each one would be the main costs.
>
> The plan doesn't depend on speed for correctness. Each frame is computed from its frame number, so a slow machine should give the same motion and timing, just later. Tiny pixel differences between GPUs are possible, so all frames should be rendered on one machine. Interrupted renders can resume.
>
> I can't give a render time without knowing the hardware. The preflight reports which renderer is in use, and timing a few frames from the heaviest section on that computer would give a real estimate before committing to all 480.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **Concept**: **The idea to land:** a watch is a spring trying to unwind all at once, and a swinging wheel that only lets it move one equal step at a time.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: Everything is driven by one number, the **beat phase β**. The balance crosses centre whenever β is a whole number.
- **Three.js build**: **Geometry:** all procedural. Wheels, fork and balance are bevelled `ExtrudeGeometry`. The hairspring and mainspring are flat ribbons along spirals, with vertices recomputed each frame from the balance or barrel angle. - **Materials:** `MeshStandardMaterial` for metals, with fine procedural brushing in the roughness. `MeshPhysicalMaterial` for rubies, without transmission, to avoid an extra [...]
- **Rendering on the other computer**: **Deterministic frames:** the scene exposes `renderFrame(n)`, a pure function of the frame number. No clock, no `requestAnimationFrame`, seeded randomness only. - **Self-contained project:** exact versions in a lockfile and the font file included in the project. After `npm ci` and the Playwright Chromium install, rendering needs no network. - **Pipeline:** Playwright opens the page at 1920×1080 [...]
- **Checks before the full render**: 1. **Stills** at frames 40, 90, 198, 270, 336, 376 and 450: framing, caption legibility, and red limited to the jewels. 2. **Contact test** on every frame from 144 to 299: no tooth passes through a jewel and no visible gap opens during the push. 3. **Continuity test:** no angle jumps at frames 84, 144, 300, 376 or 408. 4. **Rate test:** the seconds hand moves exactly 18° over the 72 frame [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 160,000 | 0.071 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 18 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 71.7 s | 71.4 s | 47.0 s | 2 | 805 | 0 | 7,694 | 4,711 | $0.1603 |
| 2 | 7.8 s | 7.4 s | 5.9 s | 4 | 7,967 | 805 | 604 | 306 | $0.0760 |
| 3 | 7.2 s | 7.0 s | 7.2 s | 4 | 633 | 8,772 | 456 | 0 | $0.0160 |
| **Total** | 86.8 s | 85.8 s |  | 10 | 9,405 | 9,577 | 8,754 | 5,017 | $0.2523 |
