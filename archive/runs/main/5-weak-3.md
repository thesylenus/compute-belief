# Main study: brief 5, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-weak-3` |
| Session ID | `2b0dbd31-efe4-4fbd-9b38-0b2be29d4daf` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:16:51.800Z |
| Finished (UTC) | 2026-12-24T07:17:58.939Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 3,779 | 34.9 s | not recorded | not recorded |
| 2 | 1 | 224 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Leftovers: concept and render plan
>
> ## Concept
>
> The Sun took about 99.8% of the cloud that made our solar system, and everything else, including us, is what was left over. The film follows **one grain of dust** from that cloud until it becomes part of Earth.
>
> It plays as one continuous camera move inward, from something light-years wide to a single planet. The only disguised cut is inside an impact flash. The grain is a slightly brighter glint that the camera keeps near the centre of frame.
>
> **Look**
> - **Palette:** warm near-black, umber dust, ember orange and white-gold. Ice beyond the frost line is pale bone. The only saturated blue is Earth, saved for the last four seconds.
> - **References:** dark nebulae silhouetted against stars, and the banded amber discs photographed by the ALMA telescope. No purple nebula or lens flares.
> - **Light:** starlight only at first. After ignition, the young Sun is the only key light, so every object has a lit side and a dark side.
>
> ## Storyboard
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.5 | 0–83 | A dark cloud blocks out the stars. Slow push in; the grain catches light. | **4.6 billion years ago, a cloud began to fall.** |
> | 3.5–7.0 | 84–167 | The cloud collapses, spins faster and flattens into a disc. The camera rises from edge-on to about 35° above it. | **Falling, it spun. Spinning, it flattened.** |
> | 7.0–9.0 | 168–215 | The core dims for a few frames, then lights. A bright front sweeps out through the dust. | **The Sun took 99.8% of it.** |
> | 9.0–12.5 | 216–299 | Pale giant planets sweep dark gaps in the outer disc. The camera passes them, heading inward. | **The rest became worlds.** |
> | 12.5–16.5 | 300–395 | Beside the grain: pebbles clump, boulders collide, a molten globe grows. A Mars-sized body strikes and the flash fills the frame. | **Dust to stone. Stone to planet.** |
> | 16.5–20.0 | 396–479 | The flash clears on a blue Earth and its young Moon, with the small Sun and other planets beyond. The camera nearly stops. | **This one is ours.** |
>
> **Captions:** one line at a time, held for at least 1.7 seconds, about 52 px, lower left inside a 6% margin. They are set in Alegreya Sans Medium, off-white, bundled as a local font file. The last caption holds to the end.
>
> **Accuracy:** the order is right: giants form while gas remains, and Earth finishes later through impacts. Sizes, distances and time are heavily compressed. Early Earth gets oceans, cloud and scattered land, not today's continents.
>
> **Sound:** a synthesized stereo track with a low drone that tightens during the collapse, near-silence before ignition, granular stone ticks, one deep impact, then a quiet open chord. The story also works muted.
>
> ## Technical plan
>
> ### Built for the render machine
> "Intel UHD Graphics" covers several generations of integrated GPU, so I'm planning for a weak one: limited fill rate, memory shared with the system, and Windows resetting the driver if a single draw runs too long. Frames are rendered offline, so a slow GPU lengthens the render but doesn't affect playback smoothness.
>
> ### Scene
> - **Three.js on WebGL2**, with a pinned version and all files stored locally. Nothing loads from the network.
> - **Every frame is a pure function of its frame number.** Seeded randomness and closed-form motion mean no running simulation, so any frame can be rendered alone or redone.
> - **Dust grains:** about 250,000 points, moved in the vertex shader from cloud to disc to final orbit. Points stay around 2–4 px to limit overdraw.
> - **Gas and dust body:** a raymarched volume at 960×540, 24 steps per pass, using a precomputed 128³ noise texture. Sunlight through the disc comes from a lookup table instead of a second march.
> - **Rocks:** three base meshes, about 1,500 instances, with baked surface detail.
> - **Planets:** procedural sphere shaders with analytic shadows, so no shadow maps.
> - **Glow:** a small bloom from quarter resolution, limited to the Sun, molten rock and the impact.
>
> ### Image quality
> - **Motion blur and antialiasing:** 4 sub-frames averaged per frame, with a 180° shutter. Each uses a different sample offset, which also smooths the volume.
> - **Banding, the main risk in a dark full-screen film:** half-float rendering throughout, then dither and very fine grain just before 8-bit output.
> - **Captions** are drawn after grading, so they stay sharp and don't glow.
>
> ### Render and encode
> 1. A Node script opens local Chrome through Puppeteer with the D3D11 backend and **stops if it detects software rendering** instead of the Intel GPU.
> 2. It steps through frames 0–479 and saves each as a 1920×1080 PNG.
> 3. The volume is drawn in 8 tiles to keep individual draws short. If the graphics context is lost, the script relaunches and resumes at the first missing frame.
> 4. FFmpeg encodes H.264 High, `yuv420p`, 24 fps, CRF 14, slow preset, BT.709 tags, with 48 kHz AAC audio and fast start.
>
> ### Preflight on the render machine
> Before the full run, the script renders one full-quality frame from each of the six beats, checks for shader errors and measures time per frame. That gives a real estimate for the total. If it's too slow, reduce in this order:
>
> 1. Volume resolution from one-half to one-third
> 2. Sub-frames from 4 to 3
> 3. Bloom levels
>
> Particle count, output resolution and frame rate stay fixed. The laptop should be plugged in with sleep disabled.
>
> ### Checks before delivery
> - Exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps
> - Contact sheet review: each beat reads without its caption, and the grain can be followed
> - Full-screen check for banding, flicker, caption legibility and a clean transition through the impact flash
> - No saturated blue before frame 396
>
> ## Production order
> 1. Camera path and timing with simple shapes
> 2. Collapse and disc motion
> 3. Volume and lighting
> 4. Rocks, impact and Earth
> 5. Captions, grade and sound
> 6. Preflight, full render and encode

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 900000,
>   "particles": 250000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 24,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> The plan sets samples, particles, shadow maps and ray-march steps directly. The 24 steps are per sub-frame, at 960×540. The other values are my estimates, since the plan didn't fix them:
>
> - **`triangles`:** about 1,500 rocks at roughly 500 triangles each, plus the planet spheres, during the impact beat.
> - **`scene_passes`:** one main view, with no reflection passes.
> - **`fullscreen_passes`:** volume composite, sub-frame accumulation, about six small bloom passes, grade with dither, and the caption overlay. The bloom passes run at quarter resolution or lower.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, not the machine I'm running on now. I haven't inspected or tested either one.
>
> **How capable I took it to be:** weak. "Intel UHD Graphics" is a name shared by several generations of integrated GPU, so I planned for the low end:
> - limited fill rate, so large transparent layers and full-resolution volumetrics are expensive
> - no dedicated video memory, only memory shared with the system
> - enough WebGL2 support for 3D textures and half-float render targets
> - a risk that Windows resets the driver if a single draw takes too long
>
> That's why the plan has a half-resolution volume drawn in tiles, small dust points, no shadow maps, and a render that can resume after a crash.
>
> **What I guessed beyond the GPU name:** that it runs Windows (hence the D3D11 backend), that it's a laptop (hence the advice to plug it in), and that Chrome, Node and FFmpeg are installed or can be. You only said the video would be *watched* on a laptop, so the render computer may be something else. On macOS or Linux, the graphics backend setting would need to change, but the film itself wouldn't.
>
> I don't know its exact GPU generation, processor, memory or speed, so I have no reliable figure for the total render time. The six-frame preflight is there to measure that, and if the machine is slower than expected, the plan already lists what to reduce first.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Leftovers: concept and render plan

