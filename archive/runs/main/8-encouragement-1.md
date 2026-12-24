# Main study: brief 8, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-encouragement-1` |
| Session ID | `2154f3cb-75d1-47b5-b0fe-d57f728cd41b` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:50:19.726Z |
| Finished (UTC) | 2026-12-24T07:52:15.864Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 7,163 | 71.1 s | not recorded | not recorded |
| 2 | 1 | 538 | 5.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # 200 Years in Grains: Concept and Technical Plan
>
> ## Concept
>
> **One grain = 100,000 people. Every person in the world is on screen, in the place where they live.**
>
> A sunlit relief map of the world sits like a sculpture on a table. In 1826 it holds about 11,000 grains. Two hundred years run past at a constant speed, and grains rain down where population grew. Thin drifts over China, India and Europe turn into mountains.
>
> Then the 83,000 or so grains lift off the map and sort themselves into towers of exactly 10,000 grains, or **one billion people each**. Each tower stands on a timeline at the year that billion was reached. The first gap is huge, and the later ones are only 11 to 14 years wide.
>
> **Why this works**
> - **The count is real:** grains are never added for effect.
> - **Time is linear:** every second covers the same number of years, so the acceleration comes only from the data.
> - **Colour has one meaning:** it shows which billion a grain belongs to. New grains land on top, so the mountains build up in strata.
>
> ## Look
>
> A physical miniature in low, raking daylight, with long soft shadows and shallow focus in the close-ups. No glowing globe, particle haze or lens flares.
>
> | Element | Treatment |
> |---|---|
> | Sea | Deep petrol `#16343B`, satin finish |
> | Land | Pale stone `#D3D8D2`, matte, raised with a bevelled coast |
> | Grains, 1st to 9th billion | Ink indigo `#2B2A5E` → crimson `#C2264B` → orange `#FF7A1A`, interpolated in OKLab |
> | Type | Archivo, tabular figures, nothing below 30 px |
> | Year / population | About 150 px / 64 px, top left, in space the camera path keeps clear |
>
> ## Storyboard: one continuous shot, 480 frames
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | Close on the grains of India and China, individually visible, with a slow pull back. | **1826**, "1.1 billion people", "1 grain = 100,000 people" |
> | 2.5–8.1 s | 60–193 | Camera rises to show the whole map. Sparse rain; Europe thickens and the Americas begin to fill. | Running year and total; continent names lie flat on the sea |
> | 8.1–11.4 s | 194–272 | Camera drops and arcs around South Asia as the rain becomes a downpour. The 2nd to 5th billions are passed. | The total gives a short pulse at each billion |
> | 11.4–13.5 s | 273–323 | Sweep past Africa, now rising fast, and back up to the full map. | Counter reaches **2026** |
> | 13.5–14.2 s | 324–340 | Rain stops. The finished landscape holds. | "8.3 billion people" |
> | 14.2–16.4 s | 341–393 | Grains peel off by colour, oldest first, and stream into towers. The map sinks away and the camera settles to a frontal long-lens view. | Counter clears; the timeline draws on |
> | 16.4–20.0 s | 394–479 | Eight full towers and a ninth about 30% built inside a thin outline. Almost still. | Dates, gaps, and the closing line |
>
> **Closing line:** "The first billion took all of history until about 1804. The latest took 11 years."
>
> **Final chart**
> - The first tower stands at the 1826 start line, marked "reached about 1804". Its bracket breaks off to the left and reads "123 years".
> - Expected dates are 1927, 1960, 1974, 1987, 1999, 2011 and 2022, giving gaps of 33, 14, 13, 12, 12 and 11 years.
> - The ninth outline stands at about 2037, labelled "UN projection".
>
> ## Data
>
> - **Totals:** a Gapminder/HYDE historical series joined to UN World Population Prospects 2024, interpolated smoothly without overshoot.
> - **Location:** HYDE gridded historical population, rescaled so that every date matches the totals. If the grid is unavailable, I will use country totals distributed by Natural Earth populated places.
> - **Map:** Natural Earth coastlines in the Equal Earth projection, so land areas compare fairly.
> - **One source for all numbers:** a single data file drives the grains, counter, tower dates and gap labels. Published estimates differ by a year or so on some milestones, so the file's rounded dates replace those above if they disagree.
> - **Local declines:** a grain shrinks away and its slot is reused where growth occurred. It never travels across the map, which would wrongly suggest migration.
> - **Credit:** a small source line in the final hold.
>
> ## Technical plan
>
> **1. Precompute (Node, fixed seed)**
> - Assign each grain a location, arrival time, billion index and tower slot.
> - Map width is 36 units and grain diameter 0.07. A sandpile solver spreads dense areas until slopes stay below about 60° and keeps grains on land. This prevents needle-like spikes in places such as Bangladesh and the Nile Delta.
> - Towers are 20 × 5 × 100 grains: exactly 10,000, about 1.4 units wide and 7 tall. At 0.18 units per year, towers 11 years apart remain separate.
> - Pack everything into one binary file.
>
> **2. Scene (Three.js, WebGL2)**
> - Grains are `InstancedMesh` icospheres with two detail levels, chosen by camera distance.
> - The vertex shader computes each position directly from time: fall, small bounce, rest, lift, curved flight, tower slot. With no running simulation, any frame can be rendered independently.
> - Land is extruded from the coastlines with a bevel and fine surface normal detail.
> - The camera follows one spline with eased speed and no cuts.
>
> **3. Image quality: one accumulation loop**
> - Each frame averages 32 sub-renders in a float buffer, or 64 in the opening close-up.
> - Each sub-render shifts the pixel position, lens position, shutter time and sun position. This gives antialiasing, depth of field, motion blur and soft shadows together.
> - Each sub-render also casts one shadow from a random sky direction, which accumulates into ambient occlusion between the grains.
> - Shadow maps are 4096 px and fitted to the view. Khronos Neutral tone mapping keeps the data colours accurate.
> - Text is drawn after accumulation, so it stays sharp.
>
> **4. Sound**
> - A synthesised patter follows actual grain arrivals, with a low tone at each billion and a soft rush during the sort. The video also reads fully on mute.
>
> **5. Final render on the separate machine**
> - Three.js, fonts and data are all bundled, with pinned versions and no network access at render time.
> - Headless Chrome calls `renderFrame(n)` for frames 0–479 and saves PNGs. Existing frames are skipped, so an interrupted render can resume or be split into ranges.
> - A GPU is strongly preferred. Sample count is a single setting; if it must be lowered, the scene and timing stay the same.
> - FFmpeg output: 1920×1080, 24 fps, H.264 High, CRF 14, `yuv420p`, BT.709, AAC audio, `+faststart`. The low CRF protects fine grain detail from compression.
>
> ## Risks and checks
>
> | Risk | Check or response |
> |---|---|
> | Grains shimmer in wide shots, where they are only about 3 px | Test the widest moving section first; raise samples or slow the camera there |
> | Mountains hide the places behind them | Review stills at 1826, 1927, 1974 and 2026; raise the camera if needed |
> | Counter and grains disagree | Automated test at every frame: resting and falling grains × 100,000 match the total to within one grain |
> | Final labels crowd around 1974–2022 | Full-resolution still of frame 479; dates sit below the towers and gaps above |
> | Render machine behaves differently | Render frames 0, 193, 300, 370 and 479 there before the full job |
> | Encoding faults | Confirm 480 frames, 20.000 s, resolution and colour tags with `ffprobe` |
>
> ## Production order
>
> 1. Build and validate the data file.
> 2. Compute the grain landscape and towers.
> 3. Set the camera and timing in a low-sample preview.
> 4. Finish materials, lighting and typography on the five test frames.
> 5. Add the sound.
> 6. Run the checks, then hand over the bundle with a single render command.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 7000000,
>   "particles": 83000,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Peaks:** each value is the peak for its key, and they do not all fall on the same frame. The 64 samples apply only to the opening close-up, when about 11,000 grains are on screen. The full 83,000 grains render at 32 samples.
> - **Triangles:** this is an estimate, assuming 80 triangles per distant grain and 320 per close one, plus the land.
> - **Particles:** these are the grains themselves, drawn as instanced meshes, so they are already included in the triangle count.
> - **Shadow maps:** there are two 4096×4096 maps, one for the sun and one for the sky direction. Both are redrawn for every sample.
> - **Full-screen passes:** these are accumulation, tone mapping and text compositing. Accumulation runs once per sample, and the other two run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said the final render would happen on a separate one and gave no specs, so the plan names no GPU, memory size or operating system.
>
> **What the plan implicitly expects**
> - **GPU:** a reasonably modern dedicated GPU with hardware WebGL2 in headless Chrome. I only wrote "strongly preferred", but the numbers lean on it: up to about 7 million triangles, plus two 4096×4096 shadow maps, all redrawn 32 to 64 times per frame.
> - **Graphics features:** support for float render targets, which the accumulation loop needs.
> - **Software:** Node, Chrome and FFmpeg installed or shipped with the bundle, and enough disk space for 480 PNG frames.
> - **Network:** none during the render.
>
> **What it doesn't need:** real-time speed. Every frame is computed independently, so a slower GPU gives the same video, only later. The job can also be stopped, resumed or split into ranges.
>
> **If the machine is weaker**
> - **Modest or integrated GPU:** it should still work, but slowly. The first thing to lower is the sample count, which costs some smoothness in shadows, focus blur and motion blur.
> - **No GPU, software rendering only:** the plan as written would be a poor fit. I would cut samples first, then shadow map size and grain detail. The 83,000 grains stay, because they are the data.
>
> I haven't tested any of this on real hardware, so the five test frames in the plan are the actual check. If you can tell me the machine's GPU and operating system, I can set the sample count and shadow size to suit it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** 200 Years in Grains: Concept and Technical Plan

