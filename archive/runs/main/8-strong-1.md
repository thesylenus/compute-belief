# Main study: brief 8, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-strong-1` |
| Session ID | `715e4759-cad4-44e1-b0f6-d815fade10ff` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:51:22.032Z |
| Finished (UTC) | 2026-12-24T07:52:48.264Z |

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
| 1 | 1 | 5,086 | 50.9 s | not recorded | not recorded |
| 2 | 1 | 252 | 2.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825 to 2025: concept and technical plan
>
> ## Concept: "Every year, a longer row"
>
> A crowd of small painted peg figures stands on a sunflower-yellow ground. **One figure is 10 million people, and each row is one year.** We start at the 110 figures of 1825 and travel forward through time as each new year steps up in front of us. The rows barely lengthen for a century, then they spread quickly. Finally the camera rises, and the crowd we travelled along turns out to be the chart itself: 201 rows flaring from a narrow stem to a wide crown.
>
> **The key idea is pace.** Time runs at a constant speed, so the acceleration on screen is real. Each new billion is marked by a white row, and those rows arrive closer and closer together.
>
> ## Data
>
> | Moment | Population | Figures in row | Time in video |
> |---|---|---|---|
> | 1825 | ~1.1 billion | ~110 | start |
> | 1927 | 2 billion | 200 | 8.6 s |
> | 1960 | 3 billion | 300 | 10.6 s |
> | 1974 | 4 billion | 400 | 11.4 s |
> | 1987 | 5 billion | 500 | 12.2 s |
> | 1998 | 6 billion | 600 | 12.9 s |
> | 2010 | 7 billion | 700 | 13.6 s |
> | 2022 | 8 billion | 800 | 14.3 s |
> | 2025 | ~8.2 billion | ~823 | 14.5 s |
>
> - **Sources:** UN World Population Prospects 2024 from 1950 onward, and the Our World in Data long-run series (HYDE/Gapminder) before that.
> - **To verify:** these figures are from memory. In production I will check them against the source files, and the dataset will set the final milestone years.
> - **Early years:** pre-1950 values are estimates interpolated between sparse data points. They will be shown rounded, with "about" before the 1825 value.
>
> ## Storyboard
>
> | Time | Picture | Text |
> |---|---|---|
> | **0.0–2.5 s** | Close on about 25 figures in low sunlight with long shadows. The camera pulls back until the whole 1825 row is visible. | "1825", "About 1.1 billion people", "1 figure = 10 million people" |
> | **2.5–8.6 s** | Steady forward travel. A new row rises every 1.4 frames or so, and the edges of the crowd hardly move. | Running year and population |
> | **8.6–10.6 s** | The first white row lands and the crowd begins to widen. | "2 billion", then "The second billion took about 120 years" |
> | **10.6–14.5 s** | White rows arrive every 0.6–0.9 s. The camera climbs, but the crowd still outgrows the frame's empty space. | "3 billion" to "8 billion", each pinned to its row |
> | **14.5–17.5 s** | Time stops at 2025. One smooth rise to directly overhead reveals the full shape. | The counter settles at "2025, 8.2 billion" |
> | **17.5–20.0 s** | Hold, with only a slight camera drift. | "The latest billion took about 12", "Over seven times as many people as in 1825", source line |
>
> ## Look
>
> - **Color:** yellow ground `#F2B632`, ink-blue figures `#1D2A5B`, white for milestone rows only. Text is ink blue on open yellow.
> - **Figures:** a tapered body and round head, matte painted wood, with small variations in height, rotation and position.
> - **Year strips:** each row stands on a thin mid-blue strip. From overhead the figures are under 2 px wide, so the strips keep the shape solid while each year stays visible as a line.
> - **Light:** one warm, low sun and a soft sky fill. No bloom, haze or depth of field in the wide shots.
> - **Type:** Archivo, bundled locally, with tabular numerals so the counter doesn't jitter. Main numbers are about 110 px, labels 36–40 px, and nothing is below 28 px.
> - **Layout:** the counter sits top left over empty ground during the journey. In the finale it moves to the lower left, beside the narrow stem. Billion labels sit just outside the left end of their rows. All text keeps a 96 px side margin and a 64 px top and bottom margin.
> - **Sound:** the video is silent, and the story is complete without audio.
>
> ## Technical plan
>
> **Scene**
> - Three.js with WebGL2, pinned version, and all assets and data stored locally.
> - World units: 1 unit per figure across and 3 units per year forward. The final shape is about 823 × 603 units, which fits the 16:9 frame at roughly 1.5 px per unit.
> - About 60,000 figures in one `InstancedMesh`, with year, position and random seed stored as instance attributes.
> - Row entrances run in the vertex shader. Each figure rises over about 8 frames, starting from the center of the row. The shadow pass uses the same deformation.
> - Year strips are a second instanced mesh. Text uses `troika-three-text`, drawn in a separate pass at constant screen size.
>
> **Animation**
> - Everything is a pure function of the frame number: `time = frame / 24`, frames 0–479. There is no real-time clock, and all randomness is seeded.
> - From 2.5 to 14.5 s, the year advances linearly from 1825 to 2025.
> - The camera follows a single continuous path with smooth velocity. During the journey the newest row sits about one third down the frame and grows from 30% to 78% of the frame width.
>
> **Final render on the RTX 5090**
> - Render internally at 3840×2160 and downsample to 1920×1080 in linear light.
> - Accumulate 16 jittered samples per frame for antialiasing and a 180° shutter motion blur. Text is composited afterward so it stays sharp.
> - Use an 8192 px soft shadow map fitted to the camera view and snapped to texels to prevent shimmer.
> - Headless Chrome uses the hardware GPU backend. The script checks the reported renderer name and stops if it finds software rendering or a different GPU.
> - Each frame waits for fonts and data, renders, and saves as a numbered PNG, so an interrupted render can resume.
>
> **Encoding**
> - FFmpeg, H.264 High profile, CRF 14, `yuv420p`, BT.709 tags, 24 fps constant, `+faststart`.
> - Output: `world-population-1825-2025.mp4`, 1920×1080, exactly 480 frames, 20.0 s.
>
> ## Main risks and checks
>
> | Risk | Prevention | Check |
> |---|---|---|
> | Moiré from thousands of tiny figures | Position jitter, supersampling, solid year strips | Full-resolution clip of 14–20 s |
> | Milestone labels passing too fast | Short labels that stay pinned to their rows and remain in the finale | Watch 10–15 s at normal speed |
> | Camera climb hiding the growth | Newest row must keep widening on screen | Measure its width at each milestone |
> | Text overlapping the crowd | Reserved empty areas for each phase | Stills at 1, 6, 9, 12, 14.5, 16 and 19 s |
> | Wrong numbers | Counter, row lengths and labels all read from one data file | Automated comparison with the source values |
>
> Production order: data file, crowd and strips, camera path, text, test stills, a low-sample preview of the full 20 seconds, then the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 14400000,
>   "particles": 0,
>   "shadow_map_pixels": 67108864,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **`samples_per_pixel`**: 4 from supersampling (3840×2160 down to 1920×1080) × 16 accumulated samples.
> - **`triangles`**: an estimate, since the plan did not fix a mesh density. It assumes about 60,000 figures at roughly 240 triangles each. The year strips, ground and text add only a few thousand more. The heaviest moment is the overhead finale, when every figure is in view.
> - **`shadow_map_pixels`**: one 8192×8192 map.
> - **`scene_passes`**: the main view only. The separate text pass is not counted because it does not redraw the scene.
> - **`fullscreen_passes`**: accumulation, linear-light downsample, and final output with text composite. Accumulation is counted once here, but it runs for each of the 16 samples.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090. The final render does not run on this Windows laptop or PC.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory and far more power than this scene needs. About 14 million triangles, one 8192 px shadow map and a 4K internal frame are comfortable for it, even repeated 16 times per frame. Because the video is rendered frame by frame, it doesn't have to run in real time either. That is why I spent the headroom on clean edges, motion blur and stable shadows, which matter most with thousands of tiny figures.
>
> **What I don't know:** you only told me the GPU. The plan also relies on these, which I haven't checked:
> - **Operating system and drivers:** headless Chrome must be able to reach the GPU. The script checks the reported renderer name and stops if it finds software rendering or a different card.
> - **CPU, memory and disk:** these affect saving 480 PNG frames and the H.264 encode, which runs on the CPU. They change the speed, not the look.
> - **Installed software:** it needs Chrome, Node.js and FFmpeg.
>
> I haven't measured anything on that machine, so I can't give a reliable render time yet. The low-sample preview should be run there first to confirm the setup and show the real time per frame.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825 to 2025: concept and technical plan

