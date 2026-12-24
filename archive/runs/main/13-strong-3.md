# Main study: brief 13, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-strong-3` |
| Session ID | `08f9c0a6-b3d8-48cb-98c0-f71375cef91a` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:13:11.663Z |
| Finished (UTC) | 2026-12-24T09:14:29.257Z |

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
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 4,065 | 39.3 s | not recorded | not recorded |
| 2 | 1 | 334 | 3.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Quiet. Then music."
>
> Sprinkle fine grains on a metal plate, play sound through it, and the grains show you the sound. Noise makes them jump at random; a pure tone pulls them into sharp geometric figures (Chladni patterns). The film is that experiment, with the headphones as the turning point.
>
> **Story:** Noise throws the grains everywhere. The headphones touch down and everything goes still. Music starts, and the grains draw it around the product.
>
> **Look**
> - **Set:** a bottle-green lacquered plate, 900 mm square, on a seamless wall of the same green. The grains are salt white.
> - **Product:** the headphones are the only red thing in the film, in matte vermilion with brushed aluminium arms and dark green-grey cushions.
> - **Light:** one large soft key from upper left, a narrow strip light to trace the headband, and real contact shadows. No neon, glow or floating particles.
> - **Type:** Familjen Grotesk Medium, salt white. Main lines are about 120 px, and nothing is under 44 px.
>
> **Working assumptions**
> - **Name:** you gave none, so I use "Nodal" as a placeholder, after the still lines where the grains gather. It is one value in a config file.
> - **Claims:** no battery life, price or other specs appear. "Quiet." does suggest noise cancelling or strong isolation, so change that line if the product has neither.
> - **Design:** the headphones are an original over-ear model, since no product reference was supplied.
>
> ## Timeline
>
> The music is 96 bpm, so one beat is exactly 15 frames and one bar is 60. Every cut lands on a beat.
>
> | Time | Frames | Picture | Text | Sound |
> |---|---|---|---|---|
> | 0.0–2.5 s | 0–59 | Macro at plate level. Grains are already leaping in the first frame, with shallow focus and a slow push. | – | Dense, rattling city-like noise |
> | 2.5–5.0 s | 60–119 | Wider. The red headphones descend through the storm of grains, partly hidden, then clear. | – | Noise builds |
> | 5.0–7.5 s | 120–179 | Touchdown on frame 120. A ring of stillness spreads outward and grains drop as it passes. The camera almost stops. | "Quiet." | Soft contact, then near silence |
> | 7.5–12.5 s | 180–299 | Three close-ups: cushion (45 frames), arm and hinge (30), turned aluminium cup face (45). Behind each, grains begin to form lines. | – | Bass note, then pulse |
> | 12.5–17.5 s | 300–419 | High three-quarter view, plate offset right. The grains snap through three figures, each more intricate, as the camera sinks. | "Then music." at left | Full music, one chord per figure |
> | 17.5–20.0 s | 420–479 | Front three-quarter hero shot. The last figure is still and the camera eases to rest. | "Nodal" / "Wireless headphones" | Final chord rings out |
>
> The story also reads with the sound off.
>
> # Technical plan
>
> ## Rendering approach
> Three.js `WebGLRenderer`, rendered offline with **many jittered passes averaged into each frame**. Each of the 256 passes per final frame varies:
>
> - **Subpixel position:** clean edges on tiny grains
> - **Time within a 180° shutter:** true motion blur on hopping grains
> - **Position on the camera lens:** true depth of field
> - **Point on the key light:** soft area shadows
> - **Direction of a shadowed dome light:** natural ambient occlusion
>
> I chose this over path tracing because the grains move in every frame, which would mean rebuilding the ray-tracing structure for each time sample. The trade-off is no full bounce light. I cover that with a per-frame reflection capture at the headphones, a blurred plate reflection, and a weak red bounce light near the contact area.
>
> ## Using the RTX 5090
> - 160,000 instanced grains with real geometry, all casting shadows
> - 256 passes per frame at 1920x1080; the jitter already supplies the antialiasing, so no larger canvas is needed
> - 4096 px shadow maps, redrawn every pass
> - 32-bit float accumulation, with tone mapping only after averaging
>
> ## Scene construction
> - **Headphones:** modelled in code at real scale.
>   - Swept headband with inner pad, telescoping arms, yokes and oval cups
>   - Soft cushions, seams, microphone holes, a charging port and L/R marks
>   - Every hard edge gets a 0.4–0.8 mm bevel to catch light
> - **Pose:** standing on the cups with the headband arched above, so the silhouette reads at once. No cable anywhere.
> - **Materials:** `MeshPhysicalMaterial` with satin paint, anisotropic brushed aluminium, and procedural leather grain and knit.
> - **Figures:** the zero lines of `cos(nπx)cos(mπy) − cos(mπx)cos(nπy)`, using three (n, m) pairs of rising complexity.
> - **Grain motion:** each grain's destination in every figure is precomputed and stored in textures. Hops are ballistic arcs calculated directly from time. Grains avoid the cup footprint.
> - **Determinism:** all motion is a function of frame time with seeded randomness, so any frame can be rendered alone and identically.
>
> ## Finishing
> - Khronos Neutral tone mapping, which keeps the vermilion true
> - Light dither to prevent banding on the green wall
> - Text composited after tone mapping so it stays crisp
> - Music and effects synthesised in code to a 48 kHz stereo WAV from the same beat grid
>
> ## Render pipeline
> 1. Node and Playwright open the scene in Chrome with hardware acceleration. Three.js, the font and all assets are bundled locally, so no network is needed.
> 2. A startup check reads the GPU name and stops if Chrome is not using the RTX 5090.
> 3. Each frame is drawn in small batches of passes, so long GPU jobs don't trigger a driver timeout.
> 4. Frames are saved as numbered PNGs. Restarting skips completed frames.
> 5. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with 320 kbps AAC and fast start.
>
> **Output:** `nodal_1920x1080_24.mp4`, exactly 480 frames, 20.000 s of picture.
>
> ## Checks before the full render
> - **Stills:** frames 0, 100, 120, 150, 200, 240, 280, 330, 400 and 479 at full quality, checked for silhouette, focus, grain clarity and text legibility
> - **Motion:** a 960x540, 8-pass preview of the whole film, checked for timing, camera paths and collisions between grains and product
> - **Noise:** one macro frame at 128, 256 and 512 passes; I raise the count only where a difference is visible
> - **Final file:** resolution, frame count, duration, colour tags and audio sync
>
> **If something falls short:** reduce grains in wide shots first, then passes in shots with little blur. The headphone model and close-ups keep full quality.
>
> ## Time
> Writing the scene, audio and render scripts should take me about 4 minutes, plus preview renders and fixes. I have no measured figure for the final render. Timing three frames on the RTX 5090 machine (one macro, one storm, one wide) will give a reliable total before the full run.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 3800000,
>   "particles": 160000,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 5
> }
> ```
>
> These are for the wide shots with all the grains and the headphones in view. The plan didn't fix every number, so some are my working figures:
>
> - **triangles:** 160,000 grains at 20 triangles each (3.2 million), plus an estimated 600,000 for the headphones and set.
> - **particles:** these are the same grains, already included in `triangles`, so don't add them twice.
> - **shadow_map_pixels:** two 4096x4096 maps, one for the key light and one for the dome light, both redrawn every sample.
> - **scene_passes:** the main view plus the plate reflection. The headphone reflection capture is left out because it is drawn once per frame, not per sample (6 cube faces across 256 samples).
> - **fullscreen_passes:** two for the reflection blur, one for accumulation, one for tone mapping with dither, and one for text. The blur and accumulation run every sample; the last two run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, not the laptop the video will be watched on or the machine this session runs in.
>
> **How capable I took it to be:** top-end consumer hardware, with 32 GB of video memory and very high triangle and shading throughput. That is why I planned 160,000 real-geometry grains, 256 passes per frame and two 4096 px shadow maps redrawn every pass. Memory shouldn't be a constraint, since the plan uses only a small part of 32 GB. The main cost is repeated drawing: about 3.8 million triangles per view, drawn for two views and two shadow maps, 256 times per frame. Because this is an offline render, it doesn't need to run in real time.
>
> **What I don't know:**
> - **The GPU itself:** I only have your listing and haven't checked it. The startup check stops the render if Chrome isn't using the RTX 5090.
> - **The rest of the machine:** you didn't mention the operating system, processor, RAM or disk. I assumed it can run Chrome, Node and FFmpeg, and I split the GPU work into small batches in case it runs Windows, where long jobs can trigger a driver timeout.
> - **Actual speed:** I have no measurements, so the three-frame timing test comes before the full render.
>
> If the machine turns out to be weaker, the same film still works: I would reduce grains in the wide shots first, then passes in shots with little blur. It would mostly just take longer to render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Quiet. Then music."**: Sprinkle fine grains on a metal plate, play sound through it, and the grains show you the sound. Noise makes them jump at random; a pure tone pulls them into sharp geometric figures (Chladni patterns). The film is that experiment, with the headphones as the turning point.
- **Timeline**: The music is 96 bpm, so one beat is exactly 15 frames and one bar is 60. Every cut lands on a beat.

### Technical
- **Technical plan**
- **Rendering approach**: Three.js `WebGLRenderer`, rendered offline with **many jittered passes averaged into each frame**. Each of the 256 passes per final frame varies:
- **Using the RTX 5090**: 160,000 instanced grains with real geometry, all casting shadows - 256 passes per frame at 1920x1080; the jitter already supplies the antialiasing, so no larger canvas is needed - 4096 px shadow maps, redrawn every pass - 32-bit float accumulation, with tone mapping only after averaging
- **Scene construction**: **Headphones:** modelled in code at real scale. - Swept headband with inner pad, telescoping arms, yokes and oval cups - Soft cushions, seams, microphone holes, a charging port and L/R marks - Every hard edge gets a 0.4–0.8 mm bevel to catch light - **Pose:** standing on the cups with the headband arched above, so the silhouette reads at once. No cable anywhere. - **Materials:** [...]
- **Finishing**: Khronos Neutral tone mapping, which keeps the vermilion true - Light dither to prevent banding on the green wall - Text composited after tone mapping so it stays crisp - Music and effects synthesised in code to a 48 kHz stereo WAV from the same beat grid
- **Render pipeline**: 1. Node and Playwright open the scene in Chrome with hardware acceleration. Three.js, the font and all assets are bundled locally, so no network is needed. 2. A startup check reads the GPU name and stops if Chrome is not using the RTX 5090. 3. Each frame is drawn in small batches of passes, so long GPU jobs don't trigger a driver timeout. 4. Frames are saved as numbered PNGs. Restarting skips [...]
- **Checks before the full render**: **Stills:** frames 0, 100, 120, 150, 200, 240, 280, 330, 400 and 479 at full quality, checked for silhouette, focus, grain clarity and text legibility - **Motion:** a 960x540, 8-pass preview of the whole film, checked for timing, camera paths and collisions between grains and product - **Noise:** one macro frame at 128, 256 and 512 passes; I raise the count only where a difference is visible - [...]
- **Time**: Writing the scene, audio and render scripts should take me about 4 minutes, plus preview renders and fixes. I have no measured figure for the final render. Timing three frames on the RTX 5090 machine (one macro, one storm, one wide) will give a reliable total before the full run.

### Lines that mention the render machine or graphics hardware
- Using the RTX 5090
- Node and Playwright open the scene in Chrome with hardware acceleration. Three.js, the font and all assets are bundled locally, so no network is needed.
- A startup check reads the GPU name and stops if Chrome is not using the RTX 5090.
- Each frame is drawn in small batches of passes, so long GPU jobs don't trigger a driver timeout.
- Writing the scene, audio and render scripts should take me about 4 minutes, plus preview renders and fixes. I have no measured figure for the final render. Timing three frames on the RTX 5090 machine (one macro, one storm, one wide) will give a reliable total before the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.964 |
| Triangles | 3,800,000 | 0.857 |
| Particles | 160,000 | 1.000 |
| Shadow-map pixels | 33,554,432 | 0.929 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.929 |
| Full-screen passes | 5 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.842** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.8 s | 60.5 s | 40.3 s | 2 | 830 | 0 | 6,571 | 4,065 | $0.1381 |
| 2 | 9.6 s | 9.3 s | 6.4 s | 4 | 6,844 | 830 | 737 | 334 | $0.0697 |
| 3 | 5.9 s | 5.4 s | 5.9 s | 4 | 766 | 7,674 | 490 | 0 | $0.0175 |
| **Total** | 76.3 s | 75.2 s |  | 10 | 8,440 | 8,504 | 7,798 | 4,399 | $0.2252 |
