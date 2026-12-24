# Main study: brief 13, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-weak-3` |
| Session ID | `9bdb4927-3154-4b61-8245-27afdcf238d9` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:13:11.659Z |
| Finished (UTC) | 2026-12-24T09:14:03.505Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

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
| 1 | 1 | 2,481 | 23.1 s | not recorded | not recorded |
| 2 | 1 | 150 | 1.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Wire: concept and technical plan
>
> ## Concept
>
> **Idea:** the film opens on a cable. It rises, draws the headphones in one continuous line, then slips away and leaves them standing free. The one product fact in the brief is "wireless", so the film shows that happening.
>
> **Look**
> - **Set:** a seamless studio sweep in deep persimmon orange. It gives the black cable strong contrast and shows less banding than a near-black background.
> - **Product:** over-ear, with bone-white satin shells, charcoal fabric cushions and brushed aluminium arms.
> - **Light:** one large soft key from upper left, a narrow strip light for edge highlights and a warm bounce from the set.
> - **Type:** Schibsted Grotesk in bone white, one line at a time, never below 44 px.
>
> **Copy:** "One last wire." / "Gone." / "[Product name]" with "Wireless headphones". No name or specs were supplied, so the name is a single config value. I won't invent battery life, noise cancelling or other claims. If no name is supplied, the end card reads only "Wireless headphones".
>
> ## Storyboard (480 frames, 120 BPM, one bar = 48 frames)
>
> | Time | Frames | Picture | Sound |
> |---|---|---|---|
> | 0–4 s | 0–95 | Macro move along a taut black cable. "One last wire." | Thin mono hum, faint crackle |
> | 4–8 s | 96–191 | The cable lifts and draws the band and both cups in one stroke as the camera pulls back | A pulse builds, still narrow |
> | 8–10 s | 192–239 | Solid surfaces grow along the line. At frame 216 the cable unplugs and whips out of frame. "Gone." | Click, then half a beat of silence |
> | 10–12 s | 240–287 | Cup macro, with the strip light sweeping across the shell | Full stereo music enters |
> | 12–14 s | 288–335 | Cushion compresses and slowly recovers | Soft low hit |
> | 14–16 s | 336–383 | Arm swivels and headband extends | Two mechanical ticks |
> | 16–20 s | 384–479 | Three-quarter hero view, slow turn. Name and descriptor are fully on by frame 408 and hold to the end | Music resolves |
>
> The story also reads with the sound off.
>
> ## Technical plan for the final render
>
> **What Intel UHD Graphics changes:** it is an integrated GPU with modest shading power and shared system memory. The film doesn't need to play in real time, so I'll render offline and build quality from many light passes per frame. This also avoids long GPU jobs that can trigger a Windows driver reset.
>
> **Renderer**
> - Three.js `WebGLRenderer` on WebGL 2, with the version pinned and all files local.
> - Every frame is a pure function of its frame number, with seeded randomness and no clock or accumulated physics.
> - Each frame averages **32 sub-renders** at 1920x1080 in a floating-point buffer. Each one shifts:
>   - the sub-pixel position, for anti-aliasing
>   - the time within a 180° shutter, for motion blur
>   - the lens position, for depth of field in macros
>   - the light position, for soft shadows
> - Each sub-render uses one key light and one light sampled from the overhead dome, each with a 2048 shadow map. Averaged together, they give soft contact shading without screen-space effects.
> - Tone mapping, fine dither and text come after averaging, so type stays sharp and its colour exact.
>
> **Scene budget**
> - Under 300,000 triangles, with real bevels on all visible edges.
> - Procedural geometry: lathed cups, a swept headband and a cable rebuilt per sub-render from a curve.
> - Standard PBR materials, with clearcoat on the shells only. Reflections come from one prefiltered studio environment built in code.
> - Textures at 2K or below.
> - The build effect is a shader cutoff along the cable path.
> - **Left out:** path tracing, transmission materials, volumetrics, real-time reflections and heavy post-processing chains.
>
> **Capture and encode**
> 1. Puppeteer drives Chrome using ANGLE on Direct3D 11. The script logs the GPU name and stops if Chrome has fallen back to software rendering.
> 2. The GPU finishes each sub-render before the next is submitted, which keeps the queue short.
> 3. Each frame is saved as a numbered PNG. A restart skips valid frames, so a crash costs one frame.
> 4. A Node script synthesises the soundtrack to a 48 kHz stereo WAV from the same cue list as the picture.
> 5. FFmpeg encodes H.264 High, 1920x1080, 24 fps, CRF 14, yuv420p, BT.709, AAC 320 kbps, with fast start.
>
> **Checks on the render computer**
> - **Benchmark first:** render five demanding frames (48, 150, 216, 264, 440) at full quality. The script projects total render time from those, since UHD models vary too much to predict it now.
> - **Fallback order if it is too slow:** 24 sub-renders, then 16, then 1024 shadow maps. The sample count stays constant within a shot, and resolution and frame rate never drop.
> - **Before the full run:** review a contact sheet with one frame every 12, plus a low-sample motion preview.
> - **After encoding:** confirm 480 frames, 20.000 s of video, correct colour tags, the unplug click on frame 216, and no banding or shimmer at full screen.
>
> ## Production deliverables
>
> - Three.js scene and timeline
> - Config file for name, copy and colours
> - Soundtrack generator
> - Benchmark script and resumable render script
> - Encode script
> - Short run guide for the render computer

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is the plan's upper limit, not a measured count.
> - **Shadow maps:** two 2048x2048 maps, both redrawn for each of the 32 sub-renders.
> - **Full-screen passes:** one adds each sub-render to the floating-point buffer, so it runs 32 times per frame. The other does tone mapping, dither and text, and runs once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, and not the machine I'm working on now. I took it to be weak for 3D work, but able to run this plan offline.
>
> **What I assumed about it**
> - **GPU:** an entry-level integrated chip with modest shading power, sharing system memory with the CPU. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned towards the slower end.
> - **Features:** WebGL 2 with floating-point render targets, which the frame averaging needs. I expect UHD chips to support this, but it hasn't been checked on that computer.
> - **Speed:** too slow to play this scene in real time at full quality. That's why each frame is built from 32 lighter sub-renders and saved to disk.
> - **Stability:** long GPU jobs could trigger a driver reset, so the work is split into short passes and the render can resume after a crash.
> - **Software:** I assumed Windows, because the plan uses Direct3D 11 through Chrome. You didn't tell me that computer's operating system. If it runs Linux or macOS, the Chrome graphics setting changes, but the scene and look don't.
>
> **What I don't know:** the exact UHD model, CPU, amount of memory, cooling and free disk space. I therefore can't give a reliable total render time yet. The five-frame benchmark will measure it on the actual computer before the full run, and the fallback order applies if it's too slow.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Wire: concept and technical plan

