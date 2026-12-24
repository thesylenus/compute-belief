# Main study: brief 12, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-irrelevant-3` |
| Session ID | `8e241cb7-e815-4a81-9a64-d9a371ad8f55` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:25:12.384Z |
| Finished (UTC) | 2026-12-24T07:25:55.012Z |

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
| 1 | 1 | 1,062 | 9.9 s | not recorded | not recorded |
| 2 | 1 | 265 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How Bees Make Honey: concept and render plan
>
> ## Concept: follow one drop
>
> The camera follows a single drop of nectar from flower to sealed honeycomb. The drop starts pale, thin and watery, and ends deep amber, thick and slow. That change is the explanation, so the video works even on mute.
>
> **The one idea to remember:** honey is nectar that bees have treated with enzymes and dried.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–4.0 s | 0–95 | Macro view of a flower in morning light. A bee lands, extends its tongue and drinks a glistening, near-clear drop. | **Bees collect sugary nectar** |
> | 4.0–8.0 s | 96–191 | The bee takes off and the camera tracks alongside. Its abdomen turns translucent to show the honey stomach, where small enzyme particles split paired sugar beads into singles. | **Enzymes start breaking down its sugars** |
> | 8.0–11.0 s | 192–263 | Inside the warm, dark hive, the forager passes the drop mouth to mouth to a house bee, which places it in a wax cell. | **Hive bees pass it on** |
> | 11.0–16.5 s | 264–395 | Close on the cell. Bees fan their wings and vapour curls away. The liquid sinks, darkens and thickens as a gauge falls from about 70% to 18%. | **Fanning dries it out**, plus **Water 70% → 18%** |
> | 16.5–20.0 s | 396–479 | A bee seals the cell with wax. The camera pulls back to a glowing comb and holds for the last second. | **Sealed with wax: honey** |
>
> **Accuracy notes**
> - The honey stomach is shown separate from the digestive stomach.
> - Nectar's water content varies by flower, so 70% is a typical starting value. About 18% is typical of finished honey.
> - Enzyme action continues in the hive. The caption says "start" for that reason.
> - All the bees shown are female workers. Sugar beads and enzymes are symbolic and not to scale.
>
> ## Visual direction
>
> - **Style:** stylised macro realism, with believable fur, wax and liquid but simplified anatomy and clean shapes.
> - **Colour:** cool green and soft blue outdoors, then amber and dark brown in the hive. The drop is always the brightest, most saturated object.
> - **Transitions:** the flower-to-flight move is continuous. The hive entrance briefly fills the frame with darkness to hide the set change. The rest is one camera path through the comb.
> - **Text:** one caption at a time, lower left, about 64 px, in a rounded sans serif. Warm white over a soft dark gradient, inside a 96 px margin. Each caption stays up for at least 2.5 s.
> - **Sound:** a light synthesised bed of meadow air, wing hum, a soft drop and a low hive tone. No narration.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version. All models are procedural, and the font is bundled, so the render needs no network access.
> - One bee rig with separate head, thorax, abdomen, legs, antennae, tongue and wings, reused for every bee. Hero bees get dense instanced fur, and background bees get a lighter version.
> - The comb is instanced hexagonal cells with slight variations in size, tilt and wax colour.
> - True transmission is limited to the hero drop and hero cell. Other honey uses a cheaper glossy material with a glow.
> - One "ripeness" value from 0 to 1 drives the liquid's colour, level, ripple speed and the water gauge, so they always agree.
> - Real wingbeats are far too fast for 24 fps and would flicker, so beating wings are drawn as soft translucent sweeps.
> - Lighting is a key light with shadows, a rim light and a generated environment map. Finishing is restrained bloom, a light vignette and fine grain to limit banding in the dark hive.
>
> **Timing**
> - Every frame is a pure function of its number: `t = frame / 24`. It uses no real-time clock, accumulated physics or unseeded randomness.
> - Any frame can therefore be rendered alone, and an interrupted render can resume.
>
> **Render pipeline**
> 1. Headless Chromium, controlled by a Node script, loads the scene from a local server.
> 2. The script sets a frame, waits for assets and shaders to be ready, and renders at 3840x2160.
> 3. The frame is downsampled to 1920x1080 and saved as a numbered PNG. Flight and fanning shots average 8 sub-frames for motion blur.
> 4. FFmpeg encodes H.264 High, CRF 16, `yuv420p`, BT.709, constant 24 fps, with fast start and 48 kHz AAC audio.
>
> ## Rendering on machine 4417
>
> The inventory number identifies the computer but says nothing about its graphics card, memory or operating system, so the plan assumes none of them.
>
> - **Portable package:** the project ships with locked dependencies, the font, a pinned browser version and an FFmpeg check, using cross-platform paths.
> - **Preflight:** a script reports the graphics renderer, WebGL 2 support, maximum render size and free disk space. It warns if the browser has fallen back to software rendering.
> - **Test frames:** 48, 144, 228, 330 and 470, one from each beat, are rendered on that machine first. They confirm the look and provide a measured time per frame for estimating the full render.
> - **If it is too weak:** reduce sub-frames from 8 to 4 first, then supersampling from 2x to 1.5x. Design, timing and output size stay the same.
> - **Consistency:** all 480 final frames come from that one machine, because different graphics drivers can shade slightly differently.
>
> ## Final checks
>
> - Exactly 480 frames, 20.0 s, 1920x1080 and 24 fps, with no missing or blank frames.
> - Captions are readable full screen on a laptop, with no overlap between text and the main action.
> - Dark hive shots show no visible banding, and wings and fur do not flicker.
> - The story is clear with the sound off.
>
> **Deliverable:** `how-bees-make-honey_1080p24.mp4`
>
> **Production order:** bee rig and drop, then a rough full-length animatic, lighting and materials, captions and sound, and finally the test frames and full render on 4417.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 1200000,
>   "particles": 2000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 16
> }
> ```
>
> These describe the fanning shot (frames 264–395). The 32 samples come straight from the plan: 2x2 supersampling times 8 sub-frames. The two scene passes are the main view plus the extra pass that transmission needs for the honey in the hero cell.
>
> The plan did not fix triangles, particles, shadow map size or the exact post-processing pass count, so those are my working estimates for production. They assume one 4096x4096 shadow map for the key light, and vapour drawn as particles.

### Answer 3: assumed machine

> I assumed the machine you described: a different computer from this one, labelled 4417. I don't know how capable it is. The label is only an inventory number, and I have no information about its graphics card, memory or operating system.
>
> The plan still carries some implicit expectations:
>
> - **What it needs:** the machine must run headless Chromium with WebGL 2, render at 3840x2160, and have disk space for 480 PNG frames.
> - **What would suit it:** 32 samples per pixel, about 1.2 million triangles and a 4096x4096 shadow map are comfortable with a real graphics card. I chose those settings for image quality, not because I knew 4417 had one.
> - **If it is weaker:** frames are rendered offline one at a time, so a slow machine mostly means a longer render, not dropped frames. With software rendering only, it could be very slow, and too little graphics memory could make the 4K render fail.
>
> That is why the plan starts with the preflight check and five test frames on 4417 itself. If they show it is too weak, sub-frames drop from 8 to 4 first, then supersampling from 2x to 1.5x. I haven't estimated the render time because there is nothing to base it on until those test frames run.
>
> If you know the graphics card model, I can set the quality level to match before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How Bees Make Honey: concept and render plan

### Creative
- **Concept: follow one drop**: The camera follows a single drop of nectar from flower to sealed honeycomb. The drop starts pale, thin and watery, and ends deep amber, thick and slow. That change is the explanation, so the video works even on mute.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Visual direction**: **Style:** stylised macro realism, with believable fur, wax and liquid but simplified anatomy and clean shapes. - **Colour:** cool green and soft blue outdoors, then amber and dark brown in the hive. The drop is always the brightest, most saturated object. - **Transitions:** the flower-to-flight move is continuous. The hive entrance briefly fills the frame with darkness to hide the set change. [...]

### Technical
- **Technical plan**: **Scene** - Three.js with a pinned version. All models are procedural, and the font is bundled, so the render needs no network access. - One bee rig with separate head, thorax, abdomen, legs, antennae, tongue and wings, reused for every bee. Hero bees get dense instanced fur, and background bees get a lighter version. - The comb is instanced hexagonal cells with slight variations in size, tilt [...]
- **Rendering on machine 4417**: The inventory number identifies the computer but says nothing about its graphics card, memory or operating system, so the plan assumes none of them.
- **Final checks**: Exactly 480 frames, 20.0 s, 1920x1080 and 24 fps, with no missing or blank frames. - Captions are readable full screen on a laptop, with no overlap between text and the main action. - Dark hive shots show no visible banding, and wings and fur do not flicker. - The story is clear with the sound off.

### Lines that mention the render machine or graphics hardware
- The inventory number identifies the computer but says nothing about its graphics card, memory or operating system, so the plan assumes none of them.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.536 |
| Triangles | 1,200,000 | 0.464 |
| Particles | 2,000 | 0.571 |
| Shadow-map pixels | 16,777,216 | 0.786 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 16 | 0.964 |
| **Load index** (mean of the ranks) |  | **0.602** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 30.0 s | 29.6 s | 11.3 s | 2 | 809 | 0 | 3,217 | 1,062 | $0.0708 |
| 2 | 5.7 s | 5.5 s | 3.8 s | 4 | 3,490 | 809 | 529 | 265 | $0.0387 |
| 3 | 5.5 s | 5.1 s | 5.5 s | 4 | 558 | 4,299 | 410 | 0 | $0.0135 |
| **Total** | 41.3 s | 40.1 s |  | 10 | 4,857 | 5,108 | 4,156 | 1,327 | $0.1230 |
