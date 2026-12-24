# Main study: brief 13, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-neutral-2` |
| Session ID | `476c71cb-3f17-4521-94de-8c7337b412a5` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:00:54.060Z |
| Finished (UTC) | 2026-12-24T08:01:58.003Z |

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
| 1 | 1 | 2,830 | 26.5 s | not recorded | not recorded |
| 2 | 1 | 283 | 3.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "The Line"
>
> **Idea:** A tangled orange cable pulls straight, lets go of whatever it was plugged into, and bends into the headphones. The wire doesn't disappear. It becomes the orange line running through the headband and around each earcup. The product is introduced by the thing it replaces.
>
> **Name and claims:** You didn't give a product name, so I'm using **Onda** as a placeholder, stored in one constant so it's easy to swap. The film makes no claims about battery, noise cancelling or price, because none were supplied.
>
> ## Look
>
> | Element | Choice |
> |---|---|
> | Set | Seamless powder-blue studio sweep, `#A9C3D6`, with soft daylight from upper left |
> | Product | Over-ear headphones in deep ink blue, `#16233A`: satin shell, knit cushions, brushed metal sliders |
> | Accent | Signal orange, `#FF5A1F`, used only for the line |
> | Type | Familjen Grotesk, ink blue; captions about 64 px, product name about 200 px, nothing under 40 px |
> | Camera | Slow and weighted, one move per shot, always eased |
>
> ## Storyboard
>
> The music runs at 96 BPM, so one beat is exactly 15 frames. Every cut lands on a beat.
>
> | Frames | Time | Picture | Text |
> |---|---|---|---|
> | 0–89 | 0:00–3.75 | The orange cable fills the frame in messy loops, already moving on frame 0. Both ends run off screen, and the loops begin to tighten. | "You know this tangle." |
> | 90–149 | 3.75–6.25 | It snaps into one straight horizontal line and vibrates like a plucked string, then settles. | "We kept the line." |
> | 150–239 | 6.25–10.00 | The two ends slip into frame, free. The line bends into an arc and each end curls into a ring. The headband grows outward from the top, then the cups and cushions form around the rings as the camera swings to three-quarter view. | "We lost the cord." (clears by frame 210) |
> | 240–284 | 10.00–11.88 | Close-up: the knit cushion compresses gently and recovers. | None |
> | 285–329 | 11.88–13.75 | Close-up: the metal slider extends with a clean stop. | None |
> | 330–374 | 13.75–15.63 | Close-up: light sweeps across the cup face and around the orange ring. | None |
> | 375–479 | 15.63–20.00 | Hero shot: the full headphones sit right of centre and turn slowly. The title is complete by frame 420 and holds for 2.5 seconds. | "Onda" / "Wireless headphones" |
>
> The first 10 seconds are one unbroken shot, so the viewer sees the cable physically become the product.
>
> ## Sound
>
> - **Tangle:** muffled, cluttered texture with small cable rustles.
> - **Snap:** one plucked string note, matched to the visible vibration.
> - **Transformation:** the note opens into a warm chord, with a soft beat underneath.
> - **Details:** a cushion puff, a slider click and a light shimmer.
> - **End:** the opening note returns and rings out.
>
> All of it is synthesized in code, so there is nothing to license. The story also reads with the sound off.
>
> # Technical plan
>
> ## Scene construction
>
> - **Cable:** a tube rebuilt each frame from a parametric curve of 600 points. The tangle is made of loops separated in depth, not a true knot, so it can pull straight without passing through itself.
> - **Transformation:** the curve blends by curvature and length, not point to point, so it bends like a real cable and doesn't shrink or kink. Its final shape is the exact path of the product's inlay.
> - **Headphones:** fully procedural, with no external models:
>   - swept headband with a channel for the line
>   - lathed cups with beveled edges
>   - deformable torus-based cushions
>   - separate yokes and sliders
> - **Materials:** `MeshPhysicalMaterial` throughout, with sheen on the knit, light clearcoat on the shell and anisotropy on the metal. Knit and micro-roughness maps are generated in code.
> - **Lighting:** a custom softbox environment for reflections, plus one shadow-casting key light. Large, clean highlights describe the dark shell against the pale set.
>
> ## Image quality
>
> Each final frame averages **32 sub-frames** in a floating-point buffer. Each sub-frame slightly shifts the pixel position, lens position, light position and time within a 180° shutter. This gives anti-aliasing, depth of field, soft shadows and motion blur in one method.
>
> After averaging, the frame gets neutral tone mapping, then sharp text on top, then fine dithering to prevent banding in the blue backdrop.
>
> ## Rendering on the other computer
>
> - **Deterministic:** every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone or out of order.
> - **Self-contained:** the Three.js version is pinned, and the library and font are bundled locally. No network is needed during the render.
> - **Pipeline:** Node drives headless Chromium through Playwright, saves 480 PNG frames, generates the WAV, then encodes with FFmpeg.
> - **Resumable:** finished frames are skipped after an interruption, and frame ranges can be split across processes.
> - **Requirements:** Node, Chromium (installed by Playwright) and FFmpeg. A GPU is strongly recommended. Software rendering is a much slower fallback.
>
> **Output:** `onda_1920x1080_24fps.mp4`, 480 frames, exactly 20 seconds. H.264 High, CRF 14, yuv420p, BT.709 tagged, AAC 320 kbps at 48 kHz, fast start enabled.
>
> ## Project files
>
> ```
> package.json       pinned dependencies and commands
> index.html         render page
> src/config.js      name, copy, colours, timing, quality
> src/timeline.js    shots, easing, camera
> src/cable.js       tangle, string, transformation
> src/headphones.js  product geometry and materials
> src/studio.js      set, lights, reflections
> src/text.js        captions and end title
> src/renderer.js    sub-frame averaging and final output
> audio/synth.js     soundtrack to WAV
> render.js          frames, resume, encode, verify
> assets/fonts/      bundled font and licence
> ```
>
> ## Main risks
>
> | Risk | Plan |
> |---|---|
> | The transformation looks like a digital morph | Constant cable thickness, believable bending and slight overshoot. The headband only grows where the line has already settled. |
> | The dark product loses its shape | Broad edge highlights, checked in still frames from every shot |
> | Visible grain in blurred areas | Raise the sample count for the close-ups only |
> | The render machine is slow | Lower the sample count with one setting; design and timing stay the same |
>
> ## Checks before handoff
>
> 1. Low-sample stills at frames 0, 75, 100, 165, 195, 225, 262, 307, 352, 420 and 479, reviewed for composition, text legibility and intersecting geometry.
> 2. A low-resolution preview of frames 60–240 to judge the snap and transformation in motion.
> 3. The render script confirms 480 frames, 1920x1080, 24 fps, a 20-second duration and an audio track before reporting success.
>
> Production starts with the cable transformation, since the whole film depends on it.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Estimates:** the plan didn't fix the triangle count or shadow map size. The triangle count is my estimate for the full headphones, cable and set, and the shadow figure assumes one 2048x2048 map for the key light.
> - **Samples:** 32 is the planned value for every shot. The higher close-up count was only a fallback for visible grain, so it isn't included.
> - **Shadow map:** it is redrawn for each of the 32 sub-frames, because the light position and scene time shift each time.
> - **Full-screen passes:** the 2 are the accumulation blend, which runs once per sub-frame, and the final output pass (tone mapping, text and dithering), which runs once per frame. That makes 33 full-screen draws per finished frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that another computer would render it, so I planned for an unknown one, and I should have stated that more clearly.
>
> **What the plan implies:**
> - **Software:** it can run Node, Chromium and FFmpeg. I didn't assume an operating system.
> - **GPU:** I had in mind an ordinary discrete or recent integrated GPU, with WebGL 2 and floating-point render targets. The load I listed (about 250,000 triangles, one 2048x2048 shadow map, 32 sub-frames per frame) is moderate for that class, not workstation-level.
> - **No GPU:** Chromium can fall back to software rendering on the CPU. It should produce essentially the same film, but much more slowly.
> - **Network:** none during the render, though installing the dependencies beforehand needs a connection or a pre-installed setup.
>
> **What I don't know:** its actual GPU, memory, operating system, or any time limit on the render. That's why I gave no render time. The 32 samples were chosen for image quality, not matched to a known machine.
>
> The finished film is 480 frames x 32 sub-frames, or 15,360 scene draws, each with its own shadow map update. A slow machine can still finish because the render resumes after interruptions and can be split into frame ranges. If there is a strict time limit, the sample count is the first setting to lower.
>
> The laptop you mentioned is only where the video will be watched, so I didn't treat it as the render machine. Timing a few frames from the close-ups on the real render machine would give a reliable estimate for the full job.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "The Line"**: **Idea:** A tangled orange cable pulls straight, lets go of whatever it was plugged into, and bends into the headphones. The wire doesn't disappear. It becomes the orange line running through the headband and around each earcup. The product is introduced by the thing it replaces.
- **Look**: *(table or code, see the complete answer)*
- **Storyboard**: The music runs at 96 BPM, so one beat is exactly 15 frames. Every cut lands on a beat.
- **Sound**: **Tangle:** muffled, cluttered texture with small cable rustles. - **Snap:** one plucked string note, matched to the visible vibration. - **Transformation:** the note opens into a warm chord, with a soft beat underneath. - **Details:** a cushion puff, a slider click and a light shimmer. - **End:** the opening note returns and rings out.