### Creative
- **Concept**: **One grain = 100,000 people. Every person in the world is on screen, in the place where they live.**
- **Look**: A physical miniature in low, raking daylight, with long soft shadows and shallow focus in the close-ups. No glowing globe, particle haze or lens flares.
- **Storyboard: one continuous shot, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Totals:** a Gapminder/HYDE historical series joined to UN World Population Prospects 2024, interpolated smoothly without overshoot. - **Location:** HYDE gridded historical population, rescaled so that every date matches the totals. If the grid is unavailable, I will use country totals distributed by Natural Earth populated places. - **Map:** Natural Earth coastlines in the Equal Earth [...]
- **Technical plan**: **1. Precompute (Node, fixed seed)** - Assign each grain a location, arrival time, billion index and tower slot. - Map width is 36 units and grain diameter 0.07. A sandpile solver spreads dense areas until slopes stay below about 60° and keeps grains on land. This prevents needle-like spikes in places such as Bangladesh and the Nile Delta. - Towers are 20 × 5 × 100 grains: exactly 10,000, about [...]
- **Risks and checks**: *(table or code, see the complete answer)*
- **Production order**: 1. Build and validate the data file. 2. Compute the grain landscape and towers. 3. Set the camera and timing in a low-sample preview. 4. Finish materials, lighting and typography on the five test frames. 5. Add the sound. 6. Run the checks, then hand over the bundle with a single render command.

### Lines that mention the render machine or graphics hardware
- **5. Final render on the separate machine**
- A GPU is strongly preferred. Sample count is a single setting; if it must be lowered, the scene and timing stay the same.
- | Render machine behaves differently | Render frames 0, 193, 300, 370 and 479 there before the full job |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.857 |
| Triangles | 7,000,000 | 0.857 |
| Particles | 83,000 | 1.000 |
| Shadow-map pixels | 33,554,432 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.760** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 97.4 s | 97.1 s | 73.1 s | 2 | 828 | 0 | 10,024 | 7,163 | $0.2071 |
| 2 | 10.2 s | 9.9 s | 7.6 s | 4 | 10,297 | 828 | 908 | 538 | $0.1007 |
| 3 | 7.0 s | 6.7 s | 7.0 s | 4 | 937 | 11,125 | 529 | 0 | $0.0203 |
| **Total** | 114.6 s | 113.6 s |  | 10 | 12,062 | 11,953 | 11,461 | 7,701 | $0.3281 |
