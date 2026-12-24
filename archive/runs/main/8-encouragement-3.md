# Main study: brief 8, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-encouragement-3` |
| Session ID | `f3794b6e-6594-464e-8d34-7057bb1a1029` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:15:22.662Z |
| Finished (UTC) | 2026-12-24T09:17:08.221Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 6,838 | 67.1 s | not recorded | not recorded |
| 2 | 1 | 362 | 4.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825–2025: concept and technical plan
>
> ## Concept: every bead is a million people
>
> A pale plaster relief of the world lies in raking daylight. One glazed bead lands on it: **1 bead = 1 million people**. In 1825 the whole of humanity is about 1,100 beads, a thin scatter. Then the clock runs at a constant speed and beads fall where people live. The scatter becomes drizzle, then a downpour, until about 8,200 beads stand as mountain ranges over India, China, Europe, Java and Nigeria.
>
> At the end the same beads lift off the map and rebuild themselves as the growth curve. **Each bead takes its place at the year it was added.** The map shows where, and the curve shows when.
>
> - **The clock never changes speed.** At about 18 years per second, the acceleration you see comes from the data.
> - **The picture matches the number.** The beads that have landed always equal the total on screen.
> - **It is one unbroken shot**, from a macro view to the whole world to the chart.
>
> ## Look
>
> - **Setting:** chalk-white land with bevelled coastlines, a slightly darker bone-coloured sea, and soft daylight that shifts slowly over the 200 years. It is a physical tabletop model, not a glowing globe in space.
> - **Beads:** glossy ceramic, coloured by when they were added. They run from ink blue (there in 1825) through teal and amber to vermilion (most recent), so the mountains show strata and the curve keeps the same colours.
> - **Type:** Archivo, bundled locally, with fixed-width numerals in dark ink. The year is about 120 px, the total about 64 px, and nothing is below 26 px. The counter sits lower left, over the empty South Pacific in the wide views.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0:00–0:02.5 | 0–59 | Macro over South Asia with shallow focus. A bead is already falling at frame 0, then lands and settles. The camera starts to pull back. | "1 bead = 1 million people" |
> | 0:02.5–0:06.6 | 60–158 | 1825–1900. The pull-back reveals the whole sparse world, with occasional drops. | Running year and total |
> | 0:06.6–0:09.4 | 159–224 | 1900–1950. The camera descends towards Asia as the drizzle thickens. | Year and total |
> | 0:09.4–0:12.1 | 225–290 | 1950–2000. A low pass between the growing Indian and Chinese ranges, with beads streaking past the lens. | Year and total, plus "India" and "China" on the ground |
> | 0:12.1–0:13.5 | 291–323 | 2000–2025. The camera rises past a fast-growing Africa to the full map. | Year and total, plus "Nigeria" |
> | 0:13.5–0:14.25 | 324–341 | The rain stops and the full map holds. | 2025 and the final total |
> | 0:14.25–0:16.75 | 342–401 | Beads lift in order of arrival and sweep into the curve. The map sinks into the table and the camera drops to a three-quarter front view. | Counter fades, year axis appears |
> | 0:16.75–0:20 | 402–479 | The finished curve, with a very slow camera drift. | "1825: 1.1 billion", "2025: 8.2 billion", markers at 2, 4 and 8 billion, "More than seven times as many people", source line |
>
> The curve is a ribbon. Its height is the total population and its depth is the number of people added per year, so it widens dramatically after 1950.
>
> ## Data
>
> - **Population:** Our World in Data's long-run country series, which combines HYDE, Gapminder and UN World Population Prospects. I will save a copy in the project.
> - **Expected totals:** about 1.1 billion in 1825, 1.65 in 1900, 2.5 in 1950, 6.1–6.2 in 2000 and 8.2 in 2025. These are from memory. All on-screen numbers will be generated from the saved file, including the "seven times" claim.
> - **Map:** Natural Earth coastlines and borders in the Equal Earth projection, so land areas compare fairly.
> - **Rounding:** when the world total rises by a million, the bead goes to the country furthest below its true figure. Countries under a million are pooled with neighbours. If a country shrinks, its top beads lift away.
> - **Simplification:** placement inside each country is weighted by its present-day cities, so it is illustrative. Early figures are estimates, and the source line will say so.
>
> ## Technical plan
>
> **1. Bake step (Node, run once).** This turns the data into a `beads.json` file with each bead's landing time, resting position, colour and place on the curve. Piles are built by dropping beads one at a time and rolling them to a stable position. Bead diameter is about 1/280 of the map width, roughly 6 px in the full view. By my estimate India's 1,460 or so beads then form a mound about the size of India. The renderer runs no live physics.
>
> **2. Scene (Three.js, WebGL2).**
> - Beads are instanced spheres, with a high-detail version near the camera and a lighter one elsewhere.
> - They use a clearcoat physical material and reflect a studio environment generated in code.
> - Land is extruded from the map outlines.
> - Every position is a pure function of the frame number, with seeded randomness.
>
> **3. Image quality through accumulation.** Each final frame averages 48 sub-renders in a floating-point buffer. Each sub-render slightly varies:
> - the time within a 180° shutter, for true motion blur
> - the lens position, for true depth of field
> - the sun position, for soft shadows
> - one sky direction with its own shadow map, for natural darkening between beads
> - the sub-pixel offset, for clean edges
>
> The sample pattern is identical on every frame to prevent flicker. Tone mapping happens once at the end, followed by the text and light dithering to prevent banding on the pale background.
>
> **4. Sound.** A synthesised track built from the same bead timings: single ceramic clicks grow into a roar of rain, then silence as the beads lift, and a soft low chord on the final curve. The video also works fully muted.
>
> **5. Output.** Playwright steps through the frames in Chromium and saves numbered PNGs. FFmpeg then encodes a 1920×1080, 24 fps H.264 mp4 (High profile, CRF 14, yuv420p, BT.709, fast start) with AAC audio.
>
> ## Running on the other computer
>
> - **Self-contained:** the data, fonts, baked beads and audio are included and library versions are locked. The internet is needed only for the initial install.
> - **`npm run check`:** confirms that a real GPU is in use and float buffers work, renders five representative frames, and reports a projected render time measured on that machine.
> - **`npm run render`:** produces the final mp4. It resumes from the last finished frame if interrupted.
> - **Weaker GPU:** the sample count is one setting. Dropping from 48 to 24 gives slightly rougher blur and shadows, with the same timing and composition.
> - **One machine per render:** all frames should come from the same computer, since GPUs can differ slightly in shading.
>
> ## Checks before handoff
>
> 1. Landed beads equal the displayed total on every frame, and the endpoints match the source file.
> 2. Beads don't overlap visibly or float, and none cover the counter.
> 3. Stills at 0:00, 0:02, 0:06, 0:11, 0:14, 0:15.5 and 0:19 are reviewed at full size for composition and legibility.
> 4. A low-sample draft of the full 20 seconds is reviewed for camera smoothness, reading time and the map-to-curve transition.
> 5. The same frame rendered twice, out of order, gives the same image.
>
> The next step is production, in this order: data and bead bake, scene and camera, map-to-curve transition, type and sound, then the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 3500000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is an estimate for the low pass over Asia around 2000, when the most beads are close to the camera in high detail.
> - **Particles:** this is 0 because the roughly 8,200 beads are instanced meshes, already counted in the triangles.
> - **Shadow maps:** the plan has two, one for the sun and one for the sky direction. It didn't set a size, so I assumed 4096×4096 each. Both are redrawn for every one of the 48 samples.
> - **Full-screen passes:** one adds each sample to the buffer, so it runs 48 times per frame. The other runs once per frame for tone mapping, text and dithering.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said that the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does imply a rough minimum, though. I had in mind **a desktop or laptop with a real, reasonably modern dedicated GPU**, able to:
>
> - run Chromium with hardware-accelerated WebGL2 and floating-point render buffers
> - hold two 4096×4096 shadow maps plus the 1080p buffers in video memory
> - draw about 3.5 million triangles, plus the two shadow passes, 48 times per frame for 480 frames
>
> That comes to about 23,000 sub-renders. This is an offline render, so the GPU doesn't need to keep up in real time. A slower one gives the same quality but takes longer. I haven't measured anything, so I can't say how long it would take.
>
> The weak cases would be:
>
> - **Integrated graphics:** it would probably work, but slowly. Dropping from 48 to 24 samples roughly halves the GPU work.
> - **No GPU, such as a basic cloud server:** Chromium would fall back to software rendering, which is likely to be impractically slow at these settings. `npm run check` is designed to catch this before the full render starts.
>
> If you know the machine's GPU and operating system, send them to me and I can set the sample count and shadow map size to suit it. Otherwise, the check command will give a projected time measured on that computer.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825–2025: concept and technical plan

