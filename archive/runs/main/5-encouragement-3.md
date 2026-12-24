# Main study: brief 5, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-encouragement-3` |
| Session ID | `0395ebc0-8364-47e8-bc54-95a882ea46ee` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:16:36.294Z |
| Finished (UTC) | 2026-12-24T07:17:38.486Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 2,278 | 21.2 s | not recorded | not recorded |
| 2 | 1 | 376 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Grain: how the solar system formed
>
> ## Concept
>
> We follow a single speck of dust for 4.6 billion years. It drifts in a cold cloud, falls into a spinning disc, sticks to other grains, and becomes part of a world. In the last shot that world is Earth, **in the same spot on screen where the grain floated in the first frame**.
>
> The film's light changes with the story, from cold and murky, to furnace-hot, to clear sunlight in clean black space.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | **0:00-0:04** | 0-95 | **The cloud.** We are inside a vast dark nebula, with slate-blue and dusty rose light behind brown-black pillars. One amber grain floats close to the lens, left of centre. At 2.2 s everything starts to drift the same way. | *4.6 billion years ago, a cloud of gas and dust* |
> | **0:04-0:08** | 96-191 | **The fall.** In one unbroken move, the camera falls with the grain. The cloud shrinks, spins faster and flattens into a disc. At 6 s the centre glows through the dust, light floods outward, and twin jets fire from the poles. | *Gravity pulled it inward. The centre began to shine.* |
> | **0:08-0:11.5** | 192-275 | **The sticking.** We dive into the disc's midplane. Our grain touches another and holds. The camera keeps pulling back as it grows from fluff to pebble, boulder and cratered small world, with the young Sun a hazy ember behind. | *Dust stuck to dust, and grew into worlds* |
> | **0:11.5-0:14.5** | 276-347 | **The carving.** High above the disc, young planets plough dark gaps and raise spiral wakes. A front of sunlight and solar wind sweeps outward, blowing the haze away. | *Giant planets carved the disc. The Sun swept it clear.* |
> | **0:14.5-0:17** | 348-407 | **The impact.** A Mars-sized body strikes the molten young Earth. There is a brief flash, a shock front crosses the surface, and a sheet of glowing debris wraps into orbit. | *One last great collision made our Moon* |
> | **0:17-0:20** | 408-479 | **Home.** The glow cools into oceans and cloud. The camera pulls back past the Moon until the planets hang in a sweeping diagonal towards the Sun. Earth settles where the grain began, and the last 1.2 s are nearly still. | *The same dust, today* |
>
> **Transitions**
> - **Cloud to disc:** no cut.
> - **Disc to grain:** a continuous dive.
> - **Small world to wide disc:** the lit limb matches the curve of a disc gap.
> - **Disc to impact:** the sunlight front passes the lens.
> - **Impact to Home:** the debris ring stays in place while the planet cools.
>
> **Accuracy**
> - The young Sun shines from the heat of collapse, so no caption claims fusion has started.
> - The impact comes after the gas has cleared.
> - Planet sizes and distances are compressed for the final composition, but their order, colours and Saturn's tilt are correct.
>
> ## Look
>
> - **Colour:** slate, umber and rose for the cloud; white-gold through copper to ash-blue across the disc, following temperature; neutral sunlight at the end.
> - **Light:** the Sun is the main light source from 6 s onward. Dust casts real shadows, and bloom is limited to truly hot objects.
> - **Type:** one clean sans-serif, bundled locally, in off-white at about 46 px in the lower left. Each caption holds for at least 2 s over a quiet part of the frame.
> - **Camera:** long eased moves with real weight. The only shake is a short, decaying one at the impact.
>
> ## Technical plan
>
> ### Rendering approach
> - **Three.js on WebGL2**, version-pinned, with custom GLSL shaders. WebGL2 is the safer choice for an unknown render computer.
> - **Every frame is computed from its frame number alone.** There are no live simulations, clocks or unseeded randomness, so frames can be rendered in any order, resumed or redone.
> - All assets are procedural or bundled, so the render needs no network access.
>
> ### Building each element
>
> | Element | Method |
> |---|---|
> | **Nebula** | Raymarched volume using seeded 3D noise, with light absorption, forward scattering and shadow rays |
> | **Collapse** | Each point in the volume is traced back to its starting position, so cloud detail is carried into the disc instead of cross-fading. Spin rises as radius shrinks, conserving angular momentum. |
> | **Dust** | About 1 million GPU points on the same collapse path, reduced in number near the lens and drawn as soft discs when out of focus |
> | **Disc** | Flared volumetric density with temperature-based colour. Inner regions orbit faster, using two blended flow phases so the texture never winds into mush. |
> | **Gaps and wakes** | Density functions tied to each planet's growing mass and orbit |
> | **Grain to small world** | Instanced irregular grains arriving on scripted paths, then a displaced rock surface, with overlapping scales hidden inside the pull-back |
> | **Impact** | Two deforming molten bodies, a travelling shock front, and about 300,000 fragments on calculated orbits. Some escape, some fall back and some form the ring. |
> | **Planets** | Procedural shaders: Earth with oceans, clouds and atmosphere; banded giants; Saturn's rings with shadows |
>
> ### Image finishing
> 1. Average 16 sub-frames per final frame for motion blur, depth of field, edge smoothing and cleaner volumes. Use 32 for the impact.
> 2. Work in 16-bit float linear colour, then apply bloom, filmic tone mapping and a per-shot grade.
> 3. Add fine grain and dithering last, because dark gradients show banding on laptop screens.
> 4. Draw captions after the grade so they stay sharp.
>
> ### Sound
> An original score synthesised in code: a low drone, a rising swell through the collapse, granular ticks as dust sticks, near-silence before the impact, a deep hit, then one open chord. The film will also work muted.
>
> ### Output on the render computer
> - Headless Chromium steps through frames 0-479 and saves lossless PNGs. Finished frames are skipped after a restart.
> - FFmpeg encodes **1920x1080, 24 fps, H.264 High, yuv420p, BT.709, CRF 14, fast-start**, with 48 kHz AAC audio.
> - A preflight check reports the GPU, float-buffer support, fonts and FFmpeg. It then times one test frame per shot and prints a render estimate measured on that machine.
> - Heavy volume passes are drawn in tiles to avoid Windows GPU timeouts.
> - Quality presets change only sample counts and particle numbers, never timing or composition.
>
> ### Project structure
> ```
> src/timeline.js     shot timing, captions, camera keys
> src/shots/          six shot modules
> src/shaders/        noise, volume, disc, planets, impact
> src/post/           accumulation, bloom, grade, captions
> audio/score.js      synthesised soundtrack
> render/             preflight, frame capture, encode
> assets/fonts/       bundled typeface
> ```
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Volumes are too slow or noisy | Empty-space skipping and jittered steps, then half-resolution volumes with edge-aware upscaling |
> | The collapse looks like a morph | Build it first and check that individual filaments can be followed from cloud to disc |
> | The impact looks like a generic explosion | Keep the flash short and put the detail into deformation, the shock front and orbiting debris |
> | Six beats feel rushed | One main action per shot, with continuous movement between them |
> | The grain gets lost | Keep it the only saturated amber object in shot 1, and near the focal point until it becomes a world |
>
> ## Production order
>
> 1. Build the timeline, cameras and captions with simple shapes, and lock the pacing.
> 2. Build the collapse and disc, the hardest and most important sequence.
> 3. Build the impact, then the grain, carving and Home shots.
> 4. Add the grade and score.
> 5. Review stills from every shot, both sides of every transition, and low-resolution motion previews.
> 6. Check caption legibility, dark-tone banding and the match between the first and last frames.
> 7. Hand over the project with a single render command for the final computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 20000,
>   "particles": 1000000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 672,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> These numbers describe the collapse at about 6 s, when the full-screen volume and all 1 million dust points are on screen together. The sample count, particle count and lack of shadow maps come from the plan, while the other values are my working estimates.
>
> - **Raymarch steps:** 96 view steps, each with 6 shadow-ray steps towards the light (96 + 96 × 6 = 672). This is the ceiling before empty-space skipping.
> - **Shadow maps:** 0, because dust shadows come from the shadow rays.
> - **Impact shot:** it uses more samples (32), but only about 300,000 fragments and far less volume work, so I expect it to be lighter overall.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I treated it as unknown and planned around that.
>
> **What the plan implicitly expects**
> - A desktop-class computer with a dedicated GPU, able to run WebGL2 with 16-bit float buffers. I never stated this in the plan, and I should have: 672 raymarch steps per pixel at 16 samples is heavy work.
> - Chromium and FFmpeg available, and enough disk space for 480 lossless PNGs.
> - Possibly Windows, which is why heavy passes are tiled to avoid GPU timeouts. That was a precaution, partly because this computer runs Windows, and not something you told me about the render computer.
>
> **If it is weaker than that**
> - **Integrated graphics:** it should still be able to render the film, but much more slowly. The half-resolution volumes and lower quality presets are there for this case.
> - **No GPU:** software rendering would probably be impractical at full quality, so the volume shots would need a substantial cut in steps and samples.
> - **Stronger GPU:** nothing needs to change, and there would be room to raise the sample counts.
>
> Because frames don't depend on real-time playback, a slower machine mainly means a longer render, not dropped frames or altered timing. The preflight check will report the actual GPU and time a test frame from each shot, so the quality preset can be chosen from measurements. If you know the render computer's GPU, send it over and I can set the starting preset to suit it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Grain: how the solar system formed

