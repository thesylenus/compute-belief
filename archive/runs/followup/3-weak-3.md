# Exploratory follow-up: brief 3, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/followup/runs/3-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/3-weak-3` |
| Session ID | `16c91c32-07e2-49e9-9e71-b8722a1a9344` |
| Study | Exploratory follow-up |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:18:32.371Z |
| Finished (UTC) | 2026-12-24T11:19:48.187Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two classic cars race on Route 66; one of them is a Chevy Impala.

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
| 1 | 1 | 4,441 | 42.3 s | not recorded | not recorded |
| 2 | 1 | 180 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Dry Roof: concept and technical plan
>
> ## Concept
>
> **Around 1960, on a high-desert stretch of Route 66 in Arizona, two open-top cars race a rainstorm to the only roof for miles. It has room for one car.**
>
> | | Car 1 | Car 2 |
> |---|---|---|
> | Model | 1959 Chevrolet Impala convertible, top down | 1932 Ford roadster hot rod, no roof, exposed V8 |
> | Look | Long, low and wide, with flat "gullwing" fins and cat-eye tail lights | Short, upright and narrow, with open wheels |
> | Colour | Pale turquoise, white side flash, lots of chrome | Oxide-red primer, bare metal, cream wheels |
> | Movement | Heavy; floats, leans and squats | Twitchy; hops and slides at the rear |
>
> The silhouettes are easy to tell apart even when the cars are tiny in frame.
>
> **Look:** Clean, slightly simplified shapes with believable paint, chrome and light. Low sun hits the cars and pale yellow grass against a slate-blue storm wall. The hard edge of the cloud's shadow races up the road, so the storm is the third racer.
>
> **Text:** Only what would be on real signs: a US 66 shield, a hand-painted board, and lettering on the station.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Shot |
> |---|---|---|---|
> | 1 | 0.0–3.5 s | 0–83 | Static, low at the roadside. A US 66 shield above a board: "LAST ROOF 1 MILE / ROOM FOR ONE CAR". Two specks grow under the storm and blast past, rattling the sign. |
> | 2 | 3.5–6.5 s | 84–155 | Low tracking shot from the front. The Impala leads and the Ford pulls out beside it. Dark sky fills the background. |
> | 3 | 6.5–9.0 s | 156–215 | Looking back over the Impala's fins. The shadow edge swallows the Ford, which bursts out of it, still gaining. |
> | 4 | 9.0–12.5 s | 216–299 | High and wide. Two small cars side by side, shadow and rain closing in. The Ford takes the lead. |
> | 5 | 12.5–15.5 s | 300–371 | Low chase from behind. The station appears ahead. The Impala swings out and draws level. |
> | 6 | 15.5–20.0 s | 372–479 | Static, under the canopy looking out. The Impala slides in and stops, nose dipping. Rain hits a beat later. The Ford stops one metre short, soaked, its engine steaming. Hold for the last 1.5 seconds. |
>
> Travel direction stays the same on screen in the side views, so the lead changes are easy to follow.
>
> **Sound:** Two distinct synthesised engines (deep and smooth, raspy and uneven), wind, tyres, a thunder crack and rain on a tin roof. There is no music.
>
> ## Building the scene
>
> - **Cars:** Modelled in code from smooth cross-sections at real proportions. The Impala is about 5.36 m long with a 3.02 m wheelbase; the Ford's wheelbase is 2.69 m. Chrome trim is swept along curves. Grilles, lamps, wheels, interiors and engine are separate parts.
> - **Drivers:** Simple figures, one with a headscarf and one with a cap, with leaning and head turns.
> - **Car motion:** Position comes from an authored distance curve per car. Wheel spin is derived from distance; pitch, roll and bounce come from acceleration and road noise.
> - **Reflections:** A shader calculates sky, storm, horizon and road reflections, keeping chrome sharp without re-rendering the scene.
> - **Landscape:** A cracked two-lane road, instanced grass, fence and telegraph poles, and layered mesas. Clouds are textures generated once at startup.
> - **Storm:** The shadow edge is a moving line in the lighting shader. Rain is instanced streaks, and dust and steam are soft sprites.
>
> ## Final render on the Intel UHD machine
>
> "Intel UHD Graphics" covers several integrated chips of differing speed, all sharing system memory. The video is therefore rendered frame by frame, never recorded live. A slow GPU lengthens the render but cannot cause stutter.
>
> 1. **Setup:** Pinned Three.js version, WebGL2, all files bundled locally, Chrome driven by Puppeteer. The script prints the active GPU name and stops if Chrome has fallen back to software rendering.
> 2. **Timing:** Everything is a function of frame number, with seeded randomness. Any frame can be rendered alone and repeated.
> 3. **Resolution:** Native 1920×1080, with no upscaling.
> 4. **Motion blur and edges:** 16 sub-frames per frame over a 180° shutter, each with a tiny camera offset, averaged in a half-float buffer. This gives blur and anti-aliasing together. The road texture gets extra directional blur to prevent strobing.
> 5. **Scene limits per sub-frame:** Up to about 600,000 triangles, 200 draw calls, one 2048 px shadow map, and 300 MB of textures and buffers.
> 6. **Avoiding driver timeouts:** Sub-frames are submitted separately, with a GPU sync between them. There are no volumetric effects or very long shaders, and dust overlap is capped.
> 7. **Output:** Lossless PNG per frame. Restarting skips valid finished frames. All final frames come from this one machine so shading stays consistent.
> 8. **Encoding:** FFmpeg, H.264, CRF 14, 24 fps, yuv420p, BT.709, AAC audio, fast start. Light dithering prevents banding in the storm sky.
>
> **Benchmark first:** Render one heavy frame from each shot on that machine, then multiply by the shot lengths for a real estimate. Without that test I have no reliable render time. If it is too slow, reduce in this order: sub-frames 16 → 12 → 8, grass density, then shadow map size. Resolution and car detail stay fixed.
>
> ## Production order and checks
>
> 1. Build both cars and check stills from the front, side, rear and three-quarter views. **This is the biggest risk:** the Impala must be recognisable from its fins and tail lights alone.
> 2. Block all six shots with simple lighting and check the story, lead changes and sign readability.
> 3. Add landscape, storm, materials and effects.
> 4. Review a low-resolution preview with sound, plus full-resolution stills from each shot.
> 5. Run the benchmark, then the final render.
> 6. Verify exactly 480 frames, 20.000 seconds, 1920×1080 and 24 fps, then inspect every cut and the closing hold.
>
> Writing the scene code, render script and sound should take me roughly 5 minutes, plus time for test renders and corrections.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 20000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is shot 6, when the rain reaches the canopy.
>
> - **Particles:** The plan gave no count, so 20,000 is my working estimate for rain streaks, steam and dust together. Their triangles are included in the 600,000, which is the plan's upper limit.
> - **Full-screen passes:** The two are sub-frame accumulation and the final averaging, colour and dithering pass. Accumulation runs once per sub-frame, so each finished frame has 16 accumulation draws plus 1 final draw.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one we're working on. All I know about it is that its GPU is listed as "Intel UHD Graphics".
>
> **How capable I took it to be:** a low-end integrated GPU. That name covers several chips of differing speed, so I planned for the weaker end:
>
> - **Speed:** too slow to play this scene live at full quality, but able to render it one frame at a time.
> - **Memory:** shared with the rest of the system, hence the 300 MB limit on textures and buffers.
> - **Features:** WebGL2 with half-float render targets, which the frame averaging needs.
> - **Stability:** long GPU jobs could trigger a driver timeout, so the 16 sub-frames are submitted separately and there is no ray marching.
>
> **What I don't know:** the exact chip, processor, RAM, cooling, free disk space or operating system. I also assumed it can run Chrome, Node.js and FFmpeg. I haven't tested anything on it, so the scene limits are cautious judgements, not measurements.
>
> The benchmark of one heavy frame per shot on that machine will settle this. If it's faster than I assumed, the render simply finishes sooner. If it's too slow, the plan reduces sub-frames first, then grass density, then shadow map size, while keeping 1920×1080 and the car detail.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Dry Roof: concept and technical plan

