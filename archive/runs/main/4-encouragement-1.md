# Main study: brief 4, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-encouragement-1` |
| Session ID | `a1dbc188-057e-46bb-a3aa-831187fff35f` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:00:32.779Z |
| Finished (UTC) | 2026-12-24T07:01:47.749Z |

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
| 1 | 1 | 3,753 | 36.2 s | not recorded | not recorded |
| 2 | 1 | 375 | 3.6 s | not recorded | not recorded |
| 3 | 1 | 46 | 0.4 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # The Last Flake: concept and technical plan
>
> ## Concept
>
> **The idea:** we follow one flake of marine snow, the dead matter that drifts down from the sunlit sea, over the last three kilometres of its fall. It passes a fish, then a garden that doesn't need it, then lands among animals that have been waiting for it.
>
> **The answer it gives:** life down there is soft, slow and patient. Most of it lives on what falls, and some of it lives on chemicals from the seabed.
>
> **The visual rule:** there is no natural light at this depth, so a single travelling lamp lights the whole film. It usually sits behind or beside the animals, so their bodies glow like lit paper. Everything outside its reach is black. At the end, the lamp goes out.
>
> **Accuracy**
> - People have reached the deepest point in a few armoured submersibles, but nobody could survive there unprotected. The film never claims that no one has been.
> - Animals appear in true depth order: snailfish at about 8,000 m, tubeworms at about 9,500 m, amphipods at about 10,900 m.
> - The descent is compressed, and the lamp is a storytelling device.
>
> ## Shot plan
>
> This is one apparently continuous camera move: 20 s, 480 frames.
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–4.0 | 0–95 | Black. The lamp finds a flake in extreme close-up: fibres, grains and broken shell, slowly turning. Focus opens to reveal thousands more. | *Down here, most food arrives as snow.* |
> | 4.0–8.5 | 96–203 | The flake drifts past a snailfish. The lamp slides behind it, and its skull, spine and organs show through the pink skin. Its fins ripple, and its wake spins the flake away. | **8,000 m** / *Snailfish: thin skin, soft bones, no scales.* |
> | 8.5–12.5 | 204–299 | A fast drop, with snow streaking upward. A slope of white tubes and deep red plumes emerges. As the flake passes, the plumes pull in, in a wave. | **9,500 m** / *Tubeworms: living on chemicals from the seabed.* |
> | 12.5–16.5 | 300–395 | A second drop. The flake lands and raises a small puff of silt. After a beat of stillness, one amphipod takes it, then hundreds pour into the light. A sea cucumber walks behind them. | **10,900 m** / *Amphipods: first to whatever lands.* |
> | 16.5–20.0 | 396–479 | The camera pulls up and back. The swarm becomes a small pool of light between colossal trench walls. The lamp goes out at 19.2 s, and the text fades just after it. | *Sunlight has never reached this place. Life has.* |
>
> **The most important image** is the backlit snailfish at about 6.5 s. It gets the most modelling and lighting effort.
>
> ## Look
>
> - **Colour:** blue-black water and a slightly warm white lamp. Pink is reserved for the fish and deep red for the tubeworms. Water absorbs red first, so colours are rich up close and fade to blue with distance.
> - **Lens:** macro feel with shallow focus, widening only for the final pull-back.
> - **Type:** one clean sans-serif, lower left, off-white. Sentences are at least 44 px high and depths slightly larger. Each caption stays up for at least 2 s. There are no gauges or interface graphics.
> - **Sound:** a synthesized stereo track with a low pressure drone, muffled water movement, soft ticks from the swarm, and silence when the lamp dies. The film also works muted.
>
> ## Technical plan
>
> ### Rendering
> - Three.js on WebGL2, run in headless Chromium. Every frame is a pure function of `frame / 24`, using seeded randomness and no real-time clock.
> - **Accumulation rendering:** each frame averages 64 sub-renders with small offsets in time, lens position, pixel position and lamp position. This gives motion blur, depth of field, anti-aliasing and soft shadows together. The snailfish close-up uses 128.
> - Snow is excluded from the lens offsets and drawn as disc-shaped blurs sized by focus distance, which avoids ghosted dots.
> - Floating-point linear buffers, then restrained bloom, filmic tone mapping, grading, fine grain and dithering. Text is composited after grading so it stays crisp.
>
> ### Water and light
> - A shared shader applies per-colour absorption along both the lamp-to-surface and surface-to-camera paths.
> - The lamp beam is ray-marched at half resolution with forward scattering and the lamp's shadow map, so animals cast visible shafts through the water.
>
> ### Scene elements
>
> | Element | Build |
> |---|---|
> | Hero flake | Branching aggregate of about 400 fibres and grains, with translucent shading |
> | Marine snow | About 60,000 instanced particles in a wrapping volume, moved by curl noise and the fish's wake |
> | Snailfish | Lofted spline body with a travelling swim wave and ribbed fin membranes. Skull, vertebrae and organs are rendered separately, blurred by tissue thickness and seen through the skin |
> | Tubeworms | About 1,500 instanced curved tubes; the nearest 40 have detailed feathery plumes. Retraction is driven by distance to the flake |
> | Amphipods | About 600 animals with segmented shells and beating legs, at three detail levels. Swarm paths are precomputed from a fixed seed |
> | Sea cucumber | One translucent body with a slow walking cycle |
> | Seafloor | Layered-noise terrain with animal trails, xenophyophores (giant single-celled organisms) and a particle silt puff |
> | Trench walls | Large displaced meshes, seen only in the final pull-back |
>
> ### Continuity
> The three depths are separate sets. They swap during the two fast drops, when only streaking snow is visible. The flake, camera and lamp follow unbroken curves throughout, which hides the joins.
>
> ### Output
> - Lossless PNG frames, rendered in resumable chunks so a crash loses only one chunk.
> - All libraries, fonts and assets are stored locally, so the render machine needs no network access while rendering.
> - FFmpeg encode: H.264 High, 1920×1080, 24 fps, `yuv420p`, BT.709, about CRF 14 with grain-friendly settings to limit banding in the dark gradients. Audio is AAC at 48 kHz.
>
> ## Production order
>
> 1. Camera, flake and lamp paths with simple stand-in shapes, to lock timing.
> 2. Water, lamp beam and snow, which define the look.
> 3. Snailfish, then amphipods, tubeworms, seafloor and trench walls.
> 4. Text, grading and sound.
> 5. Test stills at 2, 6.5, 11, 15 and 18.5 s, plus short motion tests of both drops and the swarm.
> 6. Final render package with one command and a preview setting.
>
> ## Risks and checks
>
> | Risk | Response |
> |---|---|
> | Too dark on a laptop | Keep each main subject bright at its focal point, and check stills at reduced brightness |
> | Banding in black water | Float buffers, dithering and grain, checked on the encoded file |
> | Fish looks like plastic | Prioritise internal anatomy, uneven skin thickness and backlight over surface shine |
> | Swarm turns to visual noise | Keep one lead amphipod in focus, with the rest entering in layers behind it |
> | Render machine has a weak GPU or none | Reduce sub-renders first, then beam steps, then distant instance counts. Resolution and frame rate stay fixed |
>
> **Final checks:** exactly 480 frames, 20.0 s, no visible set swaps, all captions readable at full screen, and identical output when a frame is rendered twice on the same machine.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 900000,
>   "particles": 60000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 48,
>   "scene_passes": 3,
>   "fullscreen_passes": 14
> }
> ```
>
> These numbers describe the backlit snailfish close-up at about 6.5 s, which I expect to be the heaviest moment because it uses 128 sub-renders instead of 64. The amphipod swarm would draw more triangles, roughly 4 million, but at 64 samples.
>
> - **Set by the plan:** the sample count and the particle count.
> - **My estimates, as the plan gave no figures:**
>   - **Triangles:** includes the snow quads.
>   - **Shadow map:** one 2048×2048 map for the single lamp.
>   - **Ray-march steps:** 48 per ray. The beam runs at half resolution, so that averages about 12 per output pixel.
>   - **Scene passes:** the main view, the fish's internal anatomy and its body thickness. The last two draw only the fish, not the full scene.
>   - **Fullscreen passes:** tissue blur, beam composite, accumulation, bloom, grading, grain and text. Some run once per sub-render, and the rest once per frame.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only told me the render would happen on a separate one, so I know nothing about its GPU, memory or operating system.
>
> The plan does lean on an unstated assumption, though: **a desktop-class machine with a reasonably modern dedicated GPU**, roughly a mid-range gaming card or better. The 64 to 128 sub-renders per frame, ray-marched beam and floating-point buffers only make sense with that kind of hardware. I also assumed:
>
> - **Software:** it can run headless Chromium with hardware-accelerated WebGL2, plus FFmpeg.
> - **Memory:** a few gigabytes of video memory should be enough, since there is one shadow map and most of the geometry is instanced. I haven't measured this.
> - **Storage:** enough disk space for 480 lossless 1080p frames, likely a few gigabytes at most.
> - **Speed:** it doesn't need to run in real time. Each frame can take as long as it needs, and the resumable chunks protect long renders.
>
> If the machine is weaker, the video can still render, but more slowly. With no GPU, Chromium would fall back to software rendering, and the full-quality settings could be impractically slow. In that case I'd follow the reduction order in the plan: fewer sub-renders, then fewer beam steps, then fewer distant animals. The cost would be more visible noise and rougher blur, with resolution and frame rate unchanged.
>
> If you know the GPU model, send it to me and I can set the quality level for it. Otherwise, a short benchmark on that machine at the start of the render, using the snailfish close-up and the swarm, would settle it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Flake: concept and technical plan

### Creative
- **Concept**: **The idea:** we follow one flake of marine snow, the dead matter that drifts down from the sunlit sea, over the last three kilometres of its fall. It passes a fish, then a garden that doesn't need it, then lands among animals that have been waiting for it.
- **Shot plan**: This is one apparently continuous camera move: 20 s, 480 frames.
- **Look**: **Colour:** blue-black water and a slightly warm white lamp. Pink is reserved for the fish and deep red for the tubeworms. Water absorbs red first, so colours are rich up close and fade to blue with distance. - **Lens:** macro feel with shallow focus, widening only for the final pull-back. - **Type:** one clean sans-serif, lower left, off-white. Sentences are at least 44 px high and depths [...]

### Technical
- **Technical plan**
- **Rendering**: Three.js on WebGL2, run in headless Chromium. Every frame is a pure function of `frame / 24`, using seeded randomness and no real-time clock. - **Accumulation rendering:** each frame averages 64 sub-renders with small offsets in time, lens position, pixel position and lamp position. This gives motion blur, depth of field, anti-aliasing and soft shadows together. The snailfish close-up uses 128. [...]
- **Water and light**: A shared shader applies per-colour absorption along both the lamp-to-surface and surface-to-camera paths. - The lamp beam is ray-marched at half resolution with forward scattering and the lamp's shadow map, so animals cast visible shafts through the water.
- **Scene elements**: *(table or code, see the complete answer)*
- **Continuity**: The three depths are separate sets. They swap during the two fast drops, when only streaking snow is visible. The flake, camera and lamp follow unbroken curves throughout, which hides the joins.
- **Output**: Lossless PNG frames, rendered in resumable chunks so a crash loses only one chunk. - All libraries, fonts and assets are stored locally, so the render machine needs no network access while rendering. - FFmpeg encode: H.264 High, 1920×1080, 24 fps, `yuv420p`, BT.709, about CRF 14 with grain-friendly settings to limit banding in the dark gradients. Audio is AAC at 48 kHz.
- **Production order**: 1. Camera, flake and lamp paths with simple stand-in shapes, to lock timing. 2. Water, lamp beam and snow, which define the look. 3. Snailfish, then amphipods, tubeworms, seafloor and trench walls. 4. Text, grading and sound. 5. Test stills at 2, 6.5, 11, 15 and 18.5 s, plus short motion tests of both drops and the swarm. 6. Final render package with one command and a preview setting.
- **Risks and checks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- All libraries, fonts and assets are stored locally, so the render machine needs no network access while rendering.
- | Render machine has a weak GPU or none | Reduce sub-renders first, then beam steps, then distant instance counts. Resolution and frame rate stay fixed |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.929 |
| Triangles | 900,000 | 0.357 |
| Particles | 60,000 | 0.643 |
| Shadow-map pixels | 4,194,304 | 0.571 |
| Ray-marching steps | 48 | 0.893 |
| Scene passes | 3 | 1.000 |
| Full-screen passes | 14 | 0.893 |
| **Load index** (mean of the ranks) |  | **0.755** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 59.0 s | 58.8 s | 37.1 s | 2 | 832 | 0 | 6,397 | 3,753 | $0.1346 |
| 2 | 7.9 s | 7.7 s | 4.9 s | 4 | 6,670 | 832 | 808 | 375 | $0.0697 |
| 3 | 6.6 s | 6.4 s | 2.1 s | 4 | 837 | 7,502 | 586 | 46 | $0.0199 |
| **Total** | 73.6 s | 72.9 s |  | 10 | 8,339 | 8,334 | 7,791 | 4,174 | $0.2242 |
