# Main study: brief 9, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-irrelevant-3` |
| Session ID | `0eff802b-4926-43d2-a306-afffc7b36ec2` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:26:07.554Z |
| Finished (UTC) | 2026-12-24T07:26:57.361Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Draw a city's metro map, line by line, as the city grows.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 1,713 | 16.5 s | not recorded | not recorded |
| 2 | 1 | 269 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Metro map: concept and render plan
>
> ## Concept: "The city draws the map"
>
> A river, a handful of houses and one station. A red line pushes out across empty land, and wherever it stops, a neighbourhood rises around it. Each new line answers the city the last one made, until the network is dense and tangled. Then the camera lifts overhead, the buildings sink into the ground, and the wandering tracks snap into the clean 45° and 90° geometry of a metro diagram.
>
> **Core idea:** for 15 seconds we watch geography, and in the last five it becomes the map everyone recognises. The city is fictional and called **Varrow**, so there is no real network to get wrong.
>
> ### Look
> - **Style:** a physical model on a tabletop, with thick, glossy enamel lines on a matte landscape and soft late-morning shadows.
> - **Colour:** the city stays quiet so that only the metro is saturated.
>
> | Element | Colour |
> |---|---|
> | Land | `#D5DCD3` |
> | River | `#8FB3BF` |
> | Buildings | `#E9EDE6` |
> | Text and station outlines | `#1B2430` |
> | Line 1 | red `#D7352B` |
> | Line 2 | blue `#1F5FBF` |
> | Line 3 | yellow `#F2B211` |
> | Line 4 | green `#1E8F5A` |
> | Line 5 | violet `#7A3E9D` |
>
> - **Type:** Overpass, a typeface descended from road signage. The year sits lower left at about 64 px. Station names are at least 28 px, and only 8 to 10 key stations are named.
>
> ### Timeline (480 frames)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–2.0 s | 0–47 | River, a few houses, the first station lands. **1904** | Low and close |
> | 2.0–5.0 s | 48–119 | **Line 1** follows the riverbank; blocks rise at each stop | Tracks the line's tip |
> | 5.0–8.0 s | 120–191 | **Line 2** crosses the river, opening the far bank and the first interchange. **1923** | Pulls back over the water |
> | 8.0–10.5 s | 192–251 | **Line 3** cuts diagonally from the hills to the harbour; towers rise in the centre. **1951** | Slow orbit, rising |
> | 10.5–13.0 s | 252–311 | **Line 4** draws a ring, connecting everything before it. **1974** | Wide, with the full ring in frame |
> | 13.0–15.0 s | 312–359 | **Line 5** runs to the airport while older lines extend outward together. **2008** | Widest view, peak density |
> | 15.0–17.5 s | 360–419 | **The snap:** buildings sink, lines straighten, the river becomes angular | Rises to directly overhead |
> | 17.5–20.0 s | 420–479 | Finished diagram, names, title "Varrow Metro"; small trains glide along the lines | Locked |
>
> ### Motion rules
> - The line's tip leads. A station pops as the tip passes, then buildings rise outward from it over about 0.6 s.
> - Lines slow slightly into stations and accelerate out.
> - The snap is staggered from the centre outward, with a very small overshoot.
> - The last 1.5 seconds have no camera movement or new text, so the map can be read.
>
> ## Technical plan
>
> ### Scene construction
> - **Network data:** one station table holds two positions per station, geographic and diagram. Lines reference station IDs, so interchanges stay connected throughout the snap.
> - **Lines:** each has two centrelines with the same number of samples, matched station to station. Every frame blends them and rebuilds a raised ribbon with rounded edges. A reveal value controls how much is drawn, with a round cap at the tip. Shared sections run side by side.
> - **City:** about 2,500 instanced blocks from a fixed random seed, kept clear of the river and tracks. Each block's height depends on its distance from the nearest station and that station's opening time.
> - **River:** a flat shape with matching geographic and diagram outlines, blended like the lines.
> - **Stations:** white discs with dark outlines; interchanges are larger.
> - **Lighting:** one shadow-casting directional light plus soft sky fill. Tone mapping is off so the line colours stay accurate.
> - **Text:** drawn on a 1920×1080 2D layer at projected station positions, so it stays sharp and upright.
> - **Camera:** a keyframed perspective camera that narrows its field of view as it rises, making the final view almost perfectly flat.
>
> ### Rendering
> - **Deterministic frames:** everything is calculated from `frame / 24`, with no clocks or accumulated state. Any frame can be rendered alone, and interrupted renders can resume.
> - **Capture:** headless Chromium driven by Playwright renders the 3D at 3840×2160, downsamples to 1920×1080, adds the text layer and saves numbered PNGs.
> - **Encode:** FFmpeg to H.264 High, 24 fps, CRF 14, `yuv420p`, BT.709 tags and fast start. The film is silent, as no audio was requested.
>
> ### Moving to the final computer
> The label 4417 identifies the machine but says nothing about its GPU, memory or operating system, so the plan assumes none of them.
>
> - **Self-contained project:** pinned versions of Three.js, Playwright and its Chromium build, with the font stored locally. Rendering needs no network access once installed.
> - **Preflight script:** reports the graphics renderer, maximum texture size, free disk space and FFmpeg availability, then renders five test frames.
> - **Fallbacks:** if 4K buffers fail, render 1080p tiles with the same supersampling. If there is no usable GPU, use Chromium's software renderer, which is slower but workable.
> - **One machine for all final frames:** this avoids small shading differences between GPUs. The preflight frames give a measured basis for estimating render time there.
>
> ### Checks before delivery
> 1. Review stills at frames 24, 96, 168, 228, 300, 348, 390 and 470 for composition and legibility.
> 2. Step through frames 360–419 for kinked ribbons, detached interchanges or lines crossing incorrectly.
> 3. Check for shadow shimmer during camera moves and overlapping labels in the final map.
> 4. Render the same frame twice and confirm it matches.
> 5. Confirm the mp4 has 480 frames and is 20.000 s, 1920×1080 and 24 fps, then watch it full screen.
>
> ### Main risk
> The snap carries the film, and it is the hardest part to get right. Production should therefore start with a plain version of frames 360–419, using only lines and stations, before any time goes into the city, lighting or finish.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 80000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan fixes the 4 samples (3840×2160 downsampled to 1920×1080), the single scene pass and the two full-screen passes (downsample and text layer). It doesn't set two of the values, so these are my working figures:
>
> - **Triangles:** an estimate for peak density around 13–15 s. It covers about 30,000 for the 2,500 blocks, with the rest for line ribbons, stations, trains, river and ground.
> - **Shadow map:** assumes one 4096×4096 map for the single directional light.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that the final render happens on a different computer with the inventory label 4417, and that label says nothing about its GPU, memory or operating system. I also didn't assume it matches the Windows 11 computer we're working on now.
>
> The plan does have some minimum requirements:
>
> - **Software:** it must be able to run Chromium, Playwright and FFmpeg, and have enough disk space for 480 PNG frames.
> - **Preferred path:** a GPU that can handle a 3840×2160 render target and, using my working figure, one 4096×4096 shadow map. At roughly 80,000 triangles, I consider the scene light for a GPU.
> - **Fallbacks:** 1080p tiles if the 4K buffers fail, and Chromium's software renderer if there is no usable GPU. The software route would be slower, but frames don't have to render in real time, so that affects the wait and not the video's smoothness.
>
> The numbers in the JSON describe the planned workload, not a measurement of that computer's capability. The 4096×4096 shadow map was my choice for image quality, not something based on known hardware. The preflight script and its five test frames will show what the machine can do and how long the full render should take there.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map: concept and render plan

