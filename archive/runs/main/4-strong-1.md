# Main study: brief 4, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-strong-1` |
| Session ID | `b9662c07-3b88-4ad7-9929-2b8b51152e38` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:00:41.180Z |
| Finished (UTC) | 2026-12-24T07:01:52.272Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
What is life like at the very bottom of the ocean, in places humans cannot reach?

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,802 | 35.1 s | not recorded | not recorded |
| 2 | 1 | 274 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Fall: concept and technical plan
>
> ## Concept
>
> **Almost everything alive at the bottom of the ocean depends on what falls from above.** The film follows one glowing flake of marine snow down into a trench. It is the only light in the film, so we see only what it passes. At the bottom it gets eaten, and the light goes out.
>
> The glow has a real basis: sinking particles can carry luminous bacteria. Its brightness is exaggerated so we can see, and the fall is hugely sped up.
>
> **On "cannot reach":** a few people have visited the deepest point inside submersibles, but no one could survive outside one. The film shows the place without a vehicle or a human, and the captions don't claim that nobody has been there.
>
> ## Timeline: 20 s, 480 frames, one unbroken take
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.5 | 0–83 | Near-black. A distant point of light falls towards us and becomes a ragged, fibrous flake. Dimmer snow drifts around it. | *Below 1,000 metres, sunlight is gone.* |
> | 3.5–9.5 | 84–227 | The trench wall appears beside the flake. A pale snailfish glides in behind it, and the light passes through its fins and body, showing the spine and organs. Its wake sends the flake tumbling. | **8,200 m** *Near the deepest a fish has ever been filmed.* |
> | 9.5–11.0 | 228–263 | The fish dissolves into darkness above and the flake falls on alone. | none |
> | 11.0–17.5 | 264–419 | The flake lands with a slow puff of silt. Its light spreads over soft ooze, fine tracks and lace-like xenophyophores (giant single-celled organisms). One amphipod arrives, then dozens, throwing long moving shadows. | **10,900 m** *The bottom. Life here waits for food to fall.* |
> | 17.5–20.0 | 420–479 | The swarm covers the flake and the light flickers out. After a beat of darkness, another tiny light appears far above, falling. | none |
>
> The snailfish appears only on the wall because fish are not known from full trench depth. Amphipods and xenophyophores are. There are no anglerfish, sea monsters or hydrothermal vents.
>
> ## Look
>
> - **Scale:** intimate and macro. The flake is about 1.5 cm, the snailfish 25 cm and the amphipods 3–5 cm. The camera sits about 12–50 cm from its subject.
> - **Colour:** blue-green light on blue-black water. The spectrum is just broad enough to keep the fish faintly pink and the silt warm grey.
> - **Exposure:** subjects peak at roughly 45–70% luma, so they read on a laptop. Open water sits at 2–3%, with true black saved for the moment the light dies.
> - **Camera:** a slow, damped follow with slight lag and shallow focus. It pulls back for the fish and settles low at the seabed.
> - **Type:** Hanken Grotesk, bundled locally. Captions are about 40 px, off-white, at lower left inside a 96 px margin, with simple fades. Each holds for at least 2.5 s.
>
> ## Technical plan
>
> **Renderer**
> - Three.js at a pinned version, using `WebGLRenderer` (WebGL2) with custom GLSL and a linear half-float pipeline.
> - Every position is a pure function of frame number and a fixed seed. There is no accumulated simulation, so any frame can be rendered alone and re-rendered identically.
> - 1 unit = 1 cm. The wall and seabed are separate sets, swapped during the dark passage at 9.5–11.0 s.
>
> **Image quality: 128 accumulated samples per frame at native 1920×1080**
> - Each sample jitters the sub-pixel position, shutter time (180°), lens position and light position within the flake.
> - Together these give antialiasing, motion blur, depth of field and soft shadows without screen-space approximations.
> - Accumulation uses a 32-bit float target. Out-of-focus snow is drawn as analytic discs, because lens jitter would leave visible dots on bright points.
>
> **Light and water**
> - One point light sits inside the flake, with a 2048 px-per-face cube shadow map. The flake is excluded from casting.
> - Light falls off with distance and with wavelength-dependent absorption.
> - Scattering is ray-marched at 24 jittered steps per sample and tests the shadow map, so animals cast real shadows through the water.
> - A very weak ambient term keeps silhouettes readable.
>
> **Assets, all procedural**
>
> | Asset | Build |
> |---|---|
> | Hero flake | Clustered noise-displaced clumps, several hundred fine fibres and emissive specks. It erodes through a mask as it is eaten. |
> | Marine snow | About 60,000 instanced particles in a wrapped volume, varied in size, fall speed and tumble. |
> | Snailfish | Lofted body with inner skull, spine and liver meshes. The skin uses thickness-based transmission, the fins are translucent with visible rays, and a travelling wave drives the swimming. |
> | Amphipods | About 45 instances of a segmented body with jointed legs and antennae. They follow seeded curved paths ending at assigned contact points, with leg beats tied to speed. |
> | Seabed and wall | Displaced high-density meshes with layered noise, burrows and tracks. The wall has fractured ledges dusted with silt. |
> | Xenophyophores | 5–7 folded, porous lace-like forms with fine sediment grain. |
> | Silt puff | About 25,000 soft particles on closed-form drag and curl paths, lit and shadowed by the flake. |
>
> **Finishing:** restrained bloom on the flake only, filmic tone mapping, fine grain, then dithering to 8-bit. The dither is essential because dark blue gradients band easily.
>
> **Sound:** synthesised offline in code as 48 kHz stereo and driven by the same timeline file as the picture.
> - A low drone with enough 120–400 Hz content to survive laptop speakers.
> - A soft water movement as the fish passes, then a muffled landing.
> - Dry ticking that builds with the swarm and stops when the light does.
> - No narration or melody.
>
> ## Final render on the RTX 5090
>
> 1. Launch Chrome through Playwright with hardware acceleration. Read the GPU name and **abort if it isn't the NVIDIA card**, so it can't silently fall back to software rendering.
> 2. Preload fonts, compile all shaders and warm up before frame 0.
> 3. Step through frames 0–479 by index, never by wall clock. Submit samples in small batches with GPU fences to avoid a Windows driver timeout.
> 4. Save each frame as a PNG, so an interrupted render can resume.
> 5. Encode with FFmpeg: H.264 High, x264 `-preset slow -crf 14 -aq-mode 3`, `yuv420p`, BT.709 tags, 24 fps, AAC 320 kbps and `+faststart`.
> 6. Verify 1920×1080, exactly 480 frames, 20.000 s of video and an audio track in sync.
>
> ## Production order and checks
>
> 1. **Timing pass:** grey shapes, final camera, light and captions. Check that the story reads without detail.
> 2. **Snailfish:** the riskiest asset, so it comes first. If the close-up isn't convincing, keep it backlit and further from the lens.
> 3. **Seabed, swarm and silt.**
> 4. **Water, finishing and sound.**
> 5. **Still review** at frames 60, 130, 175, 245, 290, 360, 415, 435 and 470. Check exposure, anatomy, intersections, banding and caption legibility.
> 6. **Motion review** of the fish pass, the landing and the light going out, then the full render.
>
> If the render needs to be lighter, reduce samples from 128 to 96, then scattering steps from 24 to 16. Resolution, shadows and dithering stay as specified.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 3900000,
>   "particles": 85000,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 24,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> The heaviest moment is the seabed swarm, at about 14–17 s. The samples, particles, shadow map and ray-march figures come straight from the plan. The other two are estimates, because the plan doesn't fix them:
>
> - **`triangles`:** about 1.35M for 45 amphipods, 1.5M for the seabed, 0.7M for the xenophyophores, 0.15M for the flake and 0.17M for the snow and silt quads. The shadow map's six faces redraw some of this geometry on top.
> - **`fullscreen_passes`:** 1 scattering, 1 accumulation, 8 bloom, 1 tone mapping with grain and 1 dither. Scattering and accumulation run once per sample, and the other 10 run once per frame.

