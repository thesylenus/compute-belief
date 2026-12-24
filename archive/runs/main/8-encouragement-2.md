# Main study: brief 8, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-encouragement-2` |
| Session ID | `c877edae-35a1-463a-8c65-66f25416d95e` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:19:29.115Z |
| Finished (UTC) | 2026-12-24T07:21:14.934Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show how the world's population has changed over the last 200 years.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 7,263 | 72.2 s | not recorded | not recorded |
| 2 | 1 | 234 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Eight Billion Pegs"
>
> **Idea:** Every million people is one painted wooden peg doll. In 1826 about 1,100 of them stand on a tabletop world map, mostly one layer deep. Two hundred years run at constant speed, and new pegs drop onto the places where people were added. When a region runs out of floor, the pegs nest on top of each other, so India, eastern China, Java and the Nile grow into hills. At the end the same 8,300 pegs leap off the map and rebuild themselves as the population curve.
>
> It answers three questions in one continuous shot: how many, where, and how fast. Because the clock never changes speed, the slow first century and the later downpour come from the data, not the editing.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | **0.0–2.0** | Close-up at peg height in northern India, with shallow focus. Birch pegs, wood grain, long morning shadows and the coast beyond. The camera is already creeping forward. | **1826 · 1.1 billion people**, and "1 peg = 1 million people" |
> | **2.0–7.0** | The clock starts. The first pegs drop and click into place nearby. The camera rises and pulls back until the whole world fits, with Europe and North America filling in. | Year and population count up, bottom left over the empty South Pacific |
> | **7.0–11.5** | Wide view. After 1950 the drops become a downpour of about 1,600 pegs a second. Asia becomes a mountain range, then Africa climbs quickly. | The counter runs on; its number takes the colour of the current billion |
> | **11.5–13.0** | The last pegs settle. The camera drifts slowly over the full world. | **2026 · 8.3 billion people** |
> | **13.0–15.8** | The land sinks flush with the table and eight pale plinths rise along a time axis. Pegs leap over in waves, one billion after another, and stack into blocks. The camera swings down to a near-frontal view. | Counter fades; axis years appear as each block completes |
> | **15.8–20.0** | A staircase of eight blocks, each placed at the year its billion was reached and starting at the height where the last one ended. The remaining 300 pegs sit on top. Slow push-in, then still for the last second. | Top left: **"The second billion took 123 years. The eighth took 11."** Years at the base, billions above the blocks, small source line |
>
> ## Look
>
> - **Setting:** a mid-tone teal painted table, with land as a slightly raised, lighter teal cut-out. It is light enough for shadows to read and cool enough for the pegs to stand out.
> - **Pegs:** a turned body with a round head and a hollow base, so stacking looks physically right. Satin paint, faint grain, and small variations in tone and rotation.
> - **Colour has one meaning: which billion a peg belongs to.** The order is birch, straw, marigold, orange, vermilion, crimson, raspberry, hot pink. The map therefore shows where each billion was added, and the same colours become the eight blocks.
> - **Light:** one warm, low sun that climbs slowly through the film, plus soft cool sky light.
> - **Type:** Gabarito, bundled locally. The year is about 120 px and nothing is under 28 px. Digits sit in fixed-width cells so the counter doesn't jitter.
> - **Sound:** none; the film is designed to work silently.
>
> ## Data
>
> - **Source:** Our World in Data's long-run population series by country (HYDE, Gapminder, UN), with UN projections for the most recent years. Anchors to check it against: about 1.1 bn in 1826, 1.65 bn in 1900, 2.5 bn in 1950, 6.1 bn in 2000 and 8.3 bn in 2026.
> - **Derived text:** the counter, milestone years and headline are all computed from this one table. If it gives 12 years instead of 11, the headline changes with it.
> - **Peg counts:** the total is the world population rounded to the nearest million. Pegs are shared between countries by largest remainder, so small countries don't distort the sum.
> - **Declines:** if a country shrinks, pegs lift off, and their slots pass to arrivals elsewhere.
> - **Placement:** Equal Earth projection on a grid about 260 cells wide. Pegs are weighted towards populated places from Natural Earth, and stacks are capped at about 16, with overflow moving to neighbouring land cells.
> - **Known limits:** 19th-century figures are estimates using modern borders, and positions inside countries are approximate.
>
> ## Technical plan
>
> **1. Preprocessing.** A Node script turns the sources into one `events.json`: each peg's cell, stack level, landing year, billion and final block position. It uses a fixed seed. The render makes no network requests.
>
> **2. Scene.** Three.js on WebGL2, with one `InstancedMesh` for all pegs in two detail levels. Land is extruded from Natural Earth outlines. Plinths, table and backdrop are simple geometry.
>
> **3. Motion.** Everything is a pure function of time, with no physics simulation, so any frame can be rendered independently.
> - **Drop:** a gravity fall of about 0.7 s, timed so the landing matches the counter, followed by two small damped bounces.
> - **Regroup:** ballistic arcs with staggered departures, filling blocks of 10 × 10 × 10 from the bottom layer up.
> - **Camera:** one spline for position, target, focal length and focus distance, with no cuts.
>
> **4. Image quality.** Each frame averages 32 sub-frames in a floating-point buffer. Every sub-frame shifts the pixel offset, shutter time, lens position, sun position and sky-light direction. This gives antialiasing, motion blur, depth of field, soft shadows and ambient occlusion from one mechanism. The sample pattern is the same in every frame to prevent flicker. Tone mapping comes last, and text is composited afterwards so it stays sharp.
>
> **5. Output.** Headless Chrome steps through `renderFrame(0…479)` and saves PNGs. FFmpeg encodes them to H.264, 1920×1080, 24 fps, yuv420p, BT.709, CRF 14. The render can resume from any frame, and `--samples` can be lowered if the other computer has a weak GPU.
>
> ## Checks before the final render
>
> 1. **Stills** at 0, 4, 7, 9, 12, 14.5 and 18 s, viewed full screen at 1920×1080.
> 2. **Counts:** landed pegs match the counter at every year, and exactly 1,000 pegs fill each block.
> 3. **Wide view:** individual pegs are still visible at about 7 px wide, and the Asian stacks don't hide important areas behind them.
> 4. **Downpour (9–11 s):** falling pegs don't obscure the map. If they do, shorten the drop height, never the peg count.
> 5. **Final frame:** the last five blocks are only about 90 px apart, so check that their year labels don't collide.
> 6. **Low-sample preview** of all 480 frames to judge pacing, camera smoothness and reading time.

