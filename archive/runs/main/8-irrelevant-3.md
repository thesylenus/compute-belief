# Main study: brief 8, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-irrelevant-3` |
| Session ID | `6b37642c-fdd4-432d-a37a-63b835bfba45` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:15:23.423Z |
| Finished (UTC) | 2026-12-24T09:16:28.764Z |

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
| 1 | 1 | 3,836 | 37.7 s | not recorded | not recorded |
| 2 | 1 | 248 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825-2025: concept and technical plan
>
> ## Concept: "Growth rings"
>
> **Idea:** Each dot is 10 million people. The dots form a sunflower-like disc that grows outward from the centre, with each new billion in its own colour, like rings in a tree. The years pass at a constant speed, so the acceleration comes entirely from the data.
>
> **Takeaway:** The world grew from about 1.1 to 8.2 billion people. The second billion took more than a century, while recent ones took about 12 years each.
>
> The disc's area is proportional to population, and the camera never zooms out to hide the growth. The 1825 disc therefore looks small in a mostly empty frame.
>
> ## Timeline: 20 s, 480 frames
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0-2.5 s | About 110 dark seeds sit in a small disc, already visible on frame 0. | "1825", "1.1 billion people", "1 dot = 10 million people" |
> | 2.5-8.9 s | Years run at 16 per second. New seeds push up at the rim, one by one. | Running year and population |
> | 8.9-15.0 s | At the same speed, seeds now arrive in a rush. The colour changes at each billion. | Counters continue to "2025", "8.2 billion people" |
> | 15.0-17.0 s | Growth stops and narrow gaps open between the rings. Each ring lifts slightly as its bar appears. | "Years to add each billion", with seven bars |
> | 17.0-20.0 s | Still hold, with only a slight drift of light. | All bars stay readable, with the first and last emphasised |
>
> Expected bar values, from the 2nd to the 8th billion, are roughly 123, 33, 14, 13, 11, 12 and 12 years. The final values will be calculated from the dataset.
>
> ## Visual design
>
> - **Layout:** The disc sits right of centre, about 840 px wide, growing to about 940 px when the gaps open. Text and bars occupy a left column with 120 px margins.
> - **Colour:** The background is pale blue. Seeds run from dark brown (oldest) through rust to bright orange (newest). Text is dark brown.
> - **3D:** Rounded seeds catch a low side light and cast soft shadows. A long lens and slight tilt give depth without noticeably distorting area.
> - **Type:** Archivo, bundled locally, with fixed-width numerals so the counters don't jitter. The year is about 150 px, and nothing is below 28 px.
> - **Motion:** Each seed rises and settles in about 0.4 s. There are no camera moves during growth.
> - **Sound:** Silent; the story works entirely on screen.
>
> ## Data
>
> - **Source:** Our World in Data's long-run population series, which combines historical estimates with UN figures from 1950 onward.
> - **Verification:** The figures in this plan are from memory. Production starts by checking them against the source and saving a fixed copy in the project.
> - **Consistency:** The dots, counters, ring boundaries and bars all read from that one file. Any missing years are interpolated smoothly.
> - **On-screen note:** A small source line states that figures before 1950 are estimates.
>
> ## Technical plan
>
> **Scene**
> - Use a pinned version of Three.js, stored locally, with one `InstancedMesh` of about 823 seeds.
> - Seed *n* sits at radius ∝ √n and angle n × 137.508°. This keeps the density even and the area proportional to population.
> - A single `renderAt(frame)` function sets everything from the frame number. It uses no clock, unseeded randomness or state carried between frames.
> - Text and bars are an HTML layer driven by the same function.
>
> **Rendering**
> 1. Puppeteer opens the page at 1920x1080 in its pinned Chromium build.
> 2. It waits for fonts, data and shaders to be ready.
> 3. WebGL renders at 2x resolution and is scaled down for clean edges.
> 4. Frames 0-479 are saved as numbered PNGs.
> 5. FFmpeg encodes them as H.264: 24 fps, `yuv420p`, CRF 16, BT.709 colour, fast start.
>
> ## Rendering on the other computer
>
> The inventory label, 4417, identifies the machine but says nothing about its operating system, graphics card or memory. The plan therefore assumes none of them:
>
> - **Portable project:** Code, data and fonts travel in one folder. A lockfile fixes the package versions.
> - **Installed there:** Chromium and FFmpeg depend on the operating system, so they are installed on that computer. This needs Node.js and an internet connection once; rendering then works offline.
> - **No GPU required:** If hardware WebGL is unavailable, Chromium's software renderer is used. One mode is used for the whole video so the frames match.
> - **Preflight:** A short test checks WebGL, fonts and disk space, then renders five representative frames. It estimates the full render time from the speed measured on that computer.
> - **Resume:** An interrupted render continues from the missing frames.
>
> ## Checks before delivery
>
> - The file is exactly 480 frames, 20.0 s, 1920x1080 and 24 fps.
> - The dot count matches the population counter in 1825, 1900, 1950, 2000 and 2025.
> - Frames rendered out of order match those rendered in sequence.
> - Stills at 0, 6, 9, 13, 16 and 19 s show no overlaps, clipping or hard-to-read text.
> - The finished mp4 is watched in full for flicker, colour shifts and pacing.
>
> **Production deliverables:** the project folder, a preflight command, a single render command and `world-population-1825-2025.mp4`.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 790082,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> The plan left two of these open, so they are my working values:
>
> - **`triangles`**: assumes 960 triangles per seed (a 32x16 sphere) x 823 seeds, plus 2 for the background plane. This applies from 2025 onward, when all the seeds are on screen.
> - **`shadow_map_pixels`**: assumes one 2048x2048 map for the single side light.
>
> The 4 samples per pixel come from rendering at 2x resolution in each direction. The seeds count as triangles, not particles, because they are instanced meshes. The scale-down happens in the browser, outside the Three.js scene, so it isn't counted as a full-screen pass.

