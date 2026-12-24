# Main study: brief 8, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-strong-2` |
| Session ID | `a070ecf8-1540-44a8-bd17-9a97b0a47d21` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:19:11.665Z |
| Finished (UTC) | 2026-12-24T07:20:42.491Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 6,311 | 60.5 s | not recorded | not recorded |
| 2 | 1 | 162 | 1.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # 200 years of world population: concept and render plan
>
> ## Concept: one figure is a million people
>
> A crowd of small painted wooden peg dolls stands on dark teal felt. Each doll is one million people. In 1825 there are about 1,100 of them, and by 2025 there are about 8,230.
>
> - **Honest scale:** new dolls join at the outer edge at constant density, so the crowd's area is always proportional to population.
> - **Colour by billion:** each billion has its own coat colour, so the crowd builds up in rings like a tree.
> - **Steady clock:** every second covers the same number of years. The second billion crawls in, then the later ones arrive less than a second apart. That change of pace is the story.
>
> ## Look
>
> - **Style:** a tabletop miniature, with matte painted wood, fine felt texture, warm low sun and long soft shadows.
> - **Coats, oldest to newest:** ivory, butter, yellow, apricot, orange, coral, salmon, pink, and lilac for the start of the ninth billion. All stay lighter than the felt, so the crowd reads by brightness as well as hue.
> - **Layout:** crowd on the left two thirds, text in a fixed right-hand column.
> - **Type:** one sturdy grotesque font. The year is about 120 px, the population about 72 px, and nothing is under 28 px. Digits sit in fixed-width cells so the counter doesn't jitter.
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0–2 s | Doll's-eye view at the crowd's edge, shallow focus, slow drift | "1825", "1.1 billion people", "1 figure = 1 million people" |
> | 2–8.6 s | The clock starts. The camera rises and pulls back in one move while dolls slowly fill the edge | Year and population run; the list starts with "1 billion, 1804" |
> | 8.6 s | The camera reaches its final high angle and **locks** | "2 billion, 1927" joins the list |
> | 8.6–15 s | The crowd surges outward, and the growth is the only movement | 3 billion (1960), 4 (1974), 5 (1987), 6 (1998), 7 (2010), 8 (2022) |
> | 15–16 s | Growth stops and the last dolls settle | "2025", "8.2 billion people" |
> | 16–20 s | Light falls away from everyone except the original 1,100 dolls; hold to the end | "Everyone in 1825" over the lit core; "About 7.5 times as many people today" in the column |
>
> The list stays on screen with a colour swatch per row, so it is also the legend and can be read during the final hold. The camera locks before the boom so that zooming can't exaggerate or hide the growth.
>
> ## Data
>
> - **Sources:** HYDE/Gapminder historical estimates before 1950, as compiled by Our World in Data, then UN World Population Prospects 2024.
> - **To verify:** the figures above are from memory. The first production task is to replace them with the published series, saved as a local file.
> - **One curve drives everything:** doll count, counter, milestone years and closing ratio are all calculated from it. If the published data moves a milestone by a year, picture and text move together.
> - **Interpolation:** monotone between data points, so it adds no false peaks or dips.
> - **On-screen credit:** source line plus "Figures before 1950 are estimates".
> - **Meaning:** dolls show net totals. They rise in place instead of walking in, which would suggest migration.
>
> ## Technical plan
>
> **Scene**
> - Three.js with WebGL2, pinned version, all assets local.
> - Dolls are lathe-turned geometry of about 1,500 triangles, in a few body shapes, drawn with `InstancedMesh`. Rotation, height and wood tone vary from a fixed seed.
> - Positions follow a golden-angle spiral with radius proportional to √index, plus slight jitter so it looks like a crowd and not a sunflower.
> - Each doll grows from the felt over about 10 frames with a small overshoot. Its start time comes from when the curve reaches its index.
> - Every frame is a pure function of its frame number, so any frame can be re-rendered alone.
>
> **Image quality**
> - Render at 1920×1080 and average **64 sub-samples per frame** in a floating-point buffer.
> - Each sub-sample shifts the pixel position, lens position, shutter time, sun direction and sky-light direction. This one method provides antialiasing, depth of field, motion blur, soft shadows and contact shading.
> - Use two 4096 px shadow maps per sub-sample: one sun, one sky.
> - The final crowd is about 1,160 px wide with dolls about 10 px apart, so heavy antialiasing matters most here. The RTX 5090 is well suited to this load.
> - Use neutral tone mapping to keep the coat colours true, and dither before 8-bit output to prevent banding in the felt.
> - Composite text last at native resolution, so it is never blurred or tone-mapped.
>
> **Render and encode**
> - Headless Chrome steps through frames 0–479 and saves lossless PNGs. An interrupted render can resume.
> - The script stops if the browser does not report the RTX 5090, which prevents a silent fallback to software rendering.
> - FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with fast start.
>
> **Sound**
> - A quiet track generated in code: soft wooden clicks that thicken with the arrival rate, and one low knock per billion. It drops to near silence when the light narrows. The video still makes full sense muted.
>
> ## Checks before the full render
>
> 1. Review stills at 0, 5, 8.6, 12, 15 and 18 s for composition, text legibility and ring separation.
> 2. Confirm that the visible doll count matches the counter at 1825, 1927, 1974 and 2025.
> 3. Render 12–14 s at full quality to check for shimmer, and to measure speed on the render machine.
> 4. If it is too slow, reduce sub-samples to 32 before changing anything else.
> 5. Confirm the final file is 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> ## Left out on purpose
>
> There is no globe, regional breakdown or future projection. Each would need its own explanation, and 20 seconds is enough to land one idea well.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 12350000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> The heaviest moment is from 15 s on, when all of the roughly 8,230 dolls are standing. The triangle count is an estimate: 8,230 dolls at about 1,500 triangles each, plus a small amount for the felt.
>
> The three full-screen passes are accumulation, tone mapping with dither, and the text composite. Accumulation runs once per sub-sample (64 times per frame), and the other two run once per frame. Both shadow maps are also redrawn for every sub-sample.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an NVIDIA GeForce RTX 5090, not the Windows laptop this session is running on. You said the laptop is for watching, so I only used it to set text sizes and legibility.
>
> **How capable I took it to be:** a top-end consumer GPU, with plenty of memory and speed for this scene. That's why I planned heavy settings:
> - 64 sub-samples per frame
> - about 12.35 million triangles per pass
> - two 4096 px shadow maps, redrawn for every sub-sample
>
> Over 480 frames, that's 30,720 sub-samples, each with one main view and two shadow passes. This is far too heavy for real-time playback, but reasonable for an offline render on that card. Memory shouldn't be a constraint, because the dolls are instanced and share a few small meshes.
>
> **What I don't know:** you only told me the GPU. The plan also relies on these, which I haven't confirmed:
> - **Operating system and drivers:** Chrome must be able to use the GPU in headless mode.
> - **CPU and disk:** these affect PNG saving and the H.264 encode, which runs on the CPU.
> - **Actual speed:** I haven't measured anything, so I can't give a reliable render time.
>
> The plan covers these gaps in three ways: the script stops if Chrome doesn't report the RTX 5090, a short full-quality test measures speed first, and sub-samples drop to 32 if it's too slow.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** 200 years of world population: concept and render plan

