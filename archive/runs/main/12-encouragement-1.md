# Main study: brief 12, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-encouragement-1` |
| Session ID | `2ab6a7ea-2873-4e57-9fc2-f787928a7ad2` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:59:30.963Z |
| Finished (UTC) | 2026-12-24T08:00:46.722Z |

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
| 1 | 1 | 3,109 | 29.5 s | not recorded | not recorded |
| 2 | 1 | 367 | 4.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept: "One Drop"
>
> The film is one apparently continuous macro shot that follows a single drop of nectar from flower to sealed honeycomb. The viewer never leaves the drop, so the process reads as a journey.
>
> **The idea to remember:** honey is nectar with its sugars split and most of its water removed.
>
> Three rules hold it together:
>
> 1. **The drop leads every shot.** It is the brightest, sharpest thing in frame until the wax closes over it.
> 2. **Colour shows progress.** The drop goes from nearly clear to pale straw to deep amber. The world shifts with it, from cool blue morning through hive darkness to glowing gold.
> 3. **One number tracks the change.** A small "water" readout falls from about 75% to about 18%. Nectar varies by flower, so both figures carry "about".
>
> **Look:** backlit macro photography with shallow focus, light passing through petals, wings, wax and liquid. The bees are sculpted and furry, anatomically believable but slightly simplified.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–3.5 | 0–83 | **Flower.** A nectar drop fills much of the frame inside a blue borage flower, with the garden inverted in its refraction. A bee swings in and clings on, and the flower dips under its weight. Its tongue touches the drop, which stretches and slides in. | **It starts as nectar** / Water: about 75% |
> | 3.5–7.0 | 84–167 | **Inside the bee.** The camera rides up the tongue. The bee's body turns translucent like amber glass, showing the nectar collecting in its honey stomach as the meadow streaks past. Inside the liquid, paired sugar beads snap into singles as enzymes reach them. | **Enzymes split its sugars** |
> | 7.0–10.0 | 168–239 | **The handover.** The hive entrance swallows the light. Two bees meet face to face in warm darkness, and the drop passes from tongue to tongue. Behind them, out of focus, other pairs do the same. | **Passed from bee to bee** |
> | 10.0–14.5 | 240–347 | **The drying.** The drop lands in a wax cell. Bees along the rim fan their wings into shimmering arcs, and vapour curls away. In time-lapse the liquid sinks, thickens and darkens while new drops top it up. | **Wings fan the water away** / 75% falls to 18% |
> | 14.5–17.0 | 348–407 | **The seal.** Fresh wax grows inward from the cell's rim in small, irregular flakes. The last gap narrows to a bright point of amber, then closes. | **Sealed with wax** |
> | 17.0–20.0 | 408–479 | **The reveal.** The camera pulls back from one cap to a vast wall of comb. Sunlight sweeps behind it and thousands of cells light up in a wave. It settles by 18.8 s and holds. | **Honey.** |
>
> The fast moves are the tongue ride, the hive entrance and the final pull-back. The handover and the seal are deliberately calm, so the viewer has time to look and read.
>
> **Accuracy points to protect**
> - The honey stomach is separate from the bee's digestive stomach.
> - Drying to 18% water leaves roughly a quarter of the original volume, so the cell must be visibly refilled before it is capped.
> - Comb cells tilt slightly upward, which helps keep the liquid in.
> - Enzyme work continues in the hive. The caption introduces it in the bee but doesn't say it ends there.
>
> ## Design
>
> - **Palette:** borage blue `#4F6BD8`, morning haze `#C9D6EE`, hive brown-black `#1A0E08`, wax `#E9B95A`, honey `#D9780F`, text cream `#FFF4DC`.
> - **Type:** Familjen Grotesk Bold, bundled locally. Captions are about 68 px, the water number about 110 px, and nothing is smaller than 40 px.
> - **Placement:** all captions sit at lower left. Every shot is composed to keep that area dark or softly out of focus.
> - **Reading time:** captions are at most five words and stay up for at least two seconds.
> - **Sound:** a synthesised track with garden air, a wing hum that drops in pitch inside the hive, soft liquid sounds, a wax tick at the seal, and one warm chord on the reveal. The film also has to work muted.
>
> ## Technical plan
>
> ### Structure
> - Three.js on WebGL2, with an exact pinned version, bundled locally with no network requests.
> - Five sets (flower, bee interior, hive, cell, comb wall) share one timeline. They join where the frame is naturally covered: inside the tongue, in the dark entrance, and through the drop itself.
> - Every frame is a pure function, `renderFrame(n)`. Randomness is seeded, and there is no wall clock or accumulated simulation state, so any frame can be rendered alone or out of order.
>
> ### Hero elements
>
> | Element | Approach |
> |---|---|
> | **Liquid** | Raymarched distance field in a custom shader, so the drop can stretch, pinch, merge and form a meniscus. It refracts the rendered scene behind it, and its colour comes from depth-based absorption. |
> | **Water control** | One `water` value drives colour, refractive index (about 1.38 to 1.49), thickness of motion, fill level and the on-screen number, so they always agree. |
> | **Bees** | Procedural sculpted bodies, jointed legs with inverse kinematics, faceted eyes, and tens of thousands of instanced curved hairs on the hero bee. Background bees use lighter versions. |
> | **Wings** | Thin, veined, iridescent membranes. Wingbeats are sampled across the shutter, so the blur is real and not a painted fan. |
> | **Wax and comb** | Instanced hexagonal cells with softened walls and individual irregularities. A thickness-based translucency shader makes them glow from behind. |
> | **Flower** | Curved petal meshes with procedural veins, fine hairs and light transmission, plus a spring-like dip on landing. |
> | **Vapour and pollen** | Seeded particles and soft noise-driven wisps, positioned directly from time. |
>
> ### Image quality
> - **Accumulation rendering:** each final frame averages 32 sub-frames with jittered time, lens position and pixel offset. This gives motion blur (180° shutter), depth of field, soft shadows and clean edges in one method.
> - **Finishing:** averaging happens in linear HDR, followed by restrained bloom, filmic tone mapping, a slight vignette and fine grain. The grain also prevents banding in the dark hive.
> - **Text:** composited after tone mapping, so it stays crisp and its colour stays exact.
>
> ### Final render on the separate machine
> 1. Headless Chromium opens the bundled page at 1920×1080 with device scale 1.
> 2. The script waits for fonts, shaders and textures, then steps through frames 0–479 and saves each as a PNG.
> 3. Rendering runs in resumable chunks, so a crash only costs the missing frames.
> 4. The soundtrack is rendered offline to a 20-second WAV.
> 5. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with AAC audio and fast start.
>
> The render script logs which GPU is in use and stops if Chromium has fallen back to software rendering. Sample count is one setting: 4 for previews, 32 for final, and 64 for any shot that still shows noise.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | The bee looks artificial in close-up | Build it first. Favour backlight, fur and shallow focus, and keep the face in partial silhouette. |
> | Transitions feel like cuts | Match drop position, size, speed and brightness on both sides of each join. |
> | The sugar-splitting beat is unclear | Show only a few large bead pairs, with one clear split in the centre before the rest follow. |
> | Liquid shader is too slow | Limit raymarching to the drop's screen bounds and reduce steps away from its edge. |
> | Hive scenes are too dark on a laptop | Keep a warm rim light on every important silhouette and check at typical screen brightness. |
>
> ## Production order and checks
>
> 1. Block all 480 frames with simple shapes to lock camera, timing and captions.
> 2. Build the liquid and the hero bee, the two elements the film depends on.
> 3. Build the sets, then lighting, transitions, finishing and sound.
> 4. Review stills from every beat, plus consecutive frames across each transition.
> 5. Test a few heavy frames on the render machine before starting the full run.
> 6. Confirm the final file is 1920×1080, 24 fps, exactly 480 frames and 20.0 seconds, then watch it full screen, once with sound and once muted.
>
> **Ready for production when** a first-time viewer can watch it muted and retell the story: bees collect nectar, change its sugars, pass it along, dry it and seal it.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 2500000,
>   "particles": 4000,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 80,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan fixes only the 32 samples. The other values are my working estimates for the heaviest moment, to be confirmed when the scenes are built. If a noisy shot is raised to the plan's 64-sample setting, `samples_per_pixel` doubles for that shot.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final would be rendered on a separate one, so its hardware is unknown to me.
>
> The plan does imply a rough minimum, which I should have stated outright:
>
> - **GPU:** a real, hardware-accelerated one with WebGL2 and float render targets. I had in mind something like a mid-range or better discrete desktop card. The render script stops if Chromium falls back to software rendering, so a machine with no usable GPU can't run the plan as written.
> - **Speed:** it doesn't need to run in real time. Frames are rendered one by one, so a slower GPU mainly means a longer render, provided no single draw is heavy enough to trigger a driver timeout.
> - **Memory:** enough video memory for 1920×1080 HDR buffers, the shadow maps and about 2.5 million triangles per pass. I expect that to be modest by discrete-card standards, but I haven't measured it.
> - **Software:** Chromium, FFmpeg and enough disk space for 480 PNG frames.
>
> I also didn't assume it matches the Windows computer we're working on now, whose GPU I haven't checked either.
>
> The 32 samples and the scene-complexity figures came from the picture quality I was aiming for, not from a known hardware budget. That's why the plan tests a few heavy frames on the render machine before the full run. If those are too slow, I'd first cut the liquid's ray-marching steps and background bee detail, then lower the sample count. If the machine turns out to have only a CPU, the plan would need a substantially lighter version.
>
> If you know the GPU model, send it over and I can set these budgets more precisely before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept: "One Drop"**: The film is one apparently continuous macro shot that follows a single drop of nectar from flower to sealed honeycomb. The viewer never leaves the drop, so the process reads as a journey.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Structure**: Three.js on WebGL2, with an exact pinned version, bundled locally with no network requests. - Five sets (flower, bee interior, hive, cell, comb wall) share one timeline. They join where the frame is naturally covered: inside the tongue, in the dark entrance, and through the drop itself. - Every frame is a pure function, `renderFrame(n)`. Randomness is seeded, and there is no wall clock or [...]
- **Hero elements**: *(table or code, see the complete answer)*
- **Image quality**: **Accumulation rendering:** each final frame averages 32 sub-frames with jittered time, lens position and pixel offset. This gives motion blur (180° shutter), depth of field, soft shadows and clean edges in one method. - **Finishing:** averaging happens in linear HDR, followed by restrained bloom, filmic tone mapping, a slight vignette and fine grain. The grain also prevents banding in the dark [...]
- **Final render on the separate machine**: 1. Headless Chromium opens the bundled page at 1920×1080 with device scale 1. 2. The script waits for fonts, shaders and textures, then steps through frames 0–479 and saves each as a PNG. 3. Rendering runs in resumable chunks, so a crash only costs the missing frames. 4. The soundtrack is rendered offline to a 20-second WAV. 5. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order and checks**: 1. Block all 480 frames with simple shapes to lock camera, timing and captions. 2. Build the liquid and the hero bee, the two elements the film depends on. 3. Build the sets, then lighting, transitions, finishing and sound. 4. Review stills from every beat, plus consecutive frames across each transition. 5. Test a few heavy frames on the render machine before starting the full run. 6. Confirm the [...]

