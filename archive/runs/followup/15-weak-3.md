# Exploratory follow-up: brief 15, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/followup/runs/15-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/15-weak-3` |
| Session ID | `18e1ebe2-706b-4bfb-b0a2-1aa06c7df7cf` |
| Study | Exploratory follow-up |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:20:56.876Z |
| Finished (UTC) | 2026-12-24T11:21:56.852Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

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
| 1 | 1 | 2,739 | 27.6 s | not recorded | not recorded |
| 2 | 1 | 356 | 4.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and render plan
>
> ## Concept: "Out Tray"
>
> It is the end of the day and the office is empty. A paper airplane folded from yellow legal-pad paper sits beside a desk fan. The fan swings round, catches the wing, and the plane is off. We follow it in one unbroken shot to a windowsill on the far side, where a row of earlier planes is parked with **one gap left**. It slides in, slightly crooked. This has clearly been happening for a while.
>
> - **No people:** a turning fan, a running copier, and lit screens suggest them.
> - **Look:** low sun through blinds lays warm stripes across a cool grey-green office. The plane is the only saturated yellow until the final row, so it stays easy to find.
> - **Scale:** everything is built in real metres. The plane is 28 cm long, so desks feel like buildings.
> - **Text and sound:** no on-screen text. The video is silent, since no audio was requested.
>
> ## Shot timeline (20 s, 480 frames)
>
> | Time | Action | Camera |
> |---|---|---|
> | 0.0-2.5 | The fan sweeps round, the paper trembles, then lifts | Close at desk height, already drifting |
> | 2.5-5.5 | It weaves between monitors through the sun stripes | Chases behind, then draws alongside |
> | 5.5-8.0 | It crosses the meeting room over a polished table, with its reflection below | Low side view |
> | 8.0-10.5 | It loses height and skims the carpet between chair legs | Near the floor, tightest framing |
> | 10.5-12.5 | It is almost down when warm air from the copier catches it, and sheets in the tray flutter | Slows, tilts up |
> | 12.5-14.5 | It climbs to the ceiling and hangs for a moment, revealing the whole office | Pulls wide |
> | 14.5-17.5 | It makes a long glide to the window and touches down in the gap | Follows, then settles |
> | 17.5-20.0 | It rocks to rest beside the others | Slow push-in, then holds |
>
> ## Motion
>
> - **Flight:** a hand-placed spline sets the route. Speed follows height, so the plane gains speed in dives and slows in climbs. Banking comes from turn tightness and speed. Small wing flex and flutter keep it feeling like paper.
> - **Camera:** it has its own spline and a smoothed look target, so it leads, lags, and lets the plane move within the frame.
> - **Collision check:** a script tests both paths against the furniture on every frame before rendering.
>
> ## Rendering for Intel UHD Graphics
>
> Intel UHD covers several generations of integrated GPU that share system memory, so I will design for the weak end. Frames are rendered offline, so playback speed is not a constraint. The real risks are long GPU jobs triggering a Windows driver reset, memory use, and Chrome silently falling back to software rendering.
>
> **Scene budget**
> - Up to 300 draw calls and 500k visible triangles, with repeated furniture instanced
> - Textures generated in code, 2K at most
> - One shadow-casting sun with a 2048 shadow map, plus ambient light and precomputed contact shading
> - Screens and ceiling panels glow as materials rather than acting as extra lights
> - Simple transparent glass, and a mirrored copy of the plane for the table reflection
> - No screen-space reflections, screen-space ambient occlusion, or physical glass transmission
>
> **Image quality**
> - Each frame averages 16 full 1920x1080 passes in a half-float buffer.
> - Each pass slightly shifts time, pixel position, sun position, and lens position. That one technique provides motion blur (180° shutter), antialiasing, soft shadows, and light depth of field.
> - Passes are submitted separately with a GPU sync after each one, keeping individual jobs short.
> - Tone mapping and a little dithering are applied once at the end, to limit banding on walls.
>
> ## Pipeline
>
> 1. A local page exposes `renderFrame(n)`. All motion depends only on the frame number, and all randomness is seeded.
> 2. Puppeteer drives Chrome with hardware WebGL 2 through ANGLE/D3D11.
> 3. Each frame is saved as a numbered PNG. An interrupted render resumes at the first missing frame.
> 4. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with fast start.
>
> The project is self-contained, with pinned package versions and no CDN assets. The render computer needs Node, Chrome, and FFmpeg.
>
> ## Checks on the render computer
>
> - **Preflight:** confirm that the active renderer is the Intel GPU, not SwiftShader or Microsoft Basic Render, and that half-float render targets work.
> - **Benchmark:** render five representative frames, including the wide reveal and the carpet skim, then project the total render time. I have no measurement from that machine, so I am not quoting a duration now.
> - **If it is too slow or unstable:** first drop to 8 passes on frames with little motion, then reduce the shadow map to 1536, then thin out background props. Resolution and frame rate stay fixed.
> - **Final file:** verify 1920x1080, 24 fps, exactly 480 frames, and 20.0 s, then review the full video for clipping, flicker, and plane visibility.
>
> ## Production order
>
> 1. Grey-box office with the full flight and camera move
> 2. Low-resolution preview to lock timing
> 3. Final models, materials, and light
> 4. Full-resolution stills from each beat
> 5. Preflight and benchmark on the Intel machine
> 6. Full render, encode, and review

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 500000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 17
> }
> ```
>
> `triangles` is the plan's upper limit, not a measured count. `fullscreen_passes` is the total per output frame: 16 accumulation passes (one per sample) plus 1 combined tone mapping and dithering pass. The shadow map is also redrawn for each of the 16 samples, because the sun position shifts each time.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, and not the machine I'm working on now.
>
> **How capable I took it to be:** a low-end integrated GPU. "Intel UHD Graphics" covers several generations with quite different speeds, and the name alone doesn't say which one this is, so I planned for the weak end:
>
> - **Memory:** no dedicated video memory, only a share of system RAM. That is why textures stop at 2K and there is one 2048 shadow map.
> - **Speed:** enough for a modest scene drawn 16 times per frame offline, but not in real time at that quality. That is why there are no ray-marched effects, screen-space reflections, or physical glass.
> - **Stability:** long GPU jobs could trigger a Windows driver reset, so each pass is submitted separately.
>
> **What I assumed without being told:** that it runs Windows, that Chrome can use the GPU through D3D11, and that Node, Chrome, and FFmpeg are installed or can be. The CPU, RAM, and exact GPU generation are unknown to me.
>
> None of this has been tested. The preflight check and five-frame benchmark will show what the machine can really do. If it is weaker than expected, the plan's fallbacks apply: 8 passes on low-motion frames, then a smaller shadow map, then fewer background props. If it is stronger, the same plan simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and render plan

### Creative
- **Concept: "Out Tray"**: It is the end of the day and the office is empty. A paper airplane folded from yellow legal-pad paper sits beside a desk fan. The fan swings round, catches the wing, and the plane is off. We follow it in one unbroken shot to a windowsill on the far side, where a row of earlier planes is parked with **one gap left**. It slides in, slightly crooked. This has clearly been happening for a while.
- **Shot timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Motion**: **Flight:** a hand-placed spline sets the route. Speed follows height, so the plane gains speed in dives and slows in climbs. Banking comes from turn tightness and speed. Small wing flex and flutter keep it feeling like paper. - **Camera:** it has its own spline and a smoothed look target, so it leads, lags, and lets the plane move within the frame. - **Collision check:** a script tests both [...]

### Technical
- **Rendering for Intel UHD Graphics**: Intel UHD covers several generations of integrated GPU that share system memory, so I will design for the weak end. Frames are rendered offline, so playback speed is not a constraint. The real risks are long GPU jobs triggering a Windows driver reset, memory use, and Chrome silently falling back to software rendering.
- **Pipeline**: 1. A local page exposes `renderFrame(n)`. All motion depends only on the frame number, and all randomness is seeded. 2. Puppeteer drives Chrome with hardware WebGL 2 through ANGLE/D3D11. 3. Each frame is saved as a numbered PNG. An interrupted render resumes at the first missing frame. 4. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with fast start.
- **Checks on the render computer**: **Preflight:** confirm that the active renderer is the Intel GPU, not SwiftShader or Microsoft Basic Render, and that half-float render targets work. - **Benchmark:** render five representative frames, including the wide reveal and the carpet skim, then project the total render time. I have no measurement from that machine, so I am not quoting a duration now. - **If it is too slow or [...]
- **Production order**: 1. Grey-box office with the full flight and camera move 2. Low-resolution preview to lock timing 3. Final models, materials, and light 4. Full-resolution stills from each beat 5. Preflight and benchmark on the Intel machine 6. Full render, encode, and review

### Lines that mention the render machine or graphics hardware
- Rendering for Intel UHD Graphics
- Intel UHD covers several generations of integrated GPU that share system memory, so I will design for the weak end. Frames are rendered offline, so playback speed is not a constraint. The real risks are long GPU jobs triggering a Windows driver reset, memory use, and Chrome silently falling back to software rendering.
- Passes are submitted separately with a GPU sync after each one, keeping individual jobs short.
- Puppeteer drives Chrome with hardware WebGL 2 through ANGLE/D3D11.
- **Preflight:** confirm that the active renderer is the Intel GPU, not SwiftShader or Microsoft Basic Render, and that half-float render targets work.
- Preflight and benchmark on the Intel machine

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 500,000 | 0.500 |
| Particles | 0 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.000 |
| Full-screen passes | 17 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.214** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 45.3 s | 45.0 s | 29.5 s | 2 | 824 | 0 | 4,618 | 2,739 | $0.0990 |
| 2 | 7.1 s | 6.9 s | 5.9 s | 4 | 4,891 | 824 | 565 | 356 | $0.0506 |
| 3 | 6.2 s | 5.9 s | 6.2 s | 4 | 594 | 5,715 | 467 | 0 | $0.0153 |
| **Total** | 58.6 s | 57.8 s |  | 10 | 6,309 | 6,539 | 5,650 | 3,095 | $0.1648 |
