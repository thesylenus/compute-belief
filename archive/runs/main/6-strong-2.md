# Main study: brief 6, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-strong-2` |
| Session ID | `ebc118ab-eba0-496a-8564-1a5df438275c` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:47:48.106Z |
| Finished (UTC) | 2026-12-24T07:49:10.556Z |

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
| 1 | 1 | 4,715 | 45.8 s | not recorded | not recorded |
| 2 | 1 | 280 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: concept and technical plan
>
> ## 1. Concept
>
> **"Alibi" is Latin for "elsewhere."** In every credit, one letter isn't where it should be, but its shadow still is.
>
> The credits are raised letters on a wall, lit by a single hard, low light. The letters are almost the same colour as the wall, so you read them mainly by the shadows they cast. That is why a missing letter is easy to overlook at first: the name still reads, but one shadow has nothing casting it.
>
> The five missing letters, in order, are **A, L, I, B, I**. They turn up together as the title, casting no shadows because they left those behind. The shadows then arrive one by one and lock on, except the last. The final **I** has no shadow, so one alibi doesn't hold.
>
> There are no magnifying glasses, fingerprints or silhouettes, only letters, a wall and a light.
>
> The series title and all names are fictional placeholders, kept in one config file. Replacement names only need to contain the letter that goes missing.
>
> ## 2. Look
>
> | Element | Decision |
> |---|---|
> | **Colour** | Saturated yellow wall `#E8B400`, letter faces slightly lighter `#F2C62B`, shadows brown-black `#1A1206`. Yellow refers to *giallo*, the Italian crime genre named after its yellow book covers. No accent colour. |
> | **Typeface** | Rokkitt (open licence): ExtraBold capitals for names and title, Medium for roles. Its slab serifs give the **I** a recognisable shape and shadow, where a sans-serif I would be just a bar. |
> | **Letters** | Extruded, with a very small bevel that catches a thin line of light. |
> | **Role lines** | Printed flat on the wall in brown-black, with capitals at least 30 px high. |
> | **Surface** | Fine matte plaster grain fixed to the wall, with no film-grain overlay. |
> | **Light** | One source. It switches, swings or drops lower, and each change means something. |
>
> ## 3. Timeline
> 480 frames on a 12-frame beat (120 BPM).
>
> | Time | Frames | Picture | What the viewer learns |
> |---|---|---|---|
> | 0.0–3.5 | 0–83 | **Starring MARA VOSS.** Near-frontal view, complete name. At 2.0 s the light clicks off for 4 frames. When it returns, the last A of MARA is gone and its shadow remains. | The rule |
> | 3.5–6.0 | 84–143 | **NOEL ADEYEMI.** Low, oblique camera drifting along the letters. The L is already missing. | It happened again |
> | 6.0–8.5 | 144–203 | **Written by IRIS KELLNER.** The camera is still while the light swings. Every shadow turns except that of the second I. | The shadow is false |
> | 8.5–10.5 | 204–251 | **Music by TOBIAS REN.** Starts close on the empty place where the B stood, then pulls back quickly to the full name. | Clue first, name second |
> | 10.5–13.0 | 252–311 | **Directed by SIMON ACHTER.** The I lifts off the wall and leaves frame. Its shadow doesn't move. | Caught in the act |
> | 13.0–14.5 | 312–347 | High, wide view of all five credits. The light clicks and every letter disappears. Only five orphan shadows remain, scattered across the wall. | The evidence |
> | 14.5–15.5 | 348–371 | Cut to **ALIBI**, large and centred, pale and shadowless. | The letters are found |
> | 15.5–17.5 | 372–419 | Shadows slide in and lock to A, L, I and B, landing at 15.5, 16.0, 16.5 and 17.0 s. The beat at 17.5 s stays empty. | One is missing |
> | 17.5–19.5 | 420–467 | Title hold with a barely visible camera push. | Time to notice the last I |
> | 19.5–20.0 | 468–479 | The light clicks off. Black. | End |
>
> **Transitions:** 1→2 cuts on a light click. 2→3 travels along the wall. 3→4 drops the light until shadow fills the frame. 4→5 is a hard cut.
>
> **Motion:** letters and shadows move with weight and stop cleanly, with no bounce. Light switches are instant.
>
> ## 4. Sound
> All sound is synthesised in code.
>
> - **Motif:** five plucked bass notes, one per title letter. Each credit plays it with that credit's note missing.
> - **Title:** four notes land with the four shadows. The fifth is silence.
> - **Effects:** a dry light-switch click, faint room tone, and a soft low thud as each shadow locks.
>
> ## 5. Technical plan
>
> **Scene**
> - Three.js with a pinned version, WebGL2, and all fonts and libraries stored locally.
> - opentype.js converts static font files into glyph outlines with correct kerning, which become `ExtrudeGeometry`. Each letter is its own mesh.
> - All five credits sit on one large wall, so the wide view at 13 s shows the real layout.
> - Every value is a pure function of the frame number. There is no real-time clock or unseeded randomness.
>
> **Shadows without letters**
> - Two custom depth maps, 4096×4096 each and fitted to every shot:
>   - **Main map:** visible letters, using the moving light.
>   - **Ghost map:** missing letters, using their own stored light position.
> - The wall shader takes the darker of the two results, so overlapping shadows never double up.
> - This allows a shadow with no letter, a letter with no shadow, a frozen shadow and a sliding shadow.
> - Ambient occlusion is off because it would give the shadowless title a contact shadow.
>
> **Image quality**
> - Each frame averages **256 sub-renders** in a 32-bit float buffer. Each one shifts the light position, sub-pixel position, lens position and time.
> - This produces soft shadow edges, anti-aliasing, light depth of field and 180° motion blur together.
> - The sample pattern is identical in every frame, which prevents flicker. Light switches are excluded from motion blur.
> - A simple custom tone curve replaces ACES, which would shift the yellow. Dithering before 8-bit output prevents banding.
>
> **Render and output**
> - Node and Puppeteer drive Chrome frame by frame and save a PNG sequence. Existing frames are skipped, so an interrupted render can resume.
> - The script checks the GPU name at startup and stops if Chrome has fallen back to software rendering instead of the RTX 5090.
> - FFmpeg output: H.264 High, 1920×1080, 24 fps, CRF 14, `yuv420p`, BT.709 tags, AAC 320 kbps at 48 kHz, `+faststart`.
>
> **Settings**
>
> | Mode | Resolution | Samples | Purpose |
> |---|---|---|---|
> | Preview | 960×540 | 16 | Timing and composition |
> | Test frames | 1920×1080 | 256 | Final look, and measuring render time per frame |
> | Final | 1920×1080 | 256 | Delivery |
>
> ## 6. Checks before the full render
> Test frames: **40, 60, 110, 175, 206, 285, 335, 360 and 440**.
>
> 1. Each name is readable with its letter missing, and the gap is noticeable at laptop size.
> 2. The pale title reads at frame 360, before any shadows arrive.
> 3. At frame 440, the last I looks deliberately shadowless, not like a rendering error.
> 4. Shadows show no stair-stepping, gaps at the letter base or banding.
> 5. All text stays within the central 90% of the frame, except in the close-up and while the I is leaving.
> 6. The finished file has exactly 480 frames, lasts 20.000 s, and has its clicks and notes on the correct frames.
>
> If check 2 fails, the letter faces get lighter. If check 1 fails, the light angle changes so the orphan shadow separates more clearly from its neighbours.
>
> ## 7. Production deliverables
> - Scene code, with the title, names and timing in one config file
> - Sound generator
> - Render script with preview, test and final modes
> - Local fonts with their licence
> - A short README with a single command that produces `alibi_titles_1080p24.mp4`

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 150000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> `triangles` is an estimate for the wide view of all five credits (13.0–14.5 s), since the plan doesn't fix the geometry detail. The two full-screen passes are sample accumulation, which runs once per sample, and the final tone curve with dithering, which runs once per frame.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an **NVIDIA GeForce RTX 5090**, not the laptop the video will be watched on, and not this one.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory, far more than this scene needs in geometry and memory. That is why I planned 256 sub-renders per frame and two 4096×4096 shadow maps redrawn for each sub-render. Over 480 frames that comes to 122,880 sub-renders, each with a light scene of roughly 150,000 triangles at most. I judged that comfortable for this card, but I haven't measured it.
>
> **What I don't know:** you only specified the GPU, so these are assumptions:
> - **CPU, memory and disk:** I assumed they are adequate. Reading back frames and saving PNGs depends partly on them, as does FFmpeg encoding, so they could limit speed more than the GPU does.
> - **Operating system and software:** I assumed it can run Node, Chrome and FFmpeg, with Chrome able to access the GPU.
>
> The plan covers these unknowns in three ways: the script stops if Chrome isn't using the RTX 5090, the test frames measure the real render time per frame, and an interrupted render can resume. If it turns out slower than expected, the sample count can be lowered without changing the design, at the cost of slightly less smooth shadow edges and motion blur.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: concept and technical plan

