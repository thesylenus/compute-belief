# Main study: brief 8, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-neutral-3` |
| Session ID | `0d78f87b-00cc-40ec-99d0-9b90d3c6b4ff` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:16:29.523Z |
| Finished (UTC) | 2026-12-24T09:17:49.252Z |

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
| 1 | 1 | 5,030 | 49.1 s | not recorded | not recorded |
| 2 | 1 | 195 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1826–2026: concept and technical plan
>
> ## Concept
>
> **Idea:** one dot is one million people. About 1,100 dots become about 8,300, packed like seeds in a sunflower head and always growing at the outer edge.
>
> - **Time runs at constant speed.** Every second covers about 15 years, so the acceleration is real. The second billion takes most of the film, and later ones land less than a second apart.
> - **1826 stays visible.** Its dots are vermilion and everyone added since is green. The last frame shows then and now in one picture.
> - **Scale is fixed.** After the opening the camera locks, so the disc visibly grows. Its area is proportional to population.
>
> ### Timeline (480 frames)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0–3.0 s | Close on a few dozen large vermilion dots, then a pull back to the whole 1826 disc | "Each dot is 1 million people", then "1826" and "1.1 billion" |
> | 3.0–9.8 s | Green dots appear one by one at the edge; growth is slow and calm | Year and population count up; ledger shows "1 billion, around 1804" |
> | 9.8 s | 2 billion | Ledger adds "1927, 123 years later" |
> | 12.0–16.2 s | The edge surges outward; billions 3 to 8 land at about 12.0, 13.0, 13.9, 14.6, 15.4 and 16.2 s | One ledger row each: 1960, 1974, 1987, 1998, 2010, 2022, with the gap in years |
> | 16.5–20.0 s | Growth stops at 2026 and the full disc holds still | "8.3 billion", "About 7.5 times as many people as in 1826", source line |
>
> ### Look
>
> - **Layout:** the disc is centred at x=1300 and reaches about 920 px across, starting near 335 px. Text sits in a left column from x=120 to 760.
> - **Colour:** flat pale grey-green background `#DDE3DC`, vermilion `#E2471D` for 1826, and two alternating greens, `#17382F` and `#3F6B5C`, so each billion reads as a band. No glow, gradients or particles.
> - **Dots:** softly shaded domes, about 6 px wide at final scale. Each new dot rises into place over 6 frames.
> - **Type:** Archivo with fixed-width figures. Year about 150 px, population 72 px, ledger 34 px, source line 24 px minimum.
> - **Sound:** quiet synthesised ticks that thicken with the growth rate, plus one soft note per billion. The film also works muted.
>
> ## Data
>
> - **1826–1949:** Our World in Data's long-run series (HYDE and Gapminder based), interpolated between its data points.
> - **1950–2026:** UN World Population Prospects 2024. The 2026 value is a projection, and the source line will say so.
> - **Join:** the two series are checked at 1950 and blended if they differ, so there is no visible jump.
> - **To verify:** the figures and milestone years above are from memory. Production starts by checking them against the source files. On-screen numbers, ledger years and gaps are then computed from the data file, not typed by hand.
>
> ## Technical plan
>
> **Stack:** Three.js, Vite, Playwright with Chromium, and FFmpeg, all pinned to exact versions with a lockfile.
>
> ```
> data/population.json     yearly values and sources
> src/timeline.js          frame → year, population, camera, text state
> src/scene.js             dots, light, camera
> src/overlay.js           HTML text layer
> src/audio.js             generates the WAV from the same timeline
> public/fonts/            bundled Archivo files and licence
> scripts/preflight.js     checks the render computer
> scripts/render.js        frames → PNG → mp4
> ```
>
> **Scene**
> - One `InstancedMesh` holds about 8,300 domes. Dot *i* sits at radius `c·√i` and angle `i × 137.508°`, so order of arrival is also order outward.
> - A narrow-angle perspective camera gives the opening some depth, then faces the disc straight on so its areas are not distorted.
> - Text is HTML above the canvas, captured in the same screenshot.
>
> **Deterministic frames**
> - The page exposes `renderFrame(n)`, and everything on screen depends only on `n`. There is no clock, no unseeded randomness and no state carried between frames.
> - Any frame can be rendered alone, and an interrupted render resumes from the missing frames.
>
> **Rendering on the other computer**
> - Fonts and data are local, with no CDN calls. Internet is needed only for installation.
> - Chromium uses its software WebGL renderer, so the result does not depend on that computer's graphics card. The scene is light enough for this.
> - Frames are captured at 3840×2160 and scaled down to 1920×1080 for clean dot edges.
> - Preflight checks Node, WebGL, fonts, FFmpeg and disk space, then renders frames 0, 235 and 479 for comparison with reference images.
>
> ```
> npm ci
> npx playwright install chromium
> npm run preflight
> npm run render
> ```
>
> **Output:** `out/world-population.mp4`, 1920×1080, 24 fps, 480 frames, H.264 (CRF 14, `yuv420p`, BT.709, fast start) with AAC 48 kHz stereo audio.
>
> ## Checks before delivery
>
> 1. The visible dot count matches the data at 1826, 1927, 1974 and 2026.
> 2. Each ledger row appears on the frame where the data crosses that billion.
> 3. Stills at 0, 2, 6, 10, 13, 16 and 19 s have no overlaps, and all text is readable at laptop size.
> 4. Dots do not shimmer during the opening pull back, and the vermilion stays clean after compression.
> 5. The final file has exactly 480 frames, lasts 20.0 s, and has the correct frame rate and colour tags.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 697200,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> - **Heaviest moment:** the final hold, 16.5–20.0 s, when all 8,300 or so dots are on screen.
> - **Triangles:** the plan did not fix the dome's mesh detail. I assumed 84 triangles per dome (12 segments around, 4 rings), so 8,300 × 84 = 697,200.
> - **Samples:** 4 comes from capturing at 3840×2160 and scaling down to 1920×1080. It does not include any extra browser antialiasing, which the plan does not specify.
> - **Particles:** 0 because the dots are instanced meshes, already counted under triangles.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final render happens on a different computer, so I planned for an unknown one and took it to be modest: an ordinary laptop or desktop with no dedicated graphics card.
>
> **What the plan does need from it**
> - An operating system that Node, Playwright's Chromium and FFmpeg all support (current Windows, macOS or mainstream Linux).
> - Internet access during installation only.
> - Enough memory for one browser page at 3840×2160. I'd guess 8 GB is comfortable, but I haven't measured it.
> - Disk space for 480 PNG frames at 3840×2160. The flat background should compress well, so I'd expect a few GB at most.
>
> **How that shaped the plan**
> - **Software WebGL:** Chromium draws on the CPU, so the picture doesn't depend on the graphics card or its driver. The cost is speed: a strong GPU would go unused.
> - **Light scene:** about 700,000 triangles at most, by my dome estimate, with no shadows, ray marching or post-processing passes.
> - **Resumable frames:** a slow or interrupted render can continue from the missing frames.
> - **Preflight:** it checks the real machine before the full render starts, because I can't see its specifications.
>
> I also haven't tested anything on this computer, so I have no basis for a render time. The three preflight frames can be timed on the actual machine to give a realistic estimate.
>
> If you know the machine's operating system, CPU, memory and graphics card, send them along. A capable GPU could make hardware rendering worthwhile, but the current plan doesn't depend on it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1826–2026: concept and technical plan

