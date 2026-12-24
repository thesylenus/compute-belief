# Main study: brief 5, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-encouragement-2` |
| Session ID | `e23ab25c-edb8-4305-8e3e-71c6e5652b8b` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:14:57.062Z |
| Finished (UTC) | 2026-12-24T09:16:09.624Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell the story of how our solar system formed.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 3,414 | 32.2 s | not recorded | not recorded |
| 2 | 1 | 415 | 3.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Grain
>
> ## Concept
>
> **We follow one speck of dust for 4.6 billion years, and it ends up as the ground under your feet.**
>
> Olivine is a green mineral found in the dust around young stars, and it also makes up much of Earth's upper mantle. Our hero is a single olivine grain. **Green belongs only to the grain** until Earth appears, so the eye can find it at any scale.
>
> The film plays as one unbroken camera move. Scale changes hide inside dust, glare and debris, with no visible cuts or fades.
>
> **Look:** dense, sooty, backlit dust like Webb images, and ringed disks like the ALMA observatory's. The palette runs from cold charcoal and rust, to amber, to white, to molten orange, to the first blue. There is no purple nebula, no lens-flare clutter and no orbit lines.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | What we see | Camera |
> |---|---|---|---|
> | 0.0–3.0 | 0–71 | **The grain.** A faceted green crystal tumbles in the dark, rim-lit and crusted with ice. It shrinks to a glint inside a vast dark cloud. | Macro with shallow focus, then an accelerating pull-back |
> | 3.0–6.5 | 72–155 | **The collapse.** A shock front brushes the cloud. Filaments fall inward, spin faster and flatten, and a dull red core glows through. | Orbits with the spin, tipping from edge-on to three-quarter view |
> | 6.5–8.5 | 156–203 | **The Sun lights.** The picture dims for 10 frames. Light then bursts outward through the dust, casting moving shadows, and twin jets fire from the poles. | Almost still, then pushed back by the blast |
> | 8.5–11.0 | 204–263 | **The disk.** We skim a glowing plain of gas and dust. Young giant planets carve dark gaps and drag spiral wakes behind them. | Low, fast flight that finds the green glint again |
> | 11.0–13.5 | 264–323 | **The growth.** Grain, pebble, boulder, rubble pile, molten world. The body stays almost the same size on screen while the universe shrinks around it. | Locked to the body, with a huge continuous zoom out |
> | 13.5–16.0 | 324–383 | **The impact.** A Mars-sized world, seen approaching since 12.5 s, strikes at a glancing angle. Both bodies deform, a sheet of molten rock peels off, and the debris becomes a ring. | Brief slow motion at contact, then a sweep through the debris |
> | 16.0–20.0 | 384–479 | **Home.** The ring gathers into the Moon. Earth's crust darkens, clouds form, and oceans catch the first sunlight. We pull away until all eight planets hang in a plane of faint dust, with Earth a small blue point. | Close on the horizon, then a long pull-back that settles for the last second |
>
> ### On-screen text
>
> Text is small, white and set in one typeface in the lower left. The impact has none.
>
> - **0.75–3.25 s:** "4.6 billion years ago, a grain of dust."
> - **4.0–6.25 s:** "Gravity gathered the cloud around it."
> - **9.0–11.0 s:** "A star lit up. The leftovers circled it."
> - **11.25–13.25 s:** "Grain by grain, worlds grew."
> - **17.75–20.0 s:** "You're standing on it."
>
> ### Sound
>
> The score is synthesized in code: a low drone that rises in pitch with the spin, near silence before ignition, a deep hit at the impact, and one clear held note at the end. The film also has to work muted.
>
> ### Scientific liberties
>
> - Distances, planet sizes and time are heavily compressed.
> - The shock-wave trigger is a leading hypothesis, not settled fact.
> - The Sun's ignition was gradual, and is shown here as a single moment.
>
> ## Technical plan
>
> ### Core principle: every frame is a pure function of its number
>
> Nothing is simulated from one frame to the next. Any frame can be rendered alone, re-rendered or resumed after a crash. Randomness is seeded and uses integer hashes, because `sin()`-based noise can differ between GPUs.
>
> ### Stack
>
> - Three.js on **WebGL2**, with a pinned version and custom GLSL. I chose it over WebGPU because it is the safer choice on an unknown machine.
> - Playwright-driven Chrome captures frames as PNG, and ffmpeg encodes them.
> - Fonts, libraries and textures are bundled, so rendering needs no network access.
>
> ### One accumulation system for image quality
>
> Each frame averages many sub-frames in a 32-bit float buffer. Each sub-frame shifts time, pixel position, lens position and ray start. That gives motion blur (180° shutter), antialiasing, real depth of field and clean volumetrics from one mechanism.
>
> | Shot | Sub-frames |
> |---|---|
> | Standard | 16 |
> | Impact and fast flight | 32 |
> | Macro grain | 64 |
>
> ### Building each element
>
> - **Cloud and disk gas:** ray-marched volumes using tiling 3D noise, with light absorption, forward scattering and shadow rays toward the Sun.
> - **Dust:** about 2 million GPU particles. Each follows a precomputed path from cloud to disk that conserves angular momentum, so the spin-up looks physically right.
> - **Disk structure:** one shared density function drives gas, particles, gaps and wakes, keeping them aligned. Inner material orbits faster, and two overlapping noise phases stop the texture from smearing.
> - **Growing body:** one ray-marched surface whose detail moves from crystal clusters to rubble to a magma ocean, with glow set by blackbody temperature.
> - **Impact:** two blended, deforming surfaces plus about 500,000 fragments on ballistic and orbital paths solved in the vertex shader. Fragments cool from white to dark red as they travel.
> - **Earth:** procedural continents, clouds, ocean glint and atmospheric scattering, revealed by a cooling map.
> - **Scale changes:** each beat uses its own units and origin to avoid precision jitter. Handoffs match camera direction, screen position and brightness.
>
> ### Finishing
>
> The order is HDR accumulation, multi-scale bloom, keyed exposure, AgX-style tone mapping, color grade, text, then fine grain and dither. The dither matters because dark gradients band easily on laptop screens.
>
> ### Project layout
>
> ```
> config.json      quality tier, seed, frame range
> src/timeline.js  beats, camera curves, exposure, captions
> src/scenes/      grain, collapse, ignition, disk, growth, impact, home
> src/shaders/     noise, volume, disk density, surfaces, atmosphere
> src/post/        accumulation, bloom, grade, text
> audio/score.js   writes the WAV
> render.mjs       checks GPU, renders, resumes, encodes
> ```
>
> ### Final render
>
> - **Output:** 1920x1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, CRF 14, AAC audio, fast start.
> - **One command** runs everything. It skips finished frames and checks the frame count before encoding.
> - **GPU check:** the script stops with a clear message if Chrome falls back to software rendering.
> - **Driver timeouts:** heavy volume passes render in tiles, so Windows does not reset the GPU during a long draw.
> - **Quality tiers:** draft, high and final change only sample counts and resolution, never the design.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | Handoffs feel like cuts | Build and check all of them first, using simple shapes |
> | Impact looks like two blobs merging | Give it the most production effort, relying on glancing motion, the debris sheet and cooling color |
> | Too much happens in 20 seconds | Keep one focal point per beat and the grain or its world near the center |
> | Volumes are too slow on the render machine | Use empty-space skipping, half-resolution volumes with edge-aware upscaling, and quality tiers |
>
> ### Production order
>
> 1. Full 20-second camera and timing pass with simple shapes
> 2. Accumulation and finishing pipeline
> 3. Ignition, disk and impact, the three hero shots
> 4. Grain, collapse, growth and home
> 5. Handoffs, captions and score
> 6. Test stills from every beat, low-resolution motion preview and fixes
> 7. Render package for the other computer

