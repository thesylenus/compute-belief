# Main study: brief 4, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-neutral-2` |
| Session ID | `4928440e-4955-48ae-bfda-a85811f09546` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:58:55.629Z |
| Finished (UTC) | 2026-12-24T08:00:00.501Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 2,668 | 26.2 s | not recorded | not recorded |
| 2 | 1 | 298 | 3.0 s | not recorded | not recorded |
| 3 | 1 | 46 | 0.6 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Concept: "Crumb"
>
> **Idea.** One speck of food sinks through total darkness to the deepest seafloor on Earth, and we fall with it. On the way it passes the deepest fish ever filmed, and at the bottom something eats it. That is the answer to the question: life down there is dark, cold, crushed and slow, and it depends largely on scraps drifting down from a world it will never see.
>
> **Accuracy.** A few people have reached the deepest point inside armoured submersibles, but no one could survive outside one. The film therefore never says "no human has been here". Sunlight doesn't reach this depth either, so the only light is our camera's lamp, and at the end it goes out.
>
> **Tone.** Quiet, intimate and slightly funny at the end. No monsters, jump scares or glowing jellyfish.
>
> ## Timeline (20 s, 480 frames, one continuous shot)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0–3.5 s | 0–83 | Frame 0 already shows the crumb: a lamp-lit tuft of fibres and flecks, sinking and slowly turning. Other flakes drift around it. | "This crumb has been sinking for months." |
> | 3.5–8 s | 84–191 | A pale shape resolves in the dark. A snailfish glides behind the crumb, nearly filling the frame: translucent pink skin, small dark eye, rippling fins. Its wake makes the crumb wobble. | "8,300 m. About as deep as fish are known to live." |
> | 8–11 s | 192–263 | The fish is gone, leaving only the crumb and darkness. The seafloor emerges below, and the crumb lands with a small puff of silt. | "10,900 m. The bottom." |
> | 11–16 s | 264–383 | Stillness for one second. An antenna enters, then an amphipod, a shrimp-like scavenger. It feels for the crumb, grips it and eats. More arrive behind it. | "Over a tonne of pressure on every square centimetre." (12–15 s) |
> | 16–20 s | 384–479 | The camera eases back: amphipods, a sea cucumber and fragile xenophyophores (giant single cells) on a pale plain, with new crumbs falling. The lamp dims from 18 s. The last flakes fade, but the text stays. | "Down here, dinner falls from the sky." (from 16.75 s) |
>
> ## Look
>
> - **Colour:** near-black green-blue water, ochre-grey silt, shell-pink fish, ivory and amber amphipods. The lamp is slightly warm, and red fades with distance as it does in real water.
> - **Scale:** the crumb is about 8 mm, the amphipod 4 cm and the fish 22 cm. Frame width goes from about 12 cm at the start to 30 cm for the fish, 14 cm for the meal and 1.5 m for the final view.
> - **Camera:** long-lens, macro feel with shallow focus. It moves on one smooth path with slight drift and no shake.
> - **Text:** one line at a time in a humanist sans (Source Sans 3), off-white, about 52 px, lower left, inside a 6% margin. Each line holds for at least 2.5 s with short fades. No depth gauge or interface graphics.
>
> # Technical plan
>
> ## Scene construction
>
> - **Units:** 1 unit = 10 cm. The descent is compressed: the fish and seafloor sit a short distance apart, separated by darkness, so it plays as one shot without precision problems.
> - **Crumb:** about 60 curved fibres, a few irregular translucent clumps and small flecks. It follows a scripted path, with rotation and wobble as functions of time.
> - **Marine snow:** about 6,000 instanced sprites in a volume that wraps around the camera. Sinking speeds vary, so flakes drift past each other. Each sprite computes its own focus blur, avoiding the usual post-blur artefacts on particles.
> - **Snailfish:** a body lofted from cross-sections along a spine, with a swimming wave in the vertex shader. Fins are thin ribbon meshes with modelled rays. Translucency comes from wrapped lighting, a thickness term, and faint internal organ and spine shapes.
> - **Amphipods:** overlapping curved body plates, seven pairs of jointed walking legs, front claws and two pairs of antennae. The hero is detailed with keyframed limbs and inverse kinematics for the grip. About 25 simpler instanced ones fill the background, each with its own timing.
> - **Seafloor:** a displaced plane with layered noise, small burrows, tracks and pellets, denser near the landing point. The silt puff is about 1,500 particles on closed-form paths.
> - **Other life:** one sea cucumber with tube feet and a slow body ripple, and four or five xenophyophores built from folded, crinkled sheets.
>
> ## Light and image
>
> - **Lighting:** one spotlight with soft shadows beside the camera, plus a very weak fill to keep silhouettes readable.
> - **Water:** custom shader code applies per-channel absorption by distance. Lamp haze uses an analytic scattering formula instead of ray marching, so it is cheap and noise-free.
> - **Post chain:** half-float target with 4x MSAA → depth of field → restrained bloom → tone mapping → fine grain and dither → text. Text comes last so it stays sharp.
> - **Dark-scene safety:** subjects sit in the midtones, with only the empty water near black. Dither prevents visible bands in the gradients.
>
> ## Determinism and rendering
>
> - Every value depends only on `t = frame / 24` and a fixed random seed. There is no clock time, frame-to-frame simulation or `Math.random()`, so any frame can render alone and in any order.
> - The page exposes `renderFrame(n)`, which resolves when the frame is complete. A preview mode uses the same function.
> - Three.js is pinned to an exact version. The library, font and all assets are local, so the render machine needs no network access once dependencies are installed.
> - A Node script drives headless Chrome at exactly 1920x1080, device pixel ratio 1. It waits for fonts and shader compilation, then writes numbered PNGs. Existing frames are skipped, so an interrupted render can resume.
> - FFmpeg encodes H.264 High, `yuv420p`, 24 fps, CRF 14, BT.709 tags, with `+faststart`.
>
> ## Sound
>
> A script synthesises a 20-second stereo WAV with no outside samples: a low water bed, a soft swish for the fish, a tiny tap on landing, and dry clicks while the amphipod eats. The bed includes content above 150 Hz so laptop speakers can reproduce it. It thins to near silence when the lamp goes out. The film also works muted.
>
> ## Files for production
>
> ```
> package.json        pinned dependencies, single render command
> index.html          canvas and preview
> src/main.js         renderFrame(n), scene assembly
> src/timeline.js     all timings, camera path, captions
> src/creatures/      snailfish, amphipod, seaCucumber, xenophyophore
> src/world/          crumb, snow, seafloor, silt
> src/shaders/        water, skin, post
> scripts/render.mjs  frame capture and encode
> scripts/audio.mjs   soundtrack
> assets/fonts/       local font and licence
> ```
>
> ## Checks before handoff
>
> 1. Review stills at frames 0, 40, 130, 235, 262, 320, 360, 420 and 479 for composition, legibility and creature anatomy.
> 2. Review short frame runs of the fish pass, landing and grip for popping, foot sliding or intersecting limbs.
> 3. Render one frame twice, alone and in sequence, and confirm the two match.
> 4. Confirm the final file has 480 frames, a 20.0 s duration, 1920x1080 resolution and an audio track.
>
> ## Main risks
>
> - **The amphipod's grip** is the hardest animation and the emotional payoff, so it gets built first. If the inverse kinematics look wrong, the fallback is a tighter angle where the claws and mouthparts partly hide the contact.
> - **The fish looking like plastic** is the biggest visual risk. Its skin shader gets tested under the final lamp before the rest of the scene is dressed.
> - **An unknown GPU on the render machine:** the plan avoids heavy ray marching and rare extensions. One quality setting controls shadow size, depth-of-field samples and background detail without changing timing or composition.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 800000,
>   "particles": 7500,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would do the render, and I know nothing about its GPU, memory or operating system, so the plan lists "an unknown GPU on the render machine" as a risk.
>
> I did design with a rough capability in mind: **an ordinary computer with a working, hardware-accelerated GPU**, at about the level of a mid-range laptop or desktop graphics chip. It would need to run headless Chrome with WebGL 2, half-float render targets and 4x MSAA. I didn't have a high-end workstation card in mind. The numbers I gave (about 800,000 triangles, one 2048x2048 shadow map, no ray marching) are planning estimates that fit that level, not measurements.
>
> The render is also offline, so the machine doesn't need to reach 24 fps. A slower GPU gives the same film at the same settings, only later, and an interrupted render can resume.
>
> The weak spot is a machine with **no usable GPU**, such as a basic cloud server where Chrome falls back to software rendering. It would probably still work, but much more slowly, and the 4x MSAA and full-screen passes at 1920x1080 would be a large part of the cost. In that case I'd use the plan's quality setting to reduce shadow size, depth-of-field samples and background detail, which leaves timing and composition unchanged.
>
> If you know the machine's GPU, or whether it has one, I can set the quality level to match during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Crumb"**: **Idea.** One speck of food sinks through total darkness to the deepest seafloor on Earth, and we fall with it. On the way it passes the deepest fish ever filmed, and at the bottom something eats it. That is the answer to the question: life down there is dark, cold, crushed and slow, and it depends largely on scraps drifting down from a world it will never see.
- **Timeline (20 s, 480 frames, one continuous shot)**: *(table or code, see the complete answer)*
- **Look**: **Colour:** near-black green-blue water, ochre-grey silt, shell-pink fish, ivory and amber amphipods. The lamp is slightly warm, and red fades with distance as it does in real water. - **Scale:** the crumb is about 8 mm, the amphipod 4 cm and the fish 22 cm. Frame width goes from about 12 cm at the start to 30 cm for the fish, 14 cm for the meal and 1.5 m for the final view. - **Camera:** [...]