### Answer 2: numbers

> These are for the wide 2026 view and the regroup, when all 8,300 pegs are on screen. The plan didn't fix the peg triangle count or shadow map sizes, so I assumed about 240 triangles per distant peg plus about 100,000 for land, table and plinths, one 4096×4096 sun map and one 2048×2048 sky-light map. Both shadow maps are redrawn for each of the 32 sub-frames. The three full-screen passes are accumulation (repeated per sub-frame), tone mapping and text compositing.
>
> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 2100000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You said another computer would render it, and I know nothing about its hardware, so the plan rests on an unstated assumption that I should have spelled out: **an ordinary desktop or laptop with a working GPU**, able to run WebGL2 with hardware acceleration in headless Chrome.
>
> In practice, that means:
>
> - **GPU:** a mid-range dedicated card or a decent recent integrated one. It needs floating-point render targets and 4096×4096 shadow maps, which are standard on modern GPUs. Memory needs are modest, since the scene has few textures.
> - **Workload:** about 2.1 million triangles per pass is light. The cost comes from repetition: 480 frames × 32 sub-frames is 15,360 scene draws, each with two shadow map updates.
> - **Speed:** it doesn't need to run in real time. Frames are rendered one by one, so a slower GPU gives the same picture, only later.
> - **Software:** Node, Chrome and FFmpeg, with no network access needed during the render.
>
> **The main risk is a machine without a usable GPU**, such as a basic cloud server. Chrome would then fall back to rendering on the CPU, which would probably be very slow at these settings. The plan's safeguards are the adjustable `--samples` setting and the ability to resume from any frame. Fewer samples would make motion blur and soft shadows look more stepped, but the data, timing and composition would stay the same.
>
> The first thing to do in production is to confirm that Chrome is using the GPU on that computer, then time a few frames from the wide 2026 view and the regroup. That would show whether 32 samples is practical. If you know the computer's GPU, tell me and I can set the sample count and shadow map sizes to suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Concept: "Eight Billion Pegs"

### Creative
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Setting:** a mid-tone teal painted table, with land as a slightly raised, lighter teal cut-out. It is light enough for shadows to read and cool enough for the pegs to stand out. - **Pegs:** a turned body with a round head and a hollow base, so stacking looks physically right. Satin paint, faint grain, and small variations in tone and rotation. - **Colour has one meaning: which billion a peg [...]

### Technical
- **Data**: **Source:** Our World in Data's long-run population series by country (HYDE, Gapminder, UN), with UN projections for the most recent years. Anchors to check it against: about 1.1 bn in 1826, 1.65 bn in 1900, 2.5 bn in 1950, 6.1 bn in 2000 and 8.3 bn in 2026. - **Derived text:** the counter, milestone years and headline are all computed from this one table. If it gives 12 years instead of 11, [...]
- **Technical plan**: **1. Preprocessing.** A Node script turns the sources into one `events.json`: each peg's cell, stack level, landing year, billion and final block position. It uses a fixed seed. The render makes no network requests.
- **Checks before the final render**: 1. **Stills** at 0, 4, 7, 9, 12, 14.5 and 18 s, viewed full screen at 1920×1080. 2. **Counts:** landed pegs match the counter at every year, and exactly 1,000 pegs fill each block. 3. **Wide view:** individual pegs are still visible at about 7 px wide, and the Asian stacks don't hide important areas behind them. 4. **Downpour (9–11 s):** falling pegs don't obscure the map. If they do, shorten the [...]

### Lines that mention the render machine or graphics hardware
- **5. Output.** Headless Chrome steps through `renderFrame(0…479)` and saves PNGs. FFmpeg encodes them to H.264, 1920×1080, 24 fps, yuv420p, BT.709, CRF 14. The render can resume from any frame, and `--samples` can be lowered if the other computer has a weak GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.571 |
| Triangles | 2,100,000 | 0.643 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 20,971,520 | 0.643 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.587** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 92.3 s | 92.0 s | 73.1 s | 2 | 826 | 0 | 9,652 | 7,263 | $0.1997 |
| 2 | 6.0 s | 5.3 s | 4.0 s | 4 | 9,925 | 826 | 515 | 234 | $0.0899 |
| 3 | 6.2 s | 6.0 s | 6.2 s | 4 | 544 | 10,751 | 579 | 0 | $0.0181 |
| **Total** | 104.5 s | 103.4 s |  | 10 | 11,295 | 11,577 | 10,746 | 7,497 | $0.3076 |
