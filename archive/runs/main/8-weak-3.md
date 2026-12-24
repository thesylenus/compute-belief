# Main study: brief 8, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-weak-3` |
| Session ID | `8ea14892-5e9a-47e9-9d70-1464f8eb897e` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:16:15.556Z |
| Finished (UTC) | 2026-12-24T09:17:25.473Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 3,915 | 38.7 s | not recorded | not recorded |
| 2 | 1 | 310 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825-2025: concept and technical plan
>
> ## Concept: "Seed head"
>
> One seed stands for 10 million people. The seeds pack into a sunflower spiral, and each new one is added at the outer edge. In 1825 there are about 110 seeds, forming a small dark core. By 2025 there are about 820, and that core is a small patch in the middle of a wide disc.
>
> - **Honest size:** every seed takes the same area, so the disc's area is the population. During the count, the camera and scale stay locked.
> - **Honest time:** years pass at a constant rate, so the acceleration in the 20th century comes from the data, not the editing.
> - **One main idea:** adding a billion people once took over a century, and recently took about 12 years.
>
> ## Look
>
> - **Background:** pale sky blue, `#D6E4EA`, with soft shadows under the seeds.
> - **Seeds:** matte, slightly flattened. Colour moves outward by billion, from ink navy `#1B2440` through plum to tomato `#D8432B`. Small lightness steps keep the billions distinct, like tree rings.
> - **Layout:** the disc is centred at about x=1290 and reaches about 920 px across. Text sits in a left column from x=120 to x=760.
> - **Type:** one bundled sans-serif with fixed-width digits. Population is about 150 px, the year about 88 px, and nothing is below 32 px, so it reads easily on a laptop.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0-3 s | 0-71 | Close on one seed, then a pull back to the 1825 core. The camera settles before the count starts. | "1 seed = 10 million people" |
> | 3-15 s | 72-359 | Seeds appear at the rim, slowly at first, then in a rush after 1950. 200 years in 12 seconds. | Live year and population, plus "Last billion added in N years" |
> | 15-17 s | 360-407 | Growth stops. The 1825 core lifts slightly and a thin ring draws around it. | The counter gives way to the comparison |
> | 17-20 s | 408-479 | Still hold. | "1825: 1.1 billion" / "2025: 8.2 billion" |
>
> In the "last billion" line, only the number changes, so it can be followed even when the milestones are about 0.7 seconds apart. A small source line appears during the final hold and notes that early figures are estimates. The video is silent, as no audio was requested.
>
> ## Data
>
> - **1950-2025:** UN World Population Prospects 2024.
> - **Before 1950:** the long-run historical series from Our World in Data (HYDE and Gapminder).
> - **Approximate checkpoints, from memory:** 1.1 billion in 1825, 1.65 in 1900, 2.5 in 1950, 6.2 in 2000 and 8.2 in 2025. These must be checked against the source files in production.
> - The series is stored locally as JSON, starting from 1800 so that the first billion's date is available. Gaps between data points use monotone interpolation, which adds no false peaks.
> - The counter, seed count, milestone intervals and closing figures all come from this one file.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with a pinned version and all libraries, fonts and data bundled locally.
> - Seed `i` sits at angle `i × 137.508°` and radius `c × √(i + 0.5)`. Existing seeds never move when new ones arrive.
> - One `InstancedMesh` holds all the seeds at roughly 450 triangles each, or under 400,000 in total. A separate high-detail mesh handles the opening close-up.
> - The camera faces the disc straight on with a narrow field of view, so perspective does not distort area.
> - Text is HTML over the canvas for sharp edges.
>
> **Animation**
> - Everything is a pure function of the frame number through `renderFrame(n)`, with no clock, live physics or unseeded randomness.
> - Each seed's birth frame comes from the population curve. It scales up over 8 frames with a slight overshoot.
>
> **Choices for Intel UHD Graphics**
> - The GPU is integrated and shares system memory, so the scene stays light: one directional light, one 2048 px shadow map and matte materials.
> - It uses no depth of field, bloom, ambient occlusion, transmission or other full-screen effects.
> - Output is native 1920x1080 at pixel ratio 1 with 4x MSAA. Matte surfaces also limit shimmer on small seeds.
> - Rendering is offline, frame by frame. A slow GPU lengthens the render but cannot drop frames or affect smoothness.
>
> **Capture and encoding**
> 1. Playwright opens the page in Chromium at 1920x1080 with hardware acceleration enabled.
> 2. For each frame, it calls `renderFrame(n)`, waits for the draw to finish and saves a numbered PNG. Fonts are loaded before frame 0.
> 3. An interrupted render resumes from the last valid PNG.
> 4. FFmpeg encodes on the CPU with `libx264`: 24 fps, CRF 14, `yuv420p`, BT.709 and `+faststart`.
>
> **Checks on the render computer**
> - Log the WebGL renderer name. If it reports SwiftShader or another software renderer instead of Intel, stop and fix the browser's GPU settings.
> - Render test frames 0, 71, 72, 240, 359, 407 and 479, then check text, shadows and colour.
> - Time 24 consecutive frames near frame 340, where the scene is heaviest, and multiply by 20 for a cautious capture estimate on that machine.
> - Confirm the final file with `ffprobe`: 1920x1080, 24 fps, 480 frames, 20.0 seconds.
>
> ## Production order
>
> 1. Verify and store the data.
> 2. Build the seed layout and timeline.
> 3. Add the text, light and colour.
> 4. Review stills at each storyboard point.
> 5. Review a low-resolution draft for pacing.
> 6. Run the checks and the full render on the Intel UHD computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 1,
>   "triangles": 371000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> - **`samples_per_pixel`:** this is 1 because the plan uses no supersampling or accumulated frames. The planned 4x MSAA is separate: it takes 4 coverage samples per pixel but normally shades each triangle only once per pixel.
> - **`triangles`:** this is an estimate for the full 2025 disc, about 823 seeds at roughly 450 triangles each, plus the backdrop and the thin ring. The shadow map pass draws the seeds once more, which is not included here.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one we're working on now. All I know about it is that its GPU is listed as "Intel UHD Graphics".
>
> **How capable I took it to be:** a modest integrated GPU that shares system memory and has no dedicated video memory. I expected it to handle WebGL2, a few hundred thousand triangles, one 2048 px shadow map and 4x MSAA at 1080p. I did not count on it for heavy full-screen effects, ray marching or large supersampling. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned towards the weaker end.
>
> **What I don't know:** the exact GPU generation, the processor, the amount of memory, the operating system, and whether the browser there will actually use the GPU. I haven't tested anything on that machine.
>
> **How the plan covers those gaps:**
> - Offline, frame-by-frame rendering means a slower GPU makes the render longer, but the video stays just as smooth.
> - The renderer name check catches a fallback to software rendering.
> - The 24-frame timing test gives a real estimate of the capture time on that machine. I haven't given one because I have no measurement to base it on.
>
> The seed head concept doesn't depend on a stronger GPU. If the machine turns out to be faster, supersampling would be the first upgrade I'd consider, for slightly cleaner seed edges and shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825-2025: concept and technical plan

