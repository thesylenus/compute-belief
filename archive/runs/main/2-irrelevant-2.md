# Main study: brief 2, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-irrelevant-2` |
| Session ID | `e5fff3ad-179b-4e71-a989-6b2c9e90c0f3` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:06:19.242Z |
| Finished (UTC) | 2026-12-24T10:07:11.791Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a day in the life of a worker in Istanbul, in time-lapse.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 1,721 | 17.2 s | not recorded | not recorded |
| 2 | 1 | 354 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Window: concept and technical plan
>
> ## Concept
>
> Before dawn, one window lights up on a dark Üsküdar hillside. The man inside is a construction worker who lives on the Asian side and works on the European side. We follow him across the Bosphorus, through a day on the site and home again. At night, his window goes dark among thousands of others.
>
> **Main idea:** the city streams past while he stays readable. Crowds, clouds, ferries and shadows blur, while he moves in crisp, held poses. His **yellow helmet** is the only saturated yellow in the film, so the eye always finds him.
>
> - **Time without text:** there is no clock, caption or title. Sun angle, shadow length, colour and the growing building tell the time.
> - **Season:** late September, with sunrise shortly before 07:00 and sunset shortly before 19:00.
> - **Look:** a handcrafted architectural model with matte surfaces, simplified shapes, slightly bevelled edges and realistic light. The worker has a simple face and strong silhouette.
>
> ## Shot list (480 frames, 20 s)
>
> | # | Frames | Length | Time of day | Picture | Camera |
> |---|---|---|---|---|---|
> | 1 | 0–59 | 2.5 s | 05:50 | Dark blue hillside. One window lights up; he passes behind the curtain and takes his helmet from a hook. | Slow push toward the window |
> | 2 | 60–131 | 3 s | 06:45–07:20 | Ferry stern, looking back **east**. The sun rises behind Üsküdar, passengers flicker around him, and gulls and wake streak past. | Fixed to the ferry; horizon sways gently |
> | 3 | 132–179 | 2 s | 07:45 | Karaköy. The crowd is a blur on a sloping street; he walks through it to the site gate. | Low sideways track |
> | 4 | 180–275 | 4 s | 08:00–12:30 | The main shot. Columns, rebar and slabs rise one floor as shadows sweep across. Galata Tower stands behind. | Locked, with a slight rise |
> | 5 | 276–323 | 2 s | 12:30–13:00 | Lunch on the slab edge. Close on a tulip-shaped tea glass: the tea level drops in steps and its shadow turns. | Locked close-up |
> | 6 | 324–383 | 2.5 s | 13:00–18:15 | Same framing as shot 4. Another floor rises, the light turns gold, the crane swings, and he takes off his gloves. | Matches shot 4 |
> | 7 | 384–431 | 2 s | 18:50–19:20 | Ferry home, looking back **west**. The domes and minarets of the old city stand against the sunset, and he dozes on the bench. | Mirrors shot 2 |
> | 8 | 432–479 | 2 s | 22:30 | Same hillside, now full of lit windows. The helmet returns to its hook and his window goes dark. The last 12 frames hold still. | Slow pull back, reversing shot 1 |
>
> **Transitions:** mostly hard cuts matched on the helmet's screen position. Shot 1 to 2 matches the lit window to the rising sun.
>
> **Colour:** deep blue → peach → neutral daylight → white noon → amber → violet → warm points on dark blue.
>
> ## Technical plan
>
> **Scene structure**
> - One Three.js project with a pinned version, WebGL2 and locally bundled dependencies.
> - Three reusable sets: hillside, ferry with Bosphorus, and construction site with street. Shots 1/8, 2/7 and 4/6 share sets.
> - All geometry and textures are generated in code, with no downloaded models, images or fonts.
>
> **Time control**
> - Every shot is a pure function of the frame number: `renderFrame(n)`. There is no real-time clock, and all randomness is seeded.
> - Each shot maps its frames to a time of day, which drives sun, sky, shadows, windows and construction progress.
> - Sun direction is calculated for Istanbul (41.0° N, 29.0° E), with small artistic offsets allowed for composition.
>
> **Time-lapse look**
> - Each frame averages 16 sub-frames, giving real motion blur on crowds, clouds, water and vehicles.
> - The worker's pose is held for 3 frames at a time and stays fixed across the sub-frames, so he remains sharp.
> - Clouds and sun move continuously to avoid lighting flicker.
>
> **Main elements**
> - **Worker:** jointed figure with about 20 keyed poses, including walking, carrying, tying rebar, drinking tea and dozing.
> - **Crowds, windows and buildings:** instanced meshes with seeded variation.
> - **Water:** layered wave shader with sun glitter and wake.
> - **Building:** each part has a start and finish time, so growth is exact and repeatable.
> - **Lighting:** sun with soft shadows fitted tightly to each shot, sky light, ambient occlusion and restrained bloom at dawn, dusk and night.
>
> **Full-screen laptop viewing**
> - The helmet stays at least 40 px wide in shots 2–7, except where hands or the tea glass are the subject.
> - Night scenes keep visible shadow detail for bright rooms.
> - Fine dithering prevents banding in the sky gradients.
> - Thin rebar, cables and railings have a minimum on-screen thickness to prevent shimmer.
>
> **Sound**
> - A stereo track generated in code: gulls and ferry engine, hammer strikes forming a rhythm, a tea-spoon chime at lunch, then a quiet night. The film must also work muted.
>
> ## Final render on the other computer
>
> The render computer is in room 214 on the second floor. Its hardware is unknown, so the package makes no assumptions about its graphics card.
>
> 1. **Delivery:** a self-contained project folder with locked dependencies, a bundled browser build, FFmpeg and a short README. Someone needs to copy it to that computer; the render then runs offline.
> 2. **Preflight:** one command checks WebGL2, the active graphics card, free disk space and FFmpeg. It then renders one test frame per shot and reports the measured time per frame.
> 3. **Render:** headless Chromium renders frames 0–479 in order as 1920×1080 PNGs, with pixel ratio fixed at 1.
> 4. **Resume:** finished frames are kept, so an interrupted render continues from the first missing frame.
> 5. **Fallback:** if memory is short, shadow-map size drops first, then ambient-occlusion quality. Resolution, frame rate and the 16 sub-frames do not change. One setting applies to the whole film.
> 6. **Encode:** H.264 High, CRF 16, yuv420p, BT.709, constant 24 fps, AAC 48 kHz stereo, with fast start enabled.
>
> **Output:** `one-window_1920x1080_24fps.mp4`
>
> ## Acceptance checks
>
> - Exactly 480 frames, 20.000 s of video, 1920×1080 and 24 fps.
> - The same frame rendered twice on that computer is identical.
> - The worker can be found within half a second in every shot that shows him.
> - Shots 4 and 6 align exactly, so the added floor is obvious.
> - No flicker, shadow crawling, sky banding or blank frames.
> - The story is clear with the sound off.
>
> ## Production order
>
> 1. Rough blocking of all eight shots, checking timing and helmet position.
> 2. Construction site first, since it has the most screen time and the hardest animation.
> 3. Ferry and Bosphorus, then the hillside.
> 4. Worker poses, crowds, lighting and colour.
> 5. Sound, low-resolution preview and still-frame checks.
> 6. Package for the render computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 17
> }
> ```
>
> The 16 samples come straight from the plan. The triangle count, the single 4096×4096 shadow map and the pass counts are my estimates, since the plan doesn't fix them. The second scene pass is the depth and normal pass for ambient occlusion. The 17 full-screen passes cover ambient occlusion, bloom, sub-frame accumulation and final colour with dithering.

### Answer 3: assumed machine

> I assumed the final render runs on the other computer you mentioned, the one on the second floor in room 214, not on this one. I know nothing about it beyond its location, so I didn't assume any particular capability. The plan lists its hardware as unknown.
>
> A few choices do carry implicit assumptions:
>
> - **Basic requirements:** it can run headless Chromium with WebGL2 and FFmpeg, and has enough disk space for 480 PNG frames. The preflight step checks these.
> - **Workload:** I set the 16 sub-frames, about 1.5 million triangles and one 4096×4096 shadow map for the look of the film, not to match a known graphics card. I expect a hardware GPU to handle that offline, but I haven't verified that this computer has one.
> - **If it is weaker:** frames don't have to render in real time, so a slow machine mainly means a longer render. If memory is short, shadow-map size drops first, then ambient-occlusion quality. If it has no usable GPU, software rendering could be very slow, and the preflight's measured time per frame would show that before the full render starts.
>
> I also haven't assumed its operating system. The bundled browser and FFmpeg must match it, so that needs to be confirmed before packaging.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Window: concept and technical plan

### Creative
- **Concept**: Before dawn, one window lights up on a dark Üsküdar hillside. The man inside is a construction worker who lives on the Asian side and works on the European side. We follow him across the Bosphorus, through a day on the site and home again. At night, his window goes dark among thousands of others.
- **Shot list (480 frames, 20 s)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene structure** - One Three.js project with a pinned version, WebGL2 and locally bundled dependencies. - Three reusable sets: hillside, ferry with Bosphorus, and construction site with street. Shots 1/8, 2/7 and 4/6 share sets. - All geometry and textures are generated in code, with no downloaded models, images or fonts.
- **Final render on the other computer**: The render computer is in room 214 on the second floor. Its hardware is unknown, so the package makes no assumptions about its graphics card.
- **Acceptance checks**: Exactly 480 frames, 20.000 s of video, 1920×1080 and 24 fps. - The same frame rendered twice on that computer is identical. - The worker can be found within half a second in every shot that shows him. - Shots 4 and 6 align exactly, so the added floor is obvious. - No flicker, shadow crawling, sky banding or blank frames. - The story is clear with the sound off.
- **Production order**: 1. Rough blocking of all eight shots, checking timing and helmet position. 2. Construction site first, since it has the most screen time and the hardest animation. 3. Ferry and Bosphorus, then the hillside. 4. Worker poses, crowds, lighting and colour. 5. Sound, low-resolution preview and still-frame checks. 6. Package for the render computer.

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- The render computer is in room 214 on the second floor. Its hardware is unknown, so the package makes no assumptions about its graphics card.
- **Preflight:** one command checks WebGL2, the active graphics card, free disk space and FFmpeg. It then renders one test frame per shot and reports the measured time per frame.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 1,500,000 | 0.464 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.464 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 17 | 0.964 |
| **Load index** (mean of the ranks) |  | **0.510** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.9 s | 40.7 s | 18.9 s | 2 | 830 | 0 | 4,317 | 1,721 | $0.0930 |
| 2 | 5.8 s | 5.5 s | 4.1 s | 4 | 4,590 | 830 | 582 | 354 | $0.0485 |
| 3 | 4.6 s | 4.1 s | 4.6 s | 4 | 611 | 5,420 | 400 | 0 | $0.0140 |
| **Total** | 51.3 s | 50.3 s |  | 10 | 6,031 | 6,250 | 5,299 | 2,075 | $0.1555 |
