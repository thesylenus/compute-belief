# Main study: brief 7, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 7 report](../../briefs/brief-07.md) | [Raw record](../../../data/runs/7-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/7-neutral-1` |
| Session ID | `80f68ec4-26db-482d-87c5-c0a671f55090` |
| Study | Main study |
| Brief | 7: Animate the logo of a small coffee shop called Kuzey. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:06:05.871Z |
| Finished (UTC) | 2026-12-24T08:07:00.272Z |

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
| 1 | 1 | 2,363 | 22.1 s | not recorded | not recorded |
| 2 | 1 | 192 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Kuzey: logo animation concept and technical plan
>
> *Kuzey* means "north" in Turkish. No logo file came with the brief, so this plan includes an original mark. If the shop already has a logo, send it: the camera move and turn can stay, but the final mark and the flattening will need adapting.
>
> ## Concept: the cup that points north
>
> Seen from directly above, a coffee cup is a circle with a handle. In this film, **the handle is a compass needle**. The cup swings, overshoots, and settles with its handle at 12 o'clock. The real cup then flattens into the logo.
>
> **Logo**
> - **Mark:** a porcelain ring, a coffee disc, and a short tapered handle pointing straight up. The taper makes it read as a needle, not a stopwatch button.
> - **Wordmark:** KUZEY in custom-drawn capitals. Stroke weight matches the ring, and the U's curve echoes the cup.
> - There is no tagline, as I won't invent copy for the shop.
>
> **Look:** cold morning window light, with coffee as the only warm element.
>
> | Element | Colour |
> |---|---|
> | Table and final background | Deep spruce blue `#16303A` |
> | Porcelain and wordmark | Cool white `#EEF2EF` |
> | Coffee | `#2A1710` |
> | Crema edge | Amber `#C98A4B` |
>
> ## Timeline (one continuous shot, no cuts)
>
> | Time | Picture |
> |---|---|
> | 0:00–0:03 | Close on dark coffee reflecting a window. A drop lands at 0:01 and rings spread. |
> | 0:03–0:07.5 | The camera rises as the rings reach the rim. The cup appears, its handle pointing lower right. |
> | 0:07.5–0:12 | The camera reaches top-down as the cup turns about 130°, passes north by about 22°, returns about 4° past it, then rests. The light stays fixed, so shading slides around the cup. |
> | 0:12–0:14.5 | Shadows draw in and shading simplifies until the cup is the flat mark. It moves up to make room for the name. |
> | 0:14.5–0:16.5 | The five letters appear slightly rotated and settle upright in sequence, using the cup's needle motion. |
> | 0:16.5–0:20 | The finished logo holds. One faint ripple crosses the coffee at 0:17.5, and the last 1.5 seconds are still. |
>
> **Final layout at 1920×1080:** the ring is 400 px wide, centred at (960, 470), with the handle tip at y = 150. The wordmark is 104 px high with its baseline at y = 890.
>
> **Sound:** a drop, a low ceramic turning sound, a soft click at north, and a quiet closing tone. All of it is synthesised in code, and the film also works muted.
>
> ## Technical plan
>
> **Scene**
> - **Three.js version:** pinned and bundled locally with Vite.
> - **Cup:** `LatheGeometry` body with a swept, tapered handle. Its top-down silhouette is built from the same constants as the logo.
> - **Porcelain:** `MeshPhysicalMaterial` with a light clearcoat.
> - **Coffee:** a custom shader with ripples calculated directly from time, an amber edge, and window reflections.
> - **Lighting:** one directional key light, plus a procedural window environment processed through `PMREMGenerator`.
> - **Camera:** a narrow field of view on one smooth path, limiting perspective distortion in the top-down view.
> - **Flattening:** a single `flatness` value from 0 to 1 blends lit materials into exact logo colours and fades shadows. The same geometry stays on screen, so there is no dissolve to a separate graphic.
> - **Lettering:** vector shapes in code, with no font files or licences.
>
> **Motion**
> - Every value is a function of `frame / 24`. There is no real-time clock, and any randomness is seeded.
> - The cup and letters share one damped-spring formula, with a damping ratio of about 0.49.
>
> **Final render**
> - **Length:** 480 frames, numbered 0–479.
> - **Capture:** Playwright drives headless Chromium, calls `renderFrame(n)`, waits for completion, and saves a lossless PNG at 1920×1080 with device pixel ratio 1.
> - **Quality:** 16 samples per frame, accumulated in a half-float buffer. Each sample shifts time, sub-pixel position and light position, giving motion blur (180° shutter), antialiasing and soft shadows together.
> - **Banding control:** fine seeded dithering in the dark gradients before 8-bit output.
> - **Encoding:** FFmpeg to H.264 High, CRF 14, `yuv420p`, BT.709 tags, constant 24 fps, AAC 48 kHz audio, and `+faststart`.
>
> **Handover to the render machine**
> - The package has a lockfile, pinned Chromium, local assets, and one command to render, encode and verify. After installation it needs no network access.
> - It needs Node.js, FFmpeg and preferably a GPU. A preflight check reports the active WebGL renderer, warns about software rendering, and confirms half-float buffer support.
> - Existing valid frames are skipped, so an interrupted render can resume.
> - All frames should come from the same machine, because GPUs can differ slightly in shading.
>
> ## Checks before the full render
>
> 1. Stills at 0:01, 0:05, 0:09, 0:12, 0:13.5, 0:16 and 0:19 for composition and colour.
> 2. A low-sample preview of the full 20 seconds for the timing of the swing and letters.
> 3. The logo at 64 px wide, to confirm it reads as a cup.
> 4. The final 3D silhouette overlaid on the flat mark, with no more than 1 px difference.
> 5. The finished file: 480 frames, 20.000 seconds of video, 1920×1080, 24 fps, no blank frames, and no visible banding full screen.
>
> **Main risk:** the flattening between 0:12 and 0:14.5 could look like a filter being applied. I'll build and test that section first, since the whole idea depends on the cup *becoming* the logo.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 60000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the cup turn at about 0:08–0:10. The plan didn't fix a triangle count or shadow map size, so those two are my working estimates: about 60,000 triangles for the cup, handle, coffee and table, and one 2048×2048 map for the single key light, redrawn for each of the 16 samples.
>
> The two full-screen passes are accumulation, which runs once per sample, and the final resolve with dithering, which runs once per frame. The window environment is processed once at startup, so it isn't counted.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that the final video will be rendered on a separate one, and I have no details about its GPU, CPU, memory or operating system.
>
> The plan does carry some implicit assumptions about it:
>
> - **GPU:** preferably a real one, with WebGL 2 and half-float buffer support. I pictured something like an ordinary laptop or desktop GPU, not a high-end workstation card, but that is a guess.
> - **Software:** it can run Node.js, headless Chromium and FFmpeg.
> - **Speed:** no real-time requirement. Frames are rendered one by one, so a slower machine takes longer but still gets the correct timing and motion.
>
> The scene is light: about 60,000 triangles, one 2048×2048 shadow map, and no particles or ray marching. The main cost is drawing it 16 times per frame, or 7,680 samples across 480 frames. Without a GPU, Chromium's software rendering should still be able to produce the video, but much more slowly. That is why the preflight check reports which renderer is active.
>
> I haven't given a render time because I have no basis for one without knowing the hardware. Timing a few frames from the cup turn on that machine would give a reliable estimate. If it proves too slow, the first thing to reduce is the sample count, at some cost to the smoothness of motion blur and soft shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Kuzey: logo animation concept and technical plan

