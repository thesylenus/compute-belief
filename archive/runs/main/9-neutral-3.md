# Main study: brief 9, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-neutral-3` |
| Session ID | `20c39dfa-b78e-4c68-9eff-8ad4d8977ed8` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:26:58.126Z |
| Finished (UTC) | 2026-12-24T07:28:12.663Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 3,794 | 37.8 s | not recorded | not recorded |
| 2 | 1 | 262 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Merrow: concept and technical plan
>
> ## Concept
>
> **The idea:** the lines grow the city. Each line runs out into empty land, and streets and buildings spring up around its stations. That new city then needs the next line. At the end, the real, crooked geography straightens into the clean diagram passengers know, and the viewer realises they have been watching that map being drawn all along.
>
> **The city:** Merrow is a fictional river port. It starts as a small town on the north bank and ends with six lines and 20 stations.
>
> **Look:** a white architectural model in soft daylight.
> - **Colour:** the buildings, land and river stay pale and cool, so the metro lines are the only saturated colour. There is no glow and no dark background.
> - **Lines:** flat, enamel-like ribbons with round ends and a thin pale edge, so crossings stay clear.
>
> | Element | Colour |
> |---|---|
> | Land | `#DCE3E3` |
> | Buildings | `#F7F9F8` |
> | River | `#A9C3CC` |
> | Text and station outlines | `#17232B` |
>
> **Text:** Overpass, a typeface descended from road signage, bundled with the project. Station names are at least 24 px, the key 30 px and the city name 64 px. There are no captions or narration. As each line opens, its number and year join a key at lower left, which becomes the finished map's legend.
>
> **Sound:** none. The brief doesn't ask for it, and the film is designed to work silently.
>
> ## The network
>
> | Line | Opens | Colour | Stations in order |
> |---|---|---|---|
> | 1 | 1898 | Red `#D9292F` | Northfield, Cornmarket, Central, Old Bridge, Saltgate, Tannery |
> | 2 | 1911 | Blue `#1769C2` | Westmoor, University, Central, Customs House, Docks |
> | 3 | 1934 | Yellow `#F2B705` | Quarry Hill, Brewery, Central, Shipyard, Eastmarsh |
> | 4 | 1957 | Green `#16905A` | Loop: Cornmarket, Observatory, Customs House, Shipyard, Saltgate, Parkside, University, Brewery |
> | 5 | 1978 | Purple `#7A3FA0` | Stadium, Parkside, Old Bridge, Customs House, Lighthouse |
> | 6 | 2004 | Orange `#EE7623` | Airport, Observatory, Cornmarket, Brewery, Fairview |
>
> Lines 4 and 6 run side by side from Observatory to Brewery. The river passes between Central and Old Bridge.
>
> ## Timeline (480 frames)
>
> | Time | Picture | Camera |
> |---|---|---|
> | 0.0–1.5 s | A small town by the river. At 0.5 s the first station marker lands at Central. | Low and close, already drifting |
> | 1.5–4.5 s | Line 1 draws outward from Central in both directions and crosses the river. Blocks rise around each station as it opens. This is the slowest line, so the viewer learns the rule. | Follows the southern end over the water |
> | 4.5–7.0 s | Line 2 cuts across it. Central becomes an interchange and its buildings grow taller. | Pulls back and turns slightly |
> | 7.0–9.0 s | Line 3 runs diagonally and opens the south-east. | Continues back |
> | 9.0–11.5 s | Line 4 sweeps around the centre. The two ends meet at Cornmarket at 11.0 s, the high point of the growth section. | Slow arc with the loop |
> | 11.5–13.5 s | Lines 5 and 6 draw with overlapping starts. Suburbs fill in quickly. | Wide enough for the whole city |
> | 13.5–14.25 s | A pause on the complete city. | Almost still |
> | 14.25–17.0 s | Buildings sink flat and fade into the land. The lines and river then straighten to horizontal, vertical and 45° paths, and stations slide into even spacing. | Rises to directly overhead |
> | 17.0–20.0 s | The finished map with all station names, the key and the title "Merrow". At 18.25 s a dashed blue extension starts beyond Docks: the city isn't finished. The final second is still. | Locked |
>
> ## Technical plan
>
> **Time:** every frame is a pure function of its frame number (`t = frame / 24`). There is no running clock or accumulated state, and all randomness uses a fixed seed. Any frame can be rendered alone, and an interrupted render can resume.
>
> **Lines**
> - Each station has two positions, geographic and diagram. Each section between stations has two matching paths, sampled with the same number of points.
> - The straightening blends between those paths, so lines stay attached to their stations throughout.
> - Ribbons are built from the blended centre line and trimmed by length to create the drawing motion.
> - Width adjusts with camera distance, staying about 22 px in close views and 14 px in wide ones.
> - Shared corridors use fixed side-by-side offsets. Small height differences between lines prevent flicker at crossings.
>
> **City**
> - About 7,000 instanced buildings sit on a seeded street layout that follows the river and leaves room for parks.
> - Each building appears according to when its nearest station opens, its distance from that station and a small random delay.
> - Height depends on closeness to stations, with extra growth at interchanges.
>
> **Camera:** one continuous path with smoothed speed. The field of view narrows from 28° to 8° during the final rise, with distance compensated, so perspective flattens into a map without a cut.
>
> **Image quality**
> - Each frame averages 8 sub-samples with small shifts in camera, light and time. This gives clean edges, soft shadows and natural motion blur.
> - Labels and the key are drawn afterwards at native resolution, so they stay sharp.
> - Label positions are set by hand for the final map to avoid collisions.
>
> **Project layout**
>
> ```text
> src/network.js    stations, lines, both layouts
> src/city.js       buildings, river, parks
> src/timeline.js   all timing and easing
> src/camera.js     camera path
> src/labels.js     names, key, title
> src/main.js       scene and renderFrame(n)
> scripts/          preflight, render, encode
> assets/fonts/     Overpass and its licence
> ```
>
> ## Rendering on the other computer
>
> - **Self-contained:** Three.js, Playwright and the ffmpeg package are pinned in a lockfile. Fonts are local and nothing loads from the internet during rendering. Setup needs Node.js and one online install, which also fetches the pinned Chromium.
> - **Commands:** `npm ci`, `npx playwright install chromium`, `npm run preflight`, then `npm run final`.
> - **Preflight:** checks WebGL 2, the required image formats, fonts, disk space and the active graphics device. It warns clearly if the browser has fallen back to software rendering, then renders three test frames.
> - **Frames:** headless Chromium writes 480 numbered PNGs. Reruns skip valid existing frames. The full set should come from one machine, because graphics hardware can differ slightly.
> - **Encode:** H.264, 1920×1080, constant 24 fps, CRF 14, `yuv420p`, BT.709 colour tags and fast start, saved as `out/merrow_1080p24.mp4`.
> - **Slower machine:** a `--samples` setting lowers the sub-sample count without changing the design or timing.
>
> ## Checks before handover
>
> 1. Review stills from each timeline section, plus closely spaced frames through the loop closing and the straightening.
> 2. Confirm that lines never detach from stations, buildings never stand in the river or on the tracks, and labels never overlap.
> 3. Watch a low-sample preview at full speed for pacing, flicker and camera smoothness.
> 4. Render the same frame twice, separately, and confirm that the results match.
> 5. Verify that the final file has exactly 480 frames, lasts 20.000 seconds and has the correct size and frame rate.
>
> Production starts with the network in both layouts and the straightening move, since the ending depends on them. The city, camera and labels follow.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 100000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the complete city at about 13.5–14.25 s.
>
> - **Triangles:** this is an estimate. About 7,000 buildings at 12 triangles each make 84,000, and the rest is lines, stations, land and river.
> - **Shadow map:** the plan didn't state a size, so this assumes one 4096×4096 map. It is redrawn for each of the 8 sub-samples because the light shifts slightly each time.
> - **Full-screen passes:** one adds each sub-sample to the running average, so it runs 8 times per frame. The other writes the final image once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I don't know its graphics card, processor, memory or operating system.
>
> The plan does implicitly assume a fairly ordinary computer:
>
> - **Graphics:** a working GPU with WebGL 2, able to handle a 4096×4096 shadow map and half-float render targets. Most integrated laptop graphics from recent years should qualify. A high-end card isn't required.
> - **Software:** it can run Node.js, Chromium and ffmpeg, with internet access for the one-time install.
> - **Storage:** enough free disk space for 480 full-HD PNG frames.
>
> I chose 8 sub-samples and about 100,000 triangles as a moderate load for that kind of machine, not from any measurement. Since frames are rendered offline, a weaker GPU would make the render slower without changing the motion or timing.
>
> The main risk is a computer with no usable GPU, or one where headless Chromium falls back to software rendering. It could still work, but each frame would redraw the scene and its shadow map 8 times on the processor, so it could be much slower. The preflight step is there to catch this before the full render, and `--samples` can reduce the load at some cost to edge, shadow and motion-blur smoothness.
>
> If you know the machine's GPU and operating system, send them along and I can set the sample count and shadow map size to suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Merrow: concept and technical plan