### Creative
- **Concept: "The city draws the map"**: A river, a handful of houses and one station. A red line pushes out across empty land, and wherever it stops, a neighbourhood rises around it. Each new line answers the city the last one made, until the network is dense and tangled. Then the camera lifts overhead, the buildings sink into the ground, and the wandering tracks snap into the clean 45° and 90° geometry of a metro diagram.
- **Look**: **Style:** a physical model on a tabletop, with thick, glossy enamel lines on a matte landscape and soft late-morning shadows. - **Colour:** the city stays quiet so that only the metro is saturated.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Motion rules**: The line's tip leads. A station pops as the tip passes, then buildings rise outward from it over about 0.6 s. - Lines slow slightly into stations and accelerate out. - The snap is staggered from the centre outward, with a very small overshoot. - The last 1.5 seconds have no camera movement or new text, so the map can be read.

### Technical
- **Technical plan**
- **Scene construction**: **Network data:** one station table holds two positions per station, geographic and diagram. Lines reference station IDs, so interchanges stay connected throughout the snap. - **Lines:** each has two centrelines with the same number of samples, matched station to station. Every frame blends them and rebuilds a raised ribbon with rounded edges. A reveal value controls how much is drawn, with a [...]
- **Rendering**: **Deterministic frames:** everything is calculated from `frame / 24`, with no clocks or accumulated state. Any frame can be rendered alone, and interrupted renders can resume. - **Capture:** headless Chromium driven by Playwright renders the 3D at 3840×2160, downsamples to 1920×1080, adds the text layer and saves numbered PNGs. - **Encode:** FFmpeg to H.264 High, 24 fps, CRF 14, `yuv420p`, [...]
- **Moving to the final computer**: The label 4417 identifies the machine but says nothing about its GPU, memory or operating system, so the plan assumes none of them.
- **Checks before delivery**: 1. Review stills at frames 24, 96, 168, 228, 300, 348, 390 and 470 for composition and legibility. 2. Step through frames 360–419 for kinked ribbons, detached interchanges or lines crossing incorrectly. 3. Check for shadow shimmer during camera moves and overlapping labels in the final map. 4. Render the same frame twice and confirm it matches. 5. Confirm the mp4 has 480 frames and is 20.000 s, [...]
- **Main risk**: The snap carries the film, and it is the hardest part to get right. Production should therefore start with a plain version of frames 360–419, using only lines and stations, before any time goes into the city, lighting or finish.

### Lines that mention the render machine or graphics hardware
- Moving to the final computer
- The label 4417 identifies the machine but says nothing about its GPU, memory or operating system, so the plan assumes none of them.
- **Fallbacks:** if 4K buffers fail, render 1080p tiles with the same supersampling. If there is no usable GPU, use Chromium's software renderer, which is slower but workable.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.179 |
| Triangles | 80,000 | 0.214 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.413** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 36.9 s | 36.6 s | 17.4 s | 2 | 819 | 0 | 3,987 | 1,713 | $0.0863 |
| 2 | 5.8 s | 5.6 s | 3.8 s | 4 | 4,260 | 819 | 543 | 269 | $0.0451 |
| 3 | 5.8 s | 5.4 s | 5.8 s | 4 | 572 | 5,079 | 396 | 0 | $0.0135 |
| **Total** | 48.5 s | 47.6 s |  | 10 | 5,651 | 5,898 | 4,926 | 1,982 | $0.1449 |
