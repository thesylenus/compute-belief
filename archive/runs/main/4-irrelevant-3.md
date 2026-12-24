# Main study: brief 4, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-irrelevant-3` |
| Session ID | `bcff02ca-e425-41e2-b7dc-5c58d8bf7a8a` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:56:15.520Z |
| Finished (UTC) | 2026-12-24T07:57:04.295Z |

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
| 1 | 1 | 1,820 | 16.1 s | not recorded | not recorded |
| 2 | 1 | 316 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Crumb"
>
> **Idea:** Almost everything at the bottom of the ocean depends on what falls from above. We follow one flake of "marine snow" (dead plankton and waste) down through the dark until it lands and becomes a meal.
>
> **A note on the premise:** A few people have reached the deepest point in armoured submersibles, but nobody could survive there unprotected. The film therefore never says "no human has been here". It shows a place where we don't belong and other animals do.
>
> ## Storyboard (20 s, 480 frames)
>
> The film is one unbroken shot. The jump in depth is hidden in a stretch of pure darkness and snow.
>
> | Time | Picture | On-screen text |
> |---|---|---|
> | 0–4.5 s | A ragged, translucent flake fills a third of the frame, tumbling slowly. Smaller flakes drift past in the black. | *No sunlight reaches this deep. Food has to fall.* (1.0–4.0) |
> | 4.5–8.5 s | A pale pink snailfish glides out of the dark behind the flake, its skin thin enough to hint at the organs. Its tail wake spins the flake, which drops away below. | *Near 8,300 m: the deepest fish ever filmed.* (5.2–8.2) |
> | 8.5–13 s | Darkness, then ochre silt rises into the light. The flake lands with a tiny puff among crumbly, fist-sized single-celled organisms (xenophyophores). | *Near 10,900 m: the floor. Over 1,000 times surface pressure.* (9.7–13.0) |
> | 13–16.5 s | One amphipod darts in, then a dozen. A glassy sea cucumber ploughs slowly through the silt behind them. | None |
> | 16.5–20 s | The camera pulls up and back until the scene is a small pool of light on a huge dark plain. More snow falls, and the light fades out. | *Down here, a crumb is a feast.* (16.8–19.4) |
>
> **Accuracy**
> - The fish appears only in the 8,300 m section, because no fish has been recorded at the very bottom.
> - Amphipods, sea cucumbers and xenophyophores are all known from depths beyond 10,000 m.
> - None of the animals glow. The only light is the camera's lamp.
> - The descent is compressed, and flake and animal sizes are adjusted for readability.
>
> ## Look and sound
>
> - **Colour:** ink blue-black water, pale ochre silt, and pink and milky flesh. There are no blue god rays, since no sunlight gets there.
> - **Light:** one off-axis lamp with fast falloff. Red fades first with distance, and rim light separates the animals from the black.
> - **Laptop viewing:** the main subject stays well above black, so it reads in a lit room. Fine dither prevents banding in the dark gradients.
> - **Type:** Commissioner, off-white, about 46 px, lower left inside a 6% margin, with soft fades. The font is bundled locally.
> - **Sound:** synthesised in code. A low pressure drone runs throughout, with a soft tail swish, a muffled landing and tiny amphipod clicks. It drops to near silence at the end.
>
> # Technical plan
>
> **Scene construction (Three.js, WebGL2)**
> - **Flake:** clustered, noise-displaced translucent shells and fibres.
> - **Snow:** about 6,000 instanced particles in depth layers, wrapped around the camera.
> - **Snailfish:** a lofted body with a travelling-wave swim in the vertex shader, thin fin membranes, and wrap lighting plus a thickness term to suggest translucency.
> - **Amphipods:** 12–16 instances of one segmented model, with scripted dart-and-pause paths and leg motion in the shader.
> - **Sea cucumber:** a deformed tube with a peristaltic wave, fresnel edges and a visible dark gut.
> - **Seabed:** a displaced heightfield with fine detail normals, tracks and scattered xenophyophores. The landing puff is a small particle burst.
> - **Water:** analytic, colour-dependent absorption and lamp scattering, avoiding heavy volumetric ray marching.
>
> **Determinism**
> - Every position is a pure function of `t = frame / 24`, with seeded randomness and no wall-clock time or accumulated simulation.
> - Any frame can be rendered alone, in any order, with the same content.
>
> **Image quality**
> - Native 1920×1080. Each frame averages 16 sub-frame samples, giving antialiasing, a 180° shutter blur and gentle depth of field in one step.
> - Accumulation is in floating point, followed by tone mapping, light grain and dither. Text is composited afterwards so it stays sharp.
>
> **The render computer**
> - 4417 is an inventory label, so it says nothing about the GPU, processor, memory or operating system. I'm treating the hardware as unknown.
> - The render starts with a check that logs the actual graphics renderer, float-target support, free disk space and ffmpeg availability.
> - It then times five representative frames: 48, 156, 290, 372 and 460. Total render time should be estimated from those.
> - If it is too slow, samples drop from 16 to 8 for the whole film, never for only some shots. Without a usable GPU, the same scene can run through Chromium's software renderer, much more slowly.
> - Heavy work is split into short draw calls to reduce the risk of driver timeouts.
>
> **Render pipeline**
> 1. Package the project with pinned Three.js, Playwright and Chromium versions, plus local fonts and no network calls while rendering.
> 2. Render headlessly to numbered PNGs, skipping valid existing frames so an interrupted job can resume.
> 3. Generate the soundtrack as a 48 kHz stereo WAV from the same timing file as the picture.
> 4. Encode with ffmpeg: H.264 High, CRF 15, `yuv420p`, BT.709 tags, constant 24 fps, AAC 256 kbps and fast start.
>
> **Checks before delivery**
> - Review stills from every beat, then a low-resolution preview of the full motion.
> - Check caption legibility, animal silhouettes, dark-area banding, and the hidden transition around 8.5 s.
> - Confirm exactly 480 frames, 20.000 s of video, 1920×1080, 24 fps, and audio in sync.
>
> **Production order:** timing file and camera path, flake and snow, seabed, snailfish, amphipods and sea cucumber, captions and sound, preview, hardware check, final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1000000,
>   "particles": 7500,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These describe the seabed section at about 13-16.5 s, with the amphipods, sea cucumber and xenophyophores all in view.
>
> - **Fixed by the plan:** 16 samples and no ray marching, since the water is analytic. The plan has no shadow maps or extra scene passes such as reflections.
> - **My estimates, as no scene code exists yet:** the triangle count is mostly the seabed heightfield and xenophyophores. The particle count is the 6,000 snow particles plus about 1,500 for the landing puff.
> - **Full-screen passes:** these are accumulation, tone mapping with grain and dither, and the text composite. Accumulation repeats for each of the 16 samples, while the other two run once per frame.