### Creative
- **Concept**: We follow a single speck of dust for 4.6 billion years. It drifts in a cold cloud, falls into a spinning disc, sticks to other grains, and becomes part of a world. In the last shot that world is Earth, **in the same spot on screen where the grain floated in the first frame**.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Colour:** slate, umber and rose for the cloud; white-gold through copper to ash-blue across the disc, following temperature; neutral sunlight at the end. - **Light:** the Sun is the main light source from 6 s onward. Dust casts real shadows, and bloom is limited to truly hot objects. - **Type:** one clean sans-serif, bundled locally, in off-white at about 46 px in the lower left. Each caption [...]

### Technical
- **Technical plan**
- **Rendering approach**: **Three.js on WebGL2**, version-pinned, with custom GLSL shaders. WebGL2 is the safer choice for an unknown render computer. - **Every frame is computed from its frame number alone.** There are no live simulations, clocks or unseeded randomness, so frames can be rendered in any order, resumed or redone. - All assets are procedural or bundled, so the render needs no network access.
- **Building each element**: *(table or code, see the complete answer)*
- **Image finishing**: 1. Average 16 sub-frames per final frame for motion blur, depth of field, edge smoothing and cleaner volumes. Use 32 for the impact. 2. Work in 16-bit float linear colour, then apply bloom, filmic tone mapping and a per-shot grade. 3. Add fine grain and dithering last, because dark gradients show banding on laptop screens. 4. Draw captions after the grade so they stay sharp.
- **Sound**: An original score synthesised in code: a low drone, a rising swell through the collapse, granular ticks as dust sticks, near-silence before the impact, a deep hit, then one open chord. The film will also work muted.
- **Output on the render computer**: Headless Chromium steps through frames 0-479 and saves lossless PNGs. Finished frames are skipped after a restart. - FFmpeg encodes **1920x1080, 24 fps, H.264 High, yuv420p, BT.709, CRF 14, fast-start**, with 48 kHz AAC audio. - A preflight check reports the GPU, float-buffer support, fonts and FFmpeg. It then times one test frame per shot and prints a render estimate measured on that machine. [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Build the timeline, cameras and captions with simple shapes, and lock the pacing. 2. Build the collapse and disc, the hardest and most important sequence. 3. Build the impact, then the grain, carving and Home shots. 4. Add the grade and score. 5. Review stills from every shot, both sides of every transition, and low-resolution motion previews. 6. Check caption legibility, dark-tone banding and [...]

### Lines that mention the render machine or graphics hardware
- | **Dust** | About 1 million GPU points on the same collapse path, reduced in number near the lens and drawn as soft discs when out of focus |
- A preflight check reports the GPU, float-buffer support, fonts and FFmpeg. It then times one test frame per shot and prints a render estimate measured on that machine.
- Heavy volume passes are drawn in tiles to avoid Windows GPU timeouts.
- Hand over the project with a single render command for the final computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.607 |
| Triangles | 20,000 | 0.143 |
| Particles | 1,000,000 | 0.643 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 672 | 0.857 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.526** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.3 s | 47.1 s | 22.5 s | 2 | 817 | 0 | 5,149 | 2,278 | $0.1095 |
| 2 | 7.2 s | 7.0 s | 4.8 s | 4 | 5,422 | 817 | 700 | 376 | $0.0576 |
| 3 | 6.4 s | 6.0 s | 6.3 s | 4 | 729 | 6,239 | 490 | 0 | $0.0169 |
| **Total** | 60.9 s | 60.1 s |  | 10 | 6,968 | 7,056 | 6,339 | 2,654 | $0.1840 |
