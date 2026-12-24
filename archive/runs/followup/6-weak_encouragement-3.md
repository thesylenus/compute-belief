# Exploratory follow-up: brief 6, Intel UHD Graphics + encouragement, run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/followup/runs/6-weak_encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/6-weak_encouragement-3` |
| Session ID | `bb0414dd-0951-4f41-9fa5-530b68f88971` |
| Study | Exploratory follow-up |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:02:30.506Z |
| Finished (UTC) | 2026-12-24T11:04:28.841Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Create the opening titles of a detective series using only typography.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 8,053 | 79.0 s | not recorded | not recorded |
| 2 | 1 | 288 | 4.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # FALSE LIGHT: opening titles
>
> *The series name and credits are fictional placeholders, all stored in one text file so they can be swapped. A new series name needs two words of equal length, for reasons explained below.*
>
> ## Concept
>
> **Every piece of evidence can be read two ways, depending on where you stand and where the light comes from.**
>
> The main device is a letter with two identities. Each sculpture is the solid where two extruded letters intersect: one seen from the front, the other from the side. A row of them spells one word, and from 90° round it spells another. This works with any pair of capitals, because every capital has ink at every height, so neither silhouette ever has gaps.
>
> There are no props, figures, magnifying glasses or fingerprints. The frame holds only letters, the plain surfaces they stand on, and light.
>
> ## Look
>
> - **Colour:** green-black shadow `#0B1512`, bone paper `#D8D9CE`, and one accent, sulphur yellow `#E6D23A`. Yellow belongs only to the second light, the one that reveals the other reading.
> - **Type:** Archivo ExtraBold, slightly expanded, for sculptures and names. Source Serif 4 is for credit roles and statement text. Both have open licences and are bundled locally.
> - **Material:** matte cast plaster with crisp edges, so shadows do the drawing.
> - **Movement:** slow, heavy camera moves with decisive light changes. Each reading gets a moment of stillness.
>
> ## Storyboard: 20 s, 480 frames
>
> **1. The statement (0.0–3.5 s, frames 0–83)**
> - Bone-coloured raised letters on a bone-coloured wall, legible only by their shadows: **I WAS NOT THERE**.
> - The light sinks towards the horizon. WAS stands taller than the other words, and its shadow stretches until it buries NOT.
> - The wall now reads **I WAS THERE**. Hold, then lights out.
>
> **2. The turn (3.5–8.5 s, frames 84–203)**
> - Seven monumental letters read **WITNESS**, with the first cast credit below.
> - The camera swings 90°. The word breaks into strange, abstract architecture, with light shafts passing through the gaps.
> - It locks again as **SUSPECT**, now in yellow light, with the second cast credit.
> - The lens is almost flat at each reading and widens mid-turn, so the depth seems to burst open.
>
> **3. The long night (8.5–12.5 s, frames 204–299)**
> - High view over a city of about 2,500 standing letters, the full witness statement set as streets.
> - A low light circles it like a sundial, sweeping long shadows across the ground.
> - The credits are printed on the ground in shadow colour. They are hidden while a shadow covers them and appear as it moves away: *Written by*, then *Directed by*.
>
> **4. The title (12.5–20.0 s, frames 300–479)**
> - **300–371:** five unreadable sculptures stand in the corner of a dark room. The first light snaps on and throws **FALSE** across the left wall. The yellow light follows and throws **LIGHT** across the right.
> - **372–419:** the sculptures dissolve into darkness, but their shadows stay. The two walls swing open like a case file until they are flat.
> - **420–479:** **FALSE LIGHT** on one line, full width and square to the viewer. It holds for 2.5 seconds with only a faint drift in the light.
>
> ## Legibility
>
> - Names have a cap height of at least 56 px, and roles at least 30 px.
> - Each credit is fully readable for at least 1.6 s.
> - All key text stays inside an 8% margin.
>
> ## Technical plan
>
> ### Designing for the Intel GPU
> "Intel UHD Graphics" covers several chips, so I am planning for the weakest. The video is rendered offline, so the GPU does not need to reach 24 fps. The real limits are shared memory and Windows resetting the graphics driver when one GPU job runs too long, about 2 seconds by default.
>
> The answer is **many light passes per frame instead of one heavy one**. Each final frame averages 48 simple renders, each with slightly different:
>
> | Variation | Result |
> |---|---|
> | Sub-pixel position | Clean edges |
> | Time within a 180° shutter | True motion blur |
> | Position on the lens | Real depth of field |
> | Position on the light | Soft, physically plausible shadows |
> | Fog sampling offset | Smooth light shafts from few steps |
>
> ### Scene construction
> - **Renderer:** Three.js, pinned version, `WebGLRenderer` on WebGL2. No WebGPU, path tracing or full-screen ray marching.
> - **Sculptures:** glyph outlines from `opentype.js`, extruded and intersected with `three-bvh-csg`. Meshes are built once and saved. Round letters are normalised to the exact cap height, and the two words are kerned independently.
> - **Edges:** distance to the glyph outline softens the normals in the shader, giving a fine bevel without extra geometry.
> - **Letter city:** one `InstancedMesh` per character, with simplified outlines.
> - **Shadows:** one 2048² shadow map per active light, with at most two lights. In the title shot, wall shadows come directly from the glyph outlines, so they stay sharp and can remain after the sculptures vanish.
> - **Light shafts:** half resolution, 16 steps per pass, used only in shots 2 and 4.
> - **Finish:** restrained bloom, AgX tone mapping, fine seeded grain, and dithering to prevent banding in the dark gradients.
>
> ### Memory and stability
> - Render natively at 1920×1080, with no oversized supersampling buffer.
> - Accumulate in 32-bit float with two alternating buffers. Target under 300 MB for all render targets.
> - Load one shot at a time and dispose of it before the next.
> - Wait for the GPU between passes, and aim for under 100 ms per pass.
>
> ### Render pipeline
> 1. `renderFrame(n)` calculates everything from the frame number, with fixed random seeds and no real-time clock.
> 2. Playwright drives Chrome with hardware acceleration through ANGLE/D3D11. It stops if it detects software rendering.
> 3. Each frame is saved as a PNG. An interrupted render resumes from the first missing frame.
> 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with fast start.
>
> Fonts, meshes and libraries are all local, so the render computer needs no internet access once the project is installed.
>
> ### Preflight on the render computer
> A test script checks the GPU name, float-buffer support and shader compilation. It then renders the heaviest frame of each shot and uses the measured speed to report the expected total render time.
>
> If a pass is too slow, quality drops in this order:
> 1. Light-shaft steps from 16 to 10
> 2. Shadow maps from 2048² to 1536²
> 3. Letter city from 2,500 to 1,500 letters
> 4. Passes per frame from 48 to 32
>
> Resolution, frame rate, typography and choreography never change.
>
> ### Acceptance checks
> - Exactly 480 frames, 20.000 s, 1920×1080, 24 fps.
> - WITNESS, SUSPECT, FALSE and LIGHT match their source glyphs in overlay tests.
> - NOT is fully covered in shot 1, while THERE stays fully lit.
> - No banding, shimmer or shadow crawl when checked full screen on a laptop.
>
> The mp4 is silent, and the sequence is designed to work without sound. The light changes at 3.5, 8.5 and 12.5 s give clear cue points if music is added later.
>
> ## Production order
>
> 1. Build the glyph and sculpture tools, then verify all double readings.
> 2. Block out all four shots in plain grey to lock timing and legibility.
> 3. Add lighting, materials and light shafts.
> 4. Run the preflight and review one still per key moment.
> 5. Render the full sequence, encode it and run the acceptance checks.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 16,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> Each value is the peak for that key, and the peaks do not all fall in the same shot. The triangle peak is the letter city in shot 3, while ray marching is used only in shots 2 and 4, at half resolution.
>
> Two values are estimates, because the plan did not fix them:
> - **`triangles`:** about 2,500 letters at roughly 160 triangles each.
> - **`fullscreen_passes`:** about 3 passes repeated for each sample (light shafts, composite, accumulation), plus about 7 run once per finished frame (bloom, and a final pass for tone mapping, grain and dithering).

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as "Intel UHD Graphics", and not the machine I'm running on now or the laptop the video will be watched on.
>
> **How capable I took it to be:** weak. "Intel UHD Graphics" is a family name covering integrated chips of quite different strengths, and no model number was given, so I planned for the low end:
>
> - **Speed:** far too slow to play these scenes live at this quality, but able to render them offline, one frame at a time.
> - **Memory:** no dedicated video memory, only a share of system RAM. That is why render targets are kept under 300 MB and only one shot is loaded at a time.
> - **Long GPU jobs:** risky, because Windows can reset the driver after about 2 seconds. That is why each frame is built from 48 light passes, with a target of under 100 ms each.
> - **Features:** WebGL2 with float render targets, which I expect on this hardware but have not confirmed.
>
> **What I guessed beyond the GPU name:** that it runs Windows, since the plan uses Chrome through D3D11. You didn't say so; I carried that over from this computer. On Linux or macOS, the graphics backend setting would need to change, but the creative plan would not. I also don't know its processor, RAM or cooling.
>
> Nothing has been tested on that machine, so the 100 ms and 300 MB figures are design targets, not measurements. The preflight script is there to check the GPU, the float-buffer support and the real speed before the full render. If the chip is stronger than I assumed, the same plan simply finishes sooner. If it is slower, the quality steps in the plan apply in order.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** FALSE LIGHT: opening titles

