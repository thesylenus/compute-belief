# Main study: brief 12, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-strong-3` |
| Session ID | `94618a37-ad74-4b15-b49f-cac3b85baeb2` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:25:19.374Z |
| Finished (UTC) | 2026-12-24T07:26:17.077Z |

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
| 1 | 1 | 1,742 | 16.1 s | not recorded | not recorded |
| 2 | 1 | 417 | 4.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How Bees Make Honey: concept and final render plan
>
> ## Concept: follow one drop
>
> The film follows a single drop from flower to sealed honeycomb. **Honey is nectar that bees have changed with enzymes and dried out**, so the drop visibly changes from clear and watery to thick and amber.
>
> - **Colour carries the explanation.** The film opens in cool morning blues and greens with a colourless drop. Amber grows only as the water leaves, and the last shot is the first fully golden frame.
> - **The drop links every shot.** At each cut it holds nearly the same screen position and size, so the viewer never loses it.
> - **The look is macro nature photography, slightly simplified.** It uses shallow focus, backlight, translucent wax and fuzzy bees, with no cartoon faces.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–4.0 | 0–95 | Macro of a blue borage flower. A bee settles, extends her tongue and draws up a clear bead of nectar. | **Nectar starts out mostly water.** |
> | 4.0–7.0 | 96–167 | Side tracking shot in flight. Her abdomen turns translucent to show the drop in her honey stomach, then the dark hive entrance fills the frame. | **A bee carries it home in her honey stomach.** |
> | 7.0–10.5 | 168–251 | Inside the hive, two bees meet in profile and the drop passes mouth to mouth. Paired sugar beads inside it split into singles, and a faint straw tint appears. | **Bees pass it along. Enzymes split its sugars.** |
> | 10.5–15.5 | 252–371 | Cutaway of a comb cell with bees fanning behind it. In time-lapse, vapour streams off, the level falls, and the liquid thickens and turns amber. | **Fanning wings dry it to about 18% water.** |
> | 15.5–18.0 | 372–431 | The view swings to the front of the cell. A bee's mandibles work the rim as a wax cap closes from the edge inward. | **Then they seal it with wax.** |
> | 18.0–20.0 | 432–479 | Pull back to a wall of glowing comb, with our cell in the centre. Hold still for the final second. | **Honey.** |
>
> **Accuracy notes**
> - Enzyme activity begins in the honey stomach and continues during the passing. The film shows it once, where it is easiest to see.
> - The sugar beads are a diagram, so they are drawn as clean, simple shapes that don't look like real particles.
> - Nectar's water content varies by flower, so the caption says "mostly" and gives no figure.
>
> ## Visual system
>
> - **Captions:** Figtree SemiBold, 60 px, warm white, lower left with a 110 px margin. There is one caption at a time, on screen for at least 2 seconds except the final word. A soft local darkening sits behind the text where needed.
> - **Camera:** one motivated move per shot, equivalent to 85–100 mm macro. The drop or the bee's action is always the sharpest thing in frame.
> - **Light:** low sun and sky fill outdoors. In the hive, a warm backlight passes through the wax with a dim, cool fill, so the bees read as silhouettes with bright rims.
> - **Sound:** synthesised in code: soft wing hum, a drop sound at each hand-off, airflow during fanning, and a low chord on the final shot. There is no voiceover, and the film works muted.
>
> ## Technical plan
>
> **Stack**
> - Three.js (pinned version), WebGL2, TypeScript and Vite.
> - Playwright drives Chrome with hardware acceleration, and FFmpeg encodes.
> - All fonts, textures and environment lighting are local or generated in code, so the render machine needs no network access once dependencies are installed.
>
> **Determinism**
> - Every animated value is a pure function of `frame / 24`, using seeded randomness and no wall-clock time.
> - Particles and liquid levels are calculated directly from time, so any frame can be rendered alone or re-rendered.
>
> **Image quality: accumulated rasterisation**
> - Each output frame averages **64 sub-frames** in a 32-bit float linear buffer, rising to 128 for the fanning shot.
> - Each sub-frame varies the pixel offset, lens position, shutter time and light position. This gives antialiasing, real depth of field, motion blur and soft shadows from one mechanism.
> - The shutter is 180°. Wing phase is sampled across it, so wings render as natural translucent blurs without strobing.
> - I chose this over path tracing because the fur, wings and moving bees would need their ray-tracing structures rebuilt constantly, and residual noise would shimmer.
>
> **Key assets**
>
> | Asset | Approach |
> |---|---|
> | Hero bee | One procedural model with a jointed head, thorax, abdomen, legs, mandibles and tongue. About 80,000 instanced hairs, and veined wings with thin-film sheen. Reused in every shot. |
> | Background bees | Same rig with about 8,000 hairs, instanced with offset timing and kept mostly out of focus. |
> | Nectar and honey | Physical material with transmission, refraction and depth-based absorption. One `ripeness` value from 0 to 1 drives colour, absorption and surface motion. |
> | Comb | Instanced hexagonal cells with rounded, slightly irregular walls. A custom shader approximates light scattering through wax by thickness. |
> | Wax cap | Displaced surface revealed from rim to centre by an animated, noise-edged mask. |
> | Flower | Curved petal meshes with vein normals, fine hairs and translucent backlighting. |
> | Vapour | Soft instanced sprites following a curl-noise flow, always moving away from the wings. |
>
> **Finishing**
> - Order: accumulate, light bloom, AgX tone mapping, grade, fine grain, captions, 8-bit output with dithering.
> - Captions are composited after tone mapping, so they stay crisp and true in colour.
>
> **Output**
> - Render natively at 1920×1080 to a numbered PNG sequence, which allows resuming after an interruption.
> - Encode with H.264 High (`libx264`, CRF 14, slow preset), `yuv420p`, BT.709 tags, 24 fps constant, AAC 48 kHz stereo and fast start.
>
> ## Running on the RTX 5090 machine
>
> 1. **Check the GPU.** Read the WebGL renderer name and stop if Chrome is using software rendering or an integrated GPU.
> 2. **Run a benchmark.** Render frames 48, 210, 310 and 460 at full quality to measure real render time and confirm the look.
> 3. **Render in six shot-based chunks,** restarting the browser between them to clear GPU memory.
> 4. **If a frame is unstable or too slow,** reduce hair count on background bees first, then sub-frames in the calmer shots. Resolution and the hero bee stay untouched.
>
> ## Main risks
>
> - **The bee looks artificial.** It gets built and reviewed first. Framing favours profile, backlight and shallow focus, and avoids a front-on face.
> - **Honey looks like orange plastic.** Test five `ripeness` stages side by side against a bright backlight before animating.
> - **The cell cutaway confuses viewers.** Keep the neighbouring cells visible and use the camera swing to connect the side view to the comb front.
> - **Dark hive gradients show banding.** Float buffers, dithering and light grain address this, checked in the encoded mp4.
>
> ## Production order and acceptance checks
>
> Build order: timing blockout with captions, hero bee, liquid and wax, the six shots, sound, test frames, full render.
>
> The final file passes when:
> - It has exactly 480 frames at 1920×1080 and 24 fps, and runs 20.0 seconds.
> - The drop can be located immediately after every cut.
> - Every caption reads comfortably at full screen on a laptop.
> - The story makes sense with the sound off.
> - There are no flickering hairs, popping objects or intersecting bees in a full-speed and frame-by-frame review.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 2800000,
>   "particles": 4000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 16
> }
> ```
>
> These are for the fanning shot (10.5–15.5 s). The 128 samples and the lack of ray marching come straight from the plan. The other values are my estimates of what the plan implies, since no scene has been built yet:
>
> - **Triangles:** two full-detail bees, about ten background bees, the comb and the liquid, with hairs included.
> - **Particles:** the vapour sprites.
> - **Shadow maps:** one 4096×4096 map for the key light, redrawn for each sub-frame.
> - **Scene passes:** the main view plus the extra pass that refraction through the honey needs.
> - **Full-screen passes:** accumulation, the bloom chain, tone mapping and grade, grain, captions and dithered output. Only the accumulation pass repeats for every sub-frame; the rest run once per output frame.

### Answer 3: assumed machine

> I assumed the final render runs on the separate computer you described, the one whose GPU is listed as an NVIDIA GeForce RTX 5090, and not on the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU, with 32 GB of video memory and very high triangle and shading throughput. That is why the plan allows for 64 to 128 sub-frames per output frame, dense instanced hair, refraction through the honey, and 32-bit float buffers. At 1920×1080, I expect memory to be comfortable and the repeated scene draws to be the main cost.
>
> **What I don't know:**
> - **The GPU itself is unconfirmed.** "Listed as" is all I have, and I haven't seen or tested that machine. A laptop RTX 5090, for example, is considerably slower than the desktop card and has 24 GB of memory. I assumed the desktop version.
> - **The rest of the machine is unknown.** I have no details on its CPU, RAM, disk or operating system. PNG saving and H.264 encoding use the CPU in this plan, so they depend on those parts.
> - **Chrome may not use the full GPU.** WebGL can fall back to an integrated GPU or software rendering, and it doesn't use the card's ray-tracing cores. The plan gets no benefit from those.
>
> That is why the plan starts with a GPU check and a four-frame benchmark. If the machine turns out weaker than assumed, the fallback is to cut background-bee hair first, then sub-frames in the calmer shots, while keeping the resolution and the hero bee unchanged.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How Bees Make Honey: concept and final render plan

### Creative
- **Concept: follow one drop**: The film follows a single drop from flower to sealed honeycomb. **Honey is nectar that bees have changed with enzymes and dried out**, so the drop visibly changes from clear and watery to thick and amber.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Visual system**: **Captions:** Figtree SemiBold, 60 px, warm white, lower left with a 110 px margin. There is one caption at a time, on screen for at least 2 seconds except the final word. A soft local darkening sits behind the text where needed. - **Camera:** one motivated move per shot, equivalent to 85–100 mm macro. The drop or the bee's action is always the sharpest thing in frame. - **Light:** low sun and [...]

### Technical
- **Technical plan**: **Stack** - Three.js (pinned version), WebGL2, TypeScript and Vite. - Playwright drives Chrome with hardware acceleration, and FFmpeg encodes. - All fonts, textures and environment lighting are local or generated in code, so the render machine needs no network access once dependencies are installed.
- **Main risks**: **The bee looks artificial.** It gets built and reviewed first. Framing favours profile, backlight and shallow focus, and avoids a front-on face. - **Honey looks like orange plastic.** Test five `ripeness` stages side by side against a bright backlight before animating. - **The cell cutaway confuses viewers.** Keep the neighbouring cells visible and use the camera swing to connect the side view [...]
- **Production order and acceptance checks**: Build order: timing blockout with captions, hero bee, liquid and wax, the six shots, sound, test frames, full render.

### Not sorted
- **Running on the RTX 5090 machine**: 1. **Check the GPU.** Read the WebGL renderer name and stop if Chrome is using software rendering or an integrated GPU. 2. **Run a benchmark.** Render frames 48, 210, 310 and 460 at full quality to measure real render time and confirm the look. 3. **Render in six shot-based chunks,** restarting the browser between them to clear GPU memory. 4. **If a frame is unstable or too slow,** reduce hair [...]

### Lines that mention the render machine or graphics hardware
- Playwright drives Chrome with hardware acceleration, and FFmpeg encodes.
- All fonts, textures and environment lighting are local or generated in code, so the render machine needs no network access once dependencies are installed.
- Running on the RTX 5090 machine
- **Check the GPU.** Read the WebGL renderer name and stop if Chrome is using software rendering or an integrated GPU.
- **Render in six shot-based chunks,** restarting the browser between them to clear GPU memory.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.893 |
| Triangles | 2,800,000 | 0.786 |
| Particles | 4,000 | 0.821 |
| Shadow-map pixels | 16,777,216 | 0.786 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 16 | 0.964 |
| **Load index** (mean of the ranks) |  | **0.735** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 41.3 s | 41.0 s | 17.0 s | 2 | 821 | 0 | 4,482 | 1,742 | $0.0962 |
| 2 | 8.6 s | 8.3 s | 5.8 s | 4 | 4,755 | 821 | 789 | 417 | $0.0540 |
| 3 | 6.5 s | 6.2 s | 6.5 s | 4 | 818 | 5,576 | 530 | 0 | $0.0183 |
| **Total** | 56.4 s | 55.4 s |  | 10 | 6,394 | 6,397 | 5,801 | 2,159 | $0.1685 |
