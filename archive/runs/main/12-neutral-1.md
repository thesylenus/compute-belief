# Main study: brief 12, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-neutral-1` |
| Session ID | `e02ec936-be12-4788-b74e-14b1c7015509` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:00:11.053Z |
| Finished (UTC) | 2026-12-24T08:01:17.273Z |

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
| 1 | 1 | 2,187 | 21.7 s | not recorded | not recorded |
| 2 | 1 | 467 | 5.1 s | not recorded | not recorded |
| 3 | 1 | 68 | 0.9 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and plan
>
> ## Concept: follow one drop
>
> The film follows a single drop from flower to sealed honeycomb. Honey is nectar that bees have changed chemically and dried out, so the drop shows the explanation: it starts pale and runny and ends small, thick and amber.
>
> - **The drop is always the subject.** It stays near the centre of frame, and cuts match on its position and size.
> - **One number tracks the change.** A small "Water" readout falls from about 70% to about 18%.
> - **Only the liquid is glossy.** Bees are fuzzy, wax is soft and matte, and petals are velvety, so the eye always finds the drop.
> - **Colour follows the story.** It opens on cool blue-violet borage flowers in morning light, then moves into a dark brown hive lit through the wax. Saturated amber is held back until the nectar becomes honey.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.5 | 0–83 | Macro on a borage flower, with the bee already arriving in frame 0. Its tongue reaches the nectar and the drop lifts. The readout appears at 70%. | **Honey starts as nectar, which is mostly water.** |
> | 3.5–7.0 | 84–167 | Side view in flight. The abdomen turns translucent to show the drop in the honey stomach, separate from the gut. Paired sugar beads split in two as enzymes touch them. | **In the bee's honey stomach, enzymes split its sugars.** |
> | 7.0–10.5 | 168–251 | Dark hive, two bees face to face. The drop passes from tongue to tongue and warms slightly in colour. | **In the hive, bees pass it mouth to mouth.** |
> | 10.5–15.0 | 252–359 | The drop is placed in a wax cell. Bees fan behind it, vapour streams off, and the drop shrinks to about a third as it turns amber. The readout runs down to 18%. | **Beating wings dry it until it thickens.** |
> | 15.0–17.5 | 360–419 | Other finished drops fill the cell in time-lapse. A wax cap closes from the rim inward. | **At about 18% water, it's honey. Wax seals it in.** |
> | 17.5–20.0 | 420–479 | Pull back to a glowing wall of capped cells with bees at work. The last second is almost still. | **One drop among thousands.** |
>
> **Accuracy notes**
> - Nectar's water content varies widely by plant, so 70% is a typical figure.
> - Going from 70% to 18% water leaves roughly a third of the volume, which sets how far the drop shrinks.
> - Cells tilt slightly upward, as in real comb.
> - Bees have four wings, six legs and elbowed antennae, and all the bees shown are female workers.
> - The sugar beads are a diagram, so they are drawn flatter than the realistic elements.
>
> ## Look
>
> - **Camera:** long macro lens feel (25–30° field of view), shallow focus on the drop, and one slow, motivated move per shot.
> - **Text:** Familjen Grotesk, bundled locally. Captions are 56 px at lower left, the readout number is 80 px at lower right, and both sit inside 96 px margins. Each caption holds for at least 2 seconds over a calm, dark part of the frame.
> - **Palette:** borage `#5B6FD6`, hive shadow `#1E120B`, wax `#E9CF9A`, nectar `#F3EBC8`, honey `#D9820F`, text `#FFF6E3`.
>
> ## Technical plan
>
> **Structure**
> ```
> src/main.js        renderer, frame loop, renderFrame(n)
> src/timeline.js    shot ranges, easing, captions, water value
> src/shots/         flower, flight, handoff, drying, capping, comb
> src/models/        bee, flower, comb, drop
> src/materials/     honey, wax, fur, petal, wing
> src/overlay.js     captions and readout
> audio/synth.js     soundtrack written to WAV
> render.mjs         frame capture, resume, encode
> ```
>
> **Determinism.** Every frame is a pure function of its number: `t = n / 24`, seeded random numbers, and no clocks or accumulated simulation. Any frame can be rendered alone, so an interrupted render can resume.
>
> **Models, all procedural**
> - **Bee:** one parametric rig with lathed body segments, jointed legs, a segmented tongue and about 40,000 instanced hairs. Background bees use a lighter version.
> - **Comb:** instanced hexagonal cells with rounded rims and small irregularities. The hero cell is separate, higher-detail geometry.
> - **Drop:** a sphere deformed by shader for stretch, wobble and contact flattening. The handoff uses a metaball surface so the liquid necks and separates believably.
>
> **Materials**
> - **Honey:** `MeshPhysicalMaterial` with transmission. One `ripeness` value from 0 to 1 drives colour, absorption, refraction (about 1.38 to 1.49) and wobble damping, so the change stays consistent across shots.
> - **Wax:** physical material with a custom translucency term for backlighting.
> - **Light:** a generated studio environment plus key and rim lights per shot, with no downloaded HDRIs.
>
> **Motion blur and antialiasing.** Each frame averages 16 jittered sub-frames over a 180° shutter in a floating-point buffer. This gives smooth edges, real wing blur and depth of field in one system. Wing phase is spread across the sub-frames so the wings never strobe at 24 fps.
>
> **Finish.** Restrained bloom on honey highlights, AgX tone mapping, a light vignette and fine grain to prevent banding in the dark hive. Text is composited afterwards so it stays sharp.
>
> **Sound.** The soundtrack is synthesised in code: wing buzz, a soft drop sound, a fanning drone that swells during drying, and a warm chord when the cap closes. The film also works fully on mute.
>
> ## Final render on the other machine
>
> - **Self-contained project:** pinned Three.js and Playwright versions with a lockfile, and local fonts. Once dependencies and Chromium are installed, rendering needs no network.
> - **Requirements:** Node LTS, FFmpeg and preferably a GPU. The script logs which graphics renderer is active and warns if it has fallen back to software.
> - **Capture:** headless Chromium at 1920×1080 with device scale 1, saving a numbered PNG sequence and skipping valid existing frames.
> - **Encode:** H.264 High, CRF 14, `yuv420p`, 24 fps constant, BT.709 conversion and tags, AAC 192 kbps at 48 kHz, fast start.
> - **Quality setting:** `--samples 4` for previews, `16` for the final, `32` if wing blur looks grainy.
> - **Final check:** `ffprobe` confirms 1920×1080, 24 fps, 480 frames and 20.0 seconds.
>
> ## Production order and checks
>
> 1. Build the timeline, captions and grey-box shots, then check pacing at low resolution.
> 2. Build the drop and the hero bee first, since the film depends on them.
> 3. Finish the six shots, then review a still from the start, middle and end of each.
> 4. Check the shot joins frame by frame for drop position, colour and water value.
> 5. Add sound, run a full preview, then hand over the final render command.
>
> | Risk | Fallback |
> |---|---|
> | Bee looks artificial in close-up | Frame tighter on the tongue and drop, with the body in soft focus |
> | Refraction is noisy or slow | Use environment-only refraction with a painted interior gradient |
> | Handoff surface flickers | Use two deforming drops joined by a modelled neck |
> | Render machine has no GPU | Drop to 8 samples and use fewer hairs on background bees |
>
> The next step is production, starting with the timeline and grey-box pass.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 750000,
>   "particles": 2000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 15
> }
> ```
>
> Only the 16 samples and the second scene pass (honey transmission) follow directly from the plan. The rest are my estimates, since nothing is built yet:
>
> - **Triangles:** the mouth-to-mouth handoff, with two hero bees at about 40,000 hairs each plus the comb.
> - **Particles:** the vapour in the drying shot, so this peak falls in a different shot from the triangle peak.
> - **Shadow maps:** the plan doesn't specify shadows. I assumed one 2048×2048 map for the key light.
> - **Raymarching:** 0 assumes the handoff's metaball surface is built as a mesh.
> - **Full-screen passes:** about 12 for bloom, plus accumulation, the final grade and the text composite. Accumulation repeats for each sample; the others run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the render would happen on a separate one, so I don't know its GPU, memory or operating system, and I should have said that more clearly in the plan.
>
> Implicitly, I had in mind an ordinary desktop or laptop with a mid-range dedicated GPU, able to run Node, FFmpeg and headless Chromium. The plan needs WebGL 2 with floating-point render targets, and enough graphics memory for 1080p buffers, one 2048×2048 shadow map and roughly 750,000 triangles per pass. Those are modest demands for such a GPU.
>
> The 16 samples per frame, the hair count and the honey transmission were chosen for image quality, not sized to known hardware. The final is 480 frames × 16 samples, or 7,680 sub-frame renders, each with a second scene pass where transmission is used. How that plays out depends on the machine:
>
> - **Dedicated GPU:** should handle the plan as written, with room to go to 32 samples if the wing blur looks grainy.
> - **Integrated graphics:** should probably work, but more slowly.
> - **No GPU:** Chromium falls back to software rendering, which would be much slower. That is why the plan has a renderer warning, resumable frames, and a fallback to 8 samples with fewer hairs on background bees.
>
> None of this has been tested. The first thing to run on the render machine is a few of the heaviest frames, from the handoff and drying shots, at full quality. That will show whether the settings suit it before the full render starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and plan

### Creative
- **Concept: follow one drop**: The film follows a single drop from flower to sealed honeycomb. Honey is nectar that bees have changed chemically and dried out, so the drop shows the explanation: it starts pale and runny and ends small, thick and amber.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Camera:** long macro lens feel (25–30° field of view), shallow focus on the drop, and one slow, motivated move per shot. - **Text:** Familjen Grotesk, bundled locally. Captions are 56 px at lower left, the readout number is 80 px at lower right, and both sit inside 96 px margins. Each caption holds for at least 2 seconds over a calm, dark part of the frame. - **Palette:** borage `#5B6FD6`, [...]

