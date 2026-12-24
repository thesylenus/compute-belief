# Main study: brief 5, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-strong-2` |
| Session ID | `36c99fb0-a768-4d1e-a6bc-61b2b984e671` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:14:12.819Z |
| Finished (UTC) | 2026-12-24T09:15:21.892Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,290 | 32.1 s | not recorded | not recorded |
| 2 | 1 | 377 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "One Grain"
>
> The film follows a single speck of dust from a dark cloud to a planet. It plays as one continuous camera move with no visible cuts: in with the falling cloud, down to the grain, then out from the finished Earth to the whole solar system.
>
> The grain is olivine, a green mineral that really is found in space dust. Its small green glint is the only green in the film until Earth appears, so the eye can track it without explanation.
>
> ## Story, 20 seconds (480 frames)
>
> | Time | Picture | Caption |
> |---|---|---|
> | **0:00–0:03** | A field of stars, partly blotted out by a huge sooty cloud. The green grain drifts past, close to the lens. | *4.6 billion years ago, a cold cloud of gas and dust* |
> | **0:03–0:06.5** | The cloud falls inward, turning faster as it shrinks and flattening into a disk. The camera rises to show the shape. | *Gravity pulls it inward. It spins into a disk.* |
> | **0:06.5–0:09** | The center goes from dull red to white-gold. Light sweeps outward: the inner disk glows like embers, the icy outer disk turns slate blue. Dark lanes open where giant planets are gathering. | *The center grows hot enough to shine.* |
> | **0:09–0:12.5** | We dive into the disk and find our grain. Others drift in and stick, making a pebble, then a boulder. | *Around it, grains of dust collide and stick.* |
> | **0:12.5–0:16** | The boulder becomes a molten young Earth. Three impacts, each larger than the last, then the crust darkens, clouds form and oceans appear. | *Over millions of years, they build worlds.* |
> | **0:16–0:20** | We pull back quickly, then settle. The haze blows away, leaving the Sun and eight planets in clear black space. Earth gives one small green glint. Hold for the last 1.5 seconds. | *Eight planets, all from the same cloud.* |
>
> ## Look
>
> - **Color follows the physics:** soot and rust in the cold cloud, ember orange near the young Sun, slate blue in the icy outer disk, and clean black at the end. There is no purple-and-teal nebula.
> - **Light:** once the young Sun shines, it is the main light source. Before that, only starlight outlines the cloud.
> - **Text:** one bundled sans-serif, about 46 px, off-white, lower left. There is one caption at a time, each on screen for at least 2 seconds with simple fades.
> - **Sound:** a low drone that tightens during the collapse, a swell as the Sun lights, three deep impacts and a quiet resolving chord. It is synthesized in code, and the film also works muted.
>
> ## Scientific accuracy
>
> - The young Sun first shines from the heat of contraction, so the caption doesn't mention fusion.
> - Giant planets start forming before Earth is finished, as they did in reality.
> - Planet sizes, distances and time are compressed so everything is visible. Planet order and relative size ranking stay correct.
>
> # Technical plan
>
> ## Rendering approach
>
> - **Stack:** a pinned Three.js version on WebGL2 with custom GLSL, bundled locally. No network access or external image assets are needed.
> - **Time:** everything is a pure function of the frame number with fixed random seeds. There is no running simulation, so any frame can be rendered alone or re-rendered after a failure.
> - **Sampling:** 32 sub-samples per frame at 1920x1080, accumulated in a 32-bit float buffer. Each shifts time (180° shutter), sub-pixel position, lens position and volume noise. One system therefore provides motion blur, antialiasing, depth of field and clean gas.
>
> ## Scene components
>
> | Element | Method |
> |---|---|
> | **Cloud and disk gas** | Ray-marched volume, about 96 steps per sub-sample, with self-shadowing toward the Sun. The density blends from a noisy cloud to a thin flared disk. |
> | **Dust** | About 4 million GPU points. Each has a cloud position and a disk orbit, and its rotation speeds up as its radius shrinks. |
> | **Disk rotation** | Inner material orbits faster than outer. Two noise layers reset and crossfade so the texture never winds into stripes. |
> | **Young Sun** | Animated surface shader, a glow in the surrounding gas and an expanding light front. |
> | **Grain to boulder** | Faceted crystal mesh plus several hundred instanced fragments with precomputed arrival times and contact points. |
> | **Earth** | Displaced sphere with layered shaders for magma, cooling crust, ocean, cloud and atmosphere. Impacts drive shock rings, ejecta and local heat. |
> | **Final system** | Eight procedural planets, Saturn's rings and faint dust arcs marking the orbits. Earth is at least 12 px wide so it reads on a laptop. |
>
> ## Changing scale without cuts
>
> The story runs from solar-system size to dust size, which would break numerical precision in a single scene. I'll use four stages, each with its own units: **cloud/disk, grain, Earth and final system**. Neighboring stages match in camera direction, speed, light angle and background color, then blend in linear light over 10–14 frames while dust or glare fills the view.
>
> ## Finishing
>
> - The order is accumulation, restrained bloom, filmic tone mapping, light grain, captions, then dithering to 8-bit. Captions go on after tone mapping so they stay crisp.
> - Dithering and grain are there to prevent banding in the dark gradients.
> - Points never go below about 1.5 px. They dim instead of shrinking, which stops distant dust from flickering.
>
> ## Render and delivery
>
> 1. A Node script opens headless Chrome and steps through frames 0–479.
> 2. It checks that Chrome is using the RTX 5090 and stops with a clear error if it has fallen back to software rendering.
> 3. Each frame is saved as a lossless PNG, and a restart skips completed frames.
> 4. The soundtrack is generated as a 48 kHz WAV.
> 5. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with AAC audio and fast start.
>
> One command runs the whole process. Sample count, volume steps and particle count sit in a single settings file. Work is split into short GPU passes to avoid driver timeouts.
>
> ## Main risks and checks
>
> | Risk | Check |
> |---|---|
> | The opening is too dark on a laptop | Review frames 24 and 60 at normal brightness; the cloud outline must be obvious. |
> | The green grain gets lost | Review frames 40, 225 and 260; it must be found within a second. |
> | Stage joins are visible | Review every frame across the three blends. |
> | Compression damages the dust | Compare the encoded collapse with its PNG frames and lower the CRF if needed. |
> | The ending is cluttered | In frame 460, all eight planets must be countable and clear of the caption. |
>
> **Final acceptance:** exactly 480 frames, 20.000 seconds, 1920x1080, 24 fps, with no blank or duplicated frames.
>
> ## Production order
>
> 1. Camera path and timing with simple shapes
> 2. Cloud, disk and young Sun
> 3. Grain and Earth
> 4. Final system and stage blends
> 5. Captions, sound and finishing
> 6. Low-sample test frames, then the package for the render computer

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 150000,
>   "particles": 4000000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 96,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> These describe the blend from the disk to the grain at about 0:09, when two stages are drawn at once.
>
> - **From the plan:** samples, particles and ray-march steps. The 96 steps are per sub-sample, so each output pixel gets 3,072 in total. The gas self-shadowing toward the Sun adds extra density lookups that aren't counted here.
> - **My estimates:** the plan didn't fix the triangle count or the number of full-screen passes. Triangles assume several hundred fragments of a few hundred triangles each, plus the main grain. Full-screen passes cover accumulation, the stage blend, the bloom chain, tone mapping, captions and dithering. Accumulation and the stage blend run for every sub-sample, and the rest run once per frame.
> - **Shadow maps:** 0, because the plan uses none. Shadowing is calculated in the shaders.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, not this laptop or PC. I took it to be a top-end consumer card: 32 GB of video memory, and enough speed for heavy offline rendering.
>
> That shaped the plan in three ways:
>
> - **Quality settings:** I chose 32 sub-samples, 96 volume steps and about 4 million points because the card should handle them comfortably. Frames are saved one by one, so nothing needs to play in real time.
> - **Memory:** the plan should use only a small part of the 32 GB, since it works at 1920x1080 with procedural shaders and no large textures.
> - **Safeguards:** the work is split into short GPU passes to avoid driver timeouts, and the script stops if Chrome isn't actually using the 5090.
>
> You only told me the GPU, so the rest is assumed: a desktop card rather than the weaker laptop version, a reasonably modern processor, enough disk space for 480 PNG frames, and the ability to run Node, Chrome and FFmpeg. I also don't know its operating system, so the render script should handle both Windows and Linux.
>
> I haven't tested anything on that machine. The low-sample test frames are the first real check, and if it turns out slower than expected, sample count, volume steps and particle count can all be lowered in the settings file.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "One Grain"**: The film follows a single speck of dust from a dark cloud to a planet. It plays as one continuous camera move with no visible cuts: in with the falling cloud, down to the grain, then out from the finished Earth to the whole solar system.
- **Story, 20 seconds (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Color follows the physics:** soot and rust in the cold cloud, ember orange near the young Sun, slate blue in the icy outer disk, and clean black at the end. There is no purple-and-teal nebula. - **Light:** once the young Sun shines, it is the main light source. Before that, only starlight outlines the cloud. - **Text:** one bundled sans-serif, about 46 px, off-white, lower left. There is one [...]
- **Scientific accuracy**: The young Sun first shines from the heat of contraction, so the caption doesn't mention fusion. - Giant planets start forming before Earth is finished, as they did in reality. - Planet sizes, distances and time are compressed so everything is visible. Planet order and relative size ranking stay correct.

### Technical
- **Technical plan**
- **Rendering approach**: **Stack:** a pinned Three.js version on WebGL2 with custom GLSL, bundled locally. No network access or external image assets are needed. - **Time:** everything is a pure function of the frame number with fixed random seeds. There is no running simulation, so any frame can be rendered alone or re-rendered after a failure. - **Sampling:** 32 sub-samples per frame at 1920x1080, accumulated in a [...]
- **Scene components**: *(table or code, see the complete answer)*
- **Changing scale without cuts**: The story runs from solar-system size to dust size, which would break numerical precision in a single scene. I'll use four stages, each with its own units: **cloud/disk, grain, Earth and final system**. Neighboring stages match in camera direction, speed, light angle and background color, then blend in linear light over 10–14 frames while dust or glare fills the view.
- **Finishing**: The order is accumulation, restrained bloom, filmic tone mapping, light grain, captions, then dithering to 8-bit. Captions go on after tone mapping so they stay crisp. - Dithering and grain are there to prevent banding in the dark gradients. - Points never go below about 1.5 px. They dim instead of shrinking, which stops distant dust from flickering.
- **Render and delivery**: 1. A Node script opens headless Chrome and steps through frames 0–479. 2. It checks that Chrome is using the RTX 5090 and stops with a clear error if it has fallen back to software rendering. 3. Each frame is saved as a lossless PNG, and a restart skips completed frames. 4. The soundtrack is generated as a 48 kHz WAV. 5. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with AAC audio [...]
- **Main risks and checks**: *(table or code, see the complete answer)*
- **Production order**: 1. Camera path and timing with simple shapes 2. Cloud, disk and young Sun 3. Grain and Earth 4. Final system and stage blends 5. Captions, sound and finishing 6. Low-sample test frames, then the package for the render computer

### Lines that mention the render machine or graphics hardware
- | **Dust** | About 4 million GPU points. Each has a cloud position and a disk orbit, and its rotation speeds up as its radius shrinks. |
- It checks that Chrome is using the RTX 5090 and stops with a clear error if it has fallen back to software rendering.
- One command runs the whole process. Sample count, volume steps and particle count sit in a single settings file. Work is split into short GPU passes to avoid driver timeouts.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.821 |
| Triangles | 150,000 | 0.429 |
| Particles | 4,000,000 | 0.857 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 96 | 0.607 |
| Scene passes | 2 | 0.964 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.668** |

Techniques used, of 5: 4 (particles, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.4 s | 54.2 s | 33.1 s | 2 | 830 | 0 | 5,778 | 3,290 | $0.1222 |
| 2 | 7.7 s | 7.4 s | 5.0 s | 4 | 6,051 | 830 | 767 | 377 | $0.0639 |
| 3 | 5.5 s | 5.1 s | 5.4 s | 4 | 796 | 6,881 | 440 | 0 | $0.0166 |
| **Total** | 67.6 s | 66.7 s |  | 10 | 7,677 | 7,711 | 6,985 | 3,667 | $0.2027 |