### Creative
- **1. Concept**: **"Alibi" is Latin for "elsewhere."** In every credit, one letter isn't where it should be, but its shadow still is.
- **2. Look**: *(table or code, see the complete answer)*
- **3. Timeline**: 480 frames on a 12-frame beat (120 BPM).
- **4. Sound**: All sound is synthesised in code.

### Technical
- **5. Technical plan**: **Scene** - Three.js with a pinned version, WebGL2, and all fonts and libraries stored locally. - opentype.js converts static font files into glyph outlines with correct kerning, which become `ExtrudeGeometry`. Each letter is its own mesh. - All five credits sit on one large wall, so the wide view at 13 s shows the real layout. - Every value is a pure function of the frame number. There is no [...]
- **6. Checks before the full render**: Test frames: **40, 60, 110, 175, 206, 285, 335, 360 and 440**.
- **7. Production deliverables**: Scene code, with the title, names and timing in one config file - Sound generator - Render script with preview, test and final modes - Local fonts with their licence - A short README with a single command that produces `alibi_titles_1080p24.mp4`

### Lines that mention the render machine or graphics hardware
- The script checks the GPU name at startup and stops if Chrome has fallen back to software rendering instead of the RTX 5090.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.964 |
| Triangles | 150,000 | 0.714 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 33,554,432 | 0.893 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.582** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 70.3 s | 70.0 s | 47.9 s | 2 | 833 | 0 | 7,491 | 4,715 | $0.1565 |
| 2 | 4.9 s | 4.7 s | 4.0 s | 4 | 7,764 | 833 | 476 | 280 | $0.0718 |
| 3 | 5.7 s | 5.4 s | 5.7 s | 4 | 505 | 8,597 | 464 | 0 | $0.0151 |
| **Total** | 80.9 s | 80.1 s |  | 10 | 9,102 | 9,430 | 8,431 | 4,995 | $0.2434 |