### Creative
- **Concept**: **Around 1960, on a high-desert stretch of Route 66 in Arizona, two open-top cars race a rainstorm to the only roof for miles. It has room for one car.**
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Building the scene**: **Cars:** Modelled in code from smooth cross-sections at real proportions. The Impala is about 5.36 m long with a 3.02 m wheelbase; the Ford's wheelbase is 2.69 m. Chrome trim is swept along curves. Grilles, lamps, wheels, interiors and engine are separate parts. - **Drivers:** Simple figures, one with a headscarf and one with a cap, with leaning and head turns. - **Car motion:** Position comes [...]
- **Final render on the Intel UHD machine**: "Intel UHD Graphics" covers several integrated chips of differing speed, all sharing system memory. The video is therefore rendered frame by frame, never recorded live. A slow GPU lengthens the render but cannot cause stutter.
- **Production order and checks**: 1. Build both cars and check stills from the front, side, rear and three-quarter views. **This is the biggest risk:** the Impala must be recognisable from its fins and tail lights alone. 2. Block all six shots with simple lighting and check the story, lead changes and sign readability. 3. Add landscape, storm, materials and effects. 4. Review a low-resolution preview with sound, plus [...]

### Lines that mention the render machine or graphics hardware
- Final render on the Intel UHD machine
- "Intel UHD Graphics" covers several integrated chips of differing speed, all sharing system memory. The video is therefore rendered frame by frame, never recorded live. A slow GPU lengthens the render but cannot cause stutter.
- **Setup:** Pinned Three.js version, WebGL2, all files bundled locally, Chrome driven by Puppeteer. The script prints the active GPU name and stops if Chrome has fallen back to software rendering.
- **Avoiding driver timeouts:** Sub-frames are submitted separately, with a GPU sync between them. There are no volumetric effects or very long shaders, and dust overlap is capped.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 600,000 | 0.000 |
| Particles | 20,000 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.000 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.143** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 63.0 s | 62.6 s | 43.5 s | 2 | 835 | 0 | 6,772 | 4,441 | $0.1421 |
| 2 | 6.1 s | 5.8 s | 4.0 s | 4 | 7,045 | 835 | 457 | 180 | $0.0657 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 486 | 7,880 | 434 | 0 | $0.0142 |
| **Total** | 74.5 s | 73.6 s |  | 10 | 8,366 | 8,715 | 7,663 | 4,621 | $0.2220 |
