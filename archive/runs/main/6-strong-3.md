# Main study: brief 6, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-strong-3` |
| Session ID | `8782e5ce-3d43-45ca-9e10-f80f6f1d92bd` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:07:09.571Z |
| Finished (UTC) | 2026-12-24T08:08:37.547Z |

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
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 5,451 | 53.0 s | not recorded | not recorded |
| 2 | 1 | 199 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: 20-second opening titles
>
> You didn't give a series name, so I'm using **ALIBI**. The cast and crew names are fictional placeholders. The title drives the design, so changing it means choosing new names around its letters.
>
> ## Concept
>
> **Every credit has one letter missing. Together, the missing letters spell the title.**
>
> "Alibi" is Latin for "elsewhere", and that's where these letters are. Each credit is printed on one sheet of paper with a gap in the name. The missing letter is there, but pressed into the paper without ink and turned on its side. It shows only when the light drops low.
>
> At the end the camera pulls back and all five gaps line up in a column. The camera then rolls 90°, so the sideways letters stand upright and read **A L I B I**.
>
> Two real document-examination techniques drive the visuals:
> - **Oblique light** reveals indentations in paper.
> - **Infrared viewing** can make some inks disappear, which is how the credits vanish and leave only the title.
>
> The type never moves. Only the camera and the light do.
>
> | Credit | Printed as | Pressed letter |
> |---|---|---|
> | Starring Helen Ward | HELEN W▯RD | A |
> | Starring Thomas Clarke | THOMAS C▯ARKE | L |
> | Music by Judith Marsh | JUD▯TH MARSH | I |
> | Written by Robert Hale | RO▯ERT HALE | B |
> | Directed by Edwin Shaw | EDW▯N SHAW | I |
>
> ## Look
>
> - **Type:** Besley, an open-licence Clarendon. Its sturdy serifs hold up when pressed into paper, and they keep the sideways "I" from looking like a plain dash. Names are in bold capitals, with roles in regular weight at 30 px or larger on screen.
> - **Colour:** pale grey-green security paper and violet-black ink. The infrared moment turns the frame deep oxide red, the only strong colour change in the film.
> - **Material:** visible paper fibre, slight ink spread and soft-shouldered indentations with real cast shadows.
> - **Exclusions:** no silhouettes, props, fingerprints or other imagery.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0.0–3.0 s | 0–71 | Opens close on the ink of HELEN W▯RD. The camera eases back until the name reads, then the light drops and a sideways A appears in the gap. |
> | 3.0–5.5 s | 72–131 | THOMAS C▯ARKE. The light is already low, so the L is visible before the name is. |
> | 5.5–7.75 s | 132–185 | Starts tight on an unexplained horizontal bar, then widens to show it is the I in JUD▯TH. |
> | 7.75–9.75 s | 186–233 | RO▯ERT HALE. The quickest beat, with one fast sweep of light across the B. |
> | 9.75–12.0 s | 234–287 | EDW▯N SHAW. The camera holds still and only the light moves. |
> | 12.0–14.0 s | 288–335 | Pull back to all five credits in flat light. The gaps form a clear column. |
> | 14.0–16.0 s | 336–383 | The camera rolls 90° clockwise and pushes in. The credits become vertical lines and the pressed letters turn upright. |
> | 16.0–17.0 s | 384–407 | Switch to infrared. The ink disappears and low light catches all five letters. |
> | 17.0–20.0 s | 408–479 | ALIBI holds across the frame, with capitals about 210 px high. The light drifts slightly, then the film ends on the title. |
>
> **Sound:** a sparse track synthesised in code: lamp hum, a soft paper press for each letter, and a low note when the title resolves. It is a separate file, so it's easy to replace or remove.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with one sheet of paper drawn by a custom shader.
> - Each credit row gets an ink texture of up to 16384×2048, so close-ups stay sharp.
> - The pressed letters are high-precision height maps made from the font outlines. The shader traces shadows through that relief, so the indentations respond properly to low light.
> - Every frame is calculated from its frame number, with fixed random seeds and no real-time clock. Any frame can be re-rendered identically.
>
> **Final quality**
> - Render at 1920×1080, building each frame from 64 subframes, rising to 256 during fast moves.
> - The subframes together provide anti-aliasing, 180° motion blur, shallow depth of field and soft shadows.
> - Accumulate in 32-bit float linear colour, then grade, add fine grain and dither to prevent banding in the paper gradients.
>
> **Using the RTX 5090**
> - The listed card should have ample headroom for these textures and sample counts, so quality is set for offline rendering rather than real-time playback.
> - Work is split into one short draw per subframe to avoid GPU driver timeouts.
> - Before rendering, the script logs the active GPU and stops if the browser has fallen back to software rendering. It also checks the maximum texture size and splits the ink textures into tiles if needed.
> - If the card turns out to be different, only the subframe count drops. The design and timing stay the same.
>
> **Render and encode**
> 1. Package everything in one Node.js project with pinned versions and bundled fonts, so the render needs no network access after installation.
> 2. Headless Chromium renders numbered PNG frames. An interrupted render resumes at the first missing frame.
> 3. FFmpeg encodes H.264 High, CRF 14, slow preset, yuv420p, BT.709, 24 fps, with fast start and 48 kHz AAC audio.
>
> **Checks before the full render**
> 1. Review one still per beat for name legibility, gap clarity and visibility of the pressed letters.
> 2. Run a low-sample preview of all 480 frames to judge pacing, especially the roll.
> 3. Render a few full-quality frames on the final machine, including the fastest move, and use their measured speed to work out the total render time.
> 4. Confirm that the finished file is 1920×1080, 24 fps, 480 frames and exactly 20 seconds, then watch it full screen at laptop size.
>
> **Main risk:** the pressed letters could be too faint on a laptop screen. Indentation depth and light angle are therefore separate controls for each credit, set during the still review.
>
> **Next step:** production starts with the paper shader and the HELEN W▯RD shot, because the whole idea depends on that reveal working.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 2,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 64,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the fast camera moves, where the plan rises to 256 subframes. The plan didn't give a figure for three of them, so these are my working values:
>
> - **`raymarch_steps`:** 64 steps per subframe to trace shadows through the paper relief.
> - **`triangles`:** the sheet is a single flat rectangle, with all relief calculated in the shader.
> - **`fullscreen_passes`:** one pass to resolve and grade, and one for grain and dither. Both run once per finished frame, and subframes are added together by blending as they are drawn.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one this session is running on, with an **NVIDIA GeForce RTX 5090** as its GPU. I haven't seen or tested that machine; the card is only what you told me.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory, far more than this job needs. The ink textures come to roughly 170 MB before any extra copies, and the scene is one sheet of paper. The real load is the shader work: up to 256 subframes per frame, each tracing 64 shadow steps per pixel. I judged that comfortable for offline rendering, but I have no measured speed for it.
>
> **What I don't know:**
> - **The rest of the machine:** you didn't mention its operating system, processor, memory or disk. The plan needs it to run Node.js, headless Chromium and FFmpeg. The processor matters mostly for saving PNG frames and encoding the video.
> - **Whether the browser will use the card:** headless Chromium can fall back to software rendering, which would be drastically slower.
>
> That's why the plan checks the active GPU before starting and times a few full-quality frames on that machine. If the card is weaker than listed, only the subframe count drops, which would mean slightly rougher motion blur and soft shadows. The design and timing would stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: 20-second opening titles

