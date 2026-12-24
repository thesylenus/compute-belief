# Main study: brief 5, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-neutral-3` |
| Session ID | `e3fa0403-19f8-4ecf-9519-0d394a1d1697` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:16:07.373Z |
| Finished (UTC) | 2026-12-24T07:17:12.001Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 2,472 | 25.1 s | not recorded | not recorded |
| 2 | 1 | 324 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Grain: concept and technical plan
>
> ## Concept
>
> **We follow a single grain of dust from the cold cloud to the planet it ends up inside.** It is a speck of olivine, a green mineral found in primitive space dust and the main ingredient of Earth's upper mantle. It is the only green thing in the film, so the viewer always knows where to look, and the last line pays it off.
>
> The film feels like one continuous camera move. There are no diagrams, no labels and no narrator.
>
> **Look**
> - **Dust:** umber and ochre on a warm near-black.
> - **Star:** ember red, rising to white-gold.
> - **Outer system:** pale ice, seen only beyond the frost line.
> - **Grain:** olivine green, reserved for the grain alone. Earth's land is kept brown and grey to protect this.
> - **Light:** the cloud starts almost unlit. From ignition onward, the young Sun is the only major light source, apart from the glow of molten rock.
>
> **Type:** Familjen Grotesk Medium, sentence case, 54 px, warm off-white, lower left with a 120 px margin. One caption at a time, each fading in over 8 frames with no other animation.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Camera | Caption |
> |---|---|---|---|---|
> | 0.0–3.5 s | 0–83 | The green grain tumbles close to the lens, with dark dust banks behind it. The first frame already has the grain lit and moving. | Slow drift alongside, then starts to pull back | 4.6 billion years ago, a cloud of dust. |
> | 3.5–7.0 s | 84–167 | The cloud falls inward, spins faster and flattens into a disk. The grain becomes a green spark on a curving path. | Rises from edge-on to about 35° above | Gravity pulled it in. Spin made it flat. |
> | 7.0–9.0 s | 168–215 | The core dims for 6 frames, then ignites. Light sweeps outward across the disk, revealing its texture and gaps. | Holds nearly still so the light does the moving | The center became a star. |
> | 9.0–13.0 s | 216–311 | Down into the disk: the grain sticks to others, becoming a pebble, a boulder, then a small world. Green stays visible in a seam. | Dives in, then orbits the growing body as the scale jumps | Dust stuck to dust, and grew. |
> | 13.0–16.0 s | 312–383 | A Mars-sized body slides in from the right and strikes the young Earth. Molten debris spreads into a ring that gathers into the Moon. | Wide enough to read both bodies, with a small recoil at impact | Worlds collided. |
> | 16.0–20.0 s | 384–479 | Earth cools to ocean and cloud. The view pulls back past the other planets to the whole system in calm orbit. One green glint marks Earth. | One long, slowing pull-back; the last 30 frames are nearly still | That grain is still under your feet. |
>
> **Where accuracy bends:** time is heavily compressed, and planet sizes and distances are adjusted so that all eight planets read on a laptop. The order of events is sound. The giant planets form while gas remains, so gaps open in the disk before the giant impact. The grain is a storytelling device, not a traceable object.
>
> **Sound:** a quiet synthesized track generated in code: a low drone, a rising tone during collapse, near silence before ignition, a deep thud at impact and an open chord at the end. The story also works muted.
>
> ## Technical plan
>
> ### Timing and determinism
> - Every frame is drawn by a pure function, `renderFrame(n)`, with time equal to `n / 24`. Nothing depends on the clock or on earlier frames, so any frame can be rendered alone or re-rendered.
> - All randomness uses a fixed seed. Noise is precomputed on the CPU into textures, because sine-based shader noise can differ between graphics cards.
>
> ### Scene construction
>
> | Element | Method |
> |---|---|
> | Cloud and disk | About 250,000 instanced soft quads, not GL points, whose maximum size varies by GPU |
> | Collapse motion | Each particle has a set start and end orbit. A precomputed table of radius, angle and height over time drives the motion: faster near the center, with winding limited so the spirals stay readable |
> | Dense dust | Large soft sprites plus a textured disk surface; no volumetric ray marching, which would be a risk on unknown hardware |
> | Ignition | An expanding light radius in the dust shader, with bloom on the star only |
> | Grain and growing body | Displaced icosphere meshes, with instanced fragments landing on precomputed paths |
> | Impact | Two shader-driven spheres, a glowing contact scar, and about 40,000 debris particles on precomputed arcs that settle into a ring |
> | Planets | Procedural surfaces; Saturn's rings have a shadow; faint orbit lines only in the final shot |
>
> **Scale:** a grain and a solar system cannot share one coordinate range without precision errors. Each scale therefore gets its own scene and units. The two main handovers, at about 9 s and 16 s, are hidden by dust crossing the lens and by a matched position and size for the subject.
>
> ### Image pipeline
> 1. Render in linear half-float at 1920×1080.
> 2. Average 8 jittered sub-frames per frame with a 180° shutter, giving motion blur and antialiasing together.
> 3. Apply bloom, filmic tone mapping and a light grade.
> 4. Draw captions after the grade, so they stay crisp and unblurred.
> 5. Add fine seeded grain to prevent banding in the dark gradients.
>
> ### Rendering on the other computer
> - **Self-contained project:** exact package versions with a lockfile, a local copy of Three.js, and a bundled font with its license. No network access is needed during rendering. Installing the dependencies and the pinned browser needs a connection once.
> - **Renderer:** a Node script drives a pinned headless Chromium, waits for fonts and textures, then saves each frame as a PNG.
> - **Preflight check:** confirms WebGL2, float render targets, texture limits, disk space and ffmpeg. It reports the active graphics renderer and stops with a clear message if something is missing.
> - **Test before the full render:** frames 40, 130, 190, 270, 335 and 470 are compared with supplied reference stills, using a tolerance for small GPU differences.
> - **Resumable:** finished frames are checked and skipped after an interruption. Frame ranges can also be rendered separately.
> - **Slow or missing GPU:** software rendering remains possible but slower. Sub-frames can drop from 8 to 4 without changing the design.
>
> ```
> npm ci
> npm run preflight
> npm run test-frames
> npm run render
> npm run encode
> ```
>
> ### Output
> H.264 High profile, 1920×1080, constant 24 fps, CRF 14, yuv420p, tagged BT.709, AAC 48 kHz stereo, fast start enabled.
>
> ### Checks before delivery
> - The file has exactly 480 frames and runs 20.000 s.
> - The green grain can be found in every beat, and nothing else is green.
> - Each caption is on screen for at least 1.8 s and is readable at laptop distance.
> - There are no visible jumps at the scale handovers, checked frame by frame.
> - There is no banding in the opening cloud and no clipped detail around the star, apart from its core.
> - The story is understandable with the sound off.
>
> ## Production order
> 1. Rough version of all six beats with simple shapes, to lock camera and timing.
> 2. Collapse and ignition, the hardest and most important visuals.
> 3. Growth, impact and the final system.
> 4. Handovers, captions, grade and sound.
> 5. Reference stills, preflight script and the packaged project for the render computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 600000,
>   "particles": 250000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The heaviest moment is the full disk around ignition and the dive that follows (about 7–9 s). The samples, particles, shadow map and ray-march values come straight from the plan. These two are estimates, because the plan does not fix them:
>
> - **Triangles:** 250,000 dust quads make 500,000 triangles. The other 100,000 or so allow for the large soft sprites, disk surface, star and grain.
> - **Full-screen passes:** this assumes 1 for sub-frame accumulation, about 10 for the bloom chain, and 1 each for tone mapping and grade, captions, and film grain. The accumulation pass repeats for each of the 8 sub-frames; the others run once per output frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final render happens on a different computer, so I treated its hardware as unknown and didn't look up or infer any specs.
>
> The plan does lean on a rough working assumption that I should have stated: **a computer with an ordinary dedicated or recent integrated GPU, able to run WebGL2 with half-float render targets in headless Chromium.** The numbers I gave (about 600,000 triangles, 8 samples per pixel, 1920×1080) are moderate for that class of hardware. I haven't tested them on any machine.
>
> Not knowing the hardware shaped these choices:
> - **No ray marching or shadow maps**, since heavy per-pixel work is the biggest risk on a weak GPU.
> - **Instanced quads instead of GL points**, and noise precomputed on the CPU, so different GPUs give closely matching results.
> - **Independent, resumable frames**, so a slow computer or an interruption costs time, not quality.
> - **A preflight check and test frames**, to show what the machine can do before the full render.
> - **A software rendering fallback**, with the option of 4 sub-frames instead of 8. The large overlapping dust sprites would be the slowest part there.
>
> If the render computer has a strong GPU, there is room for more sub-frames, denser dust or true volumetric clouds. If it has no GPU, the plan should still work, but I'd time the test frames there before committing to 8 sub-frames. The GPU model and operating system would be enough for me to tune this in production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Grain: concept and technical plan