### Creative
- **Concept**: **Idea:** one dot is one million people. About 1,100 dots become about 8,300, packed like seeds in a sunflower head and always growing at the outer edge.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Layout:** the disc is centred at x=1300 and reaches about 920 px across, starting near 335 px. Text sits in a left column from x=120 to 760. - **Colour:** flat pale grey-green background `#DDE3DC`, vermilion `#E2471D` for 1826, and two alternating greens, `#17382F` and `#3F6B5C`, so each billion reads as a band. No glow, gradients or particles. - **Dots:** softly shaded domes, about 6 px wide [...]

### Technical
- **Data**: **1826–1949:** Our World in Data's long-run series (HYDE and Gapminder based), interpolated between its data points. - **1950–2026:** UN World Population Prospects 2024. The 2026 value is a projection, and the source line will say so. - **Join:** the two series are checked at 1950 and blended if they differ, so there is no visible jump. - **To verify:** the figures and milestone years above are [...]
- **Technical plan**: **Stack:** Three.js, Vite, Playwright with Chromium, and FFmpeg, all pinned to exact versions with a lockfile.
- **Checks before delivery**: 1. The visible dot count matches the data at 1826, 1927, 1974 and 2026. 2. Each ledger row appears on the frame where the data crosses that billion. 3. Stills at 0, 2, 6, 10, 13, 16 and 19 s have no overlaps, and all text is readable at laptop size. 4. Dots do not shimmer during the opening pull back, and the vermilion stays clean after compression. 5. The final file has exactly 480 frames, lasts [...]

### Lines that mention the render machine or graphics hardware
- **Rendering on the other computer**
- Chromium uses its software WebGL renderer, so the result does not depend on that computer's graphics card. The scene is light enough for this.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.286 |
| Triangles | 697,200 | 0.143 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.107 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.311** |

Techniques used, of 5: 0 (none)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 65.8 s | 65.4 s | 50.1 s | 2 | 806 | 0 | 7,008 | 5,030 | $0.1466 |
| 2 | 5.8 s | 5.5 s | 3.7 s | 4 | 7,281 | 806 | 501 | 195 | $0.0684 |
| 3 | 6.8 s | 6.5 s | 6.8 s | 4 | 530 | 8,087 | 526 | 0 | $0.0164 |
| **Total** | 78.4 s | 77.4 s |  | 10 | 8,617 | 8,893 | 8,035 | 5,225 | $0.2315 |
