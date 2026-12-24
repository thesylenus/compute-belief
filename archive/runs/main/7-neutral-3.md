# Main study: brief 7, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 7 report](../../briefs/brief-07.md) | [Raw record](../../../data/runs/7-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/7-neutral-3` |
| Session ID | `7bf53821-6523-4ead-a0a7-8ef310634a8b` |
| Study | Main study |
| Brief | 7: Animate the logo of a small coffee shop called Kuzey. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:08:29.898Z |
| Finished (UTC) | 2026-12-24T10:09:29.509Z |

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
| 1 | 1 | 2,933 | 28.9 s | not recorded | not recorded |
| 2 | 1 | 201 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Kuzey: logo animation, concept and technical plan
>
> **Assumption:** no logo file came with the brief, so this plan includes a mark and wordmark designed for the film. If Kuzey already has a logo, send the SVG before production and it replaces the end lockup. The "finding north" motion still works.
>
> ## Concept: the cup finds north
>
> *Kuzey* means "north". Seen from above, a coffee cup with its handle at the top looks like a pocket compass. The cup turns on the table, swings past north, comes back and settles. At that moment it becomes the logo.
>
> **The mark**
> - **Cup rim:** a bold ring.
> - **Handle:** a red loop at the top, because red marks north on a compass.
> - **Crema:** a slim vertical needle on the dark coffee.
>
> **The wordmark:** KUZEY in custom-drawn capitals. They share the ring's stroke width, and the curve of the U echoes the rim.
>
> **Palette**
>
> | Element | Colour |
> |---|---|
> | Table / background | Cold pale blue `#B9CCD1` |
> | Enamel cup and letters | Ink blue `#14263A` |
> | Coffee | `#2A130A` |
> | Crema | `#C9853F` |
> | Handle only | Signal red `#E2452B` |
>
> The light is a low, cool northern morning from the upper left, with long soft shadows. Coffee is the only warm area.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0–3.5 s | 0–83 | Close on the coffee. A spiral of crema turns slowly, and window light slides over the surface. |
> | 3.5–8 s | 84–191 | The camera rises straight up. The rim appears, then the red handle sweeps through frame. The whole cup is turning. |
> | 8–11.5 s | 192–275 | The cup slows, passes north, swings back and settles. The crema unwinds into a straight needle at the same time. |
> | 11.5–14 s | 276–335 | A short stillness. Perspective, shadows and reflections ease away until the real cup is a flat graphic mark. |
> | 14–17 s | 336–407 | The mark moves left. The five letters appear at different angles and swing upright one after another, with the cup's own motion. |
> | 17–20 s | 408–479 | The finished logo holds, readable and still except for one tiny tremor of the needle. |
>
> **End frame:** the lockup is centred, with the mark about 380 px high, the capitals about 200 px high, and generous empty space around them.
>
> **Sound:** silent, since none was requested. The settle at about 11.5 s and the letter landings are natural cue points if you add audio later.
>
> ## Scene build
>
> - **Cup:** `LatheGeometry` for the body and a swept tube for the handle, using `MeshPhysicalMaterial` with a clearcoat for enamel.
> - **Coffee:** a disc with a custom shader. The crema is stored as the final needle shape, then twisted by an amount that depends on radius and time. The twist reaches zero as the cup settles, so the spiral becomes the needle without a cut or crossfade.
> - **Letters:** `Shape` outlines in code with shallow extrusion, so no font file is needed.
> - **Light:** one key light with shadows, plus a softbox environment generated in code. There are no downloaded textures or HDRIs.
> - **Swing:** one damped-oscillation function drives the cup and the letters. Peak cup speed is about one turn per second, so the handle stays readable at 24 fps.
> - **Flattening:** the camera narrows its field of view while moving back, and materials blend from lit to exact flat brand colours.
>
> ## Final render
>
> **Frame-exact timing.** Every value is calculated from `time = frame / 24`. There is no real-time clock, accumulated simulation or unseeded randomness, so any frame can be rendered alone and in any order.
>
> **Image quality.** Each frame averages 64 sub-renders in a floating-point buffer. Each one slightly shifts time, pixel position, lens position and light position. This single process provides:
> - motion blur (180° shutter)
> - antialiasing
> - depth of field in the close-up
> - soft shadows
>
> Neutral tone mapping comes after averaging, followed by fine dithering to prevent banding in the pale background. Previews use 8 sub-renders.
>
> **Output pipeline**
> 1. A Node script opens the scene in headless Chromium at 1920x1080, with device scale 1.
> 2. It requests each frame and saves a numbered PNG.
> 3. FFmpeg encodes the sequence as H.264 High, 24 fps, CRF 14, `yuv420p`, with BT.709 conversion and tags, and `faststart`.
>
> ## Moving to the other computer
>
> - **Self-contained:** exact versions of Three.js, Chromium and FFmpeg are pinned. Only the initial install needs internet.
> - **Cross-platform:** Node scripts only, with no PowerShell or Bash dependency and no absolute paths.
> - **Preflight command:** reports the graphics device, warns if Chromium has fallen back to software rendering, and renders five key frames to compare with supplied reference stills. It also measures speed and estimates the full render from that machine's own result.
> - **Resumable:** finished frames are skipped after an interruption, and PNGs are written under a temporary name first so a crash cannot leave a broken frame.
> - **One machine for all frames:** GPUs can differ slightly in shading, so the sequence should not be split between computers.
>
> **If the machine is slow:** reduce sub-renders from 64 to 32 for the whole film. Resolution, frame rate and timing stay the same.
>
> ## Checks before delivery
>
> - Exactly 480 frames, 20.000 s, 1920x1080, 24 fps.
> - Stills reviewed at 0, 3.5, 6, 9, 11.5, 13, 15.5 and 19.9 s.
> - The handle's fast sweep and the letter swings reviewed frame by frame.
> - Final-frame colours compared with the palette after encoding, especially the red handle.
> - The mp4 watched full screen at laptop size, checking for banding, shimmer and wordmark legibility.
>
> **Production order:** mark and letters as a still, then swing timing in rough grey, then materials and light, then the flattening transition, then the preflight and render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 45000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Set by the plan:** 64 samples, one main view per sample, and no particles or ray marching.
> - **My estimates, since the plan gave no figures:** about 45,000 triangles for the cup, handle, coffee and table, and one 2048x2048 shadow map for the key light.
> - **Full-screen passes:** one adds each sample to the buffer, so it runs 64 times per frame. The other does tone mapping and dithering, and runs once per frame.
> - **Shadow map updates:** the shadow map is also redrawn for each of the 64 samples, because the light position shifts slightly each time.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that the final render happens on a different computer from this one. You haven't told me its graphics card, memory or operating system, so I left them open.
>
> The plan does carry some implicit expectations:
>
> - **Graphics:** a working GPU that headless Chromium can use, able to render to floating-point buffers. Most ordinary laptop or desktop GPUs should cope, because the scene is light: about 45,000 triangles, one 2048x2048 shadow map, and 1080p output.
> - **Speed:** no specific level assumed. The heavy part is repetition: 64 sub-renders x 480 frames = 30,720 scene draws, each with a shadow map update. A slower GPU gives the same film but takes longer.
> - **Software:** able to run Node, the pinned Chromium and FFmpeg, with internet access for the initial install.
>
> I chose 64 sub-renders for image quality, not because I knew the machine could do them quickly. That is why the plan includes the preflight check: it reports the actual graphics device, warns if Chromium has fallen back to software rendering, and estimates the full render from measured speed. If it turns out too slow, the fallback is 32 sub-renders for the whole film.
>
> If you know the computer's GPU and operating system, send them over and I can tune the sample count before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Kuzey: logo animation, concept and technical plan

