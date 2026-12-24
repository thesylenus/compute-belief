# Main study: brief 7, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 7 report](../../briefs/brief-07.md) | [Raw record](../../../data/runs/7-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/7-strong-3` |
| Session ID | `9490f8cc-9f70-4f20-a510-f7bd3a898e87` |
| Study | Main study |
| Brief | 7: Animate the logo of a small coffee shop called Kuzey. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:09:30.483Z |
| Finished (UTC) | 2026-12-24T10:10:25.848Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Animate the logo of a small coffee shop called Kuzey.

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
| 1 | 1 | 2,517 | 23.8 s | not recorded | not recorded |
| 2 | 1 | 326 | 2.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Kuzey logo film: concept and technical plan
>
> ## Concept: "The still point"
>
> *Kuzey* means "north". In a long-exposure photo of the night sky, every star draws a circle around the one that stays still, the North Star. Stirred coffee seen from above makes the same picture.
>
> The film opens on what looks like a night sky. It turns out to be a cup of coffee, and the cup then behaves like a compass, swinging until its handle points north. That overhead view becomes the logo.
>
> **The mark:** I have no existing logo file, so this plan includes designing one.
> - A ring is the cup from above, with its handle at 12 o'clock like a compass pointer.
> - Three broken arcs inside are both star trails and coffee swirl.
> - A small four-point star sits at the exact centre.
> - KUZEY is set below in wide-spaced geometric capitals, with strokes matching the ring's weight.
>
> If the shop already has a logo, its SVG replaces this mark and the ending is re-matched to its shapes.
>
> **Colour**
>
> | Role | Colour |
> |---|---|
> | Background, northern night blue | `#12263A` |
> | Coffee, near-black brown | `#140C08` |
> | Cup, ring and lettering, porcelain | `#F1EFEA` |
> | Star and crema only, amber | `#D9A05B` |
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0.0–3.5 s | 0–83 | Darkness with fine amber and white points, drifting very slowly. It reads as a night sky. One point at the centre does not move. |
> | 3.5–8.0 s | 84–191 | The points speed up and draw concentric trails. The camera starts to rise, and a soft window reflection slides across the "sky", the first hint that it is liquid. |
> | 8.0–11.5 s | 192–275 | The porcelain rim enters from all sides. It is a cup on a dark blue table, with thin steam and cold side light. The handle points to the lower right. |
> | 11.5–14.0 s | 276–335 | The cup turns like a compass needle, passes north slightly, swings back and settles. The swirl slows with it. |
> | 14.0–17.0 s | 336–407 | Light and shadow flatten into solid colour. The rim becomes the ring, the trails reduce to three arcs, and the centre point opens into the star. The mark moves up and KUZEY draws on from left to right. |
> | 17.0–20.0 s | 408–479 | The finished logo holds. The star glints once at about 17.5 s, and the last two seconds are completely still. |
>
> It is one continuous shot with no cuts. The only text is the name. The film is silent, since no sound was requested.
>
> ## Technical plan
>
> **Scene**
> - **Framework:** Three.js with WebGL2, version pinned and bundled locally so the render computer needs no network access.
> - **Cup:** a lathe profile with a rounded lip and a swept handle, using a glazed physical material with clearcoat.
> - **Logo match:** the ring and handle outlines come from the same curves as the cup, so the 3D-to-flat change lines up exactly. By then the camera is directly overhead with a long lens, which removes visible perspective.
> - **Coffee:** a custom shader with a dark absorbing body, Fresnel reflection, gentle ripple normals and a crema edge.
> - **Star trails:** about 1,400 points, each with a fixed radius, starting angle and brightness. Trails are calculated directly from the rotation curve, not simulated, so any frame can be rendered alone and always looks the same.
> - **Light:** one large cold window-style area light, a weak warm fill and a generated environment map. Light bouncing inside the cup is approximated in the shader.
> - **Steam:** a few soft noise-driven layers, faded out before the logo forms.
> - **Lettering:** an open-licensed font converted to vector outlines in advance, so no font is needed on the render computer.
>
> **Final image quality**
>
> The render is offline, so I'm spending the RTX 5090 on samples per frame rather than real-time speed.
> - Each frame averages 64 complete sub-renders, rising to 128 in the close-up opening. Each one shifts time, lens position, light position and sub-pixel offset.
> - This gives true motion blur (180° shutter), depth of field, soft shadows and clean edges together.
> - Sub-renders are 3840x2160, accumulated in 32-bit float, then reduced to 1920x1080.
> - Bloom is restrained and applies only to the points and star. Fine grain and dithering prevent banding in the dark blue gradients, which would be easy to see full screen on a laptop.
>
> I chose this over path tracing because the animated coffee surface and the change to flat graphics both depend on custom shaders. The small scene also has little indirect light to gain from it.
>
> **Render and encode**
> 1. A Node script opens the scene in Chrome through Puppeteer and requests frames by number, never by clock time.
> 2. It first checks that the browser is really using the RTX 5090, and stops if it finds software rendering or an integrated GPU.
> 3. Frames are saved as numbered PNGs, so an interrupted render can resume.
> 4. FFmpeg encodes H.264 High, CRF 14, slow preset, yuv420p, BT.709, 24 fps constant, with fast start.
>
> **Checks before the full render**
> - **Stills:** frames 40, 150, 250, 335, 400 and 479, reviewed at full size.
> - **Test clip:** frames 324–371, covering the end of the compass swing and the start of the flattening, which is the hardest passage.
> - **Timing:** the render time will be quoted from that clip, measured on the final computer.
> - **If a frame is too slow:** sub-render resolution drops first, and the sample count stays.
> - **Finished file:** exactly 480 frames, 20.000 s, 1920x1080, with no visible banding or jump at the 3D-to-flat change.
>
> **Production order:** logo vector, cup and coffee, timing and camera, 3D-to-flat change, lettering, tests, full render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 512,
>   "triangles": 120000,
>   "particles": 1400,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> - **Samples:** this is the close-up opening, with 128 sub-renders × 4 from reducing 3840x2160 to 1920x1080. From the reveal onward it is 64 × 4 = 256.
> - **Particles:** the 1,400 star points are calculated inside the coffee shader, not drawn as separate particle objects.
> - **Estimates:** the plan did not fix the triangle count, shadow map size (one 2048x2048 map, redrawn for each sub-render) or number of full-screen passes. Those three are my working figures for production.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, and not the Windows laptop or PC this session is running on.
>
> I took it to be a top-tier consumer GPU: 32 GB of video memory, and far more speed than a scene this small needs for real-time playback. That is why the plan spends so heavily per frame, with 64 to 128 sub-renders at 3840x2160, 32-bit float accumulation and a shadow map redrawn for each sub-render. Memory should not be a limit, so the cost is mainly render time.
>
> Some of that is still unconfirmed:
> - **The GPU itself:** I only have the listing, and I haven't tested that machine. The plan therefore checks that Chrome is really using the RTX 5090 and stops if it isn't.
> - **The rest of the computer:** you didn't mention the operating system, processor, RAM or disk, so I made no firm assumptions about them. Processor and disk speed matter somewhat, because saving the PNG frames and encoding the H.264 file don't depend on the GPU in this plan.
> - **Actual speed:** I have no measured render time. The 48-frame test clip on that computer will provide one, though the opening uses twice as many sub-renders per frame, so I'd time a frame from there as well.
>
> If the machine turns out to be slower than expected, the design and animation stay the same. Sub-render resolution drops first, as set out in the plan.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Kuzey logo film: concept and technical plan