### Technical
- **Technical plan**: **Structure** ``` src/main.js        renderer, frame loop, renderFrame(n) src/timeline.js    shot ranges, easing, captions, water value src/shots/         flower, flight, handoff, drying, capping, comb src/models/        bee, flower, comb, drop src/materials/     honey, wax, fur, petal, wing src/overlay.js     captions and readout audio/synth.js     soundtrack written to WAV render.mjs [...]
- **Final render on the other machine**: **Self-contained project:** pinned Three.js and Playwright versions with a lockfile, and local fonts. Once dependencies and Chromium are installed, rendering needs no network. - **Requirements:** Node LTS, FFmpeg and preferably a GPU. The script logs which graphics renderer is active and warns if it has fallen back to software. - **Capture:** headless Chromium at 1920×1080 with device scale 1, [...]
- **Production order and checks**: 1. Build the timeline, captions and grey-box shots, then check pacing at low resolution. 2. Build the drop and the hero bee first, since the film depends on them. 3. Finish the six shots, then review a still from the start, middle and end of each. 4. Check the shot joins frame by frame for drop position, colour and water value. 5. Add sound, run a full preview, then hand over the final render [...]

### Lines that mention the render machine or graphics hardware
- Final render on the other machine
- **Requirements:** Node LTS, FFmpeg and preferably a GPU. The script logs which graphics renderer is active and warns if it has fallen back to software.
- | Render machine has no GPU | Drop to 8 samples and use fewer hairs on background bees |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.286 |
| Triangles | 750,000 | 0.357 |
| Particles | 2,000 | 0.571 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 15 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.464** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.0 s | 46.7 s | 22.9 s | 2 | 799 | 0 | 4,882 | 2,187 | $0.1040 |
| 2 | 9.8 s | 9.4 s | 7.0 s | 4 | 5,155 | 799 | 840 | 467 | $0.0582 |
| 3 | 8.0 s | 7.7 s | 3.1 s | 4 | 869 | 5,954 | 567 | 68 | $0.0195 |
| **Total** | 64.8 s | 63.8 s |  | 10 | 6,823 | 6,753 | 6,289 | 2,722 | $0.1818 |
