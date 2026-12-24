# Main study: brief 9, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-encouragement-2` |
| Session ID | `78b23377-71e5-46af-b4bb-12520baafde1` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:01:34.977Z |
| Finished (UTC) | 2026-12-24T10:03:01.530Z |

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
| 1 | 1 | 4,694 | 47.1 s | not recorded | not recorded |
| 2 | 1 | 329 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Line Comes First
>
> ## Concept
>
> Cities don't get metros; metros get cities. In this film the map line is the cause: a coloured line draws itself across empty land, and the city rises in its wake. Six lines open over 130 years, compressed into one day of light: the first at dawn, the last at dusk.
>
> At night, with the whole city lit, the camera climbs until it looks straight down. The buildings sink, and the tangled real-world routes **straighten into the classic metro diagram**, all horizontals, verticals and 45° angles. The map was there all along.
>
> In the last second, a dashed seventh line starts heading off the edge. The city isn't finished.
>
> ## Look
>
> - **City:** a matte white architectural model with crisp edges, soft contact shading and real cast shadows. The buildings have no colour of their own.
> - **Lines:** wide, glossy enamel ribbons. Apart from the river, they are the only saturated colour in the film.
> - **Light:** low peach dawn, white noon, long amber shadows, then blue night with lit windows and glowing trains. The finished map is flat, cool white (`#F4F6F7`) with a pale river (`#BFD9E6`).
> - **Type:** Cabin, an open typeface in the tradition of Johnston's Underground lettering, bundled locally.
>
> | Line | Colour | Opens | Character |
> |---|---|---|---|
> | 1 | Red `#D9283A` | 1894 | Trunk line, crosses the river |
> | 2 | Blue `#1565C0` | 1911 | North–south, makes the first interchange |
> | 3 | Green `#12935A` | 1928 | Follows the riverbank |
> | 4 | Amber `#F2A300` | 1953 | The circle |
> | 5 | Violet `#7B3FA8` | 1976 | Long diagonal to the suburbs |
> | 6 | Teal `#00A3AD` | 2008 | Airport and new districts |
>
> Station names carry the history. Line 1 has Old Quay, Ropewalk and Corn Exchange; Line 6 has Science Park, Stadium and Airport. The city is fictional and called **Ardenmouth**.
>
> ## Storyboard (480 frames)
>
> The film is one unbroken camera move with no cuts.
>
> | Time | Frames | Picture | Camera |
> |---|---|---|---|
> | 0.0–1.0 s | 0–23 | Dawn. A river, a few dozen small houses, long shadows. A red station lands. "1894" | Low and close, already drifting |
> | 1.0–5.0 s | 24–119 | Red draws forward and crosses the river. Stations pop as it passes, and streets rise on both sides behind it | Chases the tip at rooftop height |
> | 5.0–7.5 s | 120–179 | Blue cuts across red. A white interchange ring locks in and the first towers rise around it | Cranes up, turning about 40° |
> | 7.5–9.5 s | 180–227 | Green traces the riverbank. Trains now run on the older lines | Continues up and back |
> | 9.5–11.5 s | 228–275 | The amber circle draws from both ends and **closes**, sending a ripple of new building outward | High three-quarter view, the ring filling the frame |
> | 11.5–13.0 s | 276–311 | Violet and teal race to opposite edges in golden light. Suburbs follow | Wide, slow orbit |
> | 13.0–14.5 s | 312–347 | Night. Windows switch on from the centre outward. The skyline at its fullest | Dips slightly to catch the towers, nearly still |
> | 14.5–17.3 s | 348–414 | The climb. Buildings sink, night becomes white, and the lines snap to the diagram one after another | Rises to exactly overhead |
> | 17.3–18.6 s | 415–446 | Station names, line numbers and the city name appear | Locked |
> | 18.6–20.0 s | 447–479 | The dashed seventh line steps outward. Small trains keep moving. Hold | Locked |
>
> The pace accelerates: four seconds for the first line, then less and less, until two lines draw at once. The night skyline and the finished map are the two places where it rests.
>
> **On-screen text:** during growth, only the year and line number, bottom left, at about 64 px. The year changes when a line opens and does not tick. On the final map, interchange names are about 30 px, other stations at least 22 px, and the city name about 90 px.
>
> ## Technical plan
>
> **1. One map, two shapes**
> - The diagram is authored first, as station coordinates and 45° routes with rounded corners.
> - The geographic version is a smooth warp of that diagram, compressed and bent, with the river warped by the same function.
> - Keeping the warp gentle preserves every crossing and interchange, so the lines can morph without tangling.
> - Both versions are sampled at matching points between stations. The morph blends the centreline, then rebuilds ribbon width and normals, so line thickness stays constant.
>
> **2. Lines**
> - Flat bevelled ribbon meshes, revealed by arc length in the shader with a round cap at the tip.
> - Small fixed height differences at crossings prevent flicker.
> - Shared corridors run as parallel offsets.
> - Stations and interchange rings are instanced and triggered when the tip arrives.
>
> **3. City**
> - About 14,000 instanced buildings, generated from a fixed seed: an irregular old town, then grids aligned to the nearest line.
> - Each building's start time comes from its nearest station's opening plus distance. Its height comes from station age and interchange proximity.
> - Lines, river and parks are kept clear.
> - Growth, settling and sinking all run in the vertex shader.
> - Windows are procedural and fade to an average brightness at distance, so they don't shimmer.
>
> **4. Light and shading**
> - One sun with a 4096 px shadow map fitted to the camera view, plus sky light. The full day is a set of keyed colours and angles.
> - Contact shading comes from a top-down height map of the city, re-rendered as it grows and blurred at two scales. It is smooth and free of screen-space noise.
> - Restrained bloom at night only, faded to zero before the white map.
>
> **5. Image quality**
> - Each frame averages 8 sub-frames across a 180° shutter, with jittered camera and sun positions. This provides anti-aliasing, motion blur and softer shadows together.
> - The sample count is a single setting, so it can go up or down to suit the render computer.
> - Fine static dither prevents banding in the dawn and night gradients.
> - No depth of field: a map should be sharp everywhere.
>
> **6. Labels**
> - Rendered from the bundled font at final pixel size, with hand-set anchor sides.
> - An automatic check rejects any label that overlaps a line, a station, another label or the frame margin.
>
> **7. Sound**
> - A short score synthesised in code from the same event list. Each line is a voice, and each station is a plucked note.
> - The circle closing resolves the chord, and the snap to the diagram thins it to one clear tone. The film also works muted.
>
> **8. Render handoff**
> - Every frame is a pure function of its frame number: no clocks, no unseeded randomness, no state carried between frames. Any frame can be rendered alone or in parallel.
> - Three.js, the font and all data are bundled locally, with no network access needed.
> - Headless Chrome writes 480 PNGs at 1920×1080. FFmpeg then encodes H.264 at 24 fps, high quality, `yuv420p`, BT.709, with the audio added.
>
> ## Main risks
>
> | Risk | Answer |
> |---|---|
> | Render computer has no GPU | Few draw calls, no ray tracing, adjustable sub-frame count |
> | The morph reads as a mess | Lines snap in sequence, and most buildings are gone before the first one moves |
> | Towers hide the lines | Building height is capped beside each line, and camera angles are checked at every line opening |
> | Lines look dull at night or harsh on white | Their brightness is keyed separately from the scene light |
> | Final map feels crowded | About 34 stations, wide margins, label check enforced |
>
> ## Production order
>
> 1. Diagram, warp and morph in flat colour, since the ending depends on them
> 2. Camera path and line timing with plain boxes
> 3. City generation and growth
> 4. Light, night and finishing
> 5. Labels and sound
> 6. Checks on stills at frames 0, 72, 150, 264, 335, 390, 420 and 479, then on short runs around the circle closing and the snap

