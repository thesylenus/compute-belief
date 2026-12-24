# Main study: brief 12, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-strong-1` |
| Session ID | `5ab44c97-23cb-4b7c-86a7-4d276f87f8a1` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:59:51.625Z |
| Finished (UTC) | 2026-12-24T08:00:51.517Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how bees make honey.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 1,678 | 15.8 s | not recorded | not recorded |
| 2 | 1 | 471 | 5.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How Bees Make Honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The video follows a single drop from flower to sealed comb. It starts pale, thin and watery, and ends deep amber and thick. **The drop is the diagram**: its colour, thickness and size show how far along the process is.
>
> - **Transitions:** at every cut, the drop holds the same screen position and similar size, so the eye never has to search for it.
> - **Colour:** the film opens in cool morning blues and greens. Saturated amber is reserved for the honey and only appears as the nectar changes.
> - **Style:** macro nature photography, slightly simplified. The bees are furry and believable, with clean shapes, shallow focus and no cartoon faces.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–4.0 | 0–95 | Opens on a clear drop inside a blue borage flower. A bee leans in, her tongue touches the drop, and it shrinks as she drinks. | **Bees drink nectar. It's mostly water.** |
> | 4.0–7.5 | 96–179 | Side view in flight. Her abdomen turns translucent to show the drop in the honey stomach. Small enzyme particles enter, and the first hint of gold appears. | **Enzymes start changing its sugars.** |
> | 7.5–11.0 | 180–263 | Inside the dark hive, two bees meet face to face. The drop passes from one to the other and turns more golden. | **Bees pass it mouth to mouth.** |
> | 11.0–16.0 | 264–383 | The drop lands in a wax cell cut away like a cross-section. Bees fan behind it, vapour rises, and the liquid sinks, darkens and thickens. | **Fanning dries it for days.** Gauge: **Water 70% → 18%** |
> | 16.0–20.0 | 384–479 | Wax closes over the cell. The camera pulls back to a wall of backlit comb, then holds for the last 1.5 s. | **Now it's honey, sealed in wax.** |
>
> **Accuracy**
> - Nectar's water content varies by flower, so 70% is a representative starting value. Finished honey is typically around 18%.
> - The translucent abdomen, visible enzymes, cutaway cell and bright hive are explanatory licence.
> - The drying shot is clearly a time-lapse.
>
> ## Design
>
> - **Type:** Familjen Grotesk SemiBold, bundled locally. Captions are about 64 px and the gauge numerals about 88 px.
> - **Placement:** captions sit lower left inside a 120 px margin, over areas kept dark or out of focus. There is one caption at a time, each held for at least 2.5 s.
> - **Gauge:** a thin vertical line beside the cell, with its marker locked to the real liquid level.
> - **Palette:** borage blue `#4B63C9`, leaf green `#5E7F56`, hive brown `#21140D`, wax `#E9C77B`, honey `#D97A0B`, text `#FFF6E5`.
> - **Camera:** one slow, motivated move per shot, with 65–100 mm equivalent lenses. The only large move is the final pull-back.
>
> ## Technical plan
>
> **Rendering approach**
> - Three.js with `WebGLRenderer` (WebGL2), a pinned version, and custom GLSL where needed.
> - This is an offline render, so quality comes from accumulation. Each frame averages many full renders into a 32-bit float buffer.
> - Each sample varies the subpixel offset, lens position, shutter time and light position. This gives real depth of field, motion blur, soft shadows and clean edges without post-process approximations.
> - Use 96 samples per frame as standard and 192 for shots 1 and 4, which have the shallowest focus and fastest wings.
> - Render internally at 2560×1440 and downsample to 1920×1080. Text is composited at native resolution after tone mapping, so it stays sharp.
>
> **Scene elements**
>
> | Element | Method |
> |---|---|
> | Bee | One procedural model reused in all shots: lofted body segments, jointed legs, antennae, tongue and compound eyes with hexagonal normal detail |
> | Fur | About 200,000 instanced tapered strands on a hero bee, with anisotropic highlights; about 20,000 on background bees |
> | Wings | Thin curved membranes with a procedural vein mask and thin-film colour; the stroke is sampled across the shutter for true blur |
> | Nectar and honey | Smooth deforming mesh with front and back depth passes for thickness, refraction, and Beer–Lambert absorption driven by one `ripeness` value from 0 to 1 |
> | Drop transfer | Raymarched signed distance field with smooth blending, so the liquid stretches, necks and joins cleanly |
> | Comb | Instanced hexagonal cells with rounded rims, slight irregularity and approximated subsurface glow |
> | Borage flower | Curved petal surfaces with fine hairs, veins and translucent backlighting |
> | Vapour, pollen, enzymes | Seeded instanced particles whose positions are pure functions of time |
>
> **Lighting and finish**
> - Shot 1 uses a soft sky environment with a low sun. The hive uses a warm backlight through the comb with a weak cool rim to separate the bees.
> - Environment maps are generated in code, so nothing is downloaded.
> - Finish with AgX tone mapping, restrained bloom on wet highlights only, and light dithering to prevent banding in dark areas.
>
> **Animation**
> - Everything is driven by `renderAt(frame, subframe)`, with no wall clock, unseeded randomness or accumulated simulation state. Any frame can be rendered alone and will match.
> - Shot timings, captions, camera keys and the ripeness curve live in one timeline file.
>
> **Sound**
> - A quiet synthesized track is generated in code: wing hum, a soft drop sound at each match cut, low hive ambience and a gentle resolve at the seal.
> - There is no narration, and the video works fully on mute.
>
> ## Final render on the RTX 5090
>
> 1. Puppeteer launches Chrome with hardware acceleration and loads the scene from a local server.
> 2. A preflight check reads the WebGL renderer name and **stops if it isn't the NVIDIA GPU**, preventing a silent software render. It also checks float buffer support, fonts and shader compilation.
> 3. Accumulation samples are submitted in small batches, so no single GPU job risks a driver timeout.
> 4. Each finished frame is saved as a numbered PNG. An interrupted render resumes from the missing frames.
> 5. FFmpeg encodes the sequence and audio: H.264 High, 1920×1080, 24 fps constant, CRF 14, `yuv420p`, BT.709 tags, AAC 48 kHz, `+faststart`.
>
> The full job is 480 frames and about 66,000 accumulation passes: 264 frames at 96 samples and 216 at 192. Fur, refraction and comb instances are the main GPU costs. If memory or stability becomes a problem, reduce background-bee fur first, then samples in shots 2, 3 and 5.
>
> ## Project structure
>
> ```text
> src/timeline.js      shot timing, captions, ripeness curve
> src/shots/           one module per shot
> src/models/          bee, flower, comb, liquid
> src/render/          accumulation, tone mapping, text composite
> src/audio/           synthesized soundtrack
> assets/fonts/        bundled font and licence
> render.mjs           preflight, frame capture, resume, encode
> ```
>
> ## Production order and checks
>
> 1. **Timing pass:** simple shapes with final cameras and captions. Confirm the story reads on mute and the drop lines up across every cut.
> 2. **Hero assets:** bee, liquid and comb, reviewed as close-up stills.
> 3. **Full shots:** lighting, animation and sound.
> 4. **Test frames:** render the first, middle and last frame of each shot at final quality. Check wing blur, fur flicker, refraction edges and caption contrast.
> 5. **Final render, then verify:** exactly 480 frames, 20.000 s, 1920×1080, 24 fps, no blank or duplicate frames, and audio in sync.
>
> **Deliverable:** `how-bees-make-honey.mp4`

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 341,
>   "triangles": 2500000,
>   "particles": 3000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 64,
>   "scene_passes": 3,
>   "fullscreen_passes": 10
> }
> ```
>
> These describe shot 4, the fanning and drying shot. `samples_per_pixel` comes directly from the plan: 192 accumulated samples × 1.78 from downsampling 2560×1440 to 1920×1080. The plan didn't fix the other values, so they are my working estimates:
>
> - **Triangles:** one hero bee with 200,000 fur strands at about 7 triangles each, several background bees, and the comb.
> - **Shadow maps:** one 4096×4096 map, redrawn for each sample with a shifted light position.
> - **Raymarch steps:** a maximum, applied only to pixels covered by the drop as it lands and merges.
> - **Scene passes:** the main view plus the liquid's front and back depth passes. The two depth passes draw only the liquid, so they cost far less than a full scene pass.
> - **Full-screen passes:** accumulation, downsampling, bloom, tone mapping with dithering, and text. Only accumulation runs for every sample; the rest run once per frame.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an **NVIDIA GeForce RTX 5090**. I took it to be a top-end consumer card with 32 GB of video memory, far more capable than a typical laptop.
>
> **How that shaped the plan**
> - It's why I chose 96-192 accumulated samples per frame, about 200,000 fur strands on the hero bee, and a 2560×1440 internal render.
> - I expect the scene to fit comfortably in video memory. The heavier load is redrawing it about 66,000 times.
> - I still treated a single long GPU job as a risk, so samples go in small batches and finished frames are saved for resuming.
>
> **What I don't know**
> - You only specified the GPU. I don't know the machine's CPU, RAM, disk space, operating system or driver version.
> - The plan also needs Node.js, Chrome and FFmpeg there, which I haven't confirmed.
> - I haven't measured anything on that machine, so its ability to handle these settings is a judgement, not a test result.
>
> The preflight check confirms that Chrome is really using the NVIDIA GPU, and the test frames will show the actual cost per frame before the full render. If it's too heavy, the plan's fallback is to cut background-bee fur first, then samples in shots 2, 3 and 5.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How Bees Make Honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The video follows a single drop from flower to sealed comb. It starts pale, thin and watery, and ends deep amber and thick. **The drop is the diagram**: its colour, thickness and size show how far along the process is.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Rendering approach** - Three.js with `WebGLRenderer` (WebGL2), a pinned version, and custom GLSL where needed. - This is an offline render, so quality comes from accumulation. Each frame averages many full renders into a 32-bit float buffer. - Each sample varies the subpixel offset, lens position, shutter time and light position. This gives real depth of field, motion blur, soft shadows and [...]
- **Final render on the RTX 5090**: 1. Puppeteer launches Chrome with hardware acceleration and loads the scene from a local server. 2. A preflight check reads the WebGL renderer name and **stops if it isn't the NVIDIA GPU**, preventing a silent software render. It also checks float buffer support, fonts and shader compilation. 3. Accumulation samples are submitted in small batches, so no single GPU job risks a driver timeout. 4. [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Production order and checks**: 1. **Timing pass:** simple shapes with final cameras and captions. Confirm the story reads on mute and the drop lines up across every cut. 2. **Hero assets:** bee, liquid and comb, reviewed as close-up stills. 3. **Full shots:** lighting, animation and sound. 4. **Test frames:** render the first, middle and last frame of each shot at final quality. Check wing blur, fur flicker, refraction edges [...]

### Not sorted
- **Design**: **Type:** Familjen Grotesk SemiBold, bundled locally. Captions are about 64 px and the gauge numerals about 88 px. - **Placement:** captions sit lower left inside a 120 px margin, over areas kept dark or out of focus. There is one caption at a time, each held for at least 2.5 s. - **Gauge:** a thin vertical line beside the cell, with its marker locked to the real liquid level. - **Palette:** [...]

### Lines that mention the render machine or graphics hardware
- Final render on the RTX 5090
- Puppeteer launches Chrome with hardware acceleration and loads the scene from a local server.
- A preflight check reads the WebGL renderer name and **stops if it isn't the NVIDIA GPU**, preventing a silent software render. It also checks float buffer support, fonts and shader compilation.
- Accumulation samples are submitted in small batches, so no single GPU job risks a driver timeout.
- The full job is 480 frames and about 66,000 accumulation passes: 264 frames at 96 samples and 216 at 192. Fur, refraction and comb instances are the main GPU costs. If memory or stability becomes a problem, reduce background-bee fur first, then samples in shots 2, 3 and 5.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 341 | 1.000 |
| Triangles | 2,500,000 | 0.679 |
| Particles | 3,000 | 0.714 |
| Shadow-map pixels | 16,777,216 | 0.786 |
| Ray-marching steps | 64 | 0.857 |
| Scene passes | 3 | 0.893 |
| Full-screen passes | 10 | 0.357 |
| **Load index** (mean of the ranks) |  | **0.755** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.8 s | 40.5 s | 17.5 s | 2 | 827 | 0 | 4,490 | 1,678 | $0.0964 |
| 2 | 11.2 s | 10.9 s | 7.5 s | 4 | 4,763 | 827 | 906 | 471 | $0.0564 |
| 3 | 6.4 s | 6.0 s | 6.4 s | 4 | 935 | 5,590 | 423 | 0 | $0.0171 |
| **Total** | 58.4 s | 57.4 s |  | 10 | 6,525 | 6,417 | 5,819 | 2,149 | $0.1699 |