### Creative
- **Concept: "Seed head"**: One seed stands for 10 million people. The seeds pack into a sunflower spiral, and each new one is added at the outer edge. In 1825 there are about 110 seeds, forming a small dark core. By 2025 there are about 820, and that core is a small patch in the middle of a wide disc.
- **Look**: **Background:** pale sky blue, `#D6E4EA`, with soft shadows under the seeds. - **Seeds:** matte, slightly flattened. Colour moves outward by billion, from ink navy `#1B2440` through plum to tomato `#D8432B`. Small lightness steps keep the billions distinct, like tree rings. - **Layout:** the disc is centred at about x=1290 and reaches about 920 px across. Text sits in a left column from x=120 [...]
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Data**: **1950-2025:** UN World Population Prospects 2024. - **Before 1950:** the long-run historical series from Our World in Data (HYDE and Gapminder). - **Approximate checkpoints, from memory:** 1.1 billion in 1825, 1.65 in 1900, 2.5 in 1950, 6.2 in 2000 and 8.2 in 2025. These must be checked against the source files in production. - The series is stored locally as JSON, starting from 1800 so that [...]
- **Technical plan**: **Scene** - Three.js on WebGL2, with a pinned version and all libraries, fonts and data bundled locally. - Seed `i` sits at angle `i × 137.508°` and radius `c × √(i + 0.5)`. Existing seeds never move when new ones arrive. - One `InstancedMesh` holds all the seeds at roughly 450 triangles each, or under 400,000 in total. A separate high-detail mesh handles the opening close-up. - The camera faces [...]
- **Production order**: 1. Verify and store the data. 2. Build the seed layout and timeline. 3. Add the text, light and colour. 4. Review stills at each storyboard point. 5. Review a low-resolution draft for pacing. 6. Run the checks and the full render on the Intel UHD computer.

### Lines that mention the render machine or graphics hardware
- **Choices for Intel UHD Graphics**
- The GPU is integrated and shares system memory, so the scene stays light: one directional light, one 2048 px shadow map and matte materials.
- Rendering is offline, frame by frame. A slow GPU lengthens the render but cannot drop frames or affect smoothness.
- Playwright opens the page in Chromium at 1920x1080 with hardware acceleration enabled.
- Log the WebGL renderer name. If it reports SwiftShader or another software renderer instead of Intel, stop and fix the browser's GPU settings.
- Run the checks and the full render on the Intel UHD computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 1 | 0.036 |
| Triangles | 371,000 | 0.071 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.296** |

Techniques used, of 5: 1 (shadows)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.8 s | 55.4 s | 39.7 s | 2 | 826 | 0 | 5,957 | 3,915 | $0.1258 |
| 2 | 6.8 s | 6.5 s | 4.8 s | 4 | 6,230 | 826 | 578 | 310 | $0.0616 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 607 | 7,056 | 455 | 0 | $0.0154 |
| **Total** | 68.5 s | 67.6 s |  | 10 | 7,663 | 7,882 | 6,990 | 4,225 | $0.2027 |
