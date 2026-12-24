# Main study: brief 6, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-irrelevant-1` |
| Session ID | `fdc7a468-6c5a-4e87-95dc-45d1e1d50ac1` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:56:45.419Z |
| Finished (UTC) | 2026-12-24T06:58:06.725Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Create the opening titles of a detective series using only typography.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 5,181 | 49.7 s | not recorded | not recorded |
| 2 | 1 | 230 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # OBLIQUE: concept and technical plan
>
> ## Concept
>
> **Every word here is two words. You only see the second one when you move.**
>
> Each letter is a solid block carved from two directions at once. From one side the row reads WITNESS. Turn it 90° and the same object reads SUSPECT. Nothing is swapped or morphed, because both words were always there.
>
> The series title, **OBLIQUE**, means a slanted angle, an evasive answer and a slanted style of type. It is a working title, and the credit names are fictional placeholders. All of them sit in one config file, but a new title must match its paired word's letter count.
>
> There are no magnifying glasses, fingerprints, red string or textures, only letters.
>
> ## Look
>
> | Element | Choice |
> |---|---|
> | Ground | Flat bottle green `#0E2A25` |
> | First reading | Chalk `#EDE6D6` |
> | Second reading | Evidence yellow `#F2C230` |
> | Display type | IBM Plex Mono Bold capitals; the slab "I" fills its cell, so spacing stays even in both words |
> | Credits | IBM Plex Sans, role at 30 px and name at 46 px, flat to the screen |
>
> **The colour follows the geometry.** Surfaces visible from the first angle are chalk, and those visible from the second are yellow. When a word locks, it looks like flat, single-colour print. As it turns, the other colour leaks in from the edges.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Credit |
> |---|---|---|---|
> | 0.0–2.0 s | 0–47 | Extreme close-up of unreadable chalk and yellow edges. The view pulls back and turns until they snap into **WITNESS**. | None |
> | 2.0–4.0 s | 48–95 | WITNESS holds, apparently flat. | Starring / Mara Vellin |
> | 4.0–5.0 s | 96–119 | The row turns 90° and the word breaks apart. | None |
> | 5.0–7.0 s | 120–167 | **SUSPECT** holds in yellow. | With / Tobias Renk |
> | 7.0–8.5 s | 168–203 | Hard cut to **ALIBI**, larger, nearly edge to edge. | None |
> | 8.5–9.25 s | 204–221 | A faster turn. | None |
> | 9.25–11.0 s | 222–263 | **TRUTH** holds in yellow. | Written by / Ines Calloway |
> | 11.0–13.0 s | 264–311 | Rows of all the earlier words fill the frame, turning out of phase. Each is readable for a moment, never all together. | None |
> | 13.0–14.5 s | 312–347 | Hard cut to one chalk word, **NOTHING**: the interview answer. | None |
> | 14.5–16.0 s | 348–383 | The slowest turn of the sequence. | None |
> | 16.0–19.0 s | 384–455 | **OBLIQUE** locks in yellow. The credit enters at 17.0 s. | Created by / Jonah Aldersey |
> | 19.0–20.0 s | 456–479 | The title drifts 4° off its angle and a sliver of chalk appears. It stays readable, but the case isn't closed. | Remains |
>
> **Motion:** turns start heavily and stop firmly, with no bounce. During holds the angle is exactly fixed, and only a 1.5% push-in keeps the frame alive. Credits appear only while a word is locked.
>
> **Sound:** a low sustained tone, a dry click at each lock, and near silence under NOTHING. It is synthesised in code and muxed at the end, so it is easy to remove.
>
> ## Technical plan
>
> **1. Letter geometry**
> - Load glyph outlines with `opentype.js` and convert them to Three.js shapes.
> - Scale every capital to the same exact baseline and cap height.
> - Extrude letter A along one axis and letter B along the perpendicular axis, then intersect them with `three-bvh-csg`.
> - This gives exact silhouettes when both letters have ink at every height, which these capitals do.
> - Redraw the Q with its tail above the baseline, because anything lower would be cut away.
> - Make one extrusion 0.1% taller to avoid coplanar-face errors.
> - Keep separate material groups from A and B to drive the two colours.
>
> **2. Layout and camera**
> - Use an orthographic camera throughout, since perspective would spoil the exact alignment.
> - The two reading angles are −45° and +45° to the row, with zero camera elevation at every lock.
> - Set block spacing to the letter advance × √2, so both words are normally spaced and no letter hides another.
> - The row looks about 41% wider mid-turn, so the zoom eases out to compensate.
>
> **3. Shading**
> - Use a custom flat shader with gentle directional shading during turns, fading to pure colour at each lock.
> - Use no tone mapping, bloom, grain or depth of field.
>
> **4. Timing**
> - Compute everything from `frame / 24`, with no real-time clock and no unseeded randomness.
> - Keep cuts, angles, zooms and credits in one timeline file.
>
> **5. Final render**
> - Headless Chrome, driven by Puppeteer, steps through frames 0–479.
> - Render at 3840×2160 and downsample to 1920×1080 for clean edges.
> - Average 16 sub-frame samples with a 180° shutter on moving shots, and never blend across a cut.
> - Save a PNG sequence so an interrupted render can resume.
> - Encode with FFmpeg: H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC audio, `+faststart`.
>
> **6. Moving to the render machine**
> - Ship a self-contained folder with pinned package versions, local fonts and one render command.
> - Require Node.js, Chrome and FFmpeg, with a preflight check for all three plus WebGL and 4K render targets.
> - The hardware is unspecified, so the script will time a short test batch and report the expected render duration before the full run.
>
> ## Checks before delivery
>
> - **Silhouettes:** compare each locked word with its flat font outline; any missing or extra area fails.
> - **Colour:** no trace of the second colour at any lock except the intentional final drift.
> - **Stills:** review frames 0, 47, 72, 108, 144, 186, 212, 240, 288, 330, 366, 420 and 479.
> - **Legibility:** view credits at laptop size, with all text inside a 5% safe margin.
> - **File:** exactly 480 frames, 20.000 s of video, 1920×1080, 24 fps.
>
> **Main risk:** the letter intersections may produce stray slivers or holes. Production therefore starts with all 19 letter blocks, tested at both angles before any animation. If one fails, I'll build that block from a high-resolution height-slice mesh, which keeps the same design.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 80000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the wall of rows at 11.0–13.0 s.
>
> - **Samples:** 4 from rendering at 3840×2160 and downsampling, times 16 sub-frame samples, gives 64.
> - **Triangles:** this is an estimate, assuming about 80 letter blocks on screen at roughly 1,000 triangles each. The real count will be known once the letter intersections are built.
> - **Full-screen passes:** one accumulates the sub-frame samples (repeated for each sample), and one does the final average and downsample.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that it's separate from this one and sits on a solid oak desk, which says nothing about its speed. I don't know its GPU, CPU, memory or operating system.
>
> The plan does rely on a few basic capabilities:
>
> - **Software:** it can run Node.js, Chrome and FFmpeg.
> - **Graphics:** it supports WebGL with 3840×2160 render targets, including enough memory for the high-precision buffer that accumulates the 16 sub-frame samples. Any reasonably modern GPU, including many integrated ones, should manage this.
> - **Storage:** it has room for 480 PNG frames at 1920×1080.
>
> I didn't choose the 64 samples per pixel to suit a known GPU. I chose them for clean edges and smooth motion blur, and the scene is otherwise light: about 80,000 triangles by my estimate, with no shadow maps, ray marching or particles. A slower machine should produce essentially the same picture, just over a longer time. If Chrome falls back to software rendering, it could be much slower.
>
> That's why the plan includes a preflight check and a short timed test batch before the full run. If you send me the machine's GPU model and operating system, I can check the plan against them before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** OBLIQUE: concept and technical plan