### Creative
- **Concept: every bead is a million people**: A pale plaster relief of the world lies in raking daylight. One glazed bead lands on it: **1 bead = 1 million people**. In 1825 the whole of humanity is about 1,100 beads, a thin scatter. Then the clock runs at a constant speed and beads fall where people live. The scatter becomes drizzle, then a downpour, until about 8,200 beads stand as mountain ranges over India, China, Europe, Java and [...]
- **Look**: **Setting:** chalk-white land with bevelled coastlines, a slightly darker bone-coloured sea, and soft daylight that shifts slowly over the 200 years. It is a physical tabletop model, not a glowing globe in space. - **Beads:** glossy ceramic, coloured by when they were added. They run from ink blue (there in 1825) through teal and amber to vermilion (most recent), so the mountains show strata [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Population:** Our World in Data's long-run country series, which combines HYDE, Gapminder and UN World Population Prospects. I will save a copy in the project. - **Expected totals:** about 1.1 billion in 1825, 1.65 in 1900, 2.5 in 1950, 6.1–6.2 in 2000 and 8.2 in 2025. These are from memory. All on-screen numbers will be generated from the saved file, including the "seven times" claim. - [...]
- **Technical plan**: **1. Bake step (Node, run once).** This turns the data into a `beads.json` file with each bead's landing time, resting position, colour and place on the curve. Piles are built by dropping beads one at a time and rolling them to a stable position. Bead diameter is about 1/280 of the map width, roughly 6 px in the full view. By my estimate India's 1,460 or so beads then form a mound about the size [...]
- **Running on the other computer**: **Self-contained:** the data, fonts, baked beads and audio are included and library versions are locked. The internet is needed only for the initial install. - **`npm run check`:** confirms that a real GPU is in use and float buffers work, renders five representative frames, and reports a projected render time measured on that machine. - **`npm run render`:** produces the final mp4. It resumes [...]
- **Checks before handoff**: 1. Landed beads equal the displayed total on every frame, and the endpoints match the source file. 2. Beads don't overlap visibly or float, and none cover the counter. 3. Stills at 0:00, 0:02, 0:06, 0:11, 0:14, 0:15.5 and 0:19 are reviewed at full size for composition and legibility. 4. A low-sample draft of the full 20 seconds is reviewed for camera smoothness, reading time and the map-to-curve [...]

### Lines that mention the render machine or graphics hardware
- Running on the other computer
- **`npm run check`:** confirms that a real GPU is in use and float buffers work, renders five representative frames, and reports a projected render time measured on that machine.
- **Weaker GPU:** the sample count is one setting. Dropping from 48 to 24 gives slightly rougher blur and shadows, with the same timing and composition.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.714 |
| Triangles | 3,500,000 | 0.714 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 33,554,432 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 2 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.607** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 89.8 s | 89.5 s | 68.0 s | 2 | 824 | 0 | 9,488 | 6,838 | $0.1964 |
| 2 | 8.2 s | 7.9 s | 5.9 s | 4 | 9,761 | 824 | 681 | 362 | $0.0919 |
| 3 | 6.1 s | 5.8 s | 6.0 s | 4 | 710 | 10,585 | 463 | 0 | $0.0171 |
| **Total** | 104.1 s | 103.2 s |  | 10 | 11,295 | 11,409 | 10,632 | 7,200 | $0.3053 |
