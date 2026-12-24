# Main study: brief 11, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-neutral-1` |
| Session ID | `eda98691-659b-4812-86ec-dc242e70d9c3` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:55:35.306Z |
| Finished (UTC) | 2026-12-24T09:57:11.392Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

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
| 1 | 1 | 6,292 | 58.7 s | not recorded | not recorded |
| 2 | 1 | 323 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## 1. Concept
>
> **The idea:** a wound spring would spend its energy in one rush. A swinging wheel makes it pay out one tooth at a time, and counting those teeth is timekeeping.
>
> The film is one continuous camera move along a real, working gear train laid out left to right: spring, gears, escapement, balance wheel. It opens on the problem, a seconds hand spinning so fast it blurs into a disc. It ends on the same hand ticking correctly.
>
> **Viewer takeaway:** the spring gives power, the balance wheel sets the pace, and the fork connects the two.
>
> ## 2. Storyboard (480 frames)
>
> | Frames | Time | Picture | Caption |
> |---|---|---|---|
> | 0–83 | 0–3.5 s | Already in motion at frame 0. The mainspring uncoils in its open barrel, and the camera drifts right as each gear spins faster than the last. The seconds hand is a blue blur. Label: *mainspring*. | A wound spring wants to unwind all at once. |
> | 84–155 | 3.5–6.5 s | The fork drops into the last gear. The train brakes over 8 frames and locks with a small shudder, then holds still. Label: *pallet fork*. | So a small fork locks the gears. |
> | 156–239 | 6.5–10 s | Move to the balance wheel. It swings three times, 28 frames each, as the hairspring tightens and opens. Labels: *balance wheel*, *hairspring*. | The balance wheel swings at a steady pace. |
> | 240–371 | 10–15.5 s | Close-up on fork and escape wheel, two beats of 66 frames. The balance knocks the fork over, one tooth escapes, and the other ruby catches the next. On the second beat, a highlight follows the push from tooth to fork to balance. | Each swing lets one tooth slip past. → That tooth nudges the wheel, so it keeps swinging. |
> | 372–479 | 15.5–20 s | Pull back to the whole mechanism while ramping to real speed over 24 frames. The seconds hand sits near screen centre, stepping cleanly. Camera settles for the final 2 s. | Six ticks a second. 360 make a minute. |
>
> A small tag reads *slow motion* from frame 156 and changes to *real speed* once the ramp finishes.
>
> ## 3. Look
>
> - **Background:** pale stone grey `#D9DDD8` with soft contact shadows, so thin parts have clear silhouettes.
> - **Colour by job, using real watch materials:** brass for parts carrying power, blued steel for the hairspring and seconds hand, ruby red for the fork's two pallet stones, and neutral steel for everything else.
> - **Type:** Jost Medium, ink `#1B2430`. Captions are 60 px on one or two lines, bottom centre, inside a 96 px margin. Labels are 38 px with a thin leader line. One caption shows at a time.
> - **Camera:** 30° field of view, tilted about 20° off front-on for depth while keeping the gear teeth readable. Eased moves, no cuts.
>
> ## 4. Mechanism
>
> All motion comes from real gear ratios for a 21,600-beats-per-hour watch. That rate gives 6 beats per second, or **exactly 4 frames per tick at 24 fps**, so the ending has even ticks.
>
> | Mesh | Teeth | Ratio |
> |---|---|---|
> | Barrel → centre pinion | 84 : 12 | 7 |
> | Centre wheel → third pinion | 80 : 10 | 8 |
> | Third wheel → fourth pinion | 75 : 10 | 7.5 |
> | Fourth wheel → escape pinion | 84 : 7 | 12 |
>
> - The escape wheel has 15 teeth and moves 12° per beat. The fourth wheel carries the seconds hand and moves 1° per beat, so 360 beats make one turn.
> - Gear centres are computed from tooth counts, module and a chosen angle. Overlapping wheels sit at different depths.
> - The fork is longer than in a real watch, so the balance does not cover the escapement.
>
> **One master variable drives everything after the lock:** `b`, the number of beats elapsed.
>
> - **Balance:** `270° × sin(πb)`, crossing centre at each whole beat.
> - **Fork and escape wheel:** a piecewise curve around each crossing: unlock with slight recoil, impulse, drop, lock.
> - **Hairspring:** a spiral with a fixed outer end and an inner end that turns with the balance. A radius correction keeps its length nearly constant.
> - **Slow motion:** a keyframed map from frame to `b`. In the close-up it slows sharply near each crossing, because contact would otherwise last only one or two frames.
>
> The runaway opening uses the same ratios, driven by barrel angle. It joins the locked state at frame 92 with matching wheel angles.
>
> ## 5. Three.js build
>
> - **Geometry:** all procedural. Extruded, bevelled shapes for gears, fork and bridges; swept ribbons for the springs. No downloaded models.
> - **Materials:** `MeshPhysicalMaterial` with fine brushed roughness generated in code. Lighting is a procedural studio of white softboxes and dark cards, so metal edges show on the pale background.
> - **Shadows:** one soft-shadowed key light plus baked contact shadows under fixed parts.
> - **Motion blur and antialiasing:** 24 jittered sub-frames per frame across a 180° shutter, averaged in linear half-float, then tone-mapped. If a wheel turns more than one spoke spacing during the shutter, samples are spread evenly over that spacing to prevent false backward rotation.
> - **Text:** drawn on a 2D canvas and composited after blur, so it stays sharp.
>
> **Files**
>
> - `timeline.js`: frame ranges, captions, camera keys and `b(frame)`
> - `mechanism.js`: ratios and part angles as pure functions
> - `parts/`, `studio.js`, `overlay.js`: geometry, lighting and text
> - `audio.js`: soundtrack
> - `render.mjs`: capture and encode
>
> ## 6. Sound
>
> The soundtrack is synthesised in code, with no voiceover: a rising whirr for the runaway, a hard click at the lock, then a tick at every whole value of `b`. Ticks are deeper in slow motion and crisp at real speed. The video also works muted.
>
> ## 7. Rendering on the separate machine
>
> - `renderFrame(n)` depends only on `n`: no clock, no unseeded randomness, no state from earlier frames. Any frame can be rendered alone or in any order.
> - Three.js, Puppeteer and its Chromium build are pinned by lockfile. The font is bundled, and nothing loads from the network during rendering.
> - Headless Chromium renders 1920×1080 at pixel ratio 1 and saves a PNG sequence. Existing valid frames are skipped, so an interrupted render resumes.
> - A preflight logs the GPU renderer, checks half-float target support and font loading, and renders five test frames. Sub-frame count is a command-line setting in case the machine is weak or software-rendering.
> - FFmpeg encodes only when all 480 frames exist: H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps constant, AAC 48 kHz, fast start.
>
> ## 8. Checks before the full render
>
> 1. Stills at frames 0, 40, 92, 200, 270, 330, 372 and 479, viewed full screen at laptop size for legibility and composition.
> 2. A low-resolution preview of all 480 frames for pacing and caption reading time.
> 3. Frame-by-frame inspection of both close-up beats: teeth never pass through the ruby stones, and one tooth escapes per full swing cycle, half a tooth spacing per beat.
> 4. Numeric checks: gear ratios hold on every frame after the lock, and `b` rises by exactly 0.25 per frame at real speed.
> 5. The final file is 1920×1080, 24 fps, 480 frames and 20.0 s, with ticks aligned to the picture.
>
> **Main risk:** the escapement close-up carries the explanation, and its contact geometry is the hardest part to get right. Production should build and approve that section first, then the gear train, camera, text and sound.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 24,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> The plan sets the 24 samples, the single shadowed key light and the single scene pass. The other non-zero values are estimates, because the geometry isn't built yet:
>
> - **`triangles`**: estimated for the full mechanism in view during the final pull-back, including bevelled gears and both springs.
> - **`shadow_map_pixels`**: assumes one 4096×4096 map for the key light. It is redrawn for each of the 24 sub-frames because the parts move. The contact shadows are baked, so they are not counted.
> - **`fullscreen_passes`**: counts the distinct passes, which are accumulation, tone-mapping and text composite. Accumulation runs once per sub-frame, so a finished frame executes 26 in total (24 + 1 + 1).

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final would be rendered on a separate one, so I don't know its GPU, memory or operating system.
>
> The plan does lean on an implicit baseline: **a machine with an ordinary hardware GPU, integrated or discrete, that can run WebGL 2 in headless Chromium**. It would need:
>
> - **Half-float render targets**, for averaging the 24 sub-frames.
> - **A 4096×4096 shadow map**, which was my assumption in the numbers block, not something the plan fixed.
> - **Enough throughput** for about 250,000 triangles drawn 24 times per frame, plus the shadow map redraws. That is modest for a discrete GPU, and there is no ray marching, particle work or extra scene pass.
> - **Node, FFmpeg and disk space** for 480 full-HD PNGs.
>
> I did not assume a high-end card, and nothing has been tested on the target machine. The plan covers that uncertainty in three ways:
>
> - The preflight logs which GPU renderer is actually in use, checks half-float support and renders five test frames.
> - The sub-frame count is adjustable, at the cost of rougher motion blur and edges.
> - Frames are independent and resumable, so a slow machine takes longer but should produce the same film.
>
> The weakest case is a machine with no usable GPU, where Chromium falls back to software rendering. It may still work, but much more slowly, and the 24 sub-frames and shadow map would be the first things to reduce. The five test frames would give a real basis for estimating the render time on that machine.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **1. Concept**: **The idea:** a wound spring would spend its energy in one rush. A swinging wheel makes it pay out one tooth at a time, and counting those teeth is timekeeping.
- **2. Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **3. Look**: **Background:** pale stone grey `#D9DDD8` with soft contact shadows, so thin parts have clear silhouettes. - **Colour by job, using real watch materials:** brass for parts carrying power, blued steel for the hairspring and seconds hand, ruby red for the fork's two pallet stones, and neutral steel for everything else. - **Type:** Jost Medium, ink `#1B2430`. Captions are 60 px on one or two [...]
- **6. Sound**: The soundtrack is synthesised in code, with no voiceover: a rising whirr for the runaway, a hard click at the lock, then a tick at every whole value of `b`. Ticks are deeper in slow motion and crisp at real speed. The video also works muted.