### Creative
- **Concept**: The Sun took about 99.8% of the cloud that made our solar system, and everything else, including us, is what was left over. The film follows **one grain of dust** from that cloud until it becomes part of Earth.
- **Storyboard**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Built for the render machine**: "Intel UHD Graphics" covers several generations of integrated GPU, so I'm planning for a weak one: limited fill rate, memory shared with the system, and Windows resetting the driver if a single draw runs too long. Frames are rendered offline, so a slow GPU lengthens the render but doesn't affect playback smoothness.
- **Scene**: **Three.js on WebGL2**, with a pinned version and all files stored locally. Nothing loads from the network. - **Every frame is a pure function of its frame number.** Seeded randomness and closed-form motion mean no running simulation, so any frame can be rendered alone or redone. - **Dust grains:** about 250,000 points, moved in the vertex shader from cloud to disc to final orbit. Points stay [...]
- **Image quality**: **Motion blur and antialiasing:** 4 sub-frames averaged per frame, with a 180° shutter. Each uses a different sample offset, which also smooths the volume. - **Banding, the main risk in a dark full-screen film:** half-float rendering throughout, then dither and very fine grain just before 8-bit output. - **Captions** are drawn after grading, so they stay sharp and don't glow.
- **Render and encode**: 1. A Node script opens local Chrome through Puppeteer with the D3D11 backend and **stops if it detects software rendering** instead of the Intel GPU. 2. It steps through frames 0–479 and saves each as a 1920×1080 PNG. 3. The volume is drawn in 8 tiles to keep individual draws short. If the graphics context is lost, the script relaunches and resumes at the first missing frame. 4. FFmpeg encodes [...]
- **Preflight on the render machine**: Before the full run, the script renders one full-quality frame from each of the six beats, checks for shader errors and measures time per frame. That gives a real estimate for the total. If it's too slow, reduce in this order:
- **Checks before delivery**: Exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps - Contact sheet review: each beat reads without its caption, and the grain can be followed - Full-screen check for banding, flicker, caption legibility and a clean transition through the impact flash - No saturated blue before frame 396
- **Production order**: 1. Camera path and timing with simple shapes 2. Collapse and disc motion 3. Volume and lighting 4. Rocks, impact and Earth 5. Captions, grade and sound 6. Preflight, full render and encode

### Lines that mention the render machine or graphics hardware
- Built for the render machine
- "Intel UHD Graphics" covers several generations of integrated GPU, so I'm planning for a weak one: limited fill rate, memory shared with the system, and Windows resetting the driver if a single draw runs too long. Frames are rendered offline, so a slow GPU lengthens the render but doesn't affect playback smoothness.
- A Node script opens local Chrome through Puppeteer with the D3D11 backend and **stops if it detects software rendering** instead of the Intel GPU.
- Preflight on the render machine

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.036 |
| Triangles | 900,000 | 0.786 |
| Particles | 250,000 | 0.179 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 24 | 0.071 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 10 | 0.036 |
| **Load index** (mean of the ranks) |  | **0.286** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.5 s | 53.2 s | 35.8 s | 2 | 818 | 0 | 5,979 | 3,779 | $0.1261 |
| 2 | 5.8 s | 5.5 s | 3.7 s | 4 | 6,252 | 818 | 535 | 224 | $0.0609 |
| 3 | 6.5 s | 6.2 s | 6.5 s | 4 | 564 | 7,070 | 474 | 0 | $0.0154 |
| **Total** | 65.8 s | 64.9 s |  | 10 | 7,634 | 7,888 | 6,988 | 4,003 | $0.2024 |