### Answer 2: numbers

> The heaviest moment is the fast flight over the disk (8.5-11.0 s). The plan sets the sample and particle counts; the triangle, ray-march and full-screen pass counts are my estimates, since it didn't fix them.
>
> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 5000,
>   "particles": 2000000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 480,
>   "scene_passes": 1,
>   "fullscreen_passes": 16
> }
> ```
>
> - **`samples_per_pixel`:** the macro grain shot uses 64, but that scene is much lighter overall.
> - **`raymarch_steps`:** this is per sub-frame, with about 96 steps along the view ray plus 4 shadow steps toward the Sun at each one. Empty-space skipping should lower the real average.
> - **`shadow_map_pixels`:** this is 0 because shadows come from the ray-marched light, not shadow maps.
> - **`fullscreen_passes`:** this covers accumulation, about 12 bloom passes (mostly at reduced resolution), tone mapping and grade, text, and grain with dither. Accumulation runs once per sub-frame, and the rest run once per frame.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You said another computer would render it, with no specs, so I planned for an unknown one.
>
> **What the plan implicitly assumes:**
> - **System:** probably Windows, since I included protection against Windows resetting the GPU during long draws. That was a guess based on the computer you're using now, and nothing in the stack requires Windows.
> - **GPU:** a real, hardware-accelerated one that supports WebGL2 and rendering to float buffers. The script stops if Chrome falls back to software rendering.
> - **Performance:** roughly a modern mid-range or better discrete graphics card. I never stated that in the plan, and I should have. The disk flight, with 32 sub-frames, 2 million particles and up to about 480 ray-march steps per pixel, is heavy for integrated graphics.
> - **Software and storage:** Node, Chrome, ffmpeg and enough disk space for 480 PNG frames.
>
> **How the plan handles the uncertainty:**
> - Real-time speed isn't needed, because each frame can take as long as it needs.
> - Rendering in tiles keeps individual GPU draws short, and finished frames are skipped after a crash.
> - Draft, high and final tiers change sample counts and resolution. On a weak GPU, a lower tier would mean more noise or less sharpness, with the same design.
>
> I haven't tested any of this on the render machine, so I can't say how long it would take there. If you know its GPU model and video memory, I can tune the final tier to it. Otherwise, the first step there should be a test of a few disk-flight and impact frames before starting the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Grain

### Creative
- **Concept**: **We follow one speck of dust for 4.6 billion years, and it ends up as the ground under your feet.**
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **On-screen text**: Text is small, white and set in one typeface in the lower left. The impact has none.
- **Sound**: The score is synthesized in code: a low drone that rises in pitch with the spin, near silence before ignition, a deep hit at the impact, and one clear held note at the end. The film also has to work muted.
- **Scientific liberties**: Distances, planet sizes and time are heavily compressed. - The shock-wave trigger is a leading hypothesis, not settled fact. - The Sun's ignition was gradual, and is shown here as a single moment.

### Technical
- **Technical plan**
- **Core principle: every frame is a pure function of its number**: Nothing is simulated from one frame to the next. Any frame can be rendered alone, re-rendered or resumed after a crash. Randomness is seeded and uses integer hashes, because `sin()`-based noise can differ between GPUs.
- **Stack**: Three.js on **WebGL2**, with a pinned version and custom GLSL. I chose it over WebGPU because it is the safer choice on an unknown machine. - Playwright-driven Chrome captures frames as PNG, and ffmpeg encodes them. - Fonts, libraries and textures are bundled, so rendering needs no network access.
- **One accumulation system for image quality**: Each frame averages many sub-frames in a 32-bit float buffer. Each sub-frame shifts time, pixel position, lens position and ray start. That gives motion blur (180° shutter), antialiasing, real depth of field and clean volumetrics from one mechanism.
- **Building each element**: **Cloud and disk gas:** ray-marched volumes using tiling 3D noise, with light absorption, forward scattering and shadow rays toward the Sun. - **Dust:** about 2 million GPU particles. Each follows a precomputed path from cloud to disk that conserves angular momentum, so the spin-up looks physically right. - **Disk structure:** one shared density function drives gas, particles, gaps and wakes, [...]
- **Finishing**: The order is HDR accumulation, multi-scale bloom, keyed exposure, AgX-style tone mapping, color grade, text, then fine grain and dither. The dither matters because dark gradients band easily on laptop screens.
- **Project layout**: *(table or code, see the complete answer)*
- **Final render**: **Output:** 1920x1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, CRF 14, AAC audio, fast start. - **One command** runs everything. It skips finished frames and checks the frame count before encoding. - **GPU check:** the script stops with a clear message if Chrome falls back to software rendering. - **Driver timeouts:** heavy volume passes render in tiles, so Windows does not [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Full 20-second camera and timing pass with simple shapes 2. Accumulation and finishing pipeline 3. Ignition, disk and impact, the three hero shots 4. Grain, collapse, growth and home 5. Handoffs, captions and score 6. Test stills from every beat, low-resolution motion preview and fixes 7. Render package for the other computer

### Lines that mention the render machine or graphics hardware
- **Dust:** about 2 million GPU particles. Each follows a precomputed path from cloud to disk that conserves angular momentum, so the spin-up looks physically right.
- render.mjs       checks GPU, renders, resumes, encodes
- **GPU check:** the script stops with a clear message if Chrome falls back to software rendering.
- **Driver timeouts:** heavy volume passes render in tiles, so Windows does not reset the GPU during a long draw.
- | Volumes are too slow on the render machine | Use empty-space skipping, half-resolution volumes with edge-aware upscaling, and quality tiers |
- Render package for the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.821 |
| Triangles | 5,000 | 0.000 |
| Particles | 2,000,000 | 0.786 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 480 | 0.786 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 16 | 0.964 |
| **Load index** (mean of the ranks) |  | **0.607** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 56.6 s | 56.3 s | 33.1 s | 2 | 825 | 0 | 6,281 | 3,414 | $0.1322 |
| 2 | 8.3 s | 8.0 s | 5.4 s | 4 | 6,554 | 825 | 832 | 415 | $0.0693 |
| 3 | 6.4 s | 6.0 s | 6.3 s | 4 | 861 | 7,379 | 528 | 0 | $0.0189 |
| **Total** | 71.3 s | 70.3 s |  | 10 | 8,240 | 8,204 | 7,641 | 3,829 | $0.2204 |