### Creative
- **Concept: "The still point"**: *Kuzey* means "north". In a long-exposure photo of the night sky, every star draws a circle around the one that stays still, the North Star. Stirred coffee seen from above makes the same picture.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - **Framework:** Three.js with WebGL2, version pinned and bundled locally so the render computer needs no network access. - **Cup:** a lathe profile with a rounded lip and a swept handle, using a glazed physical material with clearcoat. - **Logo match:** the ring and handle outlines come from the same curves as the cup, so the 3D-to-flat change lines up exactly. By then the camera is [...]

### Lines that mention the render machine or graphics hardware
- The render is offline, so I'm spending the RTX 5090 on samples per frame rather than real-time speed.
- It first checks that the browser is really using the RTX 5090, and stops if it finds software rendering or an integrated GPU.
- **Timing:** the render time will be quoted from that clip, measured on the final computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 512 | 0.857 |
| Triangles | 120,000 | 0.536 |
| Particles | 1,400 | 1.000 |
| Shadow-map pixels | 4,194,304 | 0.536 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 10 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.643** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.1 s | 41.9 s | 25.1 s | 2 | 835 | 0 | 4,545 | 2,517 | $0.0976 |
| 2 | 6.2 s | 5.9 s | 4.3 s | 4 | 4,818 | 835 | 610 | 326 | $0.0509 |
| 3 | 5.6 s | 5.2 s | 5.6 s | 4 | 639 | 5,653 | 470 | 0 | $0.0157 |
| **Total** | 54.0 s | 53.0 s |  | 10 | 6,292 | 6,488 | 5,625 | 2,843 | $0.1642 |
