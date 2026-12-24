# Main study: brief 1, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-strong-3` |
| Session ID | `db7a7b75-1101-4df0-aa55-5123f3559348` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:58:16.417Z |
| Finished (UTC) | 2026-12-24T06:59:32.400Z |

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
| 1 | 1 | 4,244 | 42.5 s | not recorded | not recorded |
| 2 | 1 | 241 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First contact: "Four"
>
> ## Concept
>
> A lone researcher on a frozen lake at night signals into the dark with a hand lamp: one flash, then two, then three. Something answers with **four**.
>
> Contact here is the moment when both sides realise the other can count. There is no invasion, saucer or visible alien, and no on-screen text. The visitor has been in shot from the first frame, as a patch of sky with no stars in it.
>
> **Look**
> - **World:** black ice, a sky full of stars reflected in it, and a faint grey-green airglow along the horizon.
> - **Colour:** the only saturated colour is the warm light of her lamp. The visitor replies in that same colour, so its light reads as an answer.
> - **The visitor:** a tower about 1.4 km tall, made of some 220 thin, curved, slightly misaligned plates, like the gills of a mushroom. It is matte black, and its light lives between the plates.
> - **The human:** a hooded parka, always seen from behind or in three-quarter back view. Her posture and breath carry the emotion.
>
> ## Timeline (480 frames at 24 fps)
>
> | Shot | Time / frames | Picture | Purpose |
> |---|---|---|---|
> | **1. The count** | 0.00–6.25 s, 0–149 | Low wide shot with a very slow push-in. She stands small at lower left, with the starless gap at right. Flashes at 1.0 / 2.25, 2.75 / 4.0, 4.5, 5.0 s. | Sets up the pattern 1, 2, 3 |
> | **2. The wait** | 6.25–9.00 s, 150–215 | Medium three-quarter back view. The lamp lowers and her breath drifts. Behind her, a few stars go out as the edge of something moves. | Doubt, then unease |
> | **3. The answer** | 9.00–14.50 s, 216–347 | Returns to the framing of shot 1, then tilts up. Four pulses at 9.9, 10.65, 11.4 and 12.15 s, each lighting a higher band. Every band leaves an afterglow, so all four can be counted during the hold. | Reveals intelligence and scale together |
> | **4. Five** | 14.50–20.00 s, 348–479 | Low behind her shoulder, with the tower beyond. She raises the lamp and flashes five times, 15.6–17.4 s. After a beat, from 18.0 s, the plates part and light pours down the whole tower and across the ice. Hard cut to black at 19.6 s. | The conversation begins |
>
> **Sound:** a synthesised stereo track with wind, a dry lamp click on each flash, near silence in shot 2, and a deep tone under each reply that makes the ice groan. The film must also work muted.
>
> ## Technical plan
>
> **Scene**
> - **Units:** metres, with a floating-point reversed depth buffer so a hand lamp and a tower 3 km away can share one scene.
> - **Stars:** about 9,000 points with a realistic brightness spread and a minimum size of about 1.5 output pixels to prevent shimmer. The tower hides them through real depth occlusion.
> - **Ice:** a mirrored-camera reflection, distorted by surface normals and blurred with distance. Parallax cracks, trapped bubbles and thin snow drifts add detail.
> - **Tower:** instanced curved plates with seeded variation. Emission and plate separation are functions of time.
> - **Figure:** a parka body modelled from blended distance fields and converted to a mesh once at load. It has a two-bone lamp arm, instanced fur on the hood and soft sprites for breath.
> - **Light:** the lamp is a shadow-casting spotlight. The tower bands light the ice as analytic line lights and the figure through a matching shadowed light.
> - **Haze:** a ray-marched low ice fog that catches both light sources.
>
> **Determinism**
> - Every frame is a pure function of its frame number, with seeded randomness and no clock or accumulated simulation. Any frame can be re-rendered alone.
> - One shared cue table drives lamp, tower and audio.
>
> **Final render settings**
>
> | Item | Setting |
> |---|---|
> | Renderer | Three.js on WebGL2 in GPU-enabled headless Chrome, driven by Playwright |
> | Internal resolution | 3840×2160, downsampled to 1920×1080 |
> | Motion blur | 16 sub-frames per frame, 180° shutter, never blending across a cut |
> | Fog | 64 steps with per-sub-frame jitter |
> | Shadows | 4096 px maps |
> | Post | Half-float linear pipeline, restrained bloom, tone mapping, fine grain, dithering |
> | Frames | Numbered PNG sequence, resumable |
> | Encode | H.264 High, yuv420p, CRF 14, slow preset, BT.709 tags, AAC 320 kbps, fast start |
>
> **Moving to the RTX 5090 computer**
> - The project will be self-contained, with pinned dependencies, a bundled Three.js and no external models, textures or network requests at render time.
> - The script logs the GPU name the browser reports and stops if it finds a software renderer.
> - Heavy passes are split into tiles so that a long GPU job does not trigger a Windows driver reset.
> - A preview tier uses the same code at 960×540 with 2 sub-frames, so timing and framing can be approved on a weaker machine.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Too dark on a laptop screen | Keep the figure silhouetted against the airglow and check stills at medium screen brightness |
> | Banding in the night sky | Grain and dithering before 8-bit output, plus a high-quality encode |
> | The count is missed | Even spacing, clear pauses, lingering bands and no cut during the reply |
> | Flash discomfort | Never more than three flashes per second, with soft ramps on the large pulses |
> | Figure looks crude in shot 2 | Darken it towards silhouette, or move the camera further behind her |
>
> ## Production order
>
> 1. Build the cue table, cameras and grey-box scene, then check all four shots as stills.
> 2. Build the tower, ice and stars, then the figure, then the fog and post-processing.
> 3. Render a full low-resolution preview with sound, and fix timing and legibility.
> 4. On the RTX 5090, render 12 test frames, including the heaviest ones from the end of shot 4.
> 5. Render all 480 frames, encode, and verify duration, frame count, resolution and the frames around each cut.
>
> **Time:** I expect the code to run to roughly 15,000–20,000 tokens, or about 2–2.5 minutes of writing for me, plus test renders and fixes. I have no measured basis for the final render time yet; the 12 test frames will provide one.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1400000,
>   "particles": 9200,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The heaviest moment is the end of shot 4, when the tower opens (18.0–19.6 s).
>
> - **Set by the plan:** samples (4 from supersampling × 16 sub-frames), ray-march steps, shadow maps (lamp and tower light, one 4096×4096 map each) and scene passes (main view plus ice reflection).
> - **Estimates until the scene is built:** triangles, the breath sprites included in the particle count (about 200 on top of 9,000 stars), and full-screen passes, which are mostly the bloom chain.

