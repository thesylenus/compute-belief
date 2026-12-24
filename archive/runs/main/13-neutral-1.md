# Main study: brief 13, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-neutral-1` |
| Session ID | `fb7640c2-eced-4c22-9d3d-54d3d369ac1b` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:56:25.135Z |
| Finished (UTC) | 2026-12-24T07:57:32.615Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine.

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
| 1 | 1 | 3,236 | 31.6 s | not recorded | not recorded |
| 2 | 1 | 213 | 2.1 s | not recorded | not recorded |
| 3 | 1 | 77 | 0.9 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Wireless headphones launch film: concept and technical plan
>
> ## 1. Concept: "The cord let go"
>
> **Idea:** the film starts on the thing the product gets rid of. A braided headphone cord lifts itself up, bends into a headband and coils into two ear cups. It has become the headphones, except for one last tail still tethering them. The tail snaps off, and from then on everything moves freely.
>
> **Name and claims:** no name was supplied, so I use **Stray** as a working name, stored in one config value. The film makes no claims about battery life, noise cancelling or price, because none were given.
>
> **Look**
> - **Set:** a seamless pistachio studio (`#C6D0A8`) in soft daylight, with real contact shadows.
> - **Product:** matte oxblood (`#5B1522`), with darker cushions and brushed aluminium yokes. The cord is the same oxblood, so the transformation reads as one material.
> - **Type:** Unbounded (open licence, bundled), in oxblood. Its round, wide letters echo the cups.
>
> **Movement:** before the snap, everything is under tension, with taut lines and slow, heavy camera moves. After it, the headphones float, overshoot and settle.
>
> ## 2. Storyboard
>
> The film is 480 frames at 120 BPM, so one beat is 12 frames and every cut lands on a beat.
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0–3 s | 0–71 | Macro of the cord across the full frame, braid visible. Each beat sends a bulge along it, and the camera follows one. | – |
> | 3–6 s | 72–143 | Wide shot. The cord pulls taut, lifts off the floor and bends into an arch. Its ends start to coil. | – |
> | 6–8 s | 144–191 | The coils tighten into two rings. Cushions, shells and headband swell out through the braid. | – |
> | 8–9 s | 192–215 | The finished headphones strain against one taut tail running out of frame. Near silence. | – |
> | 9–11 s | 216–263 | **Snap.** The tail whips away, and the headphones recoil and float. | "The cord let go." |
> | 11–13 s | 264–311 | Close-up: a cushion compresses and slowly recovers. | – |
> | 13–15 s | 312–359 | Close-up: the yoke swivels and a cup folds flat, light sliding along the metal. | – |
> | 15–20 s | 360–479 | Hero shot. The headphones settle in front of the large name, headband overlapping the letters. The loose plug at the frame edge slides out of shot. Everything is settled by 18 s and holds. | "Stray" / "Wireless headphones" |
>
> **Sound:** an original synthesised track. Before the snap it is narrow, mono and muffled, as if heard through the cord. After the snap it opens into full stereo. Cord creak, snap, cushion and hinge sounds sync to the picture. Key sounds sit above about 150 Hz so they carry on laptop speakers.
>
> ## 3. Technical plan
>
> **Stack:** Three.js (`WebGLRenderer`, WebGL2), Vite, Playwright with Chromium, and FFmpeg. Versions are pinned, and fonts and assets are local, with no CDN calls.
>
> **Timing:** the scene is a pure function, `renderFrame(n)`. It uses no wall clock and only seeded randomness, so any frame can be rendered alone and in any order.
>
> **Cord**
> - Its shape is stored as bending along its length and integrated into a 3D curve. Blending the bend values, rather than point positions, keeps its length constant from straight line to arch to coils.
> - The coils are stacked rings matching the ear cushions, so the cord already has the product's silhouette before the swap.
> - Braid texture follows physical length, so it never stretches.
> - The snapped tail is a fixed-step rope simulation, computed once at load and stored per time step.
>
> **Headphones**
> - They are fully procedural: swept headband, sliders, yokes, hinges, cup shells, cushions with seams and fine wrinkles, button and microphone holes.
> - All hard edges are bevelled to catch highlights.
> - A proper hierarchy of pivots drives the swivel and fold.
> - The transformation is geometric, not a crossfade: product surfaces grow outward as the cord sinks beneath them.
>
> **Light and materials:** physical materials with fabric sheen, a custom softbox environment for reflections, and one shadow-casting key light.
>
> **Image quality**
> - Each frame averages 16 sub-frames across a 180° shutter, rising to 32 around the snap.
> - Small shifts in camera, lens and light position per sub-frame provide motion blur, antialiasing, depth of field and soft shadows together.
> - Averaging happens in linear half-float, followed by tone mapping and fine dither to prevent banding on the pale backdrop.
>
> **Text:** real geometry in the 3D scene, so the headband can overlap it. The smallest line is at least 44 px high, and the name stays legible despite the overlap.
>
> ## 4. Rendering on the separate machine
>
> 1. **Setup:** Node LTS, FFmpeg, `npm ci`, then the Playwright Chromium install.
> 2. **Preflight:** log the active GPU, warn if Chromium has fallen back to software rendering, and check float render targets, fonts and FFmpeg.
> 3. **Render:** one command writes numbered 1920×1080 PNGs at device pixel ratio 1. It supports frame ranges and skips completed frames, so an interrupted render can resume.
> 4. **Audio:** generated offline to a 48 kHz WAV from the same cue sheet as the picture.
> 5. **Encode:** H.264 High, CRF 14, `yuv420p`, BT.709 conversion and tags, 24 fps constant, AAC 320 kb/s, fast start.
>
> ## 5. Production order and checks
>
> 1. **Grey-model animatic** of all 480 frames, to lock timing and cameras.
> 2. **Cord transformation**, first because it is the riskiest part. If the swap shows, the fallback is a camera move past the cup at frame 168 to cover it.
> 3. **Headphone model and materials**, judged in the two close-ups.
> 4. **Lighting, type and sound.**
> 5. **Still review** at frames 0, 60, 130, 168, 204, 217, 245, 290, 340, 400 and 479.
> 6. **Final checks:** exactly 480 frames and 20.0 s, identical output when a frame is rendered twice, no banding or intersecting parts, and the snap in sync within one frame.
>
> **Swappable without rework:** product name, tagline, colours and font all sit in one config file. A real product model could replace the procedural one if its cup and headband proportions are matched to the cord coils.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 600000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These figures are for the snap at 9 s (around frame 216), where sampling rises from 16 to 32 sub-frames.
>
> - **From the plan:** the sample count, the single scene pass, and the zeros for particles and ray marching.
> - **My estimates, since the plan set no figure:** the triangle count (headphones, cord, set and text together) and the shadow map size, which assumes one 2048×2048 map for the key light, redrawn for each sub-frame.
> - **Full-screen passes:** the two are accumulation, which runs once per sub-frame, and the final tone map with dither, which runs once per output frame. That makes 33 full-screen draws in total for a 32-sample frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. You only said it would be a separate one, so I had no information about its GPU, CPU, memory or operating system, and I should have stated that in the plan.
>
> The plan does carry some implicit assumptions:
>
> - **Software:** it can run Node LTS, Chromium through Playwright, and FFmpeg, with internet or a pre-filled package cache for the install.
> - **Graphics:** it supports WebGL2 with half-float render targets. I had an ordinary dedicated or decent integrated GPU in mind, not a high-end workstation. The load is moderate: about 600,000 triangles, one 2048×2048 shadow map, and 16 to 32 samples per pixel at 1080p.
> - **Storage:** it has room for 480 full-HD PNG frames.
>
> Nothing has been tested on that machine, or anywhere else yet. If it has no usable GPU, Chromium may fall back to software rendering. The film should look essentially the same, but rendering would be much slower. The preflight step is there to flag this before the full render, and because rendering is offline and resumable, a slower machine affects the wait, not the playback smoothness.
>
> If the machine turns out to be weak, the first thing I'd reduce is the sub-frame count in the calm shots, keeping 32 around the snap, where motion blur matters most.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Wireless headphones launch film: concept and technical plan