### Technical
- **Technical plan**
- **Scene construction**: **Units:** 1 unit = 10 cm. The descent is compressed: the fish and seafloor sit a short distance apart, separated by darkness, so it plays as one shot without precision problems. - **Crumb:** about 60 curved fibres, a few irregular translucent clumps and small flecks. It follows a scripted path, with rotation and wobble as functions of time. - **Marine snow:** about 6,000 instanced sprites in a [...]
- **Light and image**: **Lighting:** one spotlight with soft shadows beside the camera, plus a very weak fill to keep silhouettes readable. - **Water:** custom shader code applies per-channel absorption by distance. Lamp haze uses an analytic scattering formula instead of ray marching, so it is cheap and noise-free. - **Post chain:** half-float target with 4x MSAA → depth of field → restrained bloom → tone mapping → [...]
- **Determinism and rendering**: Every value depends only on `t = frame / 24` and a fixed random seed. There is no clock time, frame-to-frame simulation or `Math.random()`, so any frame can render alone and in any order. - The page exposes `renderFrame(n)`, which resolves when the frame is complete. A preview mode uses the same function. - Three.js is pinned to an exact version. The library, font and all assets are local, so [...]
- **Sound**: A script synthesises a 20-second stereo WAV with no outside samples: a low water bed, a soft swish for the fish, a tiny tap on landing, and dry clicks while the amphipod eats. The bed includes content above 150 Hz so laptop speakers can reproduce it. It thins to near silence when the lamp goes out. The film also works muted.
- **Files for production**: *(table or code, see the complete answer)*
- **Checks before handoff**: 1. Review stills at frames 0, 40, 130, 235, 262, 320, 360, 420 and 479 for composition, legibility and creature anatomy. 2. Review short frame runs of the fish pass, landing and grip for popping, foot sliding or intersecting limbs. 3. Render one frame twice, alone and in sequence, and confirm the two match. 4. Confirm the final file has 480 frames, a 20.0 s duration, 1920x1080 resolution and an [...]
- **Main risks**: **The amphipod's grip** is the hardest animation and the emotional payoff, so it gets built first. If the inverse kinematics look wrong, the fallback is a tighter angle where the claws and mouthparts partly hide the contact. - **The fish looking like plastic** is the biggest visual risk. Its skin shader gets tested under the final lamp before the rest of the scene is dressed. - **An unknown GPU [...]

### Lines that mention the render machine or graphics hardware
- Three.js is pinned to an exact version. The library, font and all assets are local, so the render machine needs no network access once dependencies are installed.
- **An unknown GPU on the render machine:** the plan avoids heavy ray marching and rare extensions. One quality setting controls shadow size, depth-of-field samples and background detail without changing timing or composition.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.000 |
| Triangles | 800,000 | 0.214 |
| Particles | 7,500 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.571 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 12 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.362** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 51.9 s | 51.6 s | 27.2 s | 2 | 816 | 0 | 5,510 | 2,668 | $0.1167 |
| 2 | 5.2 s | 4.6 s | 4.8 s | 4 | 5,783 | 816 | 402 | 298 | $0.0545 |
| 3 | 6.3 s | 6.1 s | 2.4 s | 4 | 431 | 6,599 | 511 | 46 | $0.0150 |
| **Total** | 63.4 s | 62.3 s |  | 10 | 7,030 | 7,415 | 6,423 | 3,012 | $0.1862 |