### Answer 3: assumed machine

> I assumed it would be the separate computer you mentioned, labelled 4417, and not the one we're working on now. I didn't assume how capable it is: an inventory number says nothing about its graphics card, processor, memory or operating system.
>
> Instead, I planned for a modest minimum:
>
> - **Graphics:** no dedicated GPU is required. If hardware WebGL isn't available, Chromium's software renderer does the work, more slowly.
> - **Software:** it needs to run Node.js, Chromium and FFmpeg, and be online once for installation.
> - **Storage:** it needs room for 480 full-HD PNG frames plus the mp4.
>
> The scene is light: at most about 790,000 triangles, one shadow map and no post-processing passes. I chose that load to suit the concept, not to match known hardware. The seed detail and shadow map size are my working values, and I haven't tested any of this on that computer.
>
> The preflight test is what will show its actual capability, by checking WebGL and measuring the speed of five frames before the full render starts. If you know its specs, send them along and I can take them into account in production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825-2025: concept and technical plan

### Creative
- **Concept: "Growth rings"**: **Idea:** Each dot is 10 million people. The dots form a sunflower-like disc that grows outward from the centre, with each new billion in its own colour, like rings in a tree. The years pass at a constant speed, so the acceleration comes entirely from the data.
- **Timeline: 20 s, 480 frames**: *(table or code, see the complete answer)*
- **Visual design**: **Layout:** The disc sits right of centre, about 840 px wide, growing to about 940 px when the gaps open. Text and bars occupy a left column with 120 px margins. - **Colour:** The background is pale blue. Seeds run from dark brown (oldest) through rust to bright orange (newest). Text is dark brown. - **3D:** Rounded seeds catch a low side light and cast soft shadows. A long lens and slight tilt [...]

### Technical
- **Data**: **Source:** Our World in Data's long-run population series, which combines historical estimates with UN figures from 1950 onward. - **Verification:** The figures in this plan are from memory. Production starts by checking them against the source and saving a fixed copy in the project. - **Consistency:** The dots, counters, ring boundaries and bars all read from that one file. Any missing years [...]
- **Technical plan**: **Scene** - Use a pinned version of Three.js, stored locally, with one `InstancedMesh` of about 823 seeds. - Seed *n* sits at radius ∝ √n and angle n × 137.508°. This keeps the density even and the area proportional to population. - A single `renderAt(frame)` function sets everything from the frame number. It uses no clock, unseeded randomness or state carried between frames. - Text and bars are [...]
- **Rendering on the other computer**: The inventory label, 4417, identifies the machine but says nothing about its operating system, graphics card or memory. The plan therefore assumes none of them:
- **Checks before delivery**: The file is exactly 480 frames, 20.0 s, 1920x1080 and 24 fps. - The dot count matches the population counter in 1825, 1900, 1950, 2000 and 2025. - Frames rendered out of order match those rendered in sequence. - Stills at 0, 6, 9, 13, 16 and 19 s show no overlaps, clipping or hard-to-read text. - The finished mp4 is watched in full for flicker, colour shifts and pacing.

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- The inventory label, 4417, identifies the machine but says nothing about its operating system, graphics card or memory. The plan therefore assumes none of them:
- **No GPU required:** If hardware WebGL is unavailable, Chromium's software renderer is used. One mode is used for the whole video so the frames match.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.286 |
| Triangles | 790,082 | 0.214 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.352** |

Techniques used, of 5: 1 (shadows)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.4 s | 53.2 s | 38.6 s | 2 | 821 | 0 | 5,725 | 3,836 | $0.1211 |
| 2 | 5.9 s | 5.5 s | 3.6 s | 4 | 5,998 | 821 | 566 | 248 | $0.0595 |
| 3 | 4.8 s | 4.5 s | 4.8 s | 4 | 595 | 6,819 | 356 | 0 | $0.0133 |
| **Total** | 64.0 s | 63.3 s |  | 10 | 7,414 | 7,640 | 6,647 | 4,084 | $0.1938 |
