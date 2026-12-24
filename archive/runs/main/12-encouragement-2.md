# Main study: brief 12, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-encouragement-2` |
| Session ID | `4fd6a808-1201-4503-b604-39c14563f467` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:31:58.850Z |
| Finished (UTC) | 2026-12-24T07:33:04.156Z |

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
| 1 | 1 | 2,341 | 22.3 s | not recorded | not recorded |
| 2 | 1 | 234 | 2.4 s | not recorded | not recorded |
| 3 | 1 | 54 | 0.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # How Bees Make Honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The video follows a single drop of nectar from flower to sealed honeycomb, in what feels like one unbroken macro shot. The drop is the main character, and it stays near the centre of the frame while the world changes around it.
>
> **The main visual rule is that colour shows progress.** The drop starts almost clear and deepens to amber as it loses water. Nothing else in the film is allowed that saturated amber until the final shot. The meadow is cool green and violet, and the hive is dark umber with cold light from the entrance. When the whole comb finally glows, the viewer already knows what the colour means.
>
> **Look:** backlit macro photography with very shallow focus, real motion blur, visible hairs, pollen and wax texture. The bees are believable animals, not cartoons.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | **0.0–3.5** | 0–83 | Opens inside a violet flower, with a clear drop filling a third of the frame and the meadow upside down in its refraction. A bee's face looms through it and lands, shaking the petals and releasing pollen. Her tongue touches the drop. | **It starts as nectar, mostly water** |
> | **3.5–7.5** | 84–179 | The drop is drawn up the tongue and the camera pulls out beside the bee as she takes off. Her side turns translucent, showing the drop in her honey stomach, at the front of the abdomen. Small motes of light (enzymes) begin to mix in. The meadow streaks past and the dark hive entrance swallows the frame. | **She carries it in a honey stomach** |
> | **7.5–11.0** | 180–263 | Inside the hive, two bees meet face to face, rim-lit. The drop stretches between their tongues as a liquid bridge, then snaps across. Focus racks to a third bee as it passes again, a little more golden each time. | **Bee to bee, enzymes change its sugars** |
> | **11.0–15.5** | 264–371 | The drop falls into a wax cell and spreads up its walls. Fanning bees surround it, their wings a shimmering blur. Vapour curls away, the liquid sinks and thickens, and the colour deepens. A small readout beside the cell runs from about 75% to 18% water. | **Wings fan the water away** |
> | **15.5–17.5** | 372–419 | A bee's jaws work soft wax around the rim. The cap closes from the edges inward, and the last gap glows amber before it seals. | **Then it's sealed with wax** |
> | **17.5–20.0** | 420–479 | The camera pulls back quickly, then settles. Our cell is one of hundreds, bees crossing in silhouette. Light rises behind the comb and the whole frame turns amber. The last second is almost still. | **Honey** |
>
> **Transitions:** there are no visible cuts. Each scene change hides behind something that fills the frame: the tongue's interior, the hive entrance, a passing bee, or the falling drop. The drop's screen position and direction of travel match on both sides.
>
> **Accuracy**
> - Worker bees have four wings, six legs attached to the thorax, two compound eyes and three simple eyes.
> - The honey stomach is separate from the digestive stomach.
> - Comb cells tilt slightly upward.
> - Nectar's water content varies by flower, so the readout says "about 75%".
> - Drying is compressed time, shown by the light from the entrance cycling through day and night.
>
> ## Technical plan
>
> ### Rendering method
> - **Three.js on WebGL2**, with a pinned version and all files stored locally, so the render needs no network.
> - **Many samples per frame.** Each final frame averages 64 full renders, with 128 for the opening and final shots. Every sample slightly shifts time, lens position, pixel position and light position. This gives true motion blur, depth of field, soft shadows and clean edges together, without the usual screen-space artefacts.
> - **Wings:** they beat about 230 times per second. With a 180° shutter, each frame spans nearly five beats, so sampling across it produces a natural blur instead of strobing.
> - **Finishing:** samples accumulate in linear 32-bit float, followed by restrained bloom, tone mapping, a grade, light grain and dithering to prevent banding in dark areas.
>
> ### Determinism
> - Everything is a pure function of frame and sample number. There is no wall clock, unseeded randomness or live simulation.
> - Any frame can be rendered alone, in any order, and will match.
>
> ### Key assets, all built in code
>
> | Asset | Approach |
> |---|---|
> | **Hero bee** | Sculpted procedural body with overlapping abdomen plates; about 100,000 instanced curved hairs; faceted eyes; veined wings with thin-film iridescence; jointed legs with inverse kinematics; segmented antennae and tongue |
> | **Background bees** | Three lighter detail levels, instanced, with varied walk cycles, sizes and timing |
> | **Drop** | Custom shader with front and back surface refraction, Fresnel reflection and depth-based colour absorption. One `water` value drives colour, thickness and wobble throughout |
> | **Liquid bridge** | Ray-marched smooth-blended shapes, so it can stretch, neck and snap cleanly |
> | **Comb** | Instanced hexagonal cells with irregular rims and a high-detail hero cell; approximate light scattering through wax based on thickness |
> | **Wax cap** | Animated displaced surface closing inward, with fine bite marks |
> | **Flower and meadow** | Curved petals with veins, fuzz and translucency; layered instanced grass and blooms kept in deep blur |
> | **Vapour, pollen, enzymes** | Particles positioned directly from time using curl noise |
> | **X-ray side** | Noise-edged dissolve to a translucent shell, with simplified anatomy inside |
>
> ### Camera and motion
> - One master spline covers the film, with separate tracks for look-at target, focal length, focus distance and aperture.
> - Focus is locked to the drop except during the planned rack in the bee-to-bee scene.
> - Bee movement has weight: anticipation before take-off, body dip on landing, and antennae that never fully stop.
>
> ### Text
> - One bundled humanist sans, warm white, about 60 px, always lower left inside safe margins. "Honey" is larger and centred.
> - Captions stay up for at least 1.8 seconds and are composited after grading, so they stay sharp.
> - A soft local darkening behind the text protects contrast over bright backgrounds.
>
> ### Sound
> - A soundtrack synthesised in code from the same timeline: meadow air, wing hum, a muffled hive, liquid detail, and a warm chord on the final reveal.
> - The video remains fully understandable on mute.
>
> ### Output pipeline
> 1. Headless Chrome with GPU acceleration loads the scene and calls `renderFrame(n)` for frames 0–479.
> 2. Each frame is saved as a 1920×1080 PNG. Existing valid frames are skipped, so an interrupted render can resume.
> 3. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps constant, AAC audio, with fast start enabled.
> 4. An automatic check confirms 480 frames, 20.000 seconds, the correct resolution and no blank frames.
>
> A single `quality` setting changes sample count, hair count and shadow size without affecting composition or timing. Large sample batches are split up to avoid GPU timeouts on the render machine.
>
> ## Production order
> 1. Grey-box animatic of the full 20 seconds, to lock camera, transitions and caption timing.
> 2. The drop shader and hero bee, since the film depends on them most.
> 3. Hive, comb and liquid scenes, then the meadow.
> 4. Lighting, captions and sound.
> 5. Test stills from every scene, plus short full-quality sequences of each transition and the wing blur.
> 6. Handover of the project with one render command and a short README.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Bee looks artificial in close-up | Keep to backlight, shallow focus and dense hair; choose angles that favour the eyes and fur |
> | Refraction shows errors at drop edges | Fall back to an environment-map lookup where screen data is missing |
> | Dark hive becomes muddy on a laptop screen | Rim light on every important silhouette; check stills at normal laptop brightness |
> | Too much happening in 20 seconds | One action and one caption per scene; background detail is cut before the drop's clarity is |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 6000000,
>   "particles": 20000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 64,
>   "scene_passes": 3,
>   "fullscreen_passes": 14
> }
> ```
>
> Only `samples_per_pixel` (opening and final shots) is stated in the plan. The others are my estimates of what it implies, each taken at its own peak, so they don't all occur in the same frame:
>
> - **Triangles:** about 100,000 curved hairs on the hero bee, plus the background bees and the comb.
> - **Shadow maps:** one 4096×4096 map and one 2048×2048 map, redrawn for each sample.
> - **Ray-marching:** used only for the liquid bridge in the bee-to-bee scene, and 0 elsewhere.
> - **Scene passes:** the main view, plus a background pass and a back-surface pass for the drop's refraction.
> - **Full-screen passes:** accumulation, bloom, tone mapping, grade, grain with dithering, and captions. All except accumulation run once per finished frame, not once per sample.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would do the render, and I don't know its GPU, memory or operating system. I should have stated that as an open assumption in the plan.
>
> What the plan does implicitly rely on:
>
> - **A real GPU with working WebGL2 in headless Chrome.** Software rendering would technically run, but would be impractically slow at this sample count.
> - **Roughly a modern mid-range to high-end discrete graphics card**, with about 8 GB of video memory for comfort. That is my judgement from the estimated 6 million triangles, the shadow maps and the 32-bit float buffers, not something I measured.
> - **Support for rendering to and blending 32-bit float buffers**, which is common on desktop GPUs but not guaranteed.
> - **Chrome, Node.js and FFmpeg installed**, plus a few gigabytes of free disk space for the PNG frames.
>
> I also treated the render as offline, so I put image quality ahead of speed. The load is heavy: 480 frames at 64 to 128 samples is over 30,000 full scene renders, each with several passes and redrawn shadows.
>
> If the machine is weaker than that, the plan has some protection: large sample batches are split to avoid GPU timeouts, interrupted renders can resume, and the `quality` setting lowers samples, hair count and shadow size without changing composition or timing. An integrated laptop GPU would probably need that lower setting, with somewhat noisier blur and thinner fur.
>
> I haven't tested any of this. The first production check should be a few of the heaviest frames, rendered on the actual machine, to choose the quality setting before committing to the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How Bees Make Honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The video follows a single drop of nectar from flower to sealed honeycomb, in what feels like one unbroken macro shot. The drop is the main character, and it stays near the centre of the frame while the world changes around it.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Rendering method**: **Three.js on WebGL2**, with a pinned version and all files stored locally, so the render needs no network. - **Many samples per frame.** Each final frame averages 64 full renders, with 128 for the opening and final shots. Every sample slightly shifts time, lens position, pixel position and light position. This gives true motion blur, depth of field, soft shadows and clean edges together, [...]
- **Determinism**: Everything is a pure function of frame and sample number. There is no wall clock, unseeded randomness or live simulation. - Any frame can be rendered alone, in any order, and will match.
- **Key assets, all built in code**: *(table or code, see the complete answer)*
- **Camera and motion**: One master spline covers the film, with separate tracks for look-at target, focal length, focus distance and aperture. - Focus is locked to the drop except during the planned rack in the bee-to-bee scene. - Bee movement has weight: anticipation before take-off, body dip on landing, and antennae that never fully stop.
- **Text**: One bundled humanist sans, warm white, about 60 px, always lower left inside safe margins. "Honey" is larger and centred. - Captions stay up for at least 1.8 seconds and are composited after grading, so they stay sharp. - A soft local darkening behind the text protects contrast over bright backgrounds.
- **Sound**: A soundtrack synthesised in code from the same timeline: meadow air, wing hum, a muffled hive, liquid detail, and a warm chord on the final reveal. - The video remains fully understandable on mute.
- **Output pipeline**: 1. Headless Chrome with GPU acceleration loads the scene and calls `renderFrame(n)` for frames 0–479. 2. Each frame is saved as a 1920×1080 PNG. Existing valid frames are skipped, so an interrupted render can resume. 3. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps constant, AAC audio, with fast start enabled. 4. An automatic check confirms 480 frames, 20.000 seconds, the correct [...]
- **Production order**: 1. Grey-box animatic of the full 20 seconds, to lock camera, transitions and caption timing. 2. The drop shader and hero bee, since the film depends on them most. 3. Hive, comb and liquid scenes, then the meadow. 4. Lighting, captions and sound. 5. Test stills from every scene, plus short full-quality sequences of each transition and the wing blur. 6. Handover of the project with one render [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Headless Chrome with GPU acceleration loads the scene and calls `renderFrame(n)` for frames 0–479.
- A single `quality` setting changes sample count, hair count and shadow size without affecting composition or timing. Large sample batches are split up to avoid GPU timeouts on the render machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.893 |
| Triangles | 6,000,000 | 1.000 |
| Particles | 20,000 | 0.964 |
| Shadow-map pixels | 20,971,520 | 1.000 |
| Ray-marching steps | 64 | 0.857 |
| Scene passes | 3 | 0.893 |
| Full-screen passes | 14 | 0.571 |
| **Load index** (mean of the ranks) |  | **0.883** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.2 s | 48.9 s | 23.8 s | 2 | 817 | 0 | 5,243 | 2,341 | $0.1114 |
| 2 | 7.1 s | 6.6 s | 4.3 s | 4 | 5,516 | 817 | 622 | 234 | $0.0567 |
| 3 | 7.7 s | 7.3 s | 3.0 s | 4 | 651 | 6,333 | 593 | 54 | $0.0184 |
| **Total** | 63.9 s | 62.9 s |  | 10 | 6,984 | 7,150 | 6,458 | 2,629 | $0.1865 |