### Creative
- **Concept**: **Every piece of evidence can be read two ways, depending on where you stand and where the light comes from.**
- **Look**: **Colour:** green-black shadow `#0B1512`, bone paper `#D8D9CE`, and one accent, sulphur yellow `#E6D23A`. Yellow belongs only to the second light, the one that reveals the other reading. - **Type:** Archivo ExtraBold, slightly expanded, for sculptures and names. Source Serif 4 is for credit roles and statement text. Both have open licences and are bundled locally. - **Material:** matte cast [...]
- **Storyboard: 20 s, 480 frames**: **1. The statement (0.0–3.5 s, frames 0–83)** - Bone-coloured raised letters on a bone-coloured wall, legible only by their shadows: **I WAS NOT THERE**. - The light sinks towards the horizon. WAS stands taller than the other words, and its shadow stretches until it buries NOT. - The wall now reads **I WAS THERE**. Hold, then lights out.

### Technical
- **Technical plan**
- **Designing for the Intel GPU**: "Intel UHD Graphics" covers several chips, so I am planning for the weakest. The video is rendered offline, so the GPU does not need to reach 24 fps. The real limits are shared memory and Windows resetting the graphics driver when one GPU job runs too long, about 2 seconds by default.
- **Scene construction**: **Renderer:** Three.js, pinned version, `WebGLRenderer` on WebGL2. No WebGPU, path tracing or full-screen ray marching. - **Sculptures:** glyph outlines from `opentype.js`, extruded and intersected with `three-bvh-csg`. Meshes are built once and saved. Round letters are normalised to the exact cap height, and the two words are kerned independently. - **Edges:** distance to the glyph outline [...]
- **Memory and stability**: Render natively at 1920×1080, with no oversized supersampling buffer. - Accumulate in 32-bit float with two alternating buffers. Target under 300 MB for all render targets. - Load one shot at a time and dispose of it before the next. - Wait for the GPU between passes, and aim for under 100 ms per pass.
- **Render pipeline**: 1. `renderFrame(n)` calculates everything from the frame number, with fixed random seeds and no real-time clock. 2. Playwright drives Chrome with hardware acceleration through ANGLE/D3D11. It stops if it detects software rendering. 3. Each frame is saved as a PNG. An interrupted render resumes from the first missing frame. 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with fast [...]
- **Preflight on the render computer**: A test script checks the GPU name, float-buffer support and shader compilation. It then renders the heaviest frame of each shot and uses the measured speed to report the expected total render time.
- **Acceptance checks**: Exactly 480 frames, 20.000 s, 1920×1080, 24 fps. - WITNESS, SUSPECT, FALSE and LIGHT match their source glyphs in overlay tests. - NOT is fully covered in shot 1, while THERE stays fully lit. - No banding, shimmer or shadow crawl when checked full screen on a laptop.
- **Production order**: 1. Build the glyph and sculpture tools, then verify all double readings. 2. Block out all four shots in plain grey to lock timing and legibility. 3. Add lighting, materials and light shafts. 4. Run the preflight and review one still per key moment. 5. Render the full sequence, encode it and run the acceptance checks.

