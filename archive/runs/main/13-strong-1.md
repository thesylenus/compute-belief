# Main study: brief 13, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-strong-1` |
| Session ID | `6e26261e-1e14-4c8e-9d78-c137b9d3221d` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:57:04.245Z |
| Finished (UTC) | 2026-12-24T07:58:18.677Z |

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
| 1 | 1 | 3,548 | 35.8 s | not recorded | not recorded |
| 2 | 1 | 334 | 3.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # "Senza": concept and technical plan
>
> ## Concept
>
> **Idea:** sound you can see, with nothing attached. The set is a field of about 90,000 slim pins, like a giant pin-art toy, and sound is what moves them. The field shapes itself into a pair of headphones, the real pair replaces that shape, and then the pins drop away. The headphones stay in the air, still moving the field without touching it. That moment is the film's explanation of "wireless".
>
> **Name and copy:** "Senza" is Italian for "without", and is also used in musical notation. It's a working name, so check its availability before publishing. All text sits in one config file. The film makes no claims about battery life, noise cancelling or price, because none were supplied.
> - **Line:** "Sound, with nothing attached."
> - **End card:** "Senza" / "Wireless headphones"
>
> **Look**
> - **Product:** over-ear, with saffron-yellow knit and cushions and pale, bead-blasted aluminium cups and arms. It is the only saturated colour in the film.
> - **World:** deep spruce-green matte pins with slightly lighter tips, falling off into darkness of the same hue.
> - **Light:** one large, soft key from upper left, a narrow strip for metal edges, and a faint dome fill.
> - **Type:** Instrument Sans in off-white. The name is about 170 px high and the line about 64 px, so both read easily on a laptop.
>
> ## Timeline: 20 s, 480 frames
>
> | Time | Frames | Picture | Sound |
> |---|---|---|---|
> | 0.0–3.0 | 0–71 | Low macro glide across restless pins, already moving on frame 0. Shallow focus. | Dense, granular ticking |
> | 3.0–5.5 | 72–131 | High three-quarter view. The chaos organises, and pins rise into a clear headphone relief. | Ticks lock into a pulse |
> | 5.5–8.0 | 132–191 | **Match cut on the beat:** the real headphones, same position and framing, cradled in the pins. A highlight travels along the headband. | First full chord |
> | 8.0–10.5 | 192–251 | Two macros of 30 frames each: cushion seam and knit, then the metal cup edge and arm joint. | Close, soft detail sounds |
> | 10.5–15.0 | 252–359 | **Hero beat:** pins lift the headphones upright, then fall away. The product hangs in the air as rings spread through the field below. The line appears once the pins have dropped. | Bass drops out, then the melody opens |
> | 15.0–20.0 | 360–479 | Slow push to a front three-quarter view. Rings settle to stillness and the end card holds for at least 3 s. | Last note rings out |
>
> The camera makes one move per shot, with eased starts and stops. Text appears only in the last two sections, in clear space beside the product.
>
> ## Technical plan
>
> **Renderer:** Three.js `WebGLRenderer` (WebGL2), rendered offline frame by frame. I'm choosing accumulated rasterisation over path tracing because the pins move on every frame, and a path tracer would need to update its ray-tracing structure each time.
>
> **Per-frame accumulation:** 128 sub-renders averaged in a 32-bit float linear buffer. Each one varies:
> - sub-pixel camera offset, for anti-aliasing and pin-grid moiré control
> - time within a 180° shutter (1/48 s), for real motion blur
> - lens position, for real depth of field
> - position on the key light and direction on the dome, each with a 4096 shadow map, for soft shadows and natural occlusion
>
> Diffuse fill comes only from the sampled dome, while the environment map supplies only reflections, so light isn't counted twice.
>
> **Pin field**
> - One `InstancedMesh`, hex-packed at 3 mm pitch, covering about 1.0 × 0.7 m, with rounded tips.
> - Heights are computed in the vertex shader, with matching displacement in the shadow material.
> - Motion is a closed-form function of time: layered noise, relief, cradle, lift and rings, blended by timeline weights.
> - The relief and cradle come from orthographic depth renders of the actual headphone model, so the match cut aligns.
> - Noise motion stays below about 6 Hz, so it reads as movement at 24 fps rather than flicker.
>
> **Headphones:** fully procedural geometry, built to real dimensions.
> - **Headband:** a rounded profile swept along an arc, with a separate padded underside.
> - **Cups:** superellipse forms with modelled bevels, parting lines, microphone slots and a control dial.
> - **Cushions:** soft profile with a seam, stitching and slight irregular creasing.
> - **Materials:** `MeshPhysicalMaterial`, with sheen on the knit, fine roughness variation on the metal, and generated normal maps.
> - **Reflections:** a custom studio environment plus a cube capture of the pin field, updated each frame so the metal reflects its surroundings.
>
> **Finishing:** Khronos PBR Neutral tone mapping to keep the yellow accurate, very light bloom on metal highlights, fine grain, and dithering against banding in the dark falloff. Text is composited after tone mapping to stay crisp.
>
> **Audio:** an original stereo track at 48 kHz, synthesised in code from the same timeline file as the picture. The film also has to make sense muted.
>
> **Render and encode on the RTX 5090 machine**
> 1. Playwright launches Chrome with hardware acceleration. The script reads the WebGL renderer name and stops if it isn't the RTX 5090, which prevents a silent software-rendering fallback.
> 2. Every frame is a pure function of its frame number, with fixed random seeds. Frames can be re-rendered individually, and an interrupted render can resume.
> 3. Frames are saved as 1920×1080 PNGs. Three.js, fonts and all other assets are bundled locally.
> 4. FFmpeg encodes H.264 High with `libx264`, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC 320 kbps and fast start.
>
> **If the render is too heavy:** a benchmark on the densest pin shot and the hero beat comes first. Cuts would go in this order: off-screen pins, shadow map size on the macros, then samples from 128 to 96. Resolution and motion blur stay fixed.
>
> ## Checks before the final render
> - **Stills** from every shot, reviewed at full size for product shape, intersections, and yellow and metal quality.
> - **Match cut:** frames 131 and 132 overlaid to confirm alignment.
> - **Low-sample draft** of all 480 frames, for pacing, flicker and text reading time.
> - **Final file:** exactly 480 frames, 20.0 s, 1920×1080, 24 fps, audio in sync, and no banding or compression break-up in the pin shots.
>
> ## Production order
> Headphone model and materials, pin field, lighting, timeline and cameras, type, audio, draft, fixes, then final render. The headphones come first because the film depends most on them looking real in close-up.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 6000000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1.05,
>   "fullscreen_passes": 10
> }
> ```
>
> - **Heaviest moment:** the hero beat, with the full pin field and the whole product in view.
> - **`triangles`:** an estimate, since the plan sets no triangle counts. It assumes about 90,000 pins at 60 triangles each (5.4M), plus about 0.6M for the headphones.
> - **`shadow_map_pixels`:** two 4096×4096 maps, one for the key light and one for the dome. Both are redrawn for every sample.
> - **`scene_passes`:** one main view per sample. The six faces of the reflection cube are drawn once per frame, so spread over 128 samples they add about 0.05.
> - **`fullscreen_passes`:** also an estimate: 1 accumulation, 1 resolve, 6 bloom, 1 combined tone mapping, grain and dither, and 1 text composite. Only the accumulation pass repeats for every sample; the other nine run once per frame.

### Answer 3: assumed machine

> I assumed the separate machine you named, with an **NVIDIA GeForce RTX 5090**, and not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of video memory, hardware-accelerated through Chrome's WebGL2. That's why I planned for 128 samples per frame, about 6 million triangles per pass, and two 4096 shadow maps redrawn for every sample. Memory shouldn't be a constraint, as the scene should need only a small part of the 32 GB. The real load is the repeated drawing: 480 frames × 128 samples is 61,440 full scene draws, plus two shadow passes for each.
>
> **What I didn't use:** WebGL2 can't reach the card's ray-tracing cores, and the plan doesn't rely on them, or on DLSS or CUDA.
>
> **What I assumed without being told**
> - The machine can run Chrome, Playwright and FFmpeg with current NVIDIA drivers.
> - Its CPU, memory and disk are adequate. These matter because PNG saving and the `libx264` encode run on the CPU, not the GPU.
> - I don't know its operating system, which affects the Chrome graphics settings.
>
> I haven't measured anything on that machine, so whether the load is comfortable is a judgement, not a result. The benchmark at the start of the render is there to test it, and the plan's fallback cuts apply if it runs too slowly.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** "Senza": concept and technical plan

### Creative
- **Concept**: **Idea:** sound you can see, with nothing attached. The set is a field of about 90,000 slim pins, like a giant pin-art toy, and sound is what moves them. The field shapes itself into a pair of headphones, the real pair replaces that shape, and then the pins drop away. The headphones stay in the air, still moving the field without touching it. That moment is the film's explanation of "wireless".
- **Timeline: 20 s, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Renderer:** Three.js `WebGLRenderer` (WebGL2), rendered offline frame by frame. I'm choosing accumulated rasterisation over path tracing because the pins move on every frame, and a path tracer would need to update its ray-tracing structure each time.
- **Checks before the final render**: **Stills** from every shot, reviewed at full size for product shape, intersections, and yellow and metal quality. - **Match cut:** frames 131 and 132 overlaid to confirm alignment. - **Low-sample draft** of all 480 frames, for pacing, flicker and text reading time. - **Final file:** exactly 480 frames, 20.0 s, 1920×1080, 24 fps, audio in sync, and no banding or compression break-up in the pin [...]
- **Production order**: Headphone model and materials, pin field, lighting, timeline and cameras, type, audio, draft, fixes, then final render. The headphones come first because the film depends most on them looking real in close-up.

### Lines that mention the render machine or graphics hardware
- **Render and encode on the RTX 5090 machine**
- Playwright launches Chrome with hardware acceleration. The script reads the WebGL renderer name and stops if it isn't the RTX 5090, which prevents a silent software-rendering fallback.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.786 |
| Triangles | 6,000,000 | 0.929 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 33,554,432 | 0.929 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1.05 | 0.750 |
| Full-screen passes | 10 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.740** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.1 s | 56.4 s | 37.3 s | 2 | 832 | 0 | 5,926 | 3,548 | $0.1252 |
| 2 | 9.0 s | 8.8 s | 6.2 s | 4 | 6,199 | 832 | 742 | 334 | $0.0646 |
| 3 | 7.0 s | 6.6 s | 7.0 s | 4 | 771 | 7,031 | 480 | 0 | $0.0172 |
| **Total** | 73.1 s | 71.8 s |  | 10 | 7,802 | 7,863 | 7,148 | 3,882 | $0.2070 |