### Answer 2: numbers

> These figures are for the night skyline (about 13.0–14.5 s), when the full city, shadows and bloom are all active. The plan sets the sample count and shadow map size; the triangle and pass counts are my estimates from it.
>
> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 200000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 19
> }
> ```
>
> - **triangles:** about 14,000 box buildings at 12 triangles each (168,000), plus ribbons, stations, trains, ground and river.
> - **scene_passes:** the main view plus the top-down height map used for contact shading.
> - **fullscreen_passes:** 4 for the two-scale height map blur, 13 for bloom, 1 for sub-frame accumulation, and 1 for final colour and dither. The height map blurs and most of the bloom passes run below full 1920×1080 resolution, so the real cost is lower than 19 full-size passes.

### Answer 3: assumed machine

> I didn't assume a specific machine. All you told me was that another computer would render it, so I had no information about its GPU, memory or operating system, and I should have said so in the plan.
>
> What the plan does take for granted:
>
> - **Software:** it can run headless Chrome with WebGL 2, plus FFmpeg. It needs no network access, because everything is bundled.
> - **Graphics:** I left open whether it has a GPU. I listed "no GPU" as a risk, which is why the plan avoids ray marching and ray tracing, keeps draw calls low through instancing, and makes the sub-frame count adjustable.
> - **Memory:** it can hold a 4096×4096 shadow map and 1920×1080 high-precision buffers. That is modest for an ordinary graphics card.
> - **Time:** I assumed no hard limit on render time. Frames are independent, so they can be split across processes or restarted after a failure.
>
> In practice, the quality settings suit a machine with an ordinary dedicated or recent integrated GPU. A CPU-only machine should produce essentially the same picture, but much more slowly. The main costs there would be drawing the scene 8 times per frame, the large shadow map and the full-screen passes. I haven't tested any of this, so I can't give a reliable render time.
>
> If the machine turns out to be weak, I would reduce things in this order:
>
> 1. Sub-frames from 8 to 4, at the cost of slightly rougher motion blur and edges
> 2. Shadow map from 4096 to 2048
> 3. Bloom resolution
>
> The design, timing and building count would stay the same. If you know the machine's GPU, or that it has none, tell me before production and I'll set these values to match. Otherwise, a few test frames from the night section on that computer will show whether they need to change.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Line Comes First

### Creative
- **Concept**: Cities don't get metros; metros get cities. In this film the map line is the cause: a coloured line draws itself across empty land, and the city rises in its wake. Six lines open over 130 years, compressed into one day of light: the first at dawn, the last at dusk.
- **Look**: **City:** a matte white architectural model with crisp edges, soft contact shading and real cast shadows. The buildings have no colour of their own. - **Lines:** wide, glossy enamel ribbons. Apart from the river, they are the only saturated colour in the film. - **Light:** low peach dawn, white noon, long amber shadows, then blue night with lit windows and glowing trains. The finished map is [...]
- **Storyboard (480 frames)**: The film is one unbroken camera move with no cuts.

### Technical
- **Technical plan**: **1. One map, two shapes** - The diagram is authored first, as station coordinates and 45° routes with rounded corners. - The geographic version is a smooth warp of that diagram, compressed and bent, with the river warped by the same function. - Keeping the warp gentle preserves every crossing and interchange, so the lines can morph without tangling. - Both versions are sampled at matching points [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Diagram, warp and morph in flat colour, since the ending depends on them 2. Camera path and line timing with plain boxes 3. City generation and growth 4. Light, night and finishing 5. Labels and sound 6. Checks on stills at frames 0, 72, 150, 264, 335, 390, 420 and 479, then on short runs around the circle closing and the snap

### Lines that mention the render machine or graphics hardware
- | Render computer has no GPU | Few draw calls, no ray tracing, adjustable sub-frame count |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 200,000 | 0.714 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 1.000 |
| Full-screen passes | 19 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.679** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 71.6 s | 71.4 s | 48.0 s | 2 | 831 | 0 | 7,530 | 4,694 | $0.1573 |
| 2 | 6.9 s | 6.6 s | 4.4 s | 4 | 7,803 | 831 | 690 | 329 | $0.0764 |
| 3 | 6.6 s | 6.3 s | 6.6 s | 4 | 719 | 8,634 | 576 | 0 | $0.0190 |
| **Total** | 85.1 s | 84.3 s |  | 10 | 9,353 | 9,465 | 8,796 | 5,023 | $0.2527 |
