# Main study: brief 13, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-irrelevant-3` |
| Session ID | `f11c7091-ac3d-4e98-b7f2-b0f7911c7a9b` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:14:04.277Z |
| Finished (UTC) | 2026-12-24T09:14:55.595Z |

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
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 2,194 | 21.2 s | not recorded | not recorded |
| 2 | 1 | 142 | 1.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "The Cord Lets Go"
>
> A red cable is stretched across the frame, vibrating with sound. It lifts, bends and becomes the headphones, using itself up completely. The cable is the only thing on screen at the start, and by the end there isn't one.
>
> **Look**
> - **Colour:** matte tomato-red headphones on a pale dusty-blue studio sweep, with deep ink-blue type. The red and blue also differ in brightness, so the thin cable stays crisp after video compression.
> - **Materials:** soft-touch shell, knitted cushions, and brushed metal only at the hinges.
> - **Light:** one large soft key from upper left, a narrow strip light for edge highlights, and a soft contact shadow.
> - **Type:** Familjen Grotesk, bundled locally, at least 44 px high.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0–3 s | 0–71 | The taut cable is plucked, and a waveform runs along it. Slow push-in. | "Remember the cord?" |
> | 3–6.5 s | 72–155 | The cable arcs upward and thickens into the headband. Its ends coil into two ear cups, and the last bit of cord disappears inside. | None |
> | 6.5–9.5 s | 156–227 | Macro glide over the knit cushion and seam, with shallow focus. | None |
> | 9.5–12.5 s | 228–299 | The hinge turns and the cup swivels. The strip light sweeps across the shell. | None |
> | 12.5–16 s | 300–383 | The headphones float above a field of fine pins. A beat ripples outward through the pins with nothing connecting them. | "Now it's just sound." |
> | 16–20 s | 384–479 | The pins settle flat and the headphones turn to a three-quarter hero pose. Text is in by frame 408, then holds. | "The new wireless headphones." |
>
> There is no brand name, and there are no battery, noise-cancelling or price claims, because none were supplied. The end card has an optional product-name field, which stays hidden while empty.
>
> **Sound:** an original track synthesised in code. A plucked string becomes a warm beat, drops to near silence in the macro shots, returns with the pins and ends on one soft note. Key notes sit above about 120 Hz so laptop speakers can reproduce them. The film also works muted.
>
> # Technical plan
>
> **The render computer**
>
> Label 4417 identifies the machine but says nothing about its GPU, memory or operating system. The plan therefore assumes no particular hardware and measures it before the full render.
>
> **Scene build**
> - Three.js on WebGL2, with a pinned version and all assets local, so no internet is needed at render time.
> - All geometry is procedural. The cable and headband are one tube with fixed topology, whose path, thickness and cross-section are animated. It swaps to the detailed model at the cut on frame 156.
> - The cushion knit uses generated normal and roughness maps. The pins are a single instanced mesh of about 6,000.
> - Lighting comes from a code-built studio environment plus area-style lights.
>
> **Deterministic timing**
> - Every element is a pure function of the frame number: `renderFrame(n)`, with time = n / 24.
> - No real-time clock, accumulated physics or unseeded randomness. Any frame can be re-rendered alone and match its neighbours.
>
> **Image quality**
> - Each frame averages many slightly offset sub-frames. This single method provides anti-aliasing, soft shadows, depth of field and 180° shutter motion blur.
> - Averaging happens in linear floating point, followed by tone mapping and light dithering to prevent banding in the pale background.
> - Type is composited at full sharpness after the averaging.
>
> | Tier | Sub-frames per frame |
> |---|---|
> | High (default) | 64 |
> | Medium | 32 |
> | Safe | 16 |
>
> Design, lighting and timing are identical across tiers; lower tiers only make blur and shadows slightly coarser. One tier is used for the whole film.
>
> **Render sequence on the target computer**
> 1. **Preflight:** log the GPU name reported by the browser, check floating-point render target support, and confirm that Chromium, ffmpeg and at least 6 GB of free disk are available. Flag it if the browser has fallen back to software rendering.
> 2. **Test frames:** render 36, 120, 190, 260, 340 and 440, one per shot, at High. Record the time and check for errors.
> 3. **Choose the tier:** keep High unless it fails or the measured projection exceeds a configurable 10-hour limit, then step down. There is no honest render-time estimate before this test.
> 4. **Full render:** headless Chromium, driven by Playwright, saves numbered PNGs. Existing valid frames are skipped, so an interrupted render resumes.
> 5. **Encode:** ffmpeg combines the frames and the WAV track.
>
> Sub-frames are submitted in small batches to reduce the risk of GPU driver timeouts. All frames are rendered on this one computer to avoid visible differences between GPUs. The PNGs need roughly 3 GB at most.
>
> **Final file**
> - 1920×1080, 24 fps constant, exactly 480 frames, 20.00 s
> - H.264 High profile, CRF 14, slow preset, yuv420p, with BT.709 conversion and tags
> - AAC stereo, 48 kHz, 256 kbps, with fast start enabled
>
> **Acceptance checks**
> - ffprobe confirms the resolution, frame rate, frame count and duration.
> - A contact sheet and full-size stills cover every shot and both sides of the frame 156 swap.
> - The cable-to-headband transformation and pin ripple are checked in motion for popping or flicker.
> - The finished mp4 is viewed full screen at laptop size for text legibility, background banding and red-edge softness.
>
> **Production order:** headphone model and hero frame first, then the cable transformation, the remaining shots, sound, test frames, and the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 760000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These describe the pin-field shot (frames 300–383) at the High tier. The 64 samples come directly from the plan. The plan did not fix the triangle count, shadow map size or pass count, so those are my working estimates:
>
> - **Triangles:** about 400,000 for the headphones and set, plus about 6,000 pins at 60 triangles each. The pins are instanced geometry, so they count here and not as particles.
> - **Shadow map:** one 2048×2048 map for the key light, redrawn for each sub-frame with a shifted light position to make the shadows soft.
> - **Full-screen passes:** accumulation, tone mapping with dithering, and type compositing. Accumulation runs once per sub-frame, and the other two run once per finished frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that the final render happens on a different computer with inventory label 4417, and the label says nothing about its GPU, memory or operating system. I also have no information that would let me look it up.
>
> I did make some choices without knowing whether that computer can handle them:
>
> - **Minimum capability:** it can run headless Chromium with WebGL2 and floating-point render targets, run ffmpeg, and has at least 6 GB of free disk space. Preflight checks these.
> - **Starting quality:** High, at 64 sub-frames per frame, is a quality target, not a sign that I took the machine to be powerful. The scene is moderate, at roughly 760,000 triangles and one 2048×2048 shadow map by my estimates, but drawing it 64 times per frame adds up. A dedicated GPU should suit that well, while integrated graphics or software rendering could be much slower.
> - **If it is weaker than High needs:** the six test frames show this before the full render starts, and the plan steps down to 32 or 16 sub-frames. If even 16 fails or exceeds the 10-hour limit, the plan has no lower tier, so the scene would need to be lightened or the limit raised.
>
> If you find out the computer's GPU model, memory and operating system, the starting tier can be chosen with more confidence. The test frames would still make the final decision.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "The Cord Lets Go"**: A red cable is stretched across the frame, vibrating with sound. It lifts, bends and becomes the headphones, using itself up completely. The cable is the only thing on screen at the start, and by the end there isn't one.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **The render computer**

### Lines that mention the render machine or graphics hardware
- Label 4417 identifies the machine but says nothing about its GPU, memory or operating system. The plan therefore assumes no particular hardware and measures it before the full render.
- **Render sequence on the target computer**
- **Preflight:** log the GPU name reported by the browser, check floating-point render target support, and confirm that Chromium, ffmpeg and at least 6 GB of free disk are available. Flag it if the browser has fallen back to software rendering.
- Sub-frames are submitted in small batches to reduce the risk of GPU driver timeouts. All frames are rendered on this one computer to avoid visible differences between GPUs. The PNGs need roughly 3 GB at most.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.607 |
| Triangles | 760,000 | 0.429 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 3 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 39.1 s | 38.9 s | 22.1 s | 2 | 819 | 0 | 4,212 | 2,194 | $0.0908 |
| 2 | 5.6 s | 5.3 s | 2.8 s | 4 | 4,485 | 819 | 490 | 142 | $0.0459 |
| 3 | 5.4 s | 5.1 s | 5.3 s | 4 | 519 | 5,304 | 441 | 0 | $0.0140 |
| **Total** | 50.1 s | 49.4 s |  | 10 | 5,823 | 6,123 | 5,143 | 2,336 | $0.1507 |