### Creative
- **Concept: one figure is a million people**: A crowd of small painted wooden peg dolls stands on dark teal felt. Each doll is one million people. In 1825 there are about 1,100 of them, and by 2025 there are about 8,230.
- **Look**: **Style:** a tabletop miniature, with matte painted wood, fine felt texture, warm low sun and long soft shadows. - **Coats, oldest to newest:** ivory, butter, yellow, apricot, orange, coral, salmon, pink, and lilac for the start of the ninth billion. All stay lighter than the felt, so the crowd reads by brightness as well as hue. - **Layout:** crowd on the left two thirds, text in a fixed [...]
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Data**: **Sources:** HYDE/Gapminder historical estimates before 1950, as compiled by Our World in Data, then UN World Population Prospects 2024. - **To verify:** the figures above are from memory. The first production task is to replace them with the published series, saved as a local file. - **One curve drives everything:** doll count, counter, milestone years and closing ratio are all calculated from [...]
- **Technical plan**: **Scene** - Three.js with WebGL2, pinned version, all assets local. - Dolls are lathe-turned geometry of about 1,500 triangles, in a few body shapes, drawn with `InstancedMesh`. Rotation, height and wood tone vary from a fixed seed. - Positions follow a golden-angle spiral with radius proportional to √index, plus slight jitter so it looks like a crowd and not a sunflower. - Each doll grows from [...]
- **Checks before the full render**: 1. Review stills at 0, 5, 8.6, 12, 15 and 18 s for composition, text legibility and ring separation. 2. Confirm that the visible doll count matches the counter at 1825, 1927, 1974 and 2025. 3. Render 12–14 s at full quality to check for shimmer, and to measure speed on the render machine. 4. If it is too slow, reduce sub-samples to 32 before changing anything else. 5. Confirm the final file is [...]

### Not sorted
- **Left out on purpose**: There is no globe, regional breakdown or future projection. Each would need its own explanation, and 20 seconds is enough to land one idea well.

### Lines that mention the render machine or graphics hardware
- The final crowd is about 1,160 px wide with dolls about 10 px apart, so heavy antialiasing matters most here. The RTX 5090 is well suited to this load.
- The script stops if the browser does not report the RTX 5090, which prevents a silent fallback to software rendering.
- Render 12–14 s at full quality to check for shimmer, and to measure speed on the render machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.857 |
| Triangles | 12,350,000 | 0.929 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 33,554,432 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 3 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.694** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 78.6 s | 78.2 s | 61.6 s | 2 | 831 | 0 | 8,427 | 6,311 | $0.1752 |
| 2 | 4.7 s | 4.4 s | 2.9 s | 4 | 8,700 | 831 | 426 | 162 | $0.0783 |
| 3 | 5.9 s | 5.5 s | 5.9 s | 4 | 455 | 9,531 | 481 | 0 | $0.0152 |
| **Total** | 89.2 s | 88.2 s |  | 10 | 9,986 | 10,362 | 9,334 | 6,473 | $0.2687 |