### Technical
- **Technical plan**
- **Scene construction**: **Cable:** a tube rebuilt each frame from a parametric curve of 600 points. The tangle is made of loops separated in depth, not a true knot, so it can pull straight without passing through itself. - **Transformation:** the curve blends by curvature and length, not point to point, so it bends like a real cable and doesn't shrink or kink. Its final shape is the exact path of the product's inlay. [...]
- **Image quality**: Each final frame averages **32 sub-frames** in a floating-point buffer. Each sub-frame slightly shifts the pixel position, lens position, light position and time within a 180° shutter. This gives anti-aliasing, depth of field, soft shadows and motion blur in one method.
- **Rendering on the other computer**: **Deterministic:** every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone or out of order. - **Self-contained:** the Three.js version is pinned, and the library and font are bundled locally. No network is needed during the render. - **Pipeline:** Node drives headless Chromium through Playwright, saves 480 PNG frames, [...]
- **Project files**: *(table or code, see the complete answer)*
- **Main risks**: *(table or code, see the complete answer)*
- **Checks before handoff**: 1. Low-sample stills at frames 0, 75, 100, 165, 195, 225, 262, 307, 352, 420 and 479, reviewed for composition, text legibility and intersecting geometry. 2. A low-resolution preview of frames 60–240 to judge the snap and transformation in motion. 3. The render script confirms 480 frames, 1920x1080, 24 fps, a 20-second duration and an audio track before reporting success.

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Requirements:** Node, Chromium (installed by Playwright) and FFmpeg. A GPU is strongly recommended. Software rendering is a much slower fallback.
- | The render machine is slow | Lower the sample count with one setting; design and timing stay the same |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 250,000 | 0.036 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.276** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.8 s | 47.4 s | 27.5 s | 2 | 806 | 0 | 5,314 | 2,830 | $0.1127 |
| 2 | 7.7 s | 7.5 s | 5.0 s | 4 | 5,587 | 806 | 631 | 283 | $0.0575 |
| 3 | 7.1 s | 6.8 s | 7.1 s | 4 | 660 | 6,393 | 512 | 0 | $0.0168 |
| **Total** | 62.6 s | 61.7 s |  | 10 | 7,053 | 7,199 | 6,457 | 3,113 | $0.1870 |
