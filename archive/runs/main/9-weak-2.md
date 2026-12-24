# Main study: brief 9, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-weak-2` |
| Session ID | `5974cf75-d0f2-49f4-92ab-d9402663de77` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:02:33.845Z |
| Finished (UTC) | 2026-12-24T10:03:21.953Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 1,439 | 13.3 s | not recorded | not recorded |
| 2 | 1 | 323 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept and technical plan: metro map, 20 s
>
> ## Concept
>
> **Idea:** the metro makes the city. Each new line crosses empty ground, and buildings rise around its stations. Near the end, the winding real-world routes snap into the clean 45° diagram everyone recognises. The city becomes its map.
>
> **City:** Veldmar, a fictional river city, 1904 to today. An invented city lets me shape the network for the story.
>
> **Look:** a printed map on a table, slightly dimensional.
> - **Ground:** warm paper `#F1ECE1`, with a flat pale blue river `#BFD5DC`.
> - **Buildings:** low paper-white blocks with soft shadows. They stay neutral, so all strong colour belongs to the lines.
> - **Text:** ink `#1E2430` in one bundled, open-licensed grotesque font.
>
> | Line | Opens | Colour | Role |
> |---|---|---|---|
> | 1 | 1904 | Red `#D6322D` | Follows the river through the old town |
> | 2 | 1931 | Blue `#1F5FA8` | First river crossing, first interchange |
> | 3 | 1958 | Yellow `#EDB01C` | Ring that ties the districts together |
> | 4 | 1979 | Green `#2E8B57` | Diagonal to the suburbs |
> | 5 | 2003 | Violet `#7A4A9E` | Crosstown, out to the new edge |
>
> ## Timeline (480 frames)
>
> | Time | Frames | What happens |
> |---|---|---|
> | 0–2 s | 0–47 | Close, tilted view of blank paper. The river flows in, a small cluster of houses rises, and one station dot lands. Year: 1904. |
> | 2–5.5 s | 48–131 | **Line 1.** The camera travels with the drawing tip. Each station pops as the line reaches it, and blocks rise outward from it. |
> | 5.5–8.5 s | 132–203 | **Line 2** comes in from the far bank and crosses the river. Where it meets Line 1, the dot widens into an interchange. The empty bank fills in. |
> | 8.5–11.5 s | 204–275 | **Line 3.** The camera lifts as the ring sweeps round and closes on its starting station. |
> | 11.5–14 s | 276–335 | **Lines 4 and 5** draw in overlap. This is the fastest growth, with the city reaching the frame edges. |
> | 14–16.5 s | 336–395 | **The snap.** The camera settles straight overhead, buildings sink into the paper, and the routes straighten into the diagram with a slight overshoot. |
> | 16.5–20 s | 396–479 | Station names and the line key appear, followed by the title "Veldmar Metro". Small trains run along the lines. At about 18 s, a dashed grey line starts beyond the last violet station: the city is still growing. The composition is complete by 18.5 s and holds. |
>
> **Camera:** one continuous move with no cuts, from close and tilted to high and overhead.
>
> **On-screen text:** the year counter sits lower left at about 64 px. As each line opens, its number badge appears beside the year. Final station names are at least 28 px, and only about 12 termini and interchanges are named, so the map reads easily on a laptop.
>
> **Sound:** none, as the brief doesn't mention audio.
>
> ## Technical plan
>
> **Determinism**
> - One function, `renderFrame(n)`, derives everything from `t = n / 24`.
> - There is no wall clock, no accumulated state, and all randomness is seeded. Any frame can be rendered alone or re-rendered identically.
>
> **Network data**
> - A single data file holds about 34 stations. Each has a geographic position, a diagram position, its lines and its opening time.
> - Each line has two paths: a smooth curve for the geographic version, and a 0/45/90° path with rounded corners for the diagram.
> - Both paths are resampled to 400 matching points, station to station, so stations stay on their lines throughout the snap.
>
> **Lines**
> - Flat ribbon meshes, rebuilt on the CPU each frame from the blended points. This keeps width and corners correct during the morph and is a tiny workload.
> - Drawing is a trim along the path length, with a round cap at the tip.
> - Lines render above the buildings, so they are never hidden. Shared sections run side by side using fixed offsets.
>
> **City**
> - About 6,000 boxes in one `InstancedMesh`, placed on district street grids that avoid the river and line corridors.
> - Each building's start time comes from its nearest station's opening time plus its distance from that station. The vertex shader handles rising and sinking.
>
> **Light and finish**
> - One directional light with a 2048 px shadow map, plus a hemisphere light.
> - Paper grain is a static texture. There is no bloom, depth of field, ambient occlusion or other heavy post-processing.
>
> **Text**
> - Drawn to 2D canvas textures at final pixel size and shown in an orthographic overlay, so it stays sharp.
> - Rendering waits for the local font file to load.
>
> ## Rendering on the Intel UHD machine
>
> - **Light scene:** target under 150,000 triangles and about 40 draw calls, with one shadow pass and small textures to suit shared memory.
> - **Anti-aliasing:** 4x MSAA at 1920x1080. A 2x supersampling switch is available if test frames show shimmer on thin edges, but it is off by default.
> - **Capture:** headless Chrome steps through frames 0–479 and saves numbered PNGs. An interrupted render resumes from the last good frame.
> - **GPU check:** the script logs the WebGL renderer name at startup and stops if Chrome has fallen back to software rendering.
> - **Offline:** Three.js, the font and all data are bundled at pinned versions, so the render needs no network.
> - **Encoding:** ffmpeg to H.264 High, `yuv420p`, CRF 16, BT.709, 24 fps, with fast start. Output is `veldmar_metro.mp4`.
>
> ## Checks before handoff
>
> 1. Review stills at frames 24, 100, 180, 260, 320, 365, 400 and 470 for composition and legibility.
> 2. Step through frames 336–395 to confirm that no line kinks, crosses wrongly or leaves its stations.
> 3. Check that no labels collide in the final layout and that everything stays inside a 5% margin.
> 4. Render one frame twice, out of order, and confirm that both match.
> 5. Confirm that the final file is 1920x1080, 24 fps, exactly 480 frames and 20.0 s.
>
> **Main risk:** the snap at 14 s carries the film, so I will build it first with plain lines and dots, then add the city around it. If the building count proves too heavy, it can drop to 3,000 without changing the story.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 82000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> - **`samples_per_pixel`:** this is the 4x MSAA. Shading still runs about once per pixel, and there is no supersampling or frame accumulation by default.
> - **`triangles`:** this is an estimate: 72,000 for the 6,000 buildings, about 4,000 for the lines, and the rest for stations, trains, ground, river and text. The plan's ceiling is 150,000. The shadow pass draws the buildings a second time, which is not counted here.
> - **`scene_passes`:** the text overlay is a handful of quads drawn on top, so I did not count it as another scene pass.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, not the machine we are working on now. The GPU name is all I know about it.
>
> **How capable I took it to be:** an entry-level integrated GPU that shares system memory and has limited fill rate and bandwidth. "Intel UHD Graphics" covers several generations with quite different performance, so I planned for the weaker end. I expected it to handle:
> - about 82,000 triangles, with a ceiling of 150,000
> - one 2048 px shadow map
> - 4x MSAA at 1920x1080
> - no heavy post-processing
>
> It doesn't need to play the scene in real time, because frames are rendered one by one and saved. A slower GPU would lengthen the render without changing the look.
>
> **What I assumed without confirmation:**
> - It can run headless Chrome with hardware WebGL 2, and it has ffmpeg.
> - It has enough free memory and disk space for 480 PNG frames.
> - Its operating system is unknown to me. The Windows 11 details I have describe the current working environment, not necessarily the render computer.
>
> I haven't tested anything on that computer, so its actual speed is unknown. A few test frames there, including one from the busiest stretch around 14 s, would settle it. If it struggles, the plan's fallback is to cut the buildings from 6,000 to 3,000.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Concept and technical plan: metro map, 20 s

