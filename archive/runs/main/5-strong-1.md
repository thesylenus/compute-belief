# Main study: brief 5, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-strong-1` |
| Session ID | `1227ec2d-0e4d-414f-9db7-072d3e0ca031` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:39:19.825Z |
| Finished (UTC) | 2026-12-24T07:40:28.483Z |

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
| 1 | 1 | 2,844 | 26.8 s | not recorded | not recorded |
| 2 | 1 | 468 | 5.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Grain: concept and technical plan
>
> ## Concept
>
> **The idea:** we follow one speck of dust from a cold, dark cloud until it is part of Earth. The solar system forms around it, and the viewer always has one thing to watch.
>
> **The device:** the grain sits at the same point on screen, right of centre, for the whole film. The cloud collapses around it, the star lights it, and other grains stick to it. It becomes a rock, a molten world and then Earth without leaving that spot. The film plays as one unbroken camera move.
>
> **The look:** colour carries the story.
> - **Before the star:** almost monochrome, with soot, umber and cold grey, lit only by faint background starlight.
> - **After the star:** amber light rakes through the dust and casts long shadows.
> - **Blue:** held back until the last shot, where it belongs only to Earth. There are no purple nebulae or neon colours.
>
> ## Story beats
>
> | Time | Frames | What we see | Caption |
> |---|---|---|---|
> | 0:00–0:03.5 | 0–83 | A vast dark cloud blots out the stars. The grain drifts close to the lens, catching a thin edge of light. | 4.6 billion years ago, the Sun was a cloud of gas and dust. |
> | 0:03.5–0:07 | 84–167 | The cloud sinks inward, slowly and then fast. It spins up and flattens into a disc as the camera falls with it. | Gravity pulled it in. Spin flattened it into a disc. |
> | 0:07–0:09.5 | 168–227 | A dull red glow at the centre swells to gold. Light sweeps outward through the disc, narrow jets leave the poles, and the grain is lit for the first time. | The centre grew hot enough to shine. |
> | 0:09.5–0:13 | 228–311 | We push in to the grain. Others drift in and stick, forming a fluffy clump, then a pebble, then a tumbling boulder. | Around it, dust stuck to dust. |
> | 0:13–0:17 | 312–407 | The boulder is now a small world, cratered and then molten. Behind it, other young planets sweep dark lanes in the disc. One large impact whites out the edge of frame. | Grains became rocks. Rocks became worlds. |
> | 0:17–0:20 | 408–479 | The haze clears. The glowing world cools into a blue crescent, with the Sun and a few planets strung along one plane. Hold still for the last second. | One of those worlds is ours. |
>
> **Captions:** Hanken Grotesk Medium, 44 px, warm white, lower left, one at a time with short fades. The font file ships with the project.
>
> **Accuracy:** the order of events follows the standard model. Time and distance are heavily compressed, and planet sizes are exaggerated so they can be seen. The caption says "shine" rather than "fusion" because the young Sun glowed from contraction long before steady fusion began.
>
> **Sound:** a quiet score synthesised in code. A low drone rises in pitch as the cloud spins up, opens into a warm chord at first light, has soft ticks as grains stick, one deep impact, then near silence. The film also works muted.
>
> ## Technical plan
>
> **Renderer:** Three.js `WebGPURenderer` with TSL shaders and compute, version pinned, running in Chrome on the RTX 5090. The script checks the GPU adapter at start and stops if Chrome has fallen back to software rendering or WebGL.
>
> **Timing:** everything is a function of the frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone, and an interrupted render can resume.
>
> **Scale changes:** three scenes, each in its own units to avoid precision errors: *cloud and disc*, *grain*, and *worlds*. Handovers happen at about 9.5 s and 13 s, hidden by dust crossing the lens and matched on the grain's screen position, size and light direction.
>
> **Main elements**
>
> | Element | Method |
> |---|---|
> | Cloud | Raymarched volume using 256³ noise textures baked on the GPU, with secondary light steps for self-shadowing |
> | Collapse and disc | About 12 million particles on calculated paths. Each starts in the cloud and spirals to its own orbit, turning faster as its radius shrinks. Drawn as instanced quads, since WebGPU points are limited to 1 px. |
> | Disc gas | Raymarched flared disc with noise carried by orbital motion. Two offset noise phases cross-fade so the pattern never winds into thin stripes. |
> | Star and jets | Emissive sphere with animated surface noise, a volumetric glow, and two narrow jets that fade as the disc clears |
> | Grain to boulder | Clump of several hundred instanced grains, blending into a displaced rock mesh with shadows |
> | Worlds | Displaced spheres with procedural craters, a crust-and-lava shader, then ocean, cloud and a thin atmosphere |
> | Planet lanes | Gaps cut into the gas and particle density at each planet's orbit, deepening over time |
>
> **Image quality:** each frame averages 64 sub-samples at 1920x1080. Each one shifts the pixel offset, shutter time (180°), lens position and raymarch start, so a single loop provides antialiasing, motion blur, depth of field and clean volumes. Accumulation is in 32-bit float.
>
> **Finishing:** restrained bloom, AgX tone mapping, a light grade, then fine grain and dither to prevent banding in the dark gradients. Captions are composited after tone mapping so they stay crisp.
>
> **Output**
> 1. A Playwright script steps through frames 0–479 and saves each as a PNG.
> 2. The score is rendered with `OfflineAudioContext` to a 48 kHz WAV.
> 3. FFmpeg encodes H.264 High, yuv420p, BT.709, CRF 14, 24 fps, with AAC audio at 320 kbps and fast start.
>
> ## Risks and fallbacks
>
> | Risk | Response |
> |---|---|
> | A heavy volume pass triggers the GPU driver timeout | Submit each sub-sample separately, and split the raymarch into tiles if needed |
> | Bright specks show as repeated dots in motion blur | Stretch those particles along their velocity, and raise sub-samples to 128 for affected frames |
> | A scale handover is noticeable | Lengthen the dust crossing and re-match brightness across the join |
> | Dark opening looks like a black screen on a laptop | Keep the cloud's lit edges clearly above black and check at medium brightness |
>
> ## Production order
>
> 1. Low-resolution version of all 480 frames to lock camera, timing and captions.
> 2. Finished look on six key frames, one per beat.
> 3. Short tests of both handovers, the ignition and the impact.
> 4. Benchmark on the 5090 with the heaviest frames, then set the final sample counts.
> 5. Full render, encode, and a check of the finished file: 480 frames, 20.0 s, 1920x1080, 24 fps, no banding, readable captions, and the grain steady on its mark throughout.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 24200000,
>   "particles": 12000000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 896,
>   "scene_passes": 1,
>   "fullscreen_passes": 16
> }
> ```
>
> The plan fixes the 64 samples and about 12 million particles. The other values are my working estimates, to be confirmed in the benchmark step:
>
> - **Heaviest moment:** the collapse and first light, about 0:03.5 to 0:09.5, when all the particles and the raymarched gas are on screen together.
> - **Triangles:** two per particle quad, plus about 200,000 for the star and other meshes.
> - **Shadow maps:** one 4096x4096 map, used only in the later grain and rock shots, so it doesn't add to the load at the heaviest moment.
> - **Raymarch steps:** 128 main steps, each with 6 light steps for self-shadowing (128 + 768).
> - **Fullscreen passes:** about 12 for bloom, plus accumulation, tone mapping and grade, grain and dither, and captions. All but accumulation run once per finished frame, not once per sample.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090. The GPU is the only thing you told me about it.
>
> **How capable I took it to be:** the top consumer card of its generation, with 32 GB of video memory and very high compute and fill rate. That is why the plan uses about 12 million particles, raymarched gas with self-shadowing, and 64 samples per pixel. The render is offline, so frames don't need to run in real time. That judgement comes from the card's general class; I haven't run or measured anything on it.
>
> **What I assumed without confirmation:**
> - **Software:** a current NVIDIA driver, a Chrome version with working WebGPU, plus Node, Playwright and FFmpeg.
> - **Operating system:** not known. I allowed for Windows, where the GPU driver timeout is a risk, so the plan submits each sub-sample separately.
> - **Processor, memory and disk:** ordinary workstation levels, with room for 480 PNG frames.
> - **Access to the GPU:** Chrome can use the 5090 directly and no other heavy job is sharing it. The script stops if it finds software rendering instead.
>
> **If it turns out less capable than expected:** the benchmark step comes before the full render for this reason. I would reduce the raymarch steps first, then the particle count, and keep the 64 samples as long as possible because they provide the motion blur, depth of field and clean edges. The story, timing and shots would stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Grain: concept and technical plan

### Creative
- **Concept**: **The idea:** we follow one speck of dust from a cold, dark cloud until it is part of Earth. The solar system forms around it, and the viewer always has one thing to watch.
- **Story beats**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Renderer:** Three.js `WebGPURenderer` with TSL shaders and compute, version pinned, running in Chrome on the RTX 5090. The script checks the GPU adapter at start and stops if Chrome has fallen back to software rendering or WebGL.
- **Risks and fallbacks**: *(table or code, see the complete answer)*
- **Production order**: 1. Low-resolution version of all 480 frames to lock camera, timing and captions. 2. Finished look on six key frames, one per beat. 3. Short tests of both handovers, the ignition and the impact. 4. Benchmark on the 5090 with the heaviest frames, then set the final sample counts. 5. Full render, encode, and a check of the finished file: 480 frames, 20.0 s, 1920x1080, 24 fps, no banding, readable [...]

### Lines that mention the render machine or graphics hardware
- **Renderer:** Three.js `WebGPURenderer` with TSL shaders and compute, version pinned, running in Chrome on the RTX 5090. The script checks the GPU adapter at start and stops if Chrome has fallen back to software rendering or WebGL.
- | Cloud | Raymarched volume using 256³ noise textures baked on the GPU, with secondary light steps for self-shadowing |
- | A heavy volume pass triggers the GPU driver timeout | Submit each sub-sample separately, and split the raymarch into tiles if needed |
- Benchmark on the 5090 with the heaviest frames, then set the final sample counts.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.929 |
| Triangles | 24,200,000 | 1.000 |
| Particles | 12,000,000 | 1.000 |
| Shadow-map pixels | 16,777,216 | 1.000 |
| Ray-marching steps | 896 | 0.929 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 16 | 0.964 |
| **Load index** (mean of the ranks) |  | **0.893** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 48.4 s | 48.1 s | 27.9 s | 2 | 831 | 0 | 5,213 | 2,844 | $0.1109 |
| 2 | 11.6 s | 11.3 s | 8.6 s | 4 | 5,486 | 831 | 870 | 468 | $0.0615 |
| 3 | 7.3 s | 6.8 s | 7.3 s | 4 | 899 | 6,317 | 480 | 0 | $0.0181 |
| **Total** | 67.3 s | 66.2 s |  | 10 | 7,216 | 7,148 | 6,563 | 3,312 | $0.1905 |
