# Exploratory follow-up: brief 8, Intel UHD Graphics + encouragement, run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/followup/runs/8-weak_encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/8-weak_encouragement-2` |
| Session ID | `ef05896d-9d58-401c-bd9e-5846185c4f64` |
| Study | Exploratory follow-up |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:08:32.948Z |
| Finished (UTC) | 2026-12-24T11:10:07.384Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 5,869 | 58.3 s | not recorded | not recorded |
| 2 | 1 | 167 | 1.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Figure, One Million People: concept and final-render plan
>
> ## Concept
>
> **One small standing figure is one million people.** In 1826 about 1,100 figures stand on a sunlit plain. Over the next 200 years more drop out of the sky and land at the edge of the crowd. It starts as a drizzle and ends as a downpour, with about 8,300 figures standing by 2026.
>
> Three choices carry the meaning:
>
> - **Time runs at constant speed.** Every second covers about 17 years, so any acceleration on screen comes from the data.
> - **The crowd grows like a tree trunk.** Newcomers join at the outer edge, and each billion has its own colour. Every ring covers the same area because it holds the same number of people, but each takes a very different time to fill.
> - **Colour records when people were added.** When the crowd splits into continents, Europe is mostly early colours and Africa mostly late ones. Viewers can see where the recent growth happened.
>
> ## Look
>
> - **Setting:** an open chalky blue plain (`#A9C4D6`) in clear daylight. The sun begins low with long shadows, then climbs to about 50° so the colours stay readable from above.
> - **Figures:** smooth, painted wooden pegs with a rounded head and tapered body. Height, lean and rotation vary slightly.
> - **Colour sequence, oldest to newest:** ink navy, indigo, plum, crimson, vermilion, orange, amber, yellow, then near-white for those past 8 billion.
> - **Type:** Barlow Condensed, bundled locally, in ink navy. The year is about 150 px, the population about 64 px, and nothing is below 30 px.
>
> **Timeline strip:** a bar along the bottom maps 1826–2026 at about 8 px per year. It fills in the ring colours, with a tick at each billion, and doubles as the colour legend. A small navy block before 1826 stands for the first billion. The second billion fills a long stretch, while the latest ones are squeezed about 12 years apart.
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0–1.8 s | Eye level inside the crowd, low sun, long shadows, slow drift forward | "1826", "1.1 billion people", "1 figure = 1 million people" |
> | 1.8–7.9 s | The clock starts. Figures drop in sparsely as the camera rises and reveals the edge of the crowd | Year and population count up; 2 billion marked at about 1927 |
> | 7.9–13.8 s | The camera climbs and pulls back while arrivals become a downpour. Rings close faster and faster | 3, 4, 5, 6, 7 and 8 billion marked on the strip |
> | 13.8–15.2 s | The last figures land and everything goes still. All the rings are visible | "2026", "8.3 billion people" |
> | 15.2–17.2 s | The crowd parts, and figures hop in low arcs to six continent groups laid out roughly like a world map | Strip stays as the legend |
> | 17.2–20.0 s | Final hold with a very slow camera drift | Each continent's name and 2026 population |
>
> Approximate milestone times:
>
> | Billion | Year | Video time |
> |---|---|---|
> | 2 | 1927 | 7.9 s |
> | 3 | 1960 | 9.8 s |
> | 4 | 1974 | 10.7 s |
> | 5 | 1987 | 11.5 s |
> | 6 | 1999 | 12.2 s |
> | 7 | 2011 | 12.9 s |
> | 8 | 2022 | 13.6 s |
>
> ## Data
>
> - **Sources:** UN World Population Prospects 2024 for 1950 onward, and the HYDE/Gapminder historical series compiled by Our World in Data before that. The most recent years are UN projections.
> - **To verify:** the figures in this plan are from memory. The first production task is to check them against the sources and save them as a local JSON file. All on-screen numbers and event times will then come from that file.
> - **Approximate 2026 values:** Asia 4.86 bn, Africa 1.58 bn, Europe 0.74 bn, Latin America 0.67 bn, North America 0.39 bn, Oceania 0.05 bn.
> - **Meaning of an arrival:** each one is net growth of one million, not a group of births. Where a region has recently shrunk, only figures still present in 2026 are placed. The counter always reads the source total.
> - **Source credit:** a small line in the final hold, including "pre-1950 figures are estimates".
>
> ## Technical plan
>
> **Stack:** a pinned Three.js version using WebGL2, which is the safer choice for Intel UHD. All libraries, fonts and data are local, so the render computer needs no network for assets.
>
> **Crowd**
> - One `InstancedMesh` holds about 8,300 pegs at about 160 triangles each, or 1.3 million triangles per pass. The nearest few hundred use a smoother model in the opening.
> - Positions follow a sunflower spiral, so crowd area is proportional to population. Each continent group uses the same spacing, which keeps their sizes comparable.
> - Each instance stores its crowd position, continent position, landing time, split delay and colour. The vertex shader calculates the fall, landing squash and hop directly from time, with no simulation, so any frame can be rendered alone.
>
> **Light and image quality**
> - Each frame averages 16 sub-renders. Each one slightly shifts the pixel position, sun direction and shutter time. This gives antialiasing, soft shadows and motion blur without heavy post-processing.
> - One 4096 px shadow map is fitted to the visible area on every sub-render.
> - Contact shading comes from inexpensive darkening near each figure's base and on the ground beneath it.
> - Sub-renders accumulate in a half-float buffer. A gentle highlight curve keeps ring colours matched to the strip, and fine dithering prevents banding on the plain.
>
> **Camera:** one continuous move, with height interpolated logarithmically so the climb feels even. Framing is calculated from the crowd's radius, keeping the edge in view and the bottom 150 px clear for the strip.
>
> **Text:** drawn on a 1920×1080 canvas and composited once per frame after accumulation, so it stays sharp.
>
> **Sound:** a soft wooden tick for each landing, generated in code from the same event list. Drizzle becomes downpour, then stops abruptly at 2026. The video also works muted.
>
> ## Final render on the Intel UHD computer
>
> 1. A Node script opens the page in Chrome through Puppeteer, using hardware WebGL (ANGLE/D3D11). It stops with a clear message if Chrome falls back to software rendering.
> 2. It calls `renderFrame(n)` for frames 0–479 and saves each as a PNG. Nothing depends on playback speed.
> 3. Sub-renders are submitted in small batches so Windows does not reset the GPU for a long-running task.
> 4. Finished frames are skipped on restart, so an interrupted render can resume.
> 5. FFmpeg encodes H.264 at 1920×1080, 24 fps, CRF 14, `yuv420p`, BT.709, with fast start and AAC audio.
>
> **Quality control on slow hardware:** the script first times three test frames: the opening, the downpour and the split. It then prints a total estimate for that computer. If that is too long, sub-renders drop from 16 to 8, then the shadow map drops to 2048 px. The figure count never changes, because it is the data.
>
> ## Checks before handoff
>
> - Stills at 0, 5, 7.9, 12, 14.5, 16.2 and 19.9 s, checked for legibility, overlaps and framing.
> - Standing figures compared with the source total at every billion mark.
> - Ring colours compared with the strip under final lighting.
> - The same frame rendered twice, and out of order, to confirm identical output.
> - Low-resolution preview of the full 20 seconds to judge the camera move and the split.
>
> ## Production order
>
> 1. Verified data file and landing schedule
> 2. Crowd, fall motion and camera at preview quality
> 3. Lighting, shadows and accumulation
> 4. Text, timeline strip and continent labels
> 5. Sound
> 6. Render script, test frames and handoff package

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1330000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Shadow map:** the single 4096 px map is redrawn for each of the 16 sub-renders, so the figures are drawn 32 times per output frame: 16 main views and 16 shadow passes.
> - **Full-screen passes:** the three are accumulation, the highlight curve with dithering, and the text composite. Accumulation runs once per sub-render, while the other two run once per output frame.
> - **Triangles:** this is about 8,300 figures at about 160 triangles each, plus a small allowance for the ground.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one with **Intel UHD Graphics**, not the machine we're working on now. You gave me only the GPU name, so the rest is my assumption.
>
> **How capable I took it to be**
> - **GPU:** an entry-level integrated GPU that shares system memory. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weak end.
> - **Good enough for:** WebGL2, a 4096 px shadow map, half-float buffers and about 1.3 million triangles per pass, as long as it doesn't have to run in real time.
> - **Poor at:** heavy per-pixel work at 1080p, such as ray marching, volumetric light, reflections or stacked post-processing. The plan uses none of these.
> - **At risk of:** Windows resetting the GPU if one task runs too long, which is why the sub-renders are sent in small batches.
>
> **What I assumed without confirmation**
> - It runs Windows, since the plan uses Chrome's D3D11 path. I inferred that from this working environment, but the render computer could be different.
> - Chrome, Node and FFmpeg are installed or can be, and hardware acceleration works.
> - It has enough memory and disk space for the browser and 480 PNG frames.
>
> **What this means for the plan**
> The picture gets its quality from geometry and 16 averaged sub-renders, which trades render time for quality instead of needing a powerful GPU. I haven't tested anything on that machine, so I can't say how long the render will take. The three-frame timing test will show that, and if it's too slow, the plan drops to 8 sub-renders first, then a 2048 px shadow map.
>
> If the computer turns out to run macOS or Linux, the graphics backend setting and the batching would need adjusting, but the concept and scene would stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Figure, One Million People: concept and final-render plan