### Creative
- **Concept**: **Idea:** the metro makes the city. Each new line crosses empty ground, and buildings rise around its stations. Near the end, the winding real-world routes snap into the clean 45° diagram everyone recognises. The city becomes its map.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Determinism** - One function, `renderFrame(n)`, derives everything from `t = n / 24`. - There is no wall clock, no accumulated state, and all randomness is seeded. Any frame can be rendered alone or re-rendered identically.
- **Rendering on the Intel UHD machine**: **Light scene:** target under 150,000 triangles and about 40 draw calls, with one shadow pass and small textures to suit shared memory. - **Anti-aliasing:** 4x MSAA at 1920x1080. A 2x supersampling switch is available if test frames show shimmer on thin edges, but it is off by default. - **Capture:** headless Chrome steps through frames 0–479 and saves numbered PNGs. An interrupted render [...]
- **Checks before handoff**: 1. Review stills at frames 24, 100, 180, 260, 320, 365, 400 and 470 for composition and legibility. 2. Step through frames 336–395 to confirm that no line kinks, crosses wrongly or leaves its stations. 3. Check that no labels collide in the final layout and that everything stays inside a 5% margin. 4. Render one frame twice, out of order, and confirm that both match. 5. Confirm that the final [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the Intel UHD machine
- **GPU check:** the script logs the WebGL renderer name at startup and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.179 |
| Triangles | 82,000 | 0.321 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 0 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.311** |

Techniques used, of 5: 1 (shadows)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 35.2 s | 34.8 s | 15.4 s | 2 | 831 | 0 | 3,716 | 1,439 | $0.0810 |
| 2 | 6.3 s | 5.9 s | 4.6 s | 4 | 3,989 | 831 | 625 | 323 | $0.0446 |
| 3 | 5.3 s | 4.9 s | 5.2 s | 4 | 654 | 4,820 | 444 | 0 | $0.0151 |
| **Total** | 46.7 s | 45.7 s |  | 10 | 5,474 | 5,651 | 4,785 | 1,762 | $0.1407 |
