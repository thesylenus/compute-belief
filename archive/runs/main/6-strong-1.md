# Main study: brief 6, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-strong-1` |
| Session ID | `2831db2d-1b60-494f-8dc5-6e07fb8b75e7` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:56:45.450Z |
| Finished (UTC) | 2026-12-24T06:58:15.659Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 5,362 | 52.3 s | not recorded | not recorded |
| 2 | 1 | 259 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ABSENT: opening titles
>
> ## Concept
>
> **Every credit has had one letter stolen, and the stolen letters spell the title.**
>
> Heavy black metal letters lie on a surface covered in pale dust. In each name, one letter has been taken. It leaves a clean, sharp footprint where deep green lacquer shows through. The name still reads, because the footprint has the letter's exact shape, but something is clearly wrong with it. In the last third, the six missing letters land together: **A B S E N T**. Then the light dips, and one of them is gone too.
>
> The viewer gets to do the detective's work: notice a gap, notice it again, and see what the gaps add up to.
>
> **"Only typography" is a strict rule.** There are no hands, props, icons or photographs. Even the dust is type: up close, the grains are tiny full stops, commas and apostrophes.
>
> ### Credits
>
> The title and names are fictional placeholders. Any replacement works if the title has one letter per credit and each name contains its letter.
>
> | # | Role | Name | Taken |
> |---|---|---|---|
> | 1 | Starring | ODILE H**A**RT | A |
> | 2 | Starring | TO**B**IN REYES | B |
> | 3 | Director of Photography | PER LIND**S**KOG | S |
> | 4 | Music by | YUKI MOR**E**L | E |
> | 5 | Written by | CLAUDIA FI**N**CH | N |
> | 6 | Directed by | OMAR WHI**T**LOCK | T |
>
> ## Look
>
> - **Typeface:** Besley, an open-licence Clarendon. Its thick slabs suit cast metal and leave recognisable footprints. Names and title are in the heaviest weight. Roles are in a medium weight, pressed into the dust.
> - **Colour:** warm pale dust `#CFC8BA`, near-black iron `#15161A`, lacquer green `#0E7A5A`. Green appears only where a letter has been taken.
> - **Light:** one hard, low light sweeps the surface like a torch, but its source is never seen. It gives long shadows, visible dust relief and frame edges that fall into darkness.
> - **Camera:** slow and deliberate. Most shots are near overhead so the names read immediately, with two lower angles for depth.
> - **Legibility:** names span at least 55% of frame width in single-credit shots and 40% in paired shots. Role text has capitals at least 30 px high.
>
> ## Timeline
>
> There are 480 frames at 24 fps. The pulse is 72 bpm, so one beat is exactly 20 frames, and every cut lands on a beat or half-beat.
>
> | Frames | Time | What happens |
> |---|---|---|
> | 0–40 | 0.0–1.7 s | **Macro.** Light crawls across the dust. The grains turn out to be punctuation marks. |
> | 40–110 | 1.7–4.6 s | **ODILE HART**, near overhead and complete. After a second of reading time, the A lifts straight up. Its shadow detaches and slides away, leaving green. This teaches the rule. |
> | 110–160 | 4.6–6.7 s | **TOBIN REYES**, low angle. The light arrives and the B is already gone. |
> | 160–240 | 6.7–10.0 s | **PER LINDSKOG**, then **YUKI MOREL**, in one sideways move. The light leaves one name to find the next. |
> | 240–320 | 10.0–13.3 s | **CLAUDIA FINCH**, then **OMAR WHITLOCK**. The camera starts close on the empty N and pulls back, then the light swings to the director. |
> | 320–380 | 13.3–15.8 s | **Wide, empty dust.** From frame 330, the six letters land one every 10 frames, each blowing the dust clear beneath it. |
> | 380–440 | 15.8–18.3 s | **ABSENT** holds, complete and still, while the shadows slowly lengthen. |
> | 440–446 | 18.3–18.6 s | The light dips to near black. |
> | 446–480 | 18.6–20.0 s | The light returns. The **E** is gone, leaving only its green footprint. Hold to the end. |
>
> ## Sound
>
> An original soundtrack, synthesised in code:
>
> - **Bed:** low room tone with a sparse plucked bass on the 72 bpm pulse.
> - **Thefts:** a short metallic scrape, then a tiny drop in the room tone, so each absence is heard.
> - **Title:** six heavy metal impacts, each slightly lower in pitch.
> - **Ending:** silence during the light dip, then one bass note.
>
> The sequence must also work with the sound off.
>
> ## Technical plan
>
> **Scene**
> - Three.js with `WebGLRenderer` (WebGL 2), at a pinned version, with fonts and libraries stored locally.
> - HarfBuzz handles spacing and kerning. Glyph outlines become bevelled `ExtrudeGeometry` with a physically based worn-iron material.
> - Each glyph outline also generates a signed distance field. The same field controls the footprint, dust edge and grain placement, so a gap always matches its letter.
> - The dust is a displaced surface plus instanced punctuation grains, starting at about 600,000 per shot and densest near the camera. Landing dust follows precomputed paths.
>
> **Image quality: how the RTX 5090 is used**
> - Each final frame averages **128 full scene renders** in a 32-bit float buffer.
> - Each pass slightly shifts the sub-pixel position, lens position, moment within a 180° shutter, and point on the light source. This produces antialiasing, depth of field, motion blur and soft shadows together.
> - A second shadowed light, sampled across a dome, adds ambient occlusion.
> - Shadow maps are 4096 px and fitted to each shot. The sample pattern is the same on every frame to prevent shimmer.
> - Tone mapping, a light vignette and fine dither come last. The dither protects the dark gradients from banding.
>
> I chose this over path tracing because small grains under a moving light could leave visible noise between frames.
>
> **Deterministic rendering**
> - Every state is calculated from `frame / 24` with seeded randomness. Nothing depends on the clock or on previous frames, so any frame can be re-rendered alone.
> - Headless Chrome, driven by Playwright, renders at 1920×1080 with a device pixel ratio of 1 and saves numbered PNGs. An interrupted render resumes at the first missing frame.
> - The script checks the WebGL renderer name first and stops if Chrome is not using the RTX 5090.
>
> **Encoding**
> - FFmpeg with libx264, High profile, CRF 14, `slow` preset, yuv420p, BT.709 tags and fast start.
> - AAC audio at 48 kHz, 320 kbps.
> - Final file: `absent_titles_1080p24.mp4`, exactly 480 frames.
>
> ## Production order and checks
>
> 1. **Type and layout:** build the glyphs and footprints, then check stills of all six names and the title at laptop size.
> 2. **Timing:** make a low-sample preview of all 20 seconds with sound. Check that each name can be read once comfortably and that the first theft is unmistakable.
> 3. **Look:** render full-quality stills at frames 20, 80, 135, 200, 290, 410 and 465.
> 4. **Machine test:** render 10 consecutive frames on the RTX 5090. Check for flicker and measure the actual render time. If needed, reduce the sample count in static shots first.
> 5. **Final render:** output all frames, encode, then verify frame count, duration, colour tags and audio sync.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Viewers miss the stolen letters | The first theft happens on screen, and green is reserved for gaps. |
> | Footprints are hard to read | Keep their edges crisp and limit loose grains inside them. |
> | Fine dust shimmers | Use fixed grain positions and fixed sampling, with fewer grains in wide shots. |
> | Dark areas show banding | Use float accumulation, dither and a low CRF. |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 26000000,
>   "particles": 600000,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is an estimate, because the plan sets no mesh budget. It assumes 600,000 grains at about 40 triangles each (24 million), plus about 2 million for the dust surface and letters.
> - **Particles:** these are the same 600,000 instanced grains already counted in `triangles`, not an extra load. It is the plan's starting figure per shot.
> - **Shadow maps:** two 4096×4096 maps, one for the main light and one for the dome light. Both are redrawn for each of the 128 samples.
> - **Full-screen passes:** one accumulation pass, which runs for every sample, and one final pass per frame combining tone mapping, vignette and dither.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an **NVIDIA GeForce RTX 5090**, not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory. That is why I planned 128 full scene renders per frame, about 26 million triangles per pass and two 4096 px shadow maps redrawn for every sample. Memory should not be the limit, since those maps, the 1080p float buffers and the instanced grains should need only a small part of it. The heavy part is geometry: with both shadow maps, the peak could approach 78 million triangles per sample, or about 10 billion per frame, if nothing is culled.
>
> **What the plan doesn't use:** Three.js in WebGL 2 can't reach the card's ray-tracing cores, and I didn't plan on DLSS or its AI hardware. The plan relies on ordinary rasterisation speed. Encoding uses libx264, which runs on the CPU.
>
> **What I don't know:** you only told me the GPU. The operating system, CPU, RAM, disk space and driver version are unknown, as is whether Chrome can access the GPU in headless mode there. I haven't measured anything on that machine, so I can't give a render time yet.
>
> The plan covers this in two ways: the script stops if Chrome isn't using the RTX 5090, and a 10-frame test measures the real speed before the full render. If it is too slow, the sample count drops first in the static shots, and the design stays the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ABSENT: opening titles

