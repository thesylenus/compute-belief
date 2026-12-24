# Main study: brief 8, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-neutral-2` |
| Session ID | `804fab02-f4aa-4b56-a1ce-87faaace06e6` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:18:45.098Z |
| Finished (UTC) | 2026-12-24T07:19:51.550Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 3,580 | 34.2 s | not recorded | not recorded |
| 2 | 1 | 169 | 1.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1826–2026: concept and technical plan
>
> ## Concept: "Nine floors"
>
> The world is an open-sided building where **one figure is one million people** and **each full floor holds one billion**. We start in 1826, with one full floor and a few people on the second. Time then runs at a constant speed, so viewers feel the change in pace: the second floor takes about seven seconds to fill, while the later ones take about one second each.
>
> **Takeaway:** the population grew from about 1.1 billion to 8.3 billion, and the wait for each new billion shrank from more than a century to about a dozen years.
>
> The number of figures always matches the data, and arrivals represent net growth (births minus deaths). The drizzle of figures becoming a downpour is therefore the real growth in numbers, not an added effect.
>
> ## Timeline (480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0–2 s | Eye-level view among the figures on the first floor, with the clock held at 1826. The camera starts to pull back. | "1826", "1.1 billion people", "1 figure = 1 million people" |
> | 2–9.1 s | 1826 to about 1927. Figures drop in sparsely, and floor two fills from left to right like a progress bar. The camera eases out to show the building. | Running year and total. When the floor fills: "2 billion · 1927" |
> | 9.1–12.4 s | About 1927 to 1974. Arrivals thicken, and floors three and four fill. | "3 billion · 1960", "4 billion · 1974" |
> | 12.4–16 s | 1974 to 2026. A steady downpour fills floors five to eight at nearly one per second, and floor nine begins. | A label lands as each floor fills |
> | 16–17.5 s | Arrivals stop and the camera settles on the full building. Between the year labels, the gaps appear from bottom to top. | About "+33 years, +14, +13, +11, +12, +12" |
> | 17.5–20 s | Still hold for reading, with only a very slight camera drift. | "2026", "8.3 billion people", "1826: 1.1 billion", and a small source line |
>
> The clock runs at 200 years in 14 seconds, about 14.3 years per second, with no easing. Speeding it up or slowing it down would distort the story.
>
> ## Look
>
> - **Style:** a clean architectural model in daylight, with thin white floors, simple matte figures and soft shadows.
> - **Colour:** pale sky-blue background `#BFD7E0` and ink-navy figures `#1D2B4F` with slight tonal variation. New arrivals are vermilion `#F0472B` and fade to navy over about 0.6 seconds, so red always means "just added".
> - **Final layout:** year and total in a left column, building across the centre and right, and floor labels at its right edge. Everything stays inside a 5% safe margin.
> - **Type:** Archivo, bundled locally, with fixed-width numerals so the counter doesn't jitter. The year is about 150 px, the total about 64 px and labels at least 30 px. The source line is about 24 px.
> - **Sound:** soft patter that follows the arrival rate, with one low note per completed floor. The video must also make full sense when muted.
>
> ## Data
>
> - **1950–2026:** UN World Population Prospects 2024, using the medium projection for the most recent years.
> - **Before 1950:** Our World in Data's long-run series, based on HYDE and Gapminder. These are estimates, so the display is rounded to 0.1 billion.
> - **Approximate anchors, to be checked against the sources in production:**
>
> | Year | Billions | Year | Billions |
> |---|---|---|---|
> | 1826 | 1.1 | 1974 | 4.0 |
> | 1850 | 1.3 | 1987 | 5.0 |
> | 1900 | 1.65 | 1998 | 6.0 |
> | 1927 | 2.0 | 2010 | 7.0 |
> | 1950 | 2.5 | 2022 | 8.0 |
> | 1960 | 3.0 | 2026 | 8.3 |
>
> - Values are stored in a local JSON file and interpolated with a monotone curve, so there are no false dips or overshoots.
> - Milestone years and gaps are **calculated from this series**, not typed in. Some may differ by a year from the UN's ceremonial dates, such as 1999 for six billion and 2011 for seven billion.
>
> ## Technical plan
>
> **Scene**
> - Use a pinned version of Three.js, with all code, fonts and data stored locally.
> - Each floor is a 50 × 20 grid with 1-unit spacing and 4.4 units between floors. It fills column by column from the left.
> - About 8,300 figures share one `InstancedMesh`. Each is a low-poly capsule body and head, about 1.7 units tall.
> - Figure *i* arrives when the population curve crosses *i* million. It falls about 2 units over 8 frames, with a small squash on landing.
> - Small seeded variations in rotation, height and tone stop the crowd looking stamped out.
> - Each floor slab fades in just before its first figure arrives.
>
> **Camera and light**
> - A 25° perspective lens keeps the floors close to equal in size on screen.
> - The camera ends about 10° above horizontal, so the rows on each floor remain visible under the slab above.
> - One continuous, smoothed pull-back follows the height of the building, with no cuts.
> - Lighting is one shadow-casting directional light from the front left plus a hemisphere fill. There is no bloom, depth of field or heavy post-processing.
>
> **Text**
> - Text is an HTML layer above the canvas. Floor labels are positioned by projecting 3D anchor points through the camera.
>
> **Deterministic rendering**
> - A single `renderFrame(n)` function calculates everything from `t = n / 24`. It uses no real-time clock, unseeded randomness or state carried between frames, so any frame can be rendered alone or again.
> - The page signals when fonts, data and shaders are ready, and capture waits for that signal.
>
> **Final output on the other computer**
> 1. Playwright opens the page in headless Chromium at 1920×1080, with the WebGL canvas supersampled at 2×.
> 2. It steps through frames 0–479 and saves numbered PNGs. An interrupted render can resume from the last good frame.
> 3. A script generates the soundtrack as a WAV from the same arrival data.
> 4. FFmpeg encodes H.264 at 24 fps, CRF 16, `yuv420p`, BT.709, with AAC audio and `+faststart`.
>
> The package will include a lockfile, one render command and a short README. It will also have a software-rendering fallback in case that computer has no usable GPU.
>
> ## Checks before handoff
>
> - Test stills at 0, 5, 9.1, 12.4, 16 and 19 seconds for overlap, legibility and framing.
> - Confirm that the figure count matches the displayed total at every milestone.
> - Confirm that the busiest section (12–16 s) reads as people arriving, not flicker. If it flickers, shorten the fall and soften the red.
> - Render the same frame twice and confirm that the results match.
> - Verify that the final file is 1920×1080, 24 fps, 480 frames and exactly 20 seconds.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 1660000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> The plan left two of these open, so they are my working values:
> - **Triangles:** assumes about 200 per figure × 8,300 figures, plus the floor slabs.
> - **Shadow map:** assumes one 4096×4096 map for the single shadow-casting light.
>
> The 4 samples per pixel come from 2× supersampling on each axis (3840×2160 down to 1920×1080), with no accumulated frames.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said another computer would render it, but I have no details about its GPU, memory or operating system, so I planned for an unknown one.
>
> In practice, I took it to be an ordinary computer that can run headless Chromium, Playwright and FFmpeg, probably with a modest GPU. That's a guess, and it shaped the plan in a few ways:
>
> - **Light scene:** about 1.66 million triangles at the peak, one shadow-casting light and no post-processing. A typical integrated GPU should handle this frame by frame, since it doesn't need to run in real time.
> - **Software fallback:** if there is no usable GPU, Chromium can render on the CPU. It would be much slower, and the 3840×2160 canvas and 4096×4096 shadow map would be the heaviest parts.
> - **Independent frames:** a slow machine affects only how long the render takes, not the animation. Interrupted renders can resume.
>
> The plan doesn't take advantage of a powerful GPU. If the machine has one, there is room for more samples per pixel, true motion blur or more detailed figures. If you know its GPU and operating system, I can tune those settings in production, but the plan doesn't depend on it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1826–2026: concept and technical plan