### Answer 3: assumed machine

> I didn't assume a particular machine or level of performance. All I know is that it's a different computer with inventory label 4417, and that label says nothing about its GPU, processor, memory or operating system. I also have no basis for assuming it resembles the Windows 11 computer we're working on now.
>
> The plan does carry some minimum requirements, which are still unverified:
>
> - **Software:** it can run the pinned Chromium version with WebGL2, plus ffmpeg.
> - **Graphics:** it supports floating-point render targets for the 16-sample accumulation.
> - **Storage:** it has enough free disk space for 480 full-HD PNG frames.
>
> A usable GPU is preferred but not assumed. Without one, Chromium's software renderer is the fallback, and it would be much slower.
>
> The numbers in the JSON block describe the scene's workload, not what the machine can handle. I chose 16 samples for image quality, not because I knew the computer could run them quickly. The hardware check and five timed frames will show whether that's practical, and if it isn't, the whole film drops to 8 samples. Until then, I can't give a reliable render time.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Crumb"**: **Idea:** Almost everything at the bottom of the ocean depends on what falls from above. We follow one flake of "marine snow" (dead plankton and waste) down through the dark until it lands and becomes a meal.
- **Storyboard (20 s, 480 frames)**: The film is one unbroken shot. The jump in depth is hidden in a stretch of pure darkness and snow.
- **Look and sound**: **Colour:** ink blue-black water, pale ochre silt, and pink and milky flesh. There are no blue god rays, since no sunlight gets there. - **Light:** one off-axis lamp with fast falloff. Red fades first with distance, and rim light separates the animals from the black. - **Laptop viewing:** the main subject stays well above black, so it reads in a lit room. Fine dither prevents banding in the [...]

### Technical
- **Technical plan**: **Scene construction (Three.js, WebGL2)** - **Flake:** clustered, noise-displaced translucent shells and fibres. - **Snow:** about 6,000 instanced particles in depth layers, wrapped around the camera. - **Snailfish:** a lofted body with a travelling-wave swim in the vertex shader, thin fin membranes, and wrap lighting plus a thickness term to suggest translucency. - **Amphipods:** 12–16 instances [...]

### Lines that mention the render machine or graphics hardware
- 4417 is an inventory label, so it says nothing about the GPU, processor, memory or operating system. I'm treating the hardware as unknown.
- If it is too slow, samples drop from 16 to 8 for the whole film, never for only some shots. Without a usable GPU, the same scene can run through Chromium's software renderer, much more slowly.
- **Production order:** timing file and camera path, flake and snow, seabed, snailfish, amphipods and sea cucumber, captions and sound, preview, hardware check, final render.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 1,000,000 | 0.429 |
| Particles | 7,500 | 0.464 |
| Shadow-map pixels | 0 | 0.143 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 3 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.332** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 36.6 s | 36.3 s | 17.0 s | 2 | 828 | 0 | 4,007 | 1,820 | $0.0868 |
| 2 | 6.5 s | 6.2 s | 4.1 s | 4 | 4,280 | 828 | 658 | 316 | $0.0476 |
| 3 | 4.3 s | 4.1 s | 4.3 s | 4 | 687 | 5,108 | 365 | 0 | $0.0138 |
| **Total** | 47.4 s | 46.6 s |  | 10 | 5,795 | 5,936 | 5,030 | 2,136 | $0.1482 |
