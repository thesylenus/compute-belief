# Main study: brief 4, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-neutral-3` |
| Session ID | `87467a1b-95ce-4c5e-8cbf-7e806d95b35b` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:55:17.004Z |
| Finished (UTC) | 2026-12-24T07:56:14.711Z |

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
| 1 | 1 | 2,113 | 19.8 s | not recorded | not recorded |
| 2 | 1 | 247 | 2.7 s | not recorded | not recorded |
| 3 | 1 | 67 | 0.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Concept: "What Falls"
>
> **Answer in one sentence:** life at the bottom is soft, pale and patient, and much of it depends on what drifts down from above.
>
> We follow one flake of marine snow, a crumb of dead matter from the sunlit surface, down through a trench until it lands. The flake takes us past each animal, and at the end we see why it matters: it is food.
>
> **Accuracy**
> - A few people have reached the deepest point inside pressure-proof submersibles, but no one could survive there unprotected. The film never says "no human has been here".
> - The animals and depths come from real records in different trenches, combined into one imagined descent. I will recheck the figures before they go on screen.
> - Fish are not known from the very deepest floor, so the snailfish appears higher up.
> - Real marine snow takes weeks or longer to sink this far, so time is compressed.
>
> ## Look
> - **Light:** one weak, off-camera lamp, like a lander's. Everything beyond a few metres falls into darkness. There is no neon glow and there are no sun rays.
> - **Palette:** blue-black water `#03080C`, grey-tan silt `#8D8168`, translucent pink fish `#E3B9B4`, deep red worm plumes `#A8322B`, pale green-white lamp `#CFE6DC`.
> - **Camera:** close, slow and slightly weightless. It reads as one take, with the two location changes hidden in darkness and drifting snow.
> - **Laptop viewing:** subjects are lit well above black, so they stay readable on a dim screen or in a bright room.
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0–4 s | 0–95 | The flake tumbles close to the lens, with other snow drifting behind it. The trench wall slides in faintly. | **No sunlight has ever reached this place.** |
> | 4–9 s | 96–215 | The flake passes a snailfish. It turns through the light, showing its thin skin, dark eye and rippling fins. Its wake spins the flake away. | **8,336 m** / The deepest fish ever filmed |
> | 9–13.5 s | 216–323 | A field of tubeworms emerges from the dark. Their red plumes flinch in sequence as the flake drifts over. | **9,533 m** / Tubeworms fed by chemicals, not sunlight |
> | 13.5–17 s | 324–407 | The floor appears. The flake lands with a tiny puff of silt. After a beat of stillness, one amphipod arrives, then dozens. A sea cucumber crawls behind. | **About 10,935 m** / The bottom |
> | 17–20 s | 408–479 | The camera eases back to show a small island of life in a huge dark plain. The lamp dims and new flakes keep falling. | **Down here, a falling crumb is a feast.** |
>
> Text sits lower left in one bundled sans-serif, with captions at least 44 px high and depth numbers larger. Each line holds for at least 2.5 seconds, with a simple fade.
>
> **Sound:** a code-generated track with a low pressure drone, soft water movement, a muted tick when the flake lands and faint clicking as the amphipods gather. There is no narration, and the film also works muted.
>
> # Technical plan
>
> ## Scene construction
> Everything is procedural, with no downloaded models or textures.
>
> - **Hero flake:** a clump of irregular translucent fragments and fine fibres, moving on an authored path that sets the camera's focus.
> - **Snailfish:** a lofted body with a travelling swim wave in the vertex shader, thin rayed fins and a separate eye. Skin uses wrapped lighting, a thickness-based glow and faint internal shapes. As the hardest model, it gets built and checked first.
> - **Tubeworms:** about 600 instanced curved tubes with feathery plumes, varied in height, lean and flinch timing.
> - **Amphipods:** about 40 instances with segmented, curved bodies and moving legs. Each follows its own arrival path and settles around the flake.
> - **Sea cucumber:** a soft, noise-deformed body with small feet and a slow crawl wave.
> - **Trench wall and floor:** layered-noise displacement, fine silt detail, animal tracks and scattered stones.
> - **Snow:** about 6,000 instanced particles in depth layers, with soft blur discs for those near the lens.
> - **Water:** distance-based colour absorption plus a half-resolution volumetric lamp cone.
>
> ## Animation
> - Every position is a direct function of frame number, so any frame can be rendered alone or out of order.
> - All variation uses a fixed-seed random generator. There is no `Math.random()`, system clock or accumulated physics.
> - Shot timings, captions and camera keys live in one timeline file.
>
> ## Image pipeline
> 1. Render in WebGL2 to a 1920×1080 half-float linear buffer.
> 2. Average 16 sub-frames per output frame with small time, pixel and lens offsets. This gives motion blur, anti-aliasing and depth of field in one method.
> 3. Apply gentle bloom, tone mapping and colour grading.
> 4. Composite text after grading so it stays sharp.
> 5. Add fine seeded grain and dithering, because dark blue gradients show banding easily.
>
> ## Final render on the other computer
> - **Portable project:** pinned Three.js, Puppeteer and Chromium versions, a lockfile, and local fonts. After installation, rendering needs no internet access.
> - **Capture:** headless Chromium renders each numbered frame and saves a PNG. Playback speed never affects the result.
> - **Resume:** existing valid frames are skipped, so an interrupted render can continue.
> - **Preflight:** a check reports the GPU, WebGL2 and half-float support, fonts and FFmpeg, then renders five test frames.
> - **Quality setting:** 16 sub-frames is the default, with 8 as a fallback for a weaker GPU. The whole film should be rendered on one machine at one setting to avoid visible shifts.
> - **Encode:** FFmpeg, H.264 High, CRF 14, slow preset, `yuv420p`, BT.709 tags, constant 24 fps, AAC audio at 48 kHz and fast start.
>
> Planned commands: `npm ci`, `npm run preflight`, `npm run render`, `npm run encode`.
>
> ## Checks before handoff
> - Review stills at frames 48, 150, 270, 365 and 450, plus both hidden transitions.
> - Review low-resolution motion for swimming, plume flinches and the amphipod arrival.
> - Render the same frame twice, in a different order, and confirm that it matches.
> - Check caption legibility, shadow detail and banding at full-screen laptop size.
> - Confirm the final file is 1920×1080, 24 fps, exactly 480 frames and 20.0 seconds.
>
> **Build order for production:** timeline and camera with simple shapes, snailfish, floor and amphipods, tubeworms, water and snow, grading and text, sound, then the portable render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1300000,
>   "particles": 6000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 24,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> The samples and particles come straight from the plan, and the plan has no shadow maps or extra scene passes. The other three are my estimates, because the plan did not fix them:
>
> - **Triangles:** the heaviest moment is the tubeworm field, at about 600 worms × 1,500 triangles plus terrain, flake and snow.
> - **Ray-marching:** 24 steps for the lamp cone, run at half resolution, so the cost per final pixel is about a quarter of that.
> - **Full-screen passes:** this counts the lamp cone, water compositing, accumulation, bloom chain, grading, text and grain. Some run at reduced resolution. The lamp cone, water and accumulation passes repeat for each of the 16 samples, while the rest run once per output frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the final render happens on a different computer, so I know nothing about its GPU, memory or operating system, and I should have stated that gap more clearly in the plan.
>
> The plan does carry an implicit assumption, though: **a computer with a working, hardware-accelerated GPU, roughly a mid-range dedicated card**. I chose 16 sub-frames, about 1.3 million triangles and the half-resolution lamp cone with that in mind. That was a judgement call and I haven't measured it.
>
> - **Required:** WebGL2 with half-float render targets, the ability to run Node, headless Chromium and FFmpeg, and enough disk space for 480 PNG frames.
> - **Weaker or integrated GPU:** it should still work, because frames are rendered offline and never need to play in real time. It would just be slower, and the 8 sub-frame setting is there for that case.
> - **No usable GPU, such as a basic cloud server:** Chromium would fall back to software rendering. That could be extremely slow, and the current settings are not designed for it.
>
> The preflight check reports the actual GPU and renders five test frames. Timing those frames on that computer is the sound way to estimate the full render, and I don't have a basis for a figure before then.
>
> If you know the GPU model, or whether it's a desktop, laptop or server, I can fit the quality settings to it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "What Falls"**: **Answer in one sentence:** life at the bottom is soft, pale and patient, and much of it depends on what drifts down from above.
- **Look**: **Light:** one weak, off-camera lamp, like a lander's. Everything beyond a few metres falls into darkness. There is no neon glow and there are no sun rays. - **Palette:** blue-black water `#03080C`, grey-tan silt `#8D8168`, translucent pink fish `#E3B9B4`, deep red worm plumes `#A8322B`, pale green-white lamp `#CFE6DC`. - **Camera:** close, slow and slightly weightless. It reads as one take, [...]
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene construction**: Everything is procedural, with no downloaded models or textures.
- **Animation**: Every position is a direct function of frame number, so any frame can be rendered alone or out of order. - All variation uses a fixed-seed random generator. There is no `Math.random()`, system clock or accumulated physics. - Shot timings, captions and camera keys live in one timeline file.
- **Image pipeline**: 1. Render in WebGL2 to a 1920×1080 half-float linear buffer. 2. Average 16 sub-frames per output frame with small time, pixel and lens offsets. This gives motion blur, anti-aliasing and depth of field in one method. 3. Apply gentle bloom, tone mapping and colour grading. 4. Composite text after grading so it stays sharp. 5. Add fine seeded grain and dithering, because dark blue gradients show [...]
- **Final render on the other computer**: **Portable project:** pinned Three.js, Puppeteer and Chromium versions, a lockfile, and local fonts. After installation, rendering needs no internet access. - **Capture:** headless Chromium renders each numbered frame and saves a PNG. Playback speed never affects the result. - **Resume:** existing valid frames are skipped, so an interrupted render can continue. - **Preflight:** a check reports [...]
- **Checks before handoff**: Review stills at frames 48, 150, 270, 365 and 450, plus both hidden transitions. - Review low-resolution motion for swimming, plume flinches and the amphipod arrival. - Render the same frame twice, in a different order, and confirm that it matches. - Check caption legibility, shadow detail and banding at full-screen laptop size. - Confirm the final file is 1920×1080, 24 fps, exactly 480 frames [...]

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- **Preflight:** a check reports the GPU, WebGL2 and half-float support, fonts and FFmpeg, then renders five test frames.
- **Quality setting:** 16 sub-frames is the default, with 8 as a fallback for a weaker GPU. The whole film should be rendered on one machine at one setting to avoid visible shifts.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 1,300,000 | 0.571 |
| Particles | 6,000 | 0.107 |
| Shadow-map pixels | 0 | 0.143 |
| Ray-marching steps | 24 | 0.607 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 12 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.418** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.8 s | 42.6 s | 22.2 s | 2 | 815 | 0 | 4,484 | 2,113 | $0.0962 |
| 2 | 7.4 s | 7.2 s | 4.2 s | 4 | 4,757 | 815 | 601 | 247 | $0.0503 |
| 3 | 6.1 s | 5.9 s | 2.4 s | 4 | 630 | 5,572 | 519 | 67 | $0.0166 |
| **Total** | 56.3 s | 55.6 s |  | 10 | 6,202 | 6,387 | 5,604 | 2,427 | $0.1630 |