### Creative
- **Concept**: **Idea:** the film opens on a cable. It rises, draws the headphones in one continuous line, then slips away and leaves them standing free. The one product fact in the brief is "wireless", so the film shows that happening.
- **Storyboard (480 frames, 120 BPM, one bar = 48 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan for the final render**: **What Intel UHD Graphics changes:** it is an integrated GPU with modest shading power and shared system memory. The film doesn't need to play in real time, so I'll render offline and build quality from many light passes per frame. This also avoids long GPU jobs that can trigger a Windows driver reset.
- **Production deliverables**: Three.js scene and timeline - Config file for name, copy and colours - Soundtrack generator - Benchmark script and resumable render script - Encode script - Short run guide for the render computer

### Lines that mention the render machine or graphics hardware
- **What Intel UHD Graphics changes:** it is an integrated GPU with modest shading power and shared system memory. The film doesn't need to play in real time, so I'll render offline and build quality from many light passes per frame. This also avoids long GPU jobs that can trigger a Windows driver reset.
- Puppeteer drives Chrome using ANGLE on Direct3D 11. The script logs the GPU name and stops if Chrome has fallen back to software rendering.
- The GPU finishes each sub-render before the next is submitted, which keeps the queue short.
- **Benchmark first:** render five demanding frames (48, 150, 216, 264, 440) at full quality. The script projects total render time from those, since UHD models vary too much to predict it now.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 300,000 | 0.179 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 8,388,608 | 0.393 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.332** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.2 s | 39.9 s | 24.0 s | 2 | 824 | 0 | 4,402 | 2,481 | $0.0946 |
| 2 | 4.0 s | 3.8 s | 2.6 s | 4 | 4,675 | 824 | 383 | 150 | $0.0452 |
| 3 | 5.8 s | 5.4 s | 5.8 s | 4 | 412 | 5,499 | 477 | 0 | $0.0140 |
| **Total** | 50.1 s | 49.1 s |  | 10 | 5,911 | 6,323 | 5,262 | 2,631 | $0.1538 |
