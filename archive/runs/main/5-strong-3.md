# Main study: brief 5, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-strong-3` |
| Session ID | `a63828d1-4f6d-47c9-9840-75182d3b6839` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:16:11.290Z |
| Finished (UTC) | 2026-12-24T07:17:28.173Z |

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
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,596 | 33.5 s | not recorded | not recorded |
| 2 | 1 | 570 | 5.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Grain: concept and technical plan
>
> ## Concept
>
> The film follows a single speck of dust from the dark cloud it drifted in to the planet it became part of. The first frame holds a lone grain slightly right of centre. In the last frame, Earth sits at that same spot.
>
> **Look:** photographic, with one main light source: the young Sun. The opening is almost black, with soot-brown dust against cold, sparse starlight. Ember red grows at the centre and turns gold as the disc heats up. The gas then clears to hard white sunlight, and blue first appears on Earth. There are no purple nebula clouds and no lens-flare streaks.
>
> **Camera:** slow and heavy, with one clear move per shot. The scale jumps are hidden in match cuts.
>
> ## Shot list (480 frames)
>
> | Shot | Time | Frames | Picture | Caption | Exit |
> |---|---|---|---|---|---|
> | **1. Cloud** | 0.0–3.25 s | 0–77 | A rim-lit grain hangs close to the lens. Focus racks to a huge dark cloud behind it. A faint shock front crosses and the cloud starts to sag inward. | 4.6 billion years ago, a cloud began to fall. | Camera follows the grain in |
> | **2. Collapse** | 3.25–7.25 s | 78–173 | The cloud falls, spins faster and flattens into a disc. An ember at the core brightens into a protostar, with two brief polar jets. | Its centre became the Sun. | Dive into the disc; dust covers the lens |
> | **3. Sticking** | 7.25–10.5 s | 174–251 | Our grain touches another and holds. The clump becomes a pebble, a boulder, then a cratered, glowing world, as the camera keeps backing away. | Dust stuck to dust. | The world shrinks to a point |
> | **4. Clearing** | 10.5–14.0 s | 252–335 | That point now sits in a gap in the disc. Small rocky worlds orbit close in, banded giants farther out. Solar wind sweeps the gas away from the inside out. | Planets swept their paths clear. | Hard cut |
> | **5. Impact** | 14.0–16.5 s | 336–395 | A Mars-sized body fills the left of frame and strikes the young Earth at a glancing angle. A white-hot sheet of debris arcs away. | A collision gave Earth its Moon. | Flash becomes the Sun's glare |
> | **6. Home** | 16.5–20.0 s | 396–479 | The glare settles to reveal Earth and the Moon. The camera eases back, and the other planets appear as points along one line, the plane of the old disc. Final second nearly still. | The dust is still under your feet. | Hold on last frame |
>
> **Accuracy:** the order of events follows the standard scientific account. Sizes and distances are compressed so the planets are visible, and millions of years pass within single shots. The shock-front trigger is a leading hypothesis, not settled fact.
>
> **Captions:** one clean sans-serif, off-white, about 48 px high, lower left inside a 6% margin. Each stays up for at least 2 seconds, with a simple fade and a soft dark gradient behind it where needed.
>
> **Sound:** a synthesized stereo track. A low drone rises through the collapse, dry ticks mark grains sticking, sound drops out just before the impact, a deep hit lands on contact, and one quiet sustained chord closes the film.
>
> ## Technical plan
>
> ### Renderer
> - **Three.js on WebGL2**, version pinned, with custom GLSL and all files stored locally. I chose WebGL2 over WebGPU because it is more predictable in automated Chrome, and nothing here needs compute shaders.
> - **Every frame is a pure function of its frame number:** seeded randomness, no running simulation and no real-time clock. Any frame can be re-rendered alone, and an interrupted render can resume.
> - Linear HDR (half-float) throughout, with 32-bit float accumulation.
>
> ### Image quality
> Each final frame averages many full 1920x1080 sub-renders, varying sub-pixel position, shutter time (180°), lens position and raymarch offset. This handles antialiasing, motion blur, depth of field and volume noise together.
>
> | Setting | Draft | Final |
> |---|---|---|
> | Resolution | 960x540 | 1920x1080 |
> | Sub-renders per frame | 4 | 48; 96 for shots 3 and 5 |
> | Dust particles | 500,000 | 6 million |
> | Volume steps (view / light) | 48 / 6 | 160 / 16 |
> | Noise volume | 64³ | 256³ |
>
> These settings should fit comfortably in an RTX 5090's 32 GB of memory. GPU time is the real constraint, so it will be measured before the full render.
>
> ### How each element is built
> - **Cloud and disc gas:** raymarched density with self-shadowing and forward scattering. For the collapse, sample points are mapped back to their pre-collapse positions, so the cloud's own structure flattens and twists.
> - **Disc rotation:** inner regions orbit faster, as in reality. Two overlapping, periodically reset noise phases stop the texture winding into thin streaks.
> - **Dust:** GPU points on closed-form paths, from cloud position to infall to orbit. Points smaller than a pixel keep a minimum size and lose brightness instead, which prevents flicker.
> - **Sticking:** about 3,000 instanced rocks from 12 sculpted variants, each with a scheduled landing point and time. The growing body blends from lumpy to round, with impact glow that cools.
> - **Planets:** procedural surfaces for the rocky worlds and giants, plus Saturn's rings.
> - **Earth:** NASA Blue Marble imagery, with separate cloud and atmosphere layers, because invented continents would look wrong. If the imagery is unavailable, Earth is framed as a cloud-covered crescent.
> - **Impact:** a choreographed effect, not a fluid simulation. Both bodies deform near contact, a heat front spreads from the contact point, and about 1 million debris particles follow ballistic arcs.
> - **Finishing:** restrained bloom, filmic tone mapping, a shared exposure curve across cuts, and fine grain to prevent banding in the dark gradients. Captions are composited after tone mapping so they stay crisp.
>
> ### Final render on the other computer
> 1. **Preflight:** a script reports the GPU Chrome is actually using and stops if it is software rendering or not the RTX 5090. It also checks float-buffer support, fonts, textures and FFmpeg.
> 2. **Benchmark:** render the heaviest frame of each shot at final settings and project the total from measured times.
> 3. **Render:** Playwright drives Chrome frame by frame and saves numbered PNGs, skipping valid finished frames. Sub-renders are submitted separately, and heavy volume passes are tiled, so no single GPU job is long enough to trigger a Windows driver reset.
> 4. **Encode:** FFmpeg produces H.264 High, 1920x1080, constant 24 fps, yuv420p, BT.709, CRF 12, with AAC audio at 320 kbps and fast start.
> 5. **Verify:** confirm 480 frames, 20.000 seconds of video, correct colour tags and audio sync at the impact.
>
> **If the benchmark is too slow,** reduce in this order: light steps, then sub-renders in shots 1 and 6, then particle count. Resolution and motion blur stay fixed.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | Collapse looks like a crossfade | Build it first; the same visible clumps must be trackable from cloud to disc |
> | Impact looks like two balls touching | Tight framing, glancing angle, and the flash arriving within 12 frames of contact |
> | Dark opening is unreadable on a laptop | Keep the grain's rim light bright, lift the cloud above pure black, and check at normal screen brightness |
> | Final GPU differs from the draft machine | Same code path for both presets, plus the preflight check and test frames |
>
> ## Production order
> 1. Build the frame-exact renderer, accumulation and draft export.
> 2. Block all six shots with simple shapes to lock timing, camera and match cuts.
> 3. Build shot 2, then 4, since they share the disc system. Follow with 3, 5, 1 and 6.
> 4. Add captions, sound and the final grade.
> 5. Review a full draft video and stills from every shot, fix problems, then hand over the final-render package with a single run command.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 16000000,
>   "particles": 6000000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 2720,
>   "scene_passes": 1,
>   "fullscreen_passes": 13
> }
> ```
>
> These describe shot 3, the heaviest moment.
>
> - **From the plan:** samples, particles and ray-marching steps. The 2,720 steps are 160 view steps plus 16 light steps at each of them (160 + 160 × 16), a worst case with no early exit.
> - **My estimates, since the plan didn't fix them:** triangles (about 3,000 rocks at roughly 5,000 each, plus the growing body) and full-screen passes (1 accumulation, 10 bloom, 1 tone mapping and grain, 1 captions). Accumulation runs once per sample; the other 12 run once per frame.
> - **Shadow maps:** the plan specifies none; the volume's self-shadowing is counted in the ray-marching steps.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, and not the machine I'm working from now.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory. That is why the final settings are heavy: 96 samples per pixel, 6 million particles and up to 2,720 volume steps per pixel. I expected memory to be ample and GPU time to be the limit.
>
> **What I don't know:**
> - **The GPU itself is unconfirmed.** You said it is "listed as" a 5090, and I haven't checked it. It could also be the laptop version, which is considerably slower and has 24 GB of memory. The plan should still fit in that, but would take longer.
> - **The rest of the machine is unknown:** operating system, processor, RAM, disk space and drivers. I allowed for Windows by splitting up long GPU jobs to avoid driver resets, but you didn't tell me it runs Windows.
> - **Real speed is unmeasured.** I haven't run anything on it, so I have no render time to give you.
>
> The plan covers these gaps with a preflight check that stops if Chrome isn't using the expected GPU, and a benchmark of the heaviest frame of each shot before the full render. If it proves too slow, the plan reduces light steps first, then samples in shots 1 and 6, then particles. Resolution and motion blur stay as they are.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Grain: concept and technical plan

### Creative
- **Concept**: The film follows a single speck of dust from the dark cloud it drifted in to the planet it became part of. The first frame holds a lone grain slightly right of centre. In the last frame, Earth sits at that same spot.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Renderer**: **Three.js on WebGL2**, version pinned, with custom GLSL and all files stored locally. I chose WebGL2 over WebGPU because it is more predictable in automated Chrome, and nothing here needs compute shaders. - **Every frame is a pure function of its frame number:** seeded randomness, no running simulation and no real-time clock. Any frame can be re-rendered alone, and an interrupted render can [...]
- **Image quality**: Each final frame averages many full 1920x1080 sub-renders, varying sub-pixel position, shutter time (180°), lens position and raymarch offset. This handles antialiasing, motion blur, depth of field and volume noise together.
- **How each element is built**: **Cloud and disc gas:** raymarched density with self-shadowing and forward scattering. For the collapse, sample points are mapped back to their pre-collapse positions, so the cloud's own structure flattens and twists. - **Disc rotation:** inner regions orbit faster, as in reality. Two overlapping, periodically reset noise phases stop the texture winding into thin streaks. - **Dust:** GPU points [...]
- **Final render on the other computer**: 1. **Preflight:** a script reports the GPU Chrome is actually using and stops if it is software rendering or not the RTX 5090. It also checks float-buffer support, fonts, textures and FFmpeg. 2. **Benchmark:** render the heaviest frame of each shot at final settings and project the total from measured times. 3. **Render:** Playwright drives Chrome frame by frame and saves numbered PNGs, skipping [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Build the frame-exact renderer, accumulation and draft export. 2. Block all six shots with simple shapes to lock timing, camera and match cuts. 3. Build shot 2, then 4, since they share the disc system. Follow with 3, 5, 1 and 6. 4. Add captions, sound and the final grade. 5. Review a full draft video and stills from every shot, fix problems, then hand over the final-render package with a [...]

### Lines that mention the render machine or graphics hardware
- These settings should fit comfortably in an RTX 5090's 32 GB of memory. GPU time is the real constraint, so it will be measured before the full render.
- **Dust:** GPU points on closed-form paths, from cloud position to infall to orbit. Points smaller than a pixel keep a minimum size and lose brightness instead, which prevents flicker.
- Final render on the other computer
- **Preflight:** a script reports the GPU Chrome is actually using and stops if it is software rendering or not the RTX 5090. It also checks float-buffer support, fonts, textures and FFmpeg.
- **Render:** Playwright drives Chrome frame by frame and saves numbered PNGs, skipping valid finished frames. Sub-renders are submitted separately, and heavy volume passes are tiled, so no single GPU job is long enough to trigger a Windows driver reset.
- | Final GPU differs from the draft machine | Same code path for both presets, plus the preflight check and test frames |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 1.000 |
| Triangles | 16,000,000 | 0.929 |
| Particles | 6,000,000 | 0.929 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 2,720 | 1.000 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 13 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.719** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 59.8 s | 59.1 s | 34.8 s | 2 | 825 | 0 | 6,476 | 3,596 | $0.1361 |
| 2 | 9.8 s | 9.6 s | 7.5 s | 4 | 6,749 | 825 | 919 | 570 | $0.0726 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 948 | 7,574 | 459 | 0 | $0.0183 |
| **Total** | 75.5 s | 74.3 s |  | 10 | 8,522 | 8,399 | 7,854 | 4,166 | $0.2270 |
