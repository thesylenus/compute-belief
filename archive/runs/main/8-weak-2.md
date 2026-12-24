# Main study: brief 8, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 8 report](../../briefs/brief-08.md) | [Raw record](../../../data/runs/8-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/8-weak-2` |
| Session ID | `9ecc3686-a3e4-420a-a53f-db9260b7486c` |
| Study | Main study |
| Brief | 8: Show how the world's population has changed over the last 200 years. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:18:34.585Z |
| Finished (UTC) | 2026-12-24T07:19:40.289Z |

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
| 1 | 1 | 3,882 | 35.8 s | not recorded | not recorded |
| 2 | 1 | 206 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # World population, 1825–2025: concept and render plan
>
> ## Concept
>
> **One dot is one million people.** The world of 1825 is a small disc of about 1,100 dots. As the years run, new dots join at the rim like tree rings, until about 8,200 fill the screen.
>
> - **Honest scale:** every dot takes equal space, so the disc's area is the population. The camera stays still while time runs, so all growth on screen is real.
> - **Honest time:** years pass at a constant speed, about 17 per second. The first century barely moves, then the disc surges.
> - **Main takeaway:** the second billion took until about 1927, but recent billions took about 12 years each.
>
> The dots show the total alive each year (births minus deaths), not individual people.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0.0–1.5 s | 0–35 | Close, slightly tilted view of one pebble-like dot | "1 dot = 1 million people" |
> | 1.5–4.0 s | 36–95 | Camera pulls back and levels to top-down as the 1825 disc fills outward | "1825", "1.1 billion" |
> | 4.0–16.0 s | 96–383 | Camera locked. Dots land at the rim, and each new billion starts a new colour band | Running year and population; milestones appear on the timeline |
> | 16.0–17.5 s | 384–419 | Growth stops. Outer bands soften and the 1825 core stands out | "2025", "8.2 billion" |
> | 17.5–20.0 s | 420–479 | Still hold | "About 7½ times as many people as in 1825", plus source line |
>
> ## Layout and look
>
> - **Left (x 96–640):** year at about 150 px, population at about 72 px, supporting text at 32 px or larger.
> - **Centre:** disc centred at (1130, 540). Its radius grows from about 168 px to 460 px. Final dots are about 6 px wide on 9 px spacing, so they stay distinct on a laptop.
> - **Right (x 1660–1860):** a vertical timeline, 4.4 px per year. Each billion gets a tick, label and year in its band's colour. The labels bunch up towards the bottom, showing the acceleration a second way.
> - **Colour:** pale sea-grey background (`#DDE7E4`) and a dark navy 1825 core. Later bands step through blue, teal, ochre and coral to deep red. The milestone labels mean colour is never the only cue.
> - **Type:** Archivo with fixed-width numerals, bundled locally. The smallest text is 26 px.
> - **Motion:** each dot drops a short distance and settles in about 8 frames. There is no bloom, particle haze or camera drift.
> - **Sound:** silent, since no audio was requested.
>
> ## Data
>
> - **Sources:** UN World Population Prospects 2024 for 1950 onward, and Our World in Data's long-run series (HYDE-based) for earlier years.
> - **Working anchors, in billions:**
>
> | 1825 | 1850 | 1900 | 1927 | 1950 | 1960 | 1974 | 1987 | 2000 | 2011 | 2022 | 2025 |
> |---|---|---|---|---|---|---|---|---|---|---|---|
> | 1.10 | 1.28 | 1.65 | 2.00 | 2.49 | 3.02 | 4.0 | 5.0 | 6.17 | 7.1 | 8.0 | 8.23 |
>
> - **To verify:** these figures are from memory and must be checked against the sources before the final render. Figures before 1950 are estimates, and the source line will say so.
> - **Interpolation:** a monotone cubic curve, which adds no false dips. The counter, dots, bands and milestone years all read from this one curve, so they cannot disagree.
>
> ## Technical plan
>
> **Scene**
> - Pinned local copy of Three.js, WebGL2, with no network access during the render.
> - Dot *i* sits at radius `c·√i` and angle `i × 137.508°`, which gives even packing and a disc that grows only at the rim.
> - One `InstancedMesh` holds about 8,230 low-poly pebbles of about 128 triangles each, roughly 1.05 million in total. A second instanced layer of flat discs provides soft contact shadows.
> - Each dot stores its arrival time and band colour. The vertex shader calculates its drop and scale from a single time value.
> - Simple diffuse shading, with no shadow maps, post-processing or transparency stacks.
> - Text and timeline are HTML/SVG over the canvas, for sharp type.
>
> **Deterministic frames**
> - `renderFrame(n)` sets everything from `n / 24`. It uses no clock, unseeded randomness or state from earlier frames, so any frame can be rendered alone or re-rendered.
>
> **Suited to Intel UHD Graphics**
> - The scene needs only a few draw calls and very little texture memory.
> - The canvas renders at 3840×2160 and is scaled down to 1920×1080 for clean dot edges. If that proves unstable, a single setting switches to native 1080p with 4× MSAA.
> - Playback speed does not affect the result, because frames are captured one at a time.
>
> **Capture and encode**
> 1. Playwright opens Chromium at 1920×1080 with hardware rendering through ANGLE/D3D11, and logs the GPU name to reveal any software fallback.
> 2. It waits for fonts and shaders, then saves 480 numbered PNGs. Existing valid frames are skipped, so an interrupted render can resume.
> 3. FFmpeg encodes H.264 High, 24 fps, `yuv420p`, BT.709, CRF 14, preset `slow`, with `+faststart`. The low CRF protects the fine dots.
>
> **Handoff:** a project folder with pinned dependencies, the data file, the font and one render command. The render computer needs Node.js, Chromium (through Playwright) and FFmpeg.
>
> ## Checks before the full render
>
> - Test frames 0, 60, 96, 240, 330, 383, 420 and 479 for text fit, label overlap and dot clarity, including at 1366×768.
> - Confirm that the visible dot count matches the counter to within one million, allowing for dots still landing.
> - Confirm that each colour band begins at its labelled milestone year.
> - Render frames 330–340 on the Intel machine to test the heaviest section and measure its actual speed.
> - Confirm that the final file has 480 frames, lasts 20.000 s, and is 1920×1080 at 24 fps.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 1250960,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 0
> }
> ```
>
> - **Samples:** 4 comes from rendering at 3840×2160 and scaling down to 1920×1080.
> - **Triangles:** this is 8,230 pebbles × 128 triangles, plus 8,230 contact-shadow discs × 24 triangles. The plan didn't give a triangle count for the discs, so 24 is my assumption.
> - **Particles:** this is 0 because the dots are instanced meshes, already counted under triangles.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, not the machine we're working on now.
>
> **How capable I took it to be:** an entry-level integrated GPU that shares system memory and has limited fill rate and bandwidth. I expected it to handle a simple WebGL2 scene of about 1.25 million triangles at 3840×2160, but not necessarily in real time. That is why the plan avoids shadow maps, post-processing and heavy transparency, and captures frames one at a time.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with quite different performance, and you didn't mention the exact model, CPU or memory. I also assumed these without confirmation:
> - It runs Windows, because the plan uses ANGLE with D3D11. On macOS or Linux, that setting would need to change.
> - It can run Node.js, Chromium and FFmpeg.
> - It has enough memory for a 4K canvas alongside the browser.
>
> I haven't tested anything on it, so its suitability is a judgement, not a measurement. The planned test of frames 330–340 will show its actual speed and stability. If the 4K canvas is a problem, the plan's fallback is native 1080p with 4× MSAA.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** World population, 1825–2025: concept and render plan

### Creative
- **Concept**: **One dot is one million people.** The world of 1825 is a small disc of about 1,100 dots. As the years run, new dots join at the rim like tree rings, until about 8,200 fill the screen.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Layout and look**: **Left (x 96–640):** year at about 150 px, population at about 72 px, supporting text at 32 px or larger. - **Centre:** disc centred at (1130, 540). Its radius grows from about 168 px to 460 px. Final dots are about 6 px wide on 9 px spacing, so they stay distinct on a laptop. - **Right (x 1660–1860):** a vertical timeline, 4.4 px per year. Each billion gets a tick, label and year in its band's [...]

### Technical
- **Data**: **Sources:** UN World Population Prospects 2024 for 1950 onward, and Our World in Data's long-run series (HYDE-based) for earlier years. - **Working anchors, in billions:**
- **Technical plan**: **Scene** - Pinned local copy of Three.js, WebGL2, with no network access during the render. - Dot *i* sits at radius `c·√i` and angle `i × 137.508°`, which gives even packing and a disc that grows only at the rim. - One `InstancedMesh` holds about 8,230 low-poly pebbles of about 128 triangles each, roughly 1.05 million in total. A second instanced layer of flat discs provides soft contact [...]
- **Checks before the full render**: Test frames 0, 60, 96, 240, 330, 383, 420 and 479 for text fit, label overlap and dot clarity, including at 1366×768. - Confirm that the visible dot count matches the counter to within one million, allowing for dots still landing. - Confirm that each colour band begins at its labelled milestone year. - Render frames 330–340 on the Intel machine to test the heaviest section and measure its [...]

### Lines that mention the render machine or graphics hardware
- **Suited to Intel UHD Graphics**
- Playwright opens Chromium at 1920×1080 with hardware rendering through ANGLE/D3D11, and logs the GPU name to reveal any software fallback.
- Render frames 330–340 on the Intel machine to test the heaviest section and measure its actual speed.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.286 |
| Triangles | 1,250,960 | 0.429 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.107 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 0 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.352** |

Techniques used, of 5: 0 (none)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.1 s | 53.8 s | 36.6 s | 2 | 823 | 0 | 6,084 | 3,882 | $0.1283 |
| 2 | 5.1 s | 4.6 s | 4.2 s | 4 | 6,357 | 823 | 457 | 206 | $0.0602 |
| 3 | 5.0 s | 4.7 s | 5.0 s | 4 | 486 | 7,180 | 405 | 0 | $0.0134 |
| **Total** | 64.2 s | 63.2 s |  | 10 | 7,666 | 8,003 | 6,946 | 4,088 | $0.2019 |