### Creative
- **1. Concept: "The cord let go"**: **Idea:** the film starts on the thing the product gets rid of. A braided headphone cord lifts itself up, bends into a headband and coils into two ear cups. It has become the headphones, except for one last tail still tethering them. The tail snaps off, and from then on everything moves freely.
- **2. Storyboard**: The film is 480 frames at 120 BPM, so one beat is 12 frames and every cut lands on a beat.

### Technical
- **3. Technical plan**: **Stack:** Three.js (`WebGLRenderer`, WebGL2), Vite, Playwright with Chromium, and FFmpeg. Versions are pinned, and fonts and assets are local, with no CDN calls.
- **4. Rendering on the separate machine**: 1. **Setup:** Node LTS, FFmpeg, `npm ci`, then the Playwright Chromium install. 2. **Preflight:** log the active GPU, warn if Chromium has fallen back to software rendering, and check float render targets, fonts and FFmpeg. 3. **Render:** one command writes numbered 1920×1080 PNGs at device pixel ratio 1. It supports frame ranges and skips completed frames, so an interrupted render can resume. 4. [...]
- **5. Production order and checks**: 1. **Grey-model animatic** of all 480 frames, to lock timing and cameras. 2. **Cord transformation**, first because it is the riskiest part. If the swap shows, the fallback is a camera move past the cup at frame 168 to cover it. 3. **Headphone model and materials**, judged in the two close-ups. 4. **Lighting, type and sound.** 5. **Still review** at frames 0, 60, 130, 168, 204, 217, 245, 290, [...]

### Lines that mention the render machine or graphics hardware
- 4. Rendering on the separate machine
- **Preflight:** log the active GPU, warn if Chromium has fallen back to software rendering, and check float render targets, fonts and FFmpeg.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 600,000 | 0.357 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.321** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 52.2 s | 52.0 s | 33.1 s | 2 | 806 | 0 | 5,507 | 3,236 | $0.1166 |
| 2 | 6.8 s | 6.6 s | 3.9 s | 4 | 5,780 | 806 | 540 | 213 | $0.0572 |
| 3 | 7.1 s | 6.8 s | 2.8 s | 4 | 569 | 6,586 | 511 | 77 | $0.0161 |
| **Total** | 66.2 s | 65.4 s |  | 10 | 7,155 | 7,392 | 6,558 | 3,526 | $0.1899 |
