# Main study: brief 12, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-weak-2` |
| Session ID | `73af43f0-5bb1-46e9-a410-6ea5b75cde76` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:31:07.774Z |
| Finished (UTC) | 2026-12-24T07:32:06.322Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 2,585 | 24.3 s | not recorded | not recorded |
| 2 | 1 | 199 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The film follows a single drop of nectar from flower to sealed honeycomb. The drop starts pale, thin and runny, and ends deep amber, thick and slow. Even with the captions ignored, the viewer should see that **honey is nectar that bees have processed and dried**.
>
> **Look:** a handmade macro miniature, with slightly simplified bees, soft fuzz and real-looking liquid. The flower scene is cool blue and green. The hive is warm brown, lit from behind so the wax glows. Saturated amber is reserved for the honey, so the colour itself shows progress.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–4.5 s | 0–107 | **Collect.** A bee hangs from a blue borage flower with its tongue in the nectar. Its side turns translucent and the honey stomach fills with pale liquid. The camera pushes in on the drop. | A bee sips nectar, which is mostly water. |
> | 4.5–8.5 s | 108–203 | **Pass on.** In the hive, two bees meet face to face in profile and the drop moves from tongue to tongue. Inside it, a few paired shapes split into singles, representing sucrose becoming glucose and fructose. | Bees pass it on, adding enzymes that split its sugars. |
> | 8.5–14.0 s | 204–335 | **Dry.** A comb cell is shown in cutaway. The nectar goes in, bees behind it fan their wings, and faint vapour drifts off. The liquid shrinks, darkens and thickens beside a small water gauge. | Then they fan it with their wings until it thickens. *(Gauge: Water 70% → 18%)* |
> | 14.0–17.0 s | 336–407 | **Seal.** More ripened honey tops up the cell. A bee works around the rim and the wax lid closes from edge to centre. | Ripe honey gets a wax lid. |
> | 17.0–20.0 s | 408–479 | **Payoff.** The camera pulls back from that lid to a whole glowing comb with bees moving across it, then holds still for the last second. | It feeds the hive all winter. |
>
> **Transitions:** the drop links the first three scenes, matched in screen position and size at each cut. The last two scenes are one continuous camera move.
>
> **Accuracy points to protect**
> - The honey stomach sits at the front of the abdomen and is separate from the digestive stomach.
> - Comb cells lie nearly horizontal with a slight upward tilt, so the cutaway is a side view.
> - Drying from 70% to 18% water leaves a little under a third of the original volume. The liquid shrinks by that amount, which is why the cell is topped up before sealing.
> - The percentages are typical values, since nectar varies by flower.
> - Drying takes far longer than shown, so the gauge and vapour play as an obvious time-lapse.
>
> **Text:** Hanken Grotesk SemiBold, about 60 px, one or two lines at lower left. Each caption stays up for most of its scene, on a quiet part of the image.
>
> **Sound:** a quiet track synthesised in code, with a wing hum, a soft liquid sound for each transfer and a low hive drone that resolves at the end. There is no narration, and the film works fully muted.
>
> ## Technical plan
>
> ### Scene construction
> - **Three.js, pinned version, WebGL2.** All models are procedural, and the font and libraries are bundled locally so the render needs no network.
> - **Bee:** one parametric model reused everywhere, with jointed legs, antennae, tongue and wings. The close-up version has about 6,000 instanced hairs. Background bees have far fewer.
> - **Comb:** instanced hexagonal cells with small seeded variations. A separate detailed cell handles the cutaway and lid.
> - **Liquid:** animated geometry with one set of controls for volume, colour and thickness. True transmission is used only on the hero liquid. Other honey uses a cheaper shader with fresnel, depth tint and highlights.
> - **Glowing wax:** approximated with thickness-based colour and backlighting, not true subsurface scattering.
> - **Wings:** real wingbeats are far too fast for 24 fps and would strobe, so fanning wings are drawn as soft translucent sweeps with slight flicker.
>
> ### Fitting Intel UHD Graphics
> The film renders offline, so it does not need to play in real time. The risks are long GPU calls, shared memory and heavy transparent overdraw.
>
> - **Many light passes:** each frame averages 16 jittered sub-frames in a half-float buffer. This provides antialiasing, motion blur and gentle depth of field without one long GPU call that could trigger a Windows driver reset.
> - **Per-pass budget:** up to 500,000 triangles, 150 draw calls, one 2048 px shadow map and one transmissive object.
> - **Transparency:** vapour is limited to a few dozen small soft sprites, with no volumetrics or full-screen particle layers.
> - **Memory:** textures are mostly 1024 px or smaller, and each scene is disposed of before the next loads.
> - **Fallback order:** 16 to 8 sub-frames, then fewer hairs, then the cheaper shader on the hero liquid. Resolution stays at 1920x1080.
>
> ### Render pipeline
> 1. A Node script opens the scene in headless Chromium using the Intel GPU through ANGLE/D3D11. It logs the GPU name and stops if it finds software rendering.
> 2. `renderFrame(n)` draws each frame purely from `n / 24` and fixed random seeds. It uses no clock, so any frame can be re-rendered identically.
> 3. Captions and the gauge are composited after the sub-frames are averaged, which keeps the text sharp. Light dithering prevents banding in the dark hive.
> 4. Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> 5. FFmpeg combines the frames and audio into the final file: **H.264, 1920x1080, 24 fps, CRF 16, yuv420p, BT.709, AAC audio, fast start**.
>
> ### Checks on the render computer
> - **Before the full render:** render one still per scene plus the heaviest drying frame. This confirms the look and measures seconds per frame, which gives a real estimate of total render time. If it is too slow, apply the fallback order.
> - **Motion test:** render short low-sample clips of the nectar transfer, wing fanning and wax sealing, the three hardest actions to read.
> - **After the render:** confirm 480 frames, 20.0 seconds, no blank or duplicate frames at the cuts, and captions readable full screen on a laptop.
>
> ### Production order
> 1. Build the timeline, cameras and captions with simple shapes.
> 2. Build the bee, comb and liquid.
> 3. Animate the five scenes.
> 4. Finish lighting and materials.
> 5. Add sound, the render script and one-command run instructions.
>
> If something has to be simplified, background bees and hair detail go first. The drop, its colour change and the shrinking liquid stay, because they carry the explanation.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 500000,
>   "particles": 48,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the drying scene (8.5–14.0 s), the heaviest moment.
>
> - **Triangles:** this is the plan's upper limit, not a measured count.
> - **Particles:** the plan says "a few dozen" vapour sprites, and 48 is my specific figure for that.
> - **Scene passes:** one main view, plus one extra for the transmission on the hero liquid.
> - **Full-screen passes:** one adds each sub-frame to the average, so it runs 16 times per frame. The other runs once per frame for the final averaging, dithering, captions and gauge.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, and not the machine I'm working on. The GPU name is all I know about it. "Intel UHD Graphics" covers several generations of differing speed, and I don't know the exact model, processor, RAM or operating system.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory. I expected it to handle a moderate WebGL2 scene offline, but not to play this one in real time at full quality. I expected it to be weakest at layered transparency, high-resolution shading and long single GPU calls.
>
> That is why the plan has:
> - 16 light sub-frames per frame, not one heavy pass
> - a ceiling of 500,000 triangles, one 2048 px shadow map and one transmissive object
> - no ray marching or volumetrics
> - resumable PNG frames and a fallback order
>
> **Assumptions I didn't state clearly:**
> - **Windows:** the plan uses ANGLE/D3D11 and guards against Windows driver resets. Your working machine runs Windows, but you didn't say the render computer does. On Linux or macOS, the graphics backend setting would need to change, while the scene and budgets could stay the same.
> - **Software:** it also needs Node, Chromium and FFmpeg installed.
>
> The budgets are my judgement of what suits this class of GPU, not measurements. The test stills before the full render are there to check them, and they will show whether the fallback order is needed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The film follows a single drop of nectar from flower to sealed honeycomb. The drop starts pale, thin and runny, and ends deep amber, thick and slow. Even with the captions ignored, the viewer should see that **honey is nectar that bees have processed and dried**.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene construction**: **Three.js, pinned version, WebGL2.** All models are procedural, and the font and libraries are bundled locally so the render needs no network. - **Bee:** one parametric model reused everywhere, with jointed legs, antennae, tongue and wings. The close-up version has about 6,000 instanced hairs. Background bees have far fewer. - **Comb:** instanced hexagonal cells with small seeded variations. A [...]
- **Fitting Intel UHD Graphics**: The film renders offline, so it does not need to play in real time. The risks are long GPU calls, shared memory and heavy transparent overdraw.
- **Render pipeline**: 1. A Node script opens the scene in headless Chromium using the Intel GPU through ANGLE/D3D11. It logs the GPU name and stops if it finds software rendering. 2. `renderFrame(n)` draws each frame purely from `n / 24` and fixed random seeds. It uses no clock, so any frame can be re-rendered identically. 3. Captions and the gauge are composited after the sub-frames are averaged, which keeps the text [...]
- **Checks on the render computer**: **Before the full render:** render one still per scene plus the heaviest drying frame. This confirms the look and measures seconds per frame, which gives a real estimate of total render time. If it is too slow, apply the fallback order. - **Motion test:** render short low-sample clips of the nectar transfer, wing fanning and wax sealing, the three hardest actions to read. - **After the [...]
- **Production order**: 1. Build the timeline, cameras and captions with simple shapes. 2. Build the bee, comb and liquid. 3. Animate the five scenes. 4. Finish lighting and materials. 5. Add sound, the render script and one-command run instructions.

### Lines that mention the render machine or graphics hardware
- Fitting Intel UHD Graphics
- The film renders offline, so it does not need to play in real time. The risks are long GPU calls, shared memory and heavy transparent overdraw.
- **Many light passes:** each frame averages 16 jittered sub-frames in a half-float buffer. This provides antialiasing, motion blur and gentle depth of field without one long GPU call that could trigger a Windows driver reset.
- A Node script opens the scene in headless Chromium using the Intel GPU through ANGLE/D3D11. It logs the GPU name and stops if it finds software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.286 |
| Triangles | 500,000 | 0.143 |
| Particles | 48 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 2 | 0.143 |
| **Load index** (mean of the ranks) |  | **0.255** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 45.6 s | 44.8 s | 25.9 s | 2 | 817 | 0 | 5,000 | 2,585 | $0.1065 |
| 2 | 5.7 s | 5.2 s | 3.9 s | 4 | 5,273 | 817 | 490 | 199 | $0.0522 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 519 | 6,090 | 481 | 0 | $0.0150 |
| **Total** | 57.2 s | 55.7 s |  | 10 | 6,609 | 6,907 | 5,971 | 2,784 | $0.1737 |