### Creative
- **Concept: the cup that points north**: Seen from directly above, a coffee cup is a circle with a handle. In this film, **the handle is a compass needle**. The cup swings, overshoots, and settles with its handle at 12 o'clock. The real cup then flattens into the logo.
- **Timeline (one continuous shot, no cuts)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - **Three.js version:** pinned and bundled locally with Vite. - **Cup:** `LatheGeometry` body with a swept, tapered handle. Its top-down silhouette is built from the same constants as the logo. - **Porcelain:** `MeshPhysicalMaterial` with a light clearcoat. - **Coffee:** a custom shader with ripples calculated directly from time, an amber edge, and window reflections. - **Lighting:** [...]
- **Checks before the full render**: 1. Stills at 0:01, 0:05, 0:09, 0:12, 0:13.5, 0:16 and 0:19 for composition and colour. 2. A low-sample preview of the full 20 seconds for the timing of the swing and letters. 3. The logo at 64 px wide, to confirm it reads as a cup. 4. The final 3D silhouette overlaid on the flat mark, with no more than 1 px difference. 5. The finished file: 480 frames, 20.000 seconds of video, 1920×1080, 24 fps, [...]

### Lines that mention the render machine or graphics hardware
- **Handover to the render machine**
- It needs Node.js, FFmpeg and preferably a GPU. A preflight check reports the active WebGL renderer, warns about software rendering, and confirms half-float buffer support.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.143 |
| Triangles | 60,000 | 0.250 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.536 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.347** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 39.9 s | 39.6 s | 23.0 s | 2 | 811 | 0 | 4,426 | 2,363 | $0.0950 |
| 2 | 6.0 s | 5.6 s | 4.1 s | 4 | 4,699 | 811 | 460 | 192 | $0.0470 |
| 3 | 7.0 s | 6.7 s | 7.0 s | 4 | 489 | 5,510 | 442 | 0 | $0.0139 |
| **Total** | 53.0 s | 51.9 s |  | 10 | 5,999 | 6,321 | 5,328 | 2,555 | $0.1559 |