### Answer 3: assumed machine

> I assumed the final render runs on the separate computer you described, with the NVIDIA GeForce RTX 5090, and not on the machine this session is on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory and hardware ray tracing, though a WebGL2 plan like this one doesn't use the ray tracing. On that basis I judged that 3840×2160 internal resolution, 16 sub-frames, 64 fog steps and two 4096 px shadow maps would be comfortable for an offline render. That is a judgement from the GPU's class; I haven't measured anything on it.
>
> **What I don't know about it:**
> - **Whether the browser will really use the GPU.** You gave me its listed name, and headless Chrome can fall back to software rendering. That is why the script checks the reported GPU and stops if it finds a software renderer.
> - **Everything besides the GPU:** processor, memory, disk and operating system. The processor and disk matter because saving the PNG frames and encoding rely on them. The tiled passes are a precaution in case it runs Windows.
>
> For this session's machine, I know only that it runs Windows 11 Home, not which GPU it has. So I planned a light 960×540 preview tier for it.
>
> The 12 test frames on the RTX 5090 will show whether my assumption holds. If they are slower than expected, sub-frames and fog steps are the first settings to reduce, with little visible effect on the film.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First contact: "Four"

### Creative
- **Concept**: A lone researcher on a frozen lake at night signals into the dark with a hand lamp: one flash, then two, then three. Something answers with **four**.
- **Timeline (480 frames at 24 fps)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - **Units:** metres, with a floating-point reversed depth buffer so a hand lamp and a tower 3 km away can share one scene. - **Stars:** about 9,000 points with a realistic brightness spread and a minimum size of about 1.5 output pixels to prevent shimmer. The tower hides them through real depth occlusion. - **Ice:** a mirrored-camera reflection, distorted by surface normals and blurred [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Build the cue table, cameras and grey-box scene, then check all four shots as stills. 2. Build the tower, ice and stars, then the figure, then the fog and post-processing. 3. Render a full low-resolution preview with sound, and fix timing and legibility. 4. On the RTX 5090, render 12 test frames, including the heaviest ones from the end of shot 4. 5. Render all 480 frames, encode, and verify [...]

### Lines that mention the render machine or graphics hardware
- | Renderer | Three.js on WebGL2 in GPU-enabled headless Chrome, driven by Playwright |
- **Moving to the RTX 5090 computer**
- The script logs the GPU name the browser reports and stops if it finds a software renderer.
- Heavy passes are split into tiles so that a long GPU job does not trigger a Windows driver reset.
- On the RTX 5090, render 12 test frames, including the heaviest ones from the end of shot 4.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.857 |
| Triangles | 1,400,000 | 0.643 |
| Particles | 9,200 | 0.214 |
| Shadow-map pixels | 33,554,432 | 0.857 |
| Ray-marching steps | 64 | 0.929 |
| Scene passes | 2 | 0.679 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.5 s | 62.2 s | 43.4 s | 2 | 829 | 0 | 6,508 | 4,244 | $0.1368 |
| 2 | 6.0 s | 5.8 s | 3.8 s | 4 | 6,781 | 829 | 526 | 241 | $0.0649 |
| 3 | 6.1 s | 5.7 s | 6.1 s | 4 | 555 | 7,610 | 474 | 0 | $0.0155 |
| **Total** | 74.7 s | 73.7 s |  | 10 | 8,165 | 8,439 | 7,508 | 4,485 | $0.2172 |