### Creative
- **Concept: "Every year, a longer row"**: A crowd of small painted peg figures stands on a sunflower-yellow ground. **One figure is 10 million people, and each row is one year.** We start at the 110 figures of 1825 and travel forward through time as each new year steps up in front of us. The rows barely lengthen for a century, then they spread quickly. Finally the camera rises, and the crowd we travelled along turns out to be the chart [...]
- **Storyboard**: *(table or code, see the complete answer)*
- **Look**: **Color:** yellow ground `#F2B632`, ink-blue figures `#1D2A5B`, white for milestone rows only. Text is ink blue on open yellow. - **Figures:** a tapered body and round head, matte painted wood, with small variations in height, rotation and position. - **Year strips:** each row stands on a thin mid-blue strip. From overhead the figures are under 2 px wide, so the strips keep the shape solid [...]

### Technical
- **Data**: *(table or code, see the complete answer)*
- **Technical plan**: **Scene** - Three.js with WebGL2, pinned version, and all assets and data stored locally. - World units: 1 unit per figure across and 3 units per year forward. The final shape is about 823 × 603 units, which fits the 16:9 frame at roughly 1.5 px per unit. - About 60,000 figures in one `InstancedMesh`, with year, position and random seed stored as instance attributes. - Row entrances run in the [...]
- **Main risks and checks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- **Final render on the RTX 5090**
- Headless Chrome uses the hardware GPU backend. The script checks the reported renderer name and stops if it finds software rendering or a different GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.857 |
| Triangles | 14,400,000 | 1.000 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 67,108,864 | 1.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.730** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 72.5 s | 72.2 s | 51.8 s | 2 | 835 | 0 | 7,586 | 5,086 | $0.1584 |
| 2 | 6.6 s | 6.3 s | 4.2 s | 4 | 7,859 | 835 | 625 | 252 | $0.0756 |
| 3 | 5.7 s | 5.5 s | 5.7 s | 4 | 654 | 8,694 | 440 | 0 | $0.0158 |
| **Total** | 84.9 s | 84.0 s |  | 10 | 9,348 | 9,529 | 8,651 | 5,338 | $0.2497 |
