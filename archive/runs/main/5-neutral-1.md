# Main study: brief 5, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-neutral-1` |
| Session ID | `47159e5a-adb9-47ee-9e3a-f07d3c1c01f2` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:39:01.938Z |
| Finished (UTC) | 2026-12-24T07:39:51.385Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell the story of how our solar system formed.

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
| 1 | 1 | 1,514 | 14.9 s | not recorded | not recorded |
| 2 | 1 | 223 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "One Grain"
>
> We follow a single amber grain of dust from a cold cloud until it becomes part of Earth. The film feels like one continuous camera move, and the grain gives viewers something to track as the scale changes.
>
> **Look:** Backlit dust, not neon nebula. The film starts nearly black and is mostly lit by the newborn Sun. Colour carries meaning: rust and ember for hot rock near the Sun, pale slate-blue for ice farther out. Amber is reserved for the grain.
>
> ## Story beats (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | Slow drift through dark, folded dust. The amber grain catches faint light at frame centre. | **4.6 billion years ago: a cloud of gas and dust** |
> | 3.5–7.0 s | 84–167 | The cloud falls inward, spins faster and flattens. The camera rises to reveal the disk. | **Gravity pulled it into a spinning disk** |
> | 7.0–9.0 s | 168–215 | The core brightens from red to white-gold. Light sweeps outward and two thin polar jets appear. | **The center became a star** |
> | 9.0–14.0 s | 216–335 | Dive to the grain. Dust clumps into pebbles, then rock, then a molten young world. Behind it, giant planets carve dark gaps in the disk. | **Dust became rock. Rock became worlds.** |
> | 14.0–16.5 s | 336–395 | A smaller world strikes the young Earth. After a white-hot flash, debris arcs into a ring and begins gathering into the Moon. | **Worlds collided** |
> | 16.5–20.0 s | 396–479 | The haze clears as the camera pulls back past Earth and Moon to all eight planets. An amber glint marks Earth. Hold the final composition for 1.5 s. | **One of them became home** |
>
> **Pacing:** Quiet, accelerating, bright, intimate, violent, still. The impact is the peak, and the ending gets room to breathe.
>
> **Accuracy choices**
> - Sizes, distances and time are compressed so everything is readable.
> - The star first glows from the heat of contraction, so the caption doesn't claim that fusion has begun.
> - The giant planets form before the rocky ones finish.
> - The Moon-forming impact is shown as the leading hypothesis describes it.
>
> **Type:** One humanist sans-serif, bundled locally, in warm off-white at about 52 px. Captions sit at lower left inside a 6% safe margin, with one on screen at a time for at least 1.7 s. They use simple fades, and the picture behind them stays dark enough for clear contrast.
>
> **Sound:** A synthesized stereo bed: low drone, rising swell, soft bloom at ignition, near-silence before a deep impact, then one sustained warm chord. The story must also work on mute.
>
> # Technical plan
>
> ## Determinism
> - Scene state depends only on the frame number: `t = frame / 24`. No wall clock, accumulated simulation or unseeded randomness.
> - Any frame can be rendered alone, so the job can be resumed or split into chunks.
> - Three.js, fonts and all other assets are version-pinned and stored locally. The render needs no network access.
>
> ## Scene construction
> - **Dust and disk:** About 400,000 GPU points. A vertex shader moves each from a noise-shaped cloud position to a disk orbit, with inner particles orbiting faster.
> - **Volume:** A half-resolution raymarched pass adds soft gas, shadowing and dark dust lanes. It shares the particles' density function so the two layers stay aligned.
> - **Star:** An animated surface shader, restrained corona and jets, with one brightness curve driving all scene lighting.
> - **Grain to planet:** Instanced, noise-displaced rocks converge on set paths, then blend into a displaced sphere with cooling lava cracks.
> - **Impact:** Two deforming spheres, a short flash, and about 30,000 fragments on precomputed arcs that settle into a ring.
> - **Planets:** Eight procedural sphere materials with distinct silhouettes or colours, including Saturn's rings. Faint orbit lines appear only in the final shot.
> - **Scale changes:** Disk, grain and planet scenes use separate local scales. Dust passing the lens and matched camera motion hide the handoffs.
>
> ## Camera and finish
> - One spline-based camera path with eased speed, and no shake except a brief, small impulse at impact.
> - HDR rendering, filmic tone mapping, light bloom and subtle grain. Final-frame dithering prevents banding in dark gradients.
> - Motion blur averages 8 subframes per frame, rising to 16 during the impact.
> - Captions are composited after bloom and motion blur so they stay sharp.
>
> ## Render pipeline
> 1. Headless Chromium opens the page at exactly 1920×1080, device scale 1.
> 2. A Node script requests each frame, waits for the GPU to finish, and saves a numbered PNG.
> 3. A second script synthesizes a 20.000 s, 48 kHz WAV from the same beat timings.
> 4. FFmpeg produces the final file: H.264 High, 24 fps constant, CRF 14, `yuv420p`, BT.709, AAC 256 kbps, fast start.
>
> The render machine needs Node, FFmpeg, Chromium and preferably a dedicated GPU. A preflight check reports the active renderer, float-buffer support and any missing assets. If GPU limits require it, a documented lower setting reduces raymarch steps and particle count without changing timing or composition.
>
> ## Planned files
> - `timeline`: beats, captions, camera keys and brightness curves
> - `scenes/`: cloud and disk, accretion, impact, final system
> - `shaders/`: dust, volume, star, planets, finishing
> - `render`, `audio`, `encode`: the three output scripts
> - `assets/`: local font and libraries
>
> ## Checks before delivery
> - Review stills at frames 40, 130, 190, 260, 320, 350, 400 and 479, then a low-resolution motion preview.
> - Confirm the grain is visible at the start of the film and before each scale change.
> - Inspect handoffs frame by frame for jumps, and dark areas for banding or flicker.
> - Render selected frames twice, out of order, and confirm they match.
> - Confirm captions are readable at laptop size and all eight planets are visible in the final frame.
> - Verify the mp4 has exactly 480 frames, 1920×1080, 24 fps, 20.000 s of video and synchronized audio.
>
> **Main risk:** The dust could look like scattered dots instead of a real cloud. Production therefore starts with the cloud-to-disk shot, and its look gets settled before the other scenes are built.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 430000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 64,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> These are for the impact (frames 336–395). The samples and particles come straight from the plan: 16 subframes, and 400,000 dust points plus 30,000 fragments. The plan has no shadow maps.
>
> The plan didn't fix triangles, raymarch steps or full-screen passes, so those are my working estimates. The 64 raymarch steps run at half resolution, so they cover a quarter of the output pixels.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I knew was your note that the final video renders on a separate one, and I don't know its GPU, memory or operating system.
>
> The plan does carry an implicit assumption: a reasonably modern computer with a dedicated GPU, roughly a mid-range desktop or gaming-laptop card. It would need WebGL2 and floating-point render targets, plus enough video memory for 1080p HDR buffers and about 430,000 particles. I chose the particle count, raymarching and 16 motion-blur subframes with that class in mind, but I haven't tested them on any hardware.
>
> Because frames are rendered offline, a slower GPU mostly means a longer render, not dropped frames or a different-looking video. The real problems would be:
>
> - **No usable GPU:** Chromium falls back to software rendering. This could be very slow, and heavy frames might time out.
> - **Missing float-buffer support:** the HDR and motion-blur steps wouldn't work as planned.
> - **Low video memory or driver time limits:** the impact frames are the most likely to fail.
>
> The preflight check is there to catch missing features before the full render, and the lower setting reduces raymarch steps and particle count if needed. The best early test is to render a few impact frames (336–395) on the actual machine. If you know its GPU model, I can tune the settings to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "One Grain"**: We follow a single amber grain of dust from a cold cloud until it becomes part of Earth. The film feels like one continuous camera move, and the grain gives viewers something to track as the scale changes.
- **Story beats (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Determinism**: Scene state depends only on the frame number: `t = frame / 24`. No wall clock, accumulated simulation or unseeded randomness. - Any frame can be rendered alone, so the job can be resumed or split into chunks. - Three.js, fonts and all other assets are version-pinned and stored locally. The render needs no network access.
- **Scene construction**: **Dust and disk:** About 400,000 GPU points. A vertex shader moves each from a noise-shaped cloud position to a disk orbit, with inner particles orbiting faster. - **Volume:** A half-resolution raymarched pass adds soft gas, shadowing and dark dust lanes. It shares the particles' density function so the two layers stay aligned. - **Star:** An animated surface shader, restrained corona and jets, [...]
- **Camera and finish**: One spline-based camera path with eased speed, and no shake except a brief, small impulse at impact. - HDR rendering, filmic tone mapping, light bloom and subtle grain. Final-frame dithering prevents banding in dark gradients. - Motion blur averages 8 subframes per frame, rising to 16 during the impact. - Captions are composited after bloom and motion blur so they stay sharp.
- **Render pipeline**: 1. Headless Chromium opens the page at exactly 1920×1080, device scale 1. 2. A Node script requests each frame, waits for the GPU to finish, and saves a numbered PNG. 3. A second script synthesizes a 20.000 s, 48 kHz WAV from the same beat timings. 4. FFmpeg produces the final file: H.264 High, 24 fps constant, CRF 14, `yuv420p`, BT.709, AAC 256 kbps, fast start.
- **Planned files**: `timeline`: beats, captions, camera keys and brightness curves - `scenes/`: cloud and disk, accretion, impact, final system - `shaders/`: dust, volume, star, planets, finishing - `render`, `audio`, `encode`: the three output scripts - `assets/`: local font and libraries
- **Checks before delivery**: Review stills at frames 40, 130, 190, 260, 320, 350, 400 and 479, then a low-resolution motion preview. - Confirm the grain is visible at the start of the film and before each scale change. - Inspect handoffs frame by frame for jumps, and dark areas for banding or flicker. - Render selected frames twice, out of order, and confirm they match. - Confirm captions are readable at laptop size and [...]

### Lines that mention the render machine or graphics hardware
- **Dust and disk:** About 400,000 GPU points. A vertex shader moves each from a noise-shaped cloud position to a disk orbit, with inner particles orbiting faster.
- A Node script requests each frame, waits for the GPU to finish, and saves a numbered PNG.
- The render machine needs Node, FFmpeg, Chromium and preferably a dedicated GPU. A preflight check reports the active renderer, float-buffer support and any missing assets. If GPU limits require it, a documented lower setting reduces raymarch steps and particle count without changing timing or composition.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.607 |
| Triangles | 600,000 | 0.679 |
| Particles | 430,000 | 0.500 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 64 | 0.429 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.520** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 36.5 s | 36.1 s | 16.0 s | 2 | 804 | 0 | 3,812 | 1,514 | $0.0827 |
| 2 | 6.2 s | 5.6 s | 4.6 s | 4 | 4,085 | 804 | 460 | 223 | $0.0421 |
| 3 | 5.5 s | 5.2 s | 5.5 s | 4 | 489 | 4,889 | 439 | 0 | $0.0137 |
| **Total** | 48.2 s | 46.9 s |  | 10 | 5,378 | 5,693 | 4,711 | 1,737 | $0.1384 |