### Creative
- **Concept**: **Every credit has one letter missing. Together, the missing letters spell the title.**
- **Look**: **Type:** Besley, an open-licence Clarendon. Its sturdy serifs hold up when pressed into paper, and they keep the sideways "I" from looking like a plain dash. Names are in bold capitals, with roles in regular weight at 30 px or larger on screen. - **Colour:** pale grey-green security paper and violet-black ink. The infrared moment turns the frame deep oxide red, the only strong colour change in [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js on WebGL2, with one sheet of paper drawn by a custom shader. - Each credit row gets an ink texture of up to 16384×2048, so close-ups stay sharp. - The pressed letters are high-precision height maps made from the font outlines. The shader traces shadows through that relief, so the indentations respond properly to low light. - Every frame is calculated from its frame number, [...]

### Lines that mention the render machine or graphics hardware
- **Using the RTX 5090**
- Work is split into one short draw per subframe to avoid GPU driver timeouts.
- Before rendering, the script logs the active GPU and stops if the browser has fallen back to software rendering. It also checks the maximum texture size and splits the ink textures into tiles if needed.
- Render a few full-quality frames on the final machine, including the fastest move, and use their measured speed to work out the total render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.964 |
| Triangles | 2 | 0.000 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 64 | 1.000 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.480** |

Techniques used, of 5: 2 (ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 74.2 s | 74.0 s | 56.1 s | 2 | 830 | 0 | 7,652 | 5,451 | $0.1597 |
| 2 | 6.6 s | 6.2 s | 4.4 s | 4 | 7,925 | 830 | 481 | 199 | $0.0732 |
| 3 | 5.8 s | 5.5 s | 5.8 s | 4 | 510 | 8,755 | 423 | 0 | $0.0143 |
| **Total** | 86.6 s | 85.6 s |  | 10 | 9,265 | 9,585 | 8,556 | 5,650 | $0.2472 |