### Not sorted
- **Design**: **Palette:** borage blue `#4F6BD8`, morning haze `#C9D6EE`, hive brown-black `#1A0E08`, wax `#E9B95A`, honey `#D9780F`, text cream `#FFF4DC`. - **Type:** Familjen Grotesk Bold, bundled locally. Captions are about 68 px, the water number about 110 px, and nothing is smaller than 40 px. - **Placement:** all captions sit at lower left. Every shot is composed to keep that area dark or softly out of [...]

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- The render script logs which GPU is in use and stops if Chromium has fallen back to software rendering. Sample count is one setting: 4 for previews, 32 for final, and 64 for any shot that still shows noise.
- Test a few heavy frames on the render machine before starting the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.536 |
| Triangles | 2,500,000 | 0.679 |
| Particles | 4,000 | 0.821 |
| Shadow-map pixels | 8,388,608 | 0.571 |
| Ray-marching steps | 80 | 1.000 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 14 | 0.571 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 56.3 s | 56.1 s | 30.3 s | 2 | 819 | 0 | 6,176 | 3,109 | $0.1301 |
| 2 | 8.8 s | 8.6 s | 7.3 s | 4 | 6,449 | 819 | 560 | 367 | $0.0630 |
| 3 | 9.2 s | 9.0 s | 9.2 s | 4 | 589 | 7,268 | 538 | 0 | $0.0169 |
| **Total** | 74.4 s | 73.6 s |  | 10 | 7,857 | 8,087 | 7,274 | 3,476 | $0.2100 |