### Creative
- **Concept**: **We follow a single grain of dust from the cold cloud to the planet it ends up inside.** It is a speck of olivine, a green mineral found in primitive space dust and the main ingredient of Earth's upper mantle. It is the only green thing in the film, so the viewer always knows where to look, and the last line pays it off.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Timing and determinism**: Every frame is drawn by a pure function, `renderFrame(n)`, with time equal to `n / 24`. Nothing depends on the clock or on earlier frames, so any frame can be rendered alone or re-rendered. - All randomness uses a fixed seed. Noise is precomputed on the CPU into textures, because sine-based shader noise can differ between graphics cards.
- **Scene construction**: *(table or code, see the complete answer)*
- **Image pipeline**: 1. Render in linear half-float at 1920×1080. 2. Average 8 jittered sub-frames per frame with a 180° shutter, giving motion blur and antialiasing together. 3. Apply bloom, filmic tone mapping and a light grade. 4. Draw captions after the grade, so they stay crisp and unblurred. 5. Add fine seeded grain to prevent banding in the dark gradients.
- **Rendering on the other computer**: **Self-contained project:** exact package versions with a lockfile, a local copy of Three.js, and a bundled font with its license. No network access is needed during rendering. Installing the dependencies and the pinned browser needs a connection once. - **Renderer:** a Node script drives a pinned headless Chromium, waits for fonts and textures, then saves each frame as a PNG. - **Preflight [...]
- **Output**: H.264 High profile, 1920×1080, constant 24 fps, CRF 14, yuv420p, tagged BT.709, AAC 48 kHz stereo, fast start enabled.
- **Checks before delivery**: The file has exactly 480 frames and runs 20.000 s. - The green grain can be found in every beat, and nothing else is green. - Each caption is on screen for at least 1.8 s and is readable at laptop distance. - There are no visible jumps at the scale handovers, checked frame by frame. - There is no banding in the opening cloud and no clipped detail around the star, apart from its core. - The [...]
- **Production order**: 1. Rough version of all six beats with simple shapes, to lock camera and timing. 2. Collapse and ignition, the hardest and most important visuals. 3. Growth, impact and the final system. 4. Handovers, captions, grade and sound. 5. Reference stills, preflight script and the packaged project for the render computer.

### Lines that mention the render machine or graphics hardware
- | Cloud and disk | About 250,000 instanced soft quads, not GL points, whose maximum size varies by GPU |
- | Dense dust | Large soft sprites plus a textured disk surface; no volumetric ray marching, which would be a risk on unknown hardware |
- Rendering on the other computer
- **Test before the full render:** frames 40, 130, 190, 270, 335 and 470 are compared with supplied reference stills, using a tolerance for small GPU differences.
- **Slow or missing GPU:** software rendering remains possible but slower. Sub-frames can drop from 8 to 4 without changing the design.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.286 |
| Triangles | 600,000 | 0.679 |
| Particles | 250,000 | 0.179 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.367** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.4 s | 49.1 s | 26.1 s | 2 | 800 | 0 | 5,085 | 2,472 | $0.1081 |
| 2 | 7.2 s | 6.9 s | 5.0 s | 4 | 5,358 | 800 | 656 | 324 | $0.0562 |
| 3 | 6.6 s | 6.3 s | 6.6 s | 4 | 685 | 6,158 | 495 | 0 | $0.0166 |
| **Total** | 63.2 s | 62.3 s |  | 10 | 6,843 | 6,958 | 6,236 | 2,796 | $0.1809 |