### Creative
- **Concept**: **Every word here is two words. You only see the second one when you move.**
- **Look**: *(table or code, see the complete answer)*
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **1. Letter geometry** - Load glyph outlines with `opentype.js` and convert them to Three.js shapes. - Scale every capital to the same exact baseline and cap height. - Extrude letter A along one axis and letter B along the perpendicular axis, then intersect them with `three-bvh-csg`. - This gives exact silhouettes when both letters have ink at every height, which these capitals do. - Redraw the Q [...]
- **Checks before delivery**: **Silhouettes:** compare each locked word with its flat font outline; any missing or extra area fails. - **Colour:** no trace of the second colour at any lock except the intentional final drift. - **Stills:** review frames 0, 47, 72, 108, 144, 186, 212, 240, 288, 330, 366, 420 and 479. - **Legibility:** view credits at laptop size, with all text inside a 5% safe margin. - **File:** exactly 480 [...]

### Lines that mention the render machine or graphics hardware
- **6. Moving to the render machine**
- The hardware is unspecified, so the script will time a short test batch and report the expected render duration before the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 80,000 | 0.500 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.393** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 69.1 s | 68.7 s | 50.7 s | 2 | 819 | 0 | 7,496 | 5,181 | $0.1565 |
| 2 | 5.4 s | 5.1 s | 3.8 s | 4 | 7,769 | 819 | 510 | 230 | $0.0725 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 539 | 8,588 | 409 | 0 | $0.0142 |
| **Total** | 80.0 s | 79.0 s |  | 10 | 9,127 | 9,407 | 8,415 | 5,411 | $0.2432 |
