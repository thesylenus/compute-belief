# Main study: brief 1, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-strong-2` |
| Session ID | `17092bf2-b089-4d18-8600-ce1d8b906138` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:19:52.522Z |
| Finished (UTC) | 2026-12-24T07:21:02.318Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Depict humanity's first contact with an alien civilization.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,005 | 30.3 s | not recorded | not recorded |
| 2 | 1 | 710 | 6.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Reply: concept and technical plan
>
> ## Concept
>
> **A woman stands alone on a flooded salt flat at night, the water a perfect mirror of the sky. The visitors appear only in the reflection.**
>
> She takes a step and a ring spreads across the water. Then a second ring comes back from a spot where nobody is standing. In the reflection, someone is.
>
> She raises her lamp, and the other raises its own, shifting its colour to match hers. Then the reflected stars begin to rise. Each one is another lamp, held by another visitor. The real sky never changes.
>
> There are no ships, cities or on-screen text. Contact is one gesture, copied back.
>
> ## Look
>
> - **Setting:** ankle-deep water to a flat horizon, with one line of distant hills. Nothing else interrupts the mirror.
> - **Palette:** ink black and deep olive-green airglow. Her lamp is amber and the visitors' light is pale violet-white. Amber spreads through the reflection only after she is answered.
> - **The woman:** a hooded, knee-length coat, boots and a hand lantern. She is seen from behind or in profile as a rim-lit silhouette, never in facial close-up.
> - **The visitor:** about 4 m tall and very narrow, made of overlapping translucent folds like a closed seed pod, with a light inside. It has no face. To raise its light, it opens.
> - **Exposure:** the horizon glow stays bright enough for silhouettes to read on a laptop in a lit room.
>
> ## Shots (480 frames)
>
> | Time | Frames | Picture | Camera |
> |---|---|---|---|
> | **1. Alone**, 0–4 s | 0–95 | Symmetrical wide, stars above and below. A small figure finishes one step, and a single ring expands. | Horizon centred, very slow push-in |
> | **2. The second ring**, 4–8 s | 96–191 | Water level, with her boots and the lamp's reflection at the left edge. Her ring leaves frame. At 5.5 s another ring arrives from the empty side and crosses hers. | Near-static at 15 cm height, shallow focus shifting from boots to the incoming ring |
> | **3. Face to face**, 8–13 s | 192–311 | From behind her: empty air above the water, and the visitor hanging upside down in the reflection. She raises her lamp at 9.5 s. It opens at 10.5 s, and its light turns amber by 12 s. | Height 1.6 m, horizon a quarter of the way down, slow drift right |
> | **4. All of them**, 13–20 s | 312–479 | The reflected stars leave their places and rise to the surface. Each touches down with a ring and turns amber, spreading outward from her to the horizon. | Crane from 2 m to 14 m, settling at 18 s with a strip of unchanged sky on top; 2 s hold |
>
> Shots 1 to 3 join with hard cuts. Shot 4 cuts in on the same axis as shot 3, so her position stays clear.
>
> ## Technical plan
>
> **Stack**
> - Three.js, pinned version, `WebGLRenderer` (WebGL2) with custom GLSL.
> - All geometry and textures are generated in code and bundled locally, with no network access at render time.
> - Everything is a pure function of frame number: `t = frame / 24`, seeded randomness, no wall clock. Any frame can be rendered alone.
>
> **The two-world mirror**
> - A mirrored camera renders the reflection to its own half-float target.
> - Three.js layers separate the content: `shared` (woman, lamp, hills), `skyOnly` (real stars) and `mirrorOnly` (visitors, moving stars).
> - The two star sets start identical, so nothing gives the idea away in shot 1.
>
> **Water**
> - Rings are damped, dispersing wave packets, each defined by a centre, start time and amplitude.
> - Shots 1 to 3 evaluate a handful of rings directly in the shader. Shot 4 draws thousands as instanced quads into a floating-point height texture that follows the camera.
> - Surface slope offsets the reflection lookup and drives lamp glints. Slopes are filtered with distance to stop shimmer at the horizon.
> - Real water reflects weakly from above, so I will set a reflectivity floor of about 0.6 to keep the mirror readable in the crane shot.
>
> **Rising stars**
> - About 6,000 instanced lights move from sky-dome directions to scattered points on the mirrored ground plane, with delays based on distance from her.
> - The nearest 150 or so carry a simplified visitor body. The rest are lights with rings.
>
> **Figures**
> - The woman is a small rigid hierarchy under a continuous coat mesh, with vertex-shader sway. Her action is limited to one step and one arm raise, both hand-keyed.
> - The visitor is about 14 curved shells driven by a single "open" parameter, with fresnel edges and faked internal scattering from its light.
>
> **Sky and light**
> - Procedural stars with varied magnitude and colour, a faint galactic band and an airglow gradient.
> - Lamps are point lights with small sprite halos and restrained bloom.
>
> **Image quality**
> - Render internally at 3840×2160, then downsample to 1920×1080.
> - Accumulate 16 jittered subframes per frame over a 180° shutter for motion blur and antialiasing. Shot 2 uses 32, with lens offsets for true depth of field.
> - Stars keep a minimum size of about 1.5 output pixels to prevent flicker.
> - Filmic tone mapping, then fine grain and dithering before 8-bit conversion to prevent banding in the dark sky.
>
> **Sound**
> - A stereo track synthesised in code: quiet wind, a low tone for her step, and the same tone returned a fifth higher for the reply. In shot 4 the reply multiplies into a soft chord, with no melody or percussion.
>
> **Output**
> - Headless Chrome with hardware GPU acceleration steps through the frames and writes a PNG sequence, so an interrupted render can resume.
> - FFmpeg encodes H.264 High, `yuv420p`, BT.709, 24 fps, CRF 12, with AAC audio and fast start. The result is exactly 480 frames.
> - The render script stops if Chrome falls back to software rendering or a shader fails to compile.
>
> ## Checks before the full render
>
> 1. **Stills** at frames 48, 144, 230, 290, 380 and 479. Each must read at a glance.
> 2. **Mirror test** at frame 230: the visitor is clear in the water and absent above it.
> 3. **Low-resolution preview** of all 480 frames, for the timing of the reply ring and the lamp raise.
> 4. **Full-quality test** of frames 400–424, where shimmer, banding and compression are most likely.
>
> **If something falls short:** I will simplify the visitor's shells first, then reduce the number of bodies in shot 4. The ring exchange, the matching lamp and the final field of lights stay, because they carry the story.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 520000,
>   "particles": 12000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 11
> }
> ```
>
> Each value is the peak for that key, and the peaks don't all fall in the same shot:
>
> - **Samples:** 128 applies to shot 2 only (4 from the 3840×2160 supersampling × 32 subframes). The other shots use 64 (4 × 16).
> - **Triangles:** this is an estimate for shot 4, mostly the 150 or so simplified visitor bodies. The final count depends on the meshes built in production.
> - **Particles:** about 6,000 rising lights plus the matching 6,000 or so real stars.
> - **Scene passes:** the main view plus the mirrored view. The ring height texture in shot 4 is an extra small offscreen draw, not counted here.
> - **Fullscreen passes:** an estimate of 8 for bloom, plus accumulation, downsampling, and a combined tone mapping, grain and dither pass.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an NVIDIA GeForce RTX 5090, not the laptop the video will be watched on, and not the one I'm working from.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory. That is why I was comfortable planning:
> - 3840×2160 internal rendering with half-float targets
> - 16 subframes per frame, and 32 in shot 2
> - a second full view of the scene for the reflection
> - thousands of rings drawn into a floating-point texture
>
> I expect that load to sit well within the card's limits, because the scene itself is light: roughly half a million triangles, no shadow maps and no ray marching. I haven't measured any of this, so it is a judgement from the card's class, not a benchmark.
>
> **What I assumed without being told:**
> - Chrome on that machine can use the GPU through WebGL2, including floating-point render targets. The planned render script stops if it falls back to software rendering.
> - Node.js, Chrome and FFmpeg are installed or can be.
> - There is enough disk space for 480 PNG frames.
> - The CPU, memory and operating system are unknown to me. They mostly affect PNG writing and the final encode, which could limit speed more than the GPU does.
>
> The picture doesn't depend on the card's speed. Frames are rendered one at a time from their frame number, so a slower machine would take longer but should produce essentially the same video.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Reply: concept and technical plan

### Creative
- **Concept**: **A woman stands alone on a flooded salt flat at night, the water a perfect mirror of the sky. The visitors appear only in the reflection.**
- **Look**: **Setting:** ankle-deep water to a flat horizon, with one line of distant hills. Nothing else interrupts the mirror. - **Palette:** ink black and deep olive-green airglow. Her lamp is amber and the visitors' light is pale violet-white. Amber spreads through the reflection only after she is answered. - **The woman:** a hooded, knee-length coat, boots and a hand lantern. She is seen from behind [...]
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Stack** - Three.js, pinned version, `WebGLRenderer` (WebGL2) with custom GLSL. - All geometry and textures are generated in code and bundled locally, with no network access at render time. - Everything is a pure function of frame number: `t = frame / 24`, seeded randomness, no wall clock. Any frame can be rendered alone.
- **Checks before the full render**: 1. **Stills** at frames 48, 144, 230, 290, 380 and 479. Each must read at a glance. 2. **Mirror test** at frame 230: the visitor is clear in the water and absent above it. 3. **Low-resolution preview** of all 480 frames, for the timing of the reply ring and the lamp raise. 4. **Full-quality test** of frames 400–424, where shimmer, banding and compression are most likely.

### Lines that mention the render machine or graphics hardware
- Headless Chrome with hardware GPU acceleration steps through the frames and writes a PNG sequence, so an interrupted render can resume.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 1.000 |
| Triangles | 520,000 | 0.500 |
| Particles | 12,000 | 0.536 |
| Shadow-map pixels | 0 | 0.286 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 2 | 0.679 |
| Full-screen passes | 11 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.480** |

Techniques used, of 5: 3 (particles, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 51.5 s | 51.1 s | 31.3 s | 2 | 831 | 0 | 5,336 | 3,005 | $0.1134 |
| 2 | 10.9 s | 10.6 s | 8.5 s | 4 | 5,609 | 831 | 1,094 | 710 | $0.0669 |
| 3 | 6.1 s | 5.9 s | 6.1 s | 4 | 1,123 | 6,440 | 470 | 0 | $0.0197 |
| **Total** | 68.5 s | 67.6 s |  | 10 | 7,563 | 7,271 | 6,900 | 3,715 | $0.2000 |