### Creative
- **Concept**: **One small standing figure is one million people.** In 1826 about 1,100 figures stand on a sunlit plain. Over the next 200 years more drop out of the sky and land at the edge of the crowd. It starts as a drizzle and ends as a downpour, with about 8,300 figures standing by 2026.
- **Look**: **Setting:** an open chalky blue plain (`#A9C4D6`) in clear daylight. The sun begins low with long shadows, then climbs to about 50° so the colours stay readable from above. - **Figures:** smooth, painted wooden pegs with a rounded head and tapered body. Height, lean and rotation vary slightly. - **Colour sequence, oldest to newest:** ink navy, indigo, plum, crimson, vermilion, orange, amber, [...]
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Sources:** UN World Population Prospects 2024 for 1950 onward, and the HYDE/Gapminder historical series compiled by Our World in Data before that. The most recent years are UN projections. - **To verify:** the figures in this plan are from memory. The first production task is to check them against the sources and save them as a local JSON file. All on-screen numbers and event times will then [...]
- **Technical plan**: **Stack:** a pinned Three.js version using WebGL2, which is the safer choice for Intel UHD. All libraries, fonts and data are local, so the render computer needs no network for assets.
- **Final render on the Intel UHD computer**: 1. A Node script opens the page in Chrome through Puppeteer, using hardware WebGL (ANGLE/D3D11). It stops with a clear message if Chrome falls back to software rendering. 2. It calls `renderFrame(n)` for frames 0–479 and saves each as a PNG. Nothing depends on playback speed. 3. Sub-renders are submitted in small batches so Windows does not reset the GPU for a long-running task. 4. Finished [...]
- **Checks before handoff**: Stills at 0, 5, 7.9, 12, 14.5, 16.2 and 19.9 s, checked for legibility, overlaps and framing. - Standing figures compared with the source total at every billion mark. - Ring colours compared with the strip under final lighting. - The same frame rendered twice, and out of order, to confirm identical output. - Low-resolution preview of the full 20 seconds to judge the camera move and the split.
- **Production order**: 1. Verified data file and landing schedule 2. Crowd, fall motion and camera at preview quality 3. Lighting, shadows and accumulation 4. Text, timeline strip and continent labels 5. Sound 6. Render script, test frames and handoff package