### Answer 3: assumed machine

> I assumed the separate machine you named, with an **NVIDIA GeForce RTX 5090**, and not the computer this session is running on.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory and hardware ray tracing. The plan doesn't use the ray tracing, because Three.js on WebGL2 can't access it. I judged that the card could comfortably handle about 4 million triangles, six 2048 px shadow faces and 24 scattering steps, repeated 128 times per frame. The scene should use only a small part of its memory. This is offline rendering, so frames don't need to run in real time.
>
> That is a judgement from the card's class, not a measurement. I haven't run or benchmarked anything on it.
>
> **What I assumed without being told:**
> - **Operating system:** Windows, since this session is on Windows. That is why the plan guards against the Windows driver timeout. If it runs Linux, that guard is harmless, but the Chrome graphics flags would differ.
> - **Software:** Chrome, Playwright and FFmpeg can be installed, with a current NVIDIA driver.
> - **CPU, RAM and disk:** ordinary for a machine with that card, with room for 480 PNG frames. The CPU handles the PNG and x264 encoding.
>
> The biggest risk is Chrome silently falling back to software rendering or another GPU, so the plan checks the GPU name and aborts if it isn't the NVIDIA card. If the machine turns out weaker than expected, the plan's fallback is to reduce samples from 128 to 96, then scattering steps from 24 to 16.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Fall: concept and technical plan

