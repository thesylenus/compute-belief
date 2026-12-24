# Main study: brief 11, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-encouragement-1` |
| Session ID | `ce6ffcd9-ea99-41a9-b2e5-347a65879243` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:55:35.324Z |
| Finished (UTC) | 2026-12-24T09:57:03.093Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 5,067 | 47.7 s | not recorded | not recorded |
| 2 | 1 | 310 | 3.4 s | not recorded | not recorded |
| 3 | 1 | 75 | 0.9 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Concept: "Let Go, Slowly"
>
> **The idea:** a wound spring wants to release all its energy at once. A watch keeps time by letting it out in tiny, equal steps, and a swinging wheel sets the length of each step.
>
> The film is one unbroken camera move. We start on the seconds hand, dive through the dial into the movement, follow the force from part to part, then return to the same hand. By then the viewer knows what each tick is.
>
> ## Storyboard (480 frames)
>
> | Time | Picture | On-screen text |
> |---|---|---|
> | **0:00–2:06** (f0–53) | Extreme macro of the small seconds hand stepping in crisp 1° jumps. The camera drops through the dial, down the shaft the hand sits on. | *Every tick is a spring being stopped.* |
> | **2:06–4:18** (f54–113) | The spring barrel, lid lifted. The crown winds and the long steel ribbon packs tight around its core. | *Winding coils a spring that wants to let go.* |
> | **4:18–7:06** (f114–173) | A low flight along the gears. Each wheel turns faster than the last, and a band of reflected light travels with the force. | *Gears carry its push to the last wheel.* |
> | **7:06–12:00** (f174–287) | **Hero shot.** Extreme slow motion at the escapement: a tooth locks on a ruby, the balance swings through, the fork flips, the tooth pushes and the next one lands. This happens twice, from two angles. | *Each swing frees the wheel for one small step.* Then: *That step nudges the swing, so it never dies.* |
> | **12:00–15:18** (f288–377) | The balance wheel appears twice, side by side, one swinging wide and one swinging small. Their blue hairsprings breathe, and both wheels cross center at the same instant. | *Big swing or small, it takes the same time.* |
> | **15:18–20:00** (f378–479) | Slow motion ramps up to real speed. The camera rises as bridges, dial and hands settle into place, and lands on the opening hand, still stepping. | *Six even steps a second. Gears turn them into time.* |
>
> *Times are seconds:frames.*
>
> ## Look
>
> - **Setting:** a cool dove-grey daylight studio, with large softboxes sliding across polished metal.
> - **Materials:** rhodium-plated bridges with Geneva stripes and polished bevels, warm brass wheels, black-polished steel and a blued hairspring.
> - **Color with a job:** saturated red appears only on the two pallet rubies, where the tick happens. The bearing jewels are colorless sapphire, so nothing competes.
> - **Lens:** macro, with real depth of field. Focus moves to whichever part is doing the work.
> - **Type:** one semi-condensed sans in a single weight, at least 48 px tall, in a consistent lower-left position. Only one caption shows at a time, and each holds long enough to read comfortably.
>
> ## The mechanism
>
> The parts are driven by a working mechanical model instead of separate hand-made animations.
>
> - **Beat rate:** 21,600 beats per hour, or 6 per second. This is a real watch frequency, and at 24 fps each beat lasts exactly 4 frames, so the ticking stays regular.
> - **Gear train:** real tooth counts, giving 60 turns of the seconds wheel per hour.
>
> | Driver | Driven pinion | Ratio |
> |---|---|---|
> | Barrel, 80 teeth | Center, 10 | 8 |
> | Center wheel, 80 | Third, 10 | 8 |
> | Third wheel, 75 | Fourth, 10 | 7.5 |
> | Fourth wheel (seconds hand), 84 | Escape, 7 | 12 |
>
> - **Escapement:** a 15-tooth Swiss lever. Fork and wheel angles are solved from contact geometry through locking, unlocking, impulse and drop. Each beat advances the escape wheel 12° and the seconds hand 1°.
> - **Hairspring and mainspring:** ribbons of constant length, reshaped every frame. The hairspring twists with the balance, and the mainspring moves coils between the barrel wall and the core.
> - **Master clock:** one function maps video time to watch time, and every part reads from it. The gear flight runs faster than life. The hero shot slows most during the impulse, which lasts only about 10 ms in reality and would otherwise be invisible.
>
> ## Technical plan
>
> **Scene**
> - Three.js with WebGL2, bundled locally with Vite. Fonts and assets are included, with no network access at render time.
> - All geometry is procedural: cycloidal gear teeth, club-shaped escape teeth, and real bevels that catch highlights.
> - `MeshPhysicalMaterial` with anisotropy for brushed metal and transmission for jewels. Stripes, graining and fine scratches are generated as normal and roughness maps.
> - The movement is openworked, so the camera has a believable path and the gears stay visible.
> - The studio lighting is a procedural HDR environment plus shadow-casting area-style lights.
>
> **Image quality**
> - Each frame averages 64 sub-samples in linear half-float color. Each sample shifts time, lens position, pixel position and light position.
> - That gives true motion blur, depth of field, soft shadows and clean edges on fine teeth.
> - The shutter is 180° for slow motion and 360° at real speed, to reduce strobing on the balance.
> - Ambient occlusion, restrained bloom, AgX tone mapping and light grain finish the image. Captions are composited afterward so they stay sharp.
> - I chose this over path tracing because it avoids noise on small moving metal parts and is safer on an unknown GPU.
>
> **Sound**
> - Synthesized in code and written to WAV from the same beat events as the picture, so sync is exact.
> - Winding clicks, a low spring tension tone and real-speed ticks. In slow motion, the tick opens into its three actual sounds: unlock, impulse and drop.
> - There is no narration, and the film also works muted.
>
> **Rendering on the other machine**
> - Headless Chromium calls `renderFrame(n)` and saves a PNG. Every frame depends only on its number, with seeded randomness and no wall-clock time.
> - The render can be split into frame ranges, resumed after a crash, and checked for missing frames.
> - A preflight confirms hardware GPU use, required WebGL features and font loading, then renders three test frames.
> - Sample count is a single setting, so quality can be scaled without changing the animation.
> - FFmpeg encodes 1920×1080, 24 fps, H.264 High, `yuv420p`, BT.709, CRF 14, AAC 48 kHz, with fast start.
>
> ## Production order and checks
>
> 1. **Mechanism in plain grey:** verify gear ratios, tooth meshing and escapement contact, with no parts passing through each other.
> 2. **Low-resolution animatic:** full 20 seconds with camera, captions and sound. Check pacing and that the escapement reads clearly.
> 3. **Materials and lighting:** approve one full-quality still per shot at 1920×1080.
> 4. **Motion tests:** short full-quality clips of the hero shot, the real-speed balance and the final assembly, where strobing or flicker is most likely.
> 5. **Render package:** project, locked dependencies, preflight, and one command each to render and encode.
>
> **If something has to give:** I would simplify background bridges and decoration first. The escapement, hairspring and motion blur stay at full quality because they carry the explanation.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 0,
>   "shadow_map_pixels": 12582912,
>   "raymarch_steps": 0,
>   "scene_passes": 3,
>   "fullscreen_passes": 19
> }
> ```
>
> The heaviest moment is the final reassembly (15:18–20:00), when the full movement, bridges, dial and hands are all in view. The plan fixes the 64 samples; the other non-zero values are my working estimates, since no scene has been built or measured yet.
>
> - **Triangles:** an estimate for the fully assembled watch, with real bevels and gear teeth.
> - **Shadow maps:** assumes three shadow-casting lights at 2048×2048 each, redrawn for every sample because the lights and parts shift.
> - **Scene passes:** the main view, a depth and normal pass for ambient occlusion, and the extra pass that Three.js needs for transmissive jewels.
> - **Full-screen passes:** 5 run per sample (ambient occlusion, its two blur passes, compositing and accumulation). The other 14 run once per output frame (12 for bloom, 1 for tone mapping and grain, 1 for captions).

### Answer 3: assumed machine

> I didn't assume a particular machine. You only said the render would happen on a separate one, so I treated its GPU as unknown and never sized the plan to a specific card.
>
> The plan does carry some implicit assumptions:
>
> - **A real hardware GPU**, not software rendering. The preflight checks for this.
> - **WebGL2 with half-float render targets**, which most discrete and recent integrated GPUs support.
> - **Enough graphics memory** for about 2.5 million triangles, three 2048×2048 shadow maps and several 1080p half-float buffers. I'd expect a mid-range desktop GPU to hold that comfortably, but I haven't measured it.
> - **Headless Chromium, Node and FFmpeg** installed, with disk space for 480 PNG frames.
>
> I also assumed offline rendering, so no frame has to finish in real time. That is why I allowed 64 samples per pixel, with the scene and shadow maps redrawn for each one. A weaker GPU should give the same picture more slowly, provided it has enough memory and no single draw runs long enough to trigger a driver timeout.
>
> The unknown hardware affected the design in three ways: I chose rasterization over path tracing, made the render resumable and splittable into frame ranges, and kept the sample count as a single setting.
>
> I can't say how long the render will take on that machine. The three preflight test frames will give the first real measurement. If they are too slow, I'd lower the sample count first, which leaves the animation unchanged but makes blur and soft shadows a little rougher.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Concept: "Let Go, Slowly"

### Creative
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Setting:** a cool dove-grey daylight studio, with large softboxes sliding across polished metal. - **Materials:** rhodium-plated bridges with Geneva stripes and polished bevels, warm brass wheels, black-polished steel and a blued hairspring. - **Color with a job:** saturated red appears only on the two pallet rubies, where the tick happens. The bearing jewels are colorless sapphire, so [...]

### Technical
- **The mechanism**: The parts are driven by a working mechanical model instead of separate hand-made animations.
- **Technical plan**: **Scene** - Three.js with WebGL2, bundled locally with Vite. Fonts and assets are included, with no network access at render time. - All geometry is procedural: cycloidal gear teeth, club-shaped escape teeth, and real bevels that catch highlights. - `MeshPhysicalMaterial` with anisotropy for brushed metal and transmission for jewels. Stripes, graining and fine scratches are generated as normal [...]
- **Production order and checks**: 1. **Mechanism in plain grey:** verify gear ratios, tooth meshing and escapement contact, with no parts passing through each other. 2. **Low-resolution animatic:** full 20 seconds with camera, captions and sound. Check pacing and that the escapement reads clearly. 3. **Materials and lighting:** approve one full-quality still per shot at 1920×1080. 4. **Motion tests:** short full-quality clips of [...]

### Lines that mention the render machine or graphics hardware
- I chose this over path tracing because it avoids noise on small moving metal parts and is safer on an unknown GPU.
- **Rendering on the other machine**
- A preflight confirms hardware GPU use, required WebGL features and font loading, then renders three test frames.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 2,500,000 | 0.964 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 12,582,912 | 0.571 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 3 | 0.929 |
| Full-screen passes | 19 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.699** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 70.3 s | 70.0 s | 48.6 s | 2 | 826 | 0 | 7,596 | 5,067 | $0.1585 |
| 2 | 8.0 s | 7.7 s | 5.2 s | 4 | 7,869 | 826 | 720 | 310 | $0.0775 |
| 3 | 8.2 s | 8.0 s | 3.5 s | 4 | 749 | 8,695 | 574 | 75 | $0.0192 |
| **Total** | 86.4 s | 85.7 s |  | 10 | 9,444 | 9,521 | 8,890 | 5,452 | $0.2553 |