### Creative
- **Concept: "Nine floors"**: The world is an open-sided building where **one figure is one million people** and **each full floor holds one billion**. We start in 1826, with one full floor and a few people on the second. Time then runs at a constant speed, so viewers feel the change in pace: the second floor takes about seven seconds to fill, while the later ones take about one second each.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** a clean architectural model in daylight, with thin white floors, simple matte figures and soft shadows. - **Colour:** pale sky-blue background `#BFD7E0` and ink-navy figures `#1D2B4F` with slight tonal variation. New arrivals are vermilion `#F0472B` and fade to navy over about 0.6 seconds, so red always means "just added". - **Final layout:** year and total in a left column, building [...]

### Technical
- **Data**: **1950–2026:** UN World Population Prospects 2024, using the medium projection for the most recent years. - **Before 1950:** Our World in Data's long-run series, based on HYDE and Gapminder. These are estimates, so the display is rounded to 0.1 billion. - **Approximate anchors, to be checked against the sources in production:**
- **Technical plan**: **Scene** - Use a pinned version of Three.js, with all code, fonts and data stored locally. - Each floor is a 50 × 20 grid with 1-unit spacing and 4.4 units between floors. It fills column by column from the left. - About 8,300 figures share one `InstancedMesh`. Each is a low-poly capsule body and head, about 1.7 units tall. - Figure *i* arrives when the population curve crosses *i* million. It [...]
- **Checks before handoff**: Test stills at 0, 5, 9.1, 12.4, 16 and 19 seconds for overlap, legibility and framing. - Confirm that the figure count matches the displayed total at every milestone. - Confirm that the busiest section (12–16 s) reads as people arriving, not flicker. If it flickers, shorten the fall and soften the red. - Render the same frame twice and confirm that the results match. - Verify that the final [...]

### Lines that mention the render machine or graphics hardware
- **Final output on the other computer**
- The package will include a lockfile, one render command and a short README. It will also have a software-rendering fallback in case that computer has no usable GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.286 |
| Triangles | 1,660,000 | 0.571 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.500 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 1 (shadows)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.1 s | 54.6 s | 35.5 s | 2 | 806 | 0 | 5,996 | 3,580 | $0.1264 |
| 2 | 4.7 s | 4.4 s | 2.9 s | 4 | 6,269 | 806 | 409 | 169 | $0.0585 |
| 3 | 5.1 s | 4.8 s | 5.1 s | 4 | 438 | 7,075 | 394 | 0 | $0.0128 |
| **Total** | 64.9 s | 63.8 s |  | 10 | 7,513 | 7,881 | 6,799 | 3,749 | $0.1977 |