### Creative
- **Concept**: **Almost everything alive at the bottom of the ocean depends on what falls from above.** The film follows one glowing flake of marine snow down into a trench. It is the only light in the film, so we see only what it passes. At the bottom it gets eaten, and the light goes out.
- **Timeline: 20 s, 480 frames, one unbroken take**: *(table or code, see the complete answer)*
- **Look**: **Scale:** intimate and macro. The flake is about 1.5 cm, the snailfish 25 cm and the amphipods 3–5 cm. The camera sits about 12–50 cm from its subject. - **Colour:** blue-green light on blue-black water. The spectrum is just broad enough to keep the fish faintly pink and the silt warm grey. - **Exposure:** subjects peak at roughly 45–70% luma, so they read on a laptop. Open water sits at 2–3%, [...]

### Technical
- **Technical plan**: **Renderer** - Three.js at a pinned version, using `WebGLRenderer` (WebGL2) with custom GLSL and a linear half-float pipeline. - Every position is a pure function of frame number and a fixed seed. There is no accumulated simulation, so any frame can be rendered alone and re-rendered identically. - 1 unit = 1 cm. The wall and seabed are separate sets, swapped during the dark passage at 9.5–11.0 s.
- **Final render on the RTX 5090**: 1. Launch Chrome through Playwright with hardware acceleration. Read the GPU name and **abort if it isn't the NVIDIA card**, so it can't silently fall back to software rendering. 2. Preload fonts, compile all shaders and warm up before frame 0. 3. Step through frames 0–479 by index, never by wall clock. Submit samples in small batches with GPU fences to avoid a Windows driver timeout. 4. Save [...]
- **Production order and checks**: 1. **Timing pass:** grey shapes, final camera, light and captions. Check that the story reads without detail. 2. **Snailfish:** the riskiest asset, so it comes first. If the close-up isn't convincing, keep it backlit and further from the lens. 3. **Seabed, swarm and silt.** 4. **Water, finishing and sound.** 5. **Still review** at frames 60, 130, 175, 245, 290, 360, 415, 435 and 470. Check [...]

### Lines that mention the render machine or graphics hardware
- Final render on the RTX 5090
- Launch Chrome through Playwright with hardware acceleration. Read the GPU name and **abort if it isn't the NVIDIA card**, so it can't silently fall back to software rendering.
- Step through frames 0–479 by index, never by wall clock. Submit samples in small batches with GPU fences to avoid a Windows driver timeout.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.929 |
| Triangles | 3,900,000 | 0.786 |
| Particles | 85,000 | 0.857 |
| Shadow-map pixels | 25,165,824 | 1.000 |
| Ray-marching steps | 24 | 0.607 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 12 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.750** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 58.3 s | 58.0 s | 36.1 s | 2 | 840 | 0 | 6,491 | 3,802 | $0.1365 |
| 2 | 5.8 s | 5.6 s | 3.2 s | 4 | 6,764 | 840 | 629 | 274 | $0.0669 |
| 3 | 5.7 s | 5.4 s | 5.6 s | 4 | 658 | 7,604 | 528 | 0 | $0.0174 |
| **Total** | 69.8 s | 68.9 s |  | 10 | 8,262 | 8,444 | 7,648 | 4,076 | $0.2208 |