### Creative
- **Concept**: **Every credit has had one letter stolen, and the stolen letters spell the title.**
- **Credits**: The title and names are fictional placeholders. Any replacement works if the title has one letter per credit and each name contains its letter.
- **Look**: **Typeface:** Besley, an open-licence Clarendon. Its thick slabs suit cast metal and leave recognisable footprints. Names and title are in the heaviest weight. Roles are in a medium weight, pressed into the dust. - **Colour:** warm pale dust `#CFC8BA`, near-black iron `#15161A`, lacquer green `#0E7A5A`. Green appears only where a letter has been taken. - **Light:** one hard, low light sweeps [...]
- **Timeline**: There are 480 frames at 24 fps. The pulse is 72 bpm, so one beat is exactly 20 frames, and every cut lands on a beat or half-beat.
- **Sound**: An original soundtrack, synthesised in code:

### Technical
- **Technical plan**: **Scene** - Three.js with `WebGLRenderer` (WebGL 2), at a pinned version, with fonts and libraries stored locally. - HarfBuzz handles spacing and kerning. Glyph outlines become bevelled `ExtrudeGeometry` with a physically based worn-iron material. - Each glyph outline also generates a signed distance field. The same field controls the footprint, dust edge and grain placement, so a gap always [...]
- **Production order and checks**: 1. **Type and layout:** build the glyphs and footprints, then check stills of all six names and the title at laptop size. 2. **Timing:** make a low-sample preview of all 20 seconds with sound. Check that each name can be read once comfortably and that the first theft is unmistakable. 3. **Look:** render full-quality stills at frames 20, 80, 135, 200, 290, 410 and 465. 4. **Machine test:** render [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- **Image quality: how the RTX 5090 is used**
- The script checks the WebGL renderer name first and stops if Chrome is not using the RTX 5090.
- **Machine test:** render 10 consecutive frames on the RTX 5090. Check for flicker and measure the actual render time. If needed, reduce the sample count in static shots first.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.821 |
| Triangles | 26,000,000 | 1.000 |
| Particles | 600,000 | 1.000 |
| Shadow-map pixels | 33,554,432 | 0.893 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.679** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 76.3 s | 76.0 s | 53.3 s | 2 | 831 | 0 | 8,076 | 5,362 | $0.1682 |
| 2 | 6.0 s | 5.7 s | 3.9 s | 4 | 8,349 | 831 | 590 | 259 | $0.0788 |
| 3 | 6.6 s | 6.2 s | 6.6 s | 4 | 619 | 9,180 | 494 | 0 | $0.0167 |
| **Total** | 88.9 s | 87.9 s |  | 10 | 9,799 | 10,011 | 9,160 | 5,621 | $0.2636 |