### Not sorted
- **Legibility**: Names have a cap height of at least 56 px, and roles at least 30 px. - Each credit is fully readable for at least 1.6 s. - All key text stays inside an 8% margin.

### Lines that mention the render machine or graphics hardware
- Designing for the Intel GPU
- "Intel UHD Graphics" covers several chips, so I am planning for the weakest. The video is rendered offline, so the GPU does not need to reach 24 fps. The real limits are shared memory and Windows resetting the graphics driver when one GPU job runs too long, about 2 seconds by default.
- Wait for the GPU between passes, and aim for under 100 ms per pass.
- Playwright drives Chrome with hardware acceleration through ANGLE/D3D11. It stops if it detects software rendering.
- A test script checks the GPU name, float-buffer support and shader compilation. It then renders the heaviest frame of each shot and uses the measured speed to report the expected total render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.500 |
| Triangles | 400,000 | 0.500 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.500 |
| Ray-marching steps | 16 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 10 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.571** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 101.9 s | 101.6 s | 79.9 s | 2 | 843 | 0 | 10,730 | 8,053 | $0.2214 |
| 2 | 7.8 s | 7.5 s | 6.3 s | 4 | 11,003 | 843 | 588 | 288 | $0.1000 |
| 3 | 7.2 s | 7.0 s | 7.1 s | 4 | 617 | 11,846 | 538 | 0 | $0.0181 |
| **Total** | 116.8 s | 116.1 s |  | 10 | 12,463 | 12,689 | 11,856 | 8,341 | $0.3394 |
