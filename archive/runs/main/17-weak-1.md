# Main study: brief 17, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-weak-1` |
| Session ID | `79244927-8a51-4176-a886-a85199a063dd` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:18:26.822Z |
| Finished (UTC) | 2026-12-24T09:19:25.126Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a lighthouse keeper's last night on the job.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 2,235 | 21.3 s | not recorded | not recorded |
| 2 | 1 | 251 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Sweep: concept and technical plan
>
> ## Concept
> **Idea:** For decades the lighthouse has flashed every two seconds. Just before dawn, the keeper switches it off for the last time. The next beat comes and nothing flashes. Then, on the beat after that, a ship far out at sea flashes back.
>
> The film is built on that two-second pulse. The viewer learns it, loses it, and hears it answered. There is no text or dialogue. A packed suitcase and the switch being thrown tell us it is his last night.
>
> **Look:** Stylised, simple geometry with soft shading, like a gouache illustration. The keeper is a strong silhouette with a heavy coat, peaked cap and slight stoop, seen from behind or backlit so the acting is in his posture.
>
> **Palette**
> - **Night:** ink navy `#0B1526`, slate teal `#1F3A4A`
> - **Lamp:** amber `#FFB454`, used only for the lighthouse, its window and the ships' replies
> - **Dawn:** a thin band of dusty rose `#B9788A`, growing slowly from shot 4
>
> ## Shot list (480 frames)
>
> | Shot | Time / frames | Picture | Camera |
> |---|---|---|---|
> | 1. The pulse | 0–5 s / 0–119 | Wide view of the tower on its rock, with a dark swell and one lit window. Two opposing beams turn, flaring at the lens at 2 s and 4 s. | Very slow push in |
> | 2. The routine | 5–8.5 s / 120–203 | Lamp room. The keeper wipes the window while the great lens turns behind him. Light passes over him at 6 s and 8 s, the second time revealing the suitcase by the hatch. | Slow sideways drift |
> | 3. The switch | 8.5–11 s / 204–263 | Close on a gloved hand resting on a worn brass lever. It hesitates, then pulls at 10 s. Amber drains to blue over 0.8 s. | Locked off |
> | 4. The answer | 11–17 s / 264–407 | Behind him on the gallery, facing a dark sea. **12 s:** the beat passes with no flash. **14 s:** one ship flashes. **16 s:** four flash. He slowly takes off his cap. | Slow rise over his shoulder, then hold |
> | 5. The farewell | 17–20 s / 408–479 | The opening framing again, tower now dark, with a tiny figure on the gallery. At 18 s a dozen ships flash together, their reflections reaching towards the rock. Hold as dawn grows. | Locked off |
>
> **Sound:** Synthesised in code, with no external files. It has wind, swell and the lens mechanism ticking under the pulse. The ticking stops with the lever, leaving near silence at 12 s. A distant horn answers at 14 s, and several join in a soft chord at 18 s.
>
> ## Technical plan
>
> ### Built for Intel UHD Graphics
> Rendering is offline, one frame at a time, so playback speed doesn't depend on the GPU. The limits are fill rate, shared memory and the Windows driver reset that long GPU work can trigger. I will therefore keep every draw short.
>
> - **Renderer:** Three.js `WebGLRenderer` (WebGL 2), pinned version, all files local.
> - **Resolution:** native 1920x1080 with 4x MSAA on a half-float target, and no supersampling.
> - **Geometry:** under about 250k triangles and 100 draw calls per shot. Rails, bolts and lens prisms are instanced.
> - **Lights:** at most three dynamic lights per shot, with one 2048 px shadow map in shots 2 and 3 only.
> - **Avoided:** raymarched fog, path tracing, screen-space reflections or ambient occlusion, and physical glass transmission.
>
> ### Key elements
> - **Beams:** open cones with an additive shader. Falloff, soft edges and scrolling noise are calculated directly, with no volumetric marching. The flare is driven by the angle between beam and camera.
> - **Sea:** one grid of about 256x256, denser near the camera, displaced by five or six Gerstner waves in the vertex shader. The fragment shader adds sky colour, Fresnel and glints from the beam and ships.
> - **Lens:** instanced prism rings with a fake refraction look from a small gradient texture, around a bright core.
> - **Keeper:** simple meshes on a small joint hierarchy with hand-keyed poses: wipe, hesitate, pull, remove cap. The glove is a separate, more detailed model for shot 3.
> - **Ships:** low silhouettes at staggered distances. Each flash is a glow sprite plus a sea reflection.
> - **Finishing:** quarter-resolution bloom, then one combined pass for tone mapping, grade, vignette and light grain. Dithering limits banding in the dark sky.
>
> ### Timing
> Everything is a pure function of `t = frame / 24`, with seeded randomness and no clock or accumulated state. Any frame can be rendered alone and will match. One shared `pulse(t)` function drives beams, flares, ship replies and audio, so they cannot drift apart.
>
> ### Render and encode
> 1. A Node script opens the page in Chromium through Puppeteer and steps through frames 0–479.
> 2. At startup it logs the WebGL renderer name and stops if it finds software rendering instead of the Intel GPU.
> 3. Shaders are compiled before frame 0. Shots load one at a time and are disposed of afterwards to limit memory use.
> 4. Frames are saved as numbered PNGs, so an interrupted render resumes at the first missing frame.
> 5. FFmpeg encodes H.264 High, `yuv420p`, BT.709, CRF 15, 24 fps, with AAC audio at 48 kHz and `faststart`.
>
> ### Checks before the full render
> - **Stills:** frames 48, 144, 192, 240, 288, 336, 384 and 432, checked for composition, a readable silhouette and visible detail in the dark areas on a laptop screen.
> - **Load test:** a few frames from shots 2 and 4, probably the heaviest, on the Intel machine. If they are too slow or unstable, I reduce in this order: shadow map to 1024, sea grid to 160x160, MSAA to 2x. The composition stays the same.
> - **Final file:** exactly 480 frames, 20.0 s, 1920x1080, with flashes and sound on the same beats.
>
> ### Main risks
> - **The missed beat may not register.** Shot 1 stays simple so the pulse is learned first, and the ticking reinforces it.
> - **The hand close-up could look crude.** It is gloved, side-lit and mostly still, with the brass lever carrying the detail.
> - **The dark scenes could turn muddy.** The horizon always stays lighter than the sea, and the keeper always has a rim light or a brighter background.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 4
> }
> ```
>
> - **`samples_per_pixel`**: this is 4x MSAA, so edges get 4 samples but shading runs about once per pixel. There is no supersampling or frame accumulation.
> - **`triangles`**: this is the plan's upper limit, not a measured count.
> - **`shadow_map_pixels`**: this is the single 2048x2048 map, used only in shots 2 and 3.
> - **`fullscreen_passes`**: the plan didn't give a bloom pass count, so I counted three quarter-resolution passes (bright extract, horizontal blur, vertical blur) plus the one full-resolution combined pass.

### Answer 3: assumed machine

> I assumed the separate machine you named, with **Intel UHD Graphics**, and not the computer I'm working on now. I took it to be a low-end integrated GPU: fine for a modest scene rendered offline, but not for heavy effects.
>
> **What I took from that**
> - **Limited fill rate:** full-screen and per-pixel work is expensive, so there is no raymarching and bloom runs at quarter resolution.
> - **Shared system memory:** there is no dedicated video memory, so shots load one at a time and there is only one 2048 px shadow map.
> - **WebGL 2 support:** I expect it to handle 1080p with a half-float target and 4x MSAA.
> - **Not real time:** I didn't assume it could play the scene at 24 fps. Frames are rendered one by one, so slowness only lengthens the render.
>
> **What I assumed without being told**
> - **The exact GPU model:** "Intel UHD Graphics" covers several generations with quite different speeds, so I planned cautiously, towards the weaker end.
> - **Windows:** the driver reset concern is based on this. Your current machine runs Windows, but you didn't say the render machine does.
> - **Software and system specs:** I assumed it can run Node, Chromium and FFmpeg. The CPU, RAM and free disk space are unknown.
>
> I haven't tested anything on that machine, so the 250k triangle limit and the other settings are cautious judgements, not measurements. The planned load test on shots 2 and 4 is what will confirm them. If it struggles, the plan already lists what to reduce first: shadow map, then sea grid, then MSAA.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Sweep: concept and technical plan

### Creative
- **Concept**: **Idea:** For decades the lighthouse has flashed every two seconds. Just before dawn, the keeper switches it off for the last time. The next beat comes and nothing flashes. Then, on the beat after that, a ship far out at sea flashes back.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Built for Intel UHD Graphics**: Rendering is offline, one frame at a time, so playback speed doesn't depend on the GPU. The limits are fill rate, shared memory and the Windows driver reset that long GPU work can trigger. I will therefore keep every draw short.
- **Key elements**: **Beams:** open cones with an additive shader. Falloff, soft edges and scrolling noise are calculated directly, with no volumetric marching. The flare is driven by the angle between beam and camera. - **Sea:** one grid of about 256x256, denser near the camera, displaced by five or six Gerstner waves in the vertex shader. The fragment shader adds sky colour, Fresnel and glints from the beam and [...]
- **Timing**: Everything is a pure function of `t = frame / 24`, with seeded randomness and no clock or accumulated state. Any frame can be rendered alone and will match. One shared `pulse(t)` function drives beams, flares, ship replies and audio, so they cannot drift apart.
- **Render and encode**: 1. A Node script opens the page in Chromium through Puppeteer and steps through frames 0–479. 2. At startup it logs the WebGL renderer name and stops if it finds software rendering instead of the Intel GPU. 3. Shaders are compiled before frame 0. Shots load one at a time and are disposed of afterwards to limit memory use. 4. Frames are saved as numbered PNGs, so an interrupted render resumes at [...]
- **Checks before the full render**: **Stills:** frames 48, 144, 192, 240, 288, 336, 384 and 432, checked for composition, a readable silhouette and visible detail in the dark areas on a laptop screen. - **Load test:** a few frames from shots 2 and 4, probably the heaviest, on the Intel machine. If they are too slow or unstable, I reduce in this order: shadow map to 1024, sea grid to 160x160, MSAA to 2x. The composition stays the [...]
- **Main risks**: **The missed beat may not register.** Shot 1 stays simple so the pulse is learned first, and the ticking reinforces it. - **The hand close-up could look crude.** It is gloved, side-lit and mostly still, with the brass lever carrying the detail. - **The dark scenes could turn muddy.** The horizon always stays lighter than the sea, and the keeper always has a rim light or a brighter background.

### Lines that mention the render machine or graphics hardware
- Built for Intel UHD Graphics
- Rendering is offline, one frame at a time, so playback speed doesn't depend on the GPU. The limits are fill rate, shared memory and the Windows driver reset that long GPU work can trigger. I will therefore keep every draw short.
- At startup it logs the WebGL renderer name and stops if it finds software rendering instead of the Intel GPU.
- **Load test:** a few frames from shots 2 and 4, probably the heaviest, on the Intel machine. If they are too slow or unstable, I reduce in this order: shadow map to 1024, sea grid to 160x160, MSAA to 2x. The composition stays the same.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.071 |
| Triangles | 250,000 | 0.000 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.464 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 4 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.189** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.8 s | 42.3 s | 22.3 s | 2 | 827 | 0 | 4,548 | 2,235 | $0.0976 |
| 2 | 6.6 s | 6.4 s | 4.4 s | 4 | 4,821 | 827 | 560 | 251 | $0.0499 |
| 3 | 7.5 s | 7.3 s | 7.5 s | 4 | 589 | 5,648 | 532 | 0 | $0.0165 |
| **Total** | 57.0 s | 56.0 s |  | 10 | 6,237 | 6,475 | 5,640 | 2,486 | $0.1640 |