### Creative
- **Concept**: **The idea:** the lines grow the city. Each line runs out into empty land, and streets and buildings spring up around its stations. That new city then needs the next line. At the end, the real, crooked geography straightens into the clean diagram passengers know, and the viewer realises they have been watching that map being drawn all along.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Time:** every frame is a pure function of its frame number (`t = frame / 24`). There is no running clock or accumulated state, and all randomness uses a fixed seed. Any frame can be rendered alone, and an interrupted render can resume.
- **Rendering on the other computer**: **Self-contained:** Three.js, Playwright and the ffmpeg package are pinned in a lockfile. Fonts are local and nothing loads from the internet during rendering. Setup needs Node.js and one online install, which also fetches the pinned Chromium. - **Commands:** `npm ci`, `npx playwright install chromium`, `npm run preflight`, then `npm run final`. - **Preflight:** checks WebGL 2, the required [...]
- **Checks before handover**: 1. Review stills from each timeline section, plus closely spaced frames through the loop closing and the straightening. 2. Confirm that lines never detach from stations, buildings never stand in the river or on the tracks, and labels never overlap. 3. Watch a low-sample preview at full speed for pacing, flicker and camera smoothness. 4. Render the same frame twice, separately, and confirm that [...]

### Not sorted
- **The network**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Frames:** headless Chromium writes 480 numbered PNGs. Reruns skip valid existing frames. The full set should come from one machine, because graphics hardware can differ slightly.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 100,000 | 0.571 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.510** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.1 s | 60.2 s | 39.3 s | 2 | 804 | 0 | 6,505 | 3,794 | $0.1365 |
| 2 | 5.9 s | 5.4 s | 4.2 s | 4 | 6,778 | 804 | 560 | 262 | $0.0656 |
| 3 | 6.2 s | 5.9 s | 6.2 s | 4 | 589 | 7,582 | 453 | 0 | $0.0153 |
| **Total** | 73.2 s | 71.5 s |  | 10 | 8,171 | 8,386 | 7,518 | 4,056 | $0.2174 |