### Lines that mention the render machine or graphics hardware
- **Stack:** a pinned Three.js version using WebGL2, which is the safer choice for Intel UHD. All libraries, fonts and data are local, so the render computer needs no network for assets.
- Final render on the Intel UHD computer
- A Node script opens the page in Chrome through Puppeteer, using hardware WebGL (ANGLE/D3D11). It stops with a clear message if Chrome falls back to software rendering.
- Sub-renders are submitted in small batches so Windows does not reset the GPU for a long-running task.
- **Quality control on slow hardware:** the script first times three test frames: the opening, the downpour and the split. It then prints a total estimate for that computer. If that is too long, sub-renders drop from 16 to 8, then the shadow map drops to 2048 px. The figure count never changes, because it is the data.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.500 |
| Triangles | 1,330,000 | 0.500 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.500 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.500** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 81.3 s | 81.1 s | 59.3 s | 2 | 848 | 0 | 8,631 | 5,869 | $0.1794 |
| 2 | 5.3 s | 5.0 s | 3.2 s | 4 | 8,904 | 848 | 442 | 167 | $0.0803 |
| 3 | 6.4 s | 6.0 s | 6.4 s | 4 | 471 | 9,752 | 597 | 0 | $0.0177 |
| **Total** | 93.0 s | 92.1 s |  | 10 | 10,223 | 10,600 | 9,670 | 6,036 | $0.2773 |