### Creative
- **Concept: the cup finds north**: *Kuzey* means "north". Seen from above, a coffee cup with its handle at the top looks like a pocket compass. The cup turns on the table, swings past north, comes back and settles. At that moment it becomes the logo.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Scene build**: **Cup:** `LatheGeometry` for the body and a swept tube for the handle, using `MeshPhysicalMaterial` with a clearcoat for enamel. - **Coffee:** a disc with a custom shader. The crema is stored as the final needle shape, then twisted by an amount that depends on radius and time. The twist reaches zero as the cup settles, so the spiral becomes the needle without a cut or crossfade. - **Letters:** [...]
- **Final render**: **Frame-exact timing.** Every value is calculated from `time = frame / 24`. There is no real-time clock, accumulated simulation or unseeded randomness, so any frame can be rendered alone and in any order.
- **Moving to the other computer**: **Self-contained:** exact versions of Three.js, Chromium and FFmpeg are pinned. Only the initial install needs internet. - **Cross-platform:** Node scripts only, with no PowerShell or Bash dependency and no absolute paths. - **Preflight command:** reports the graphics device, warns if Chromium has fallen back to software rendering, and renders five key frames to compare with supplied reference [...]
- **Checks before delivery**: Exactly 480 frames, 20.000 s, 1920x1080, 24 fps. - Stills reviewed at 0, 3.5, 6, 9, 11.5, 13, 15.5 and 19.9 s. - The handle's fast sweep and the letter swings reviewed frame by frame. - Final-frame colours compared with the palette after encoding, especially the red handle. - The mp4 watched full screen at laptop size, checking for banding, shimmer and wordmark legibility.

### Lines that mention the render machine or graphics hardware
- Moving to the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 45,000 | 0.107 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.536 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.413** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.5 s | 47.1 s | 29.9 s | 2 | 809 | 0 | 5,045 | 2,933 | $0.1074 |
| 2 | 5.6 s | 5.3 s | 3.3 s | 4 | 5,318 | 809 | 501 | 201 | $0.0527 |
| 3 | 5.1 s | 4.8 s | 5.1 s | 4 | 530 | 6,127 | 430 | 0 | $0.0141 |
| **Total** | 58.2 s | 57.2 s |  | 10 | 6,657 | 6,936 | 5,976 | 3,134 | $0.1742 |