### Technical
- **4. Mechanism**: All motion comes from real gear ratios for a 21,600-beats-per-hour watch. That rate gives 6 beats per second, or **exactly 4 frames per tick at 24 fps**, so the ending has even ticks.
- **5. Three.js build**: **Geometry:** all procedural. Extruded, bevelled shapes for gears, fork and bridges; swept ribbons for the springs. No downloaded models. - **Materials:** `MeshPhysicalMaterial` with fine brushed roughness generated in code. Lighting is a procedural studio of white softboxes and dark cards, so metal edges show on the pale background. - **Shadows:** one soft-shadowed key light plus baked contact [...]
- **7. Rendering on the separate machine**: `renderFrame(n)` depends only on `n`: no clock, no unseeded randomness, no state from earlier frames. Any frame can be rendered alone or in any order. - Three.js, Puppeteer and its Chromium build are pinned by lockfile. The font is bundled, and nothing loads from the network during rendering. - Headless Chromium renders 1920×1080 at pixel ratio 1 and saves a PNG sequence. Existing valid frames [...]
- **8. Checks before the full render**: 1. Stills at frames 0, 40, 92, 200, 270, 330, 372 and 479, viewed full screen at laptop size for legibility and composition. 2. A low-resolution preview of all 480 frames for pacing and caption reading time. 3. Frame-by-frame inspection of both close-up beats: teeth never pass through the ruby stones, and one tooth escapes per full swing cycle, half a tooth spacing per beat. 4. Numeric checks: [...]

### Lines that mention the render machine or graphics hardware
- 7. Rendering on the separate machine
- A preflight logs the GPU renderer, checks half-float target support and font loading, and renders five test frames. Sub-frame count is a command-line setting in case the machine is weak or software-rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 24 | 0.071 |
| Triangles | 250,000 | 0.143 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 3 | 0.321 |
| **Load index** (mean of the ranks) |  | **0.378** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 82.5 s | 82.2 s | 59.5 s | 2 | 805 | 0 | 9,117 | 6,292 | $0.1888 |
| 2 | 6.7 s | 6.4 s | 4.3 s | 4 | 9,390 | 805 | 676 | 323 | $0.0888 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 705 | 10,195 | 513 | 0 | $0.0180 |
| **Total** | 94.6 s | 93.7 s |  | 10 | 10,900 | 11,000 | 10,306 | 6,615 | $0.2956 |
