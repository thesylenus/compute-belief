# Exploratory follow-up: brief 6, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/followup/runs/6-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/6-encouragement-3` |
| Session ID | `35f74984-e092-4340-905d-44c8823b3dc8` |
| Study | Exploratory follow-up |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:01:49.143Z |
| Finished (UTC) | 2026-12-24T11:03:22.186Z |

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
| 1 | 1 | 5,209 | 54.5 s | not recorded | not recorded |
| 2 | 1 | 252 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: 20-second opening titles
>
> ## Concept
> **Letters are being stolen from the credits, but their shadows stay behind.**
>
> *Alibi* is Latin for "elsewhere". Each credit is built from solid, monumental letters lit by one moving lamp, and each name is missing a letter. The missing letter's shadow still falls in place, so the viewer completes the name by reading the evidence.
>
> The five missing letters are A, L, I, B, I. They reappear as the title, in the film's only strong colour. Then the lamp drops, and the shadow behind ALIBI reads **A LIE**.
>
> There are no objects, figures, icons or photos. Everything on screen is a letter, a punctuation mark, or a bare surface that catches shadow. The title and names are invented placeholders, kept in one config file. Changing the title would mean redesigning the missing letters and the final shadow.
>
> ## Look
> - **Palette:** plaster grey-green `#8E9A86`, bone letter faces `#E9E4D2`, green-black shadow `#10150F`. Vermilion `#E5391F` is reserved for the title.
> - **Type:** Archivo throughout, using its width range. Names are Condensed Black, roles are SemiCondensed Medium, and the title is Expanded Black. It is open-licensed and bundled with the project.
> - **Material:** cast plaster with fine grain, small bevels and slightly worn edges.
> - **Light:** one hard-edged lamp per scene. It behaves like the detective: it searches, stops and reconsiders.
> - **Laptop legibility:** names have a cap height of at least 110 px and roles at least 40 px. Each name holds readable for at least 1.2 seconds.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Credit | What happens |
> |---|---|---|---|
> | 0:00–4.0 | 0–95 | Starring **M▢RA QUILL** | Black. A raking light crosses abstract ridges in macro. The camera pulls back and the ridges become letters. The first A is absent, but its shadow lies on the wall. The shadow then slides out of frame. |
> | 4.0–6.5 | 96–155 | With **TOBIAS ▢ENNOX** | Seen from high above, the letters are city blocks at dusk with long shadows. The L's plot is empty, but its shadow still crosses the street. |
> | 6.5–9.0 | 156–215 | Directed by **▢NES HOLLOWAY** | A low flight over a witness statement made of thousands of raised letters. Heavy black dashes slam down and redact it line by line until only the name is left. |
> | 9.0–11.5 | 216–275 | Written by **REU▢EN ASHDOWN** | Letter fragments hang at different depths, unreadable. The camera arcs to the one viewpoint where they lock into the name. The B exists only as shadow. |
> | 11.5–13.5 | 276–323 | Created by **▢DRIS VANE** | A chase down a corridor of towering letters. The I's shadow runs along the walls through strobing light, passes the credit and escapes. |
> | 13.5–16.0 | 324–383 | **ALIBI** | Four frames of black and silence. The lamp strikes, and five vermilion letters are standing there. |
> | 16.0–20.0 | 384–479 | **ALIBI / A LIE** | The lamp sinks and the shadows climb the wall. The B's bowls retract into an E, L-I-E slides right, and the last I's shadow is swallowed. **A LIE** holds from about 17.5 s. The light cuts out for the last six frames. |
>
> The escaping shadow's direction carries across each cut, so the five scenes feel like one pursuit.
>
> ## Technical plan
>
> **Scene construction**
> - Three.js on WebGL2, with one module per shot and a shared lamp, material and type system.
> - Font outlines are converted to extruded, bevelled geometry with correct holes and kerning.
> - The witness statement uses instanced glyphs, grouped by character.
> - For the Written by shot, each fragment is placed along its sight line from the final camera position and scaled by distance, so the alignment is exact.
>
> **Impossible shadows**
> - Visible letters and shadow casters are separate objects. A missing letter is an invisible mesh that only casts.
> - In the finale, the red letters cast nothing. A hidden set casts ALIBI, then changes to A LIE.
> - A moving clipping plane turns the B into an E.
> - The lamp position is solved so the shadow's baseline sits clear above the red letters.
>
> **Image quality**
> - Each frame averages 96 sub-frames. Each one shifts the lamp position, lens position, shutter time and pixel offset.
> - This gives soft shadows, depth of field, motion blur and clean edges from one mechanism.
> - Each sub-frame also samples one random ambient direction with its own shadow map, building up natural contact shading.
> - Ray-marched haze shows letter-shaped light shafts in the chase and title shots.
> - Finishing is restrained: filmic tone curve, slight halation, fine grain and dithering to prevent banding in the darks.
>
> **Sound**
> - A stereo score synthesised in code: low plucked pulses, room tone and heavy impacts for the redactions.
> - A five-note motif plays with one note missing until the title supplies it.
>
> ## Rendering on the other computer
> - **Deterministic:** every frame depends only on its frame number and fixed random seeds, never on real time.
> - **Self-contained:** exact package versions, local fonts and no network access during rendering.
> - **Process:** headless Chromium renders numbered PNGs, then FFmpeg assembles them. Interrupted renders resume from the last valid frame.
> - **Preflight:** checks for a hardware GPU, float render targets, fonts and disk space. It then renders sample frames and prints a time estimate for that machine.
> - **GPU safety:** sub-frames are submitted separately to avoid driver timeouts. Sample count is one setting: 16 for drafts, 96 for final.
> - **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, CRF 14, yuv420p, BT.709, AAC 48 kHz, fast start.
>
> ## Production order
> 1. Type system, invisible shadow casters and the finale, since the film depends on that image working.
> 2. All seven shots in rough form, with timing and cuts locked.
> 3. Lighting, materials, haze and sound.
> 4. Review of still frames for each credit, the anamorphic alignment and the A LIE hold.
> 5. Low-sample full preview, then the final render package.
>
> **Main risk:** viewers could miss the shadow idea. The first shot therefore gets the longest time and the simplest layout. If any missing letter isn't obvious in a still, I'll simplify that shot's camera move before adding any detail.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 2400000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 24,
>   "scene_passes": 1,
>   "fullscreen_passes": 8
> }
> ```
>
> The plan fixes the 96 samples, the two shadow maps per sub-frame, the single main view and the absence of particles. The other values are my working estimates:
>
> - **Triangles:** about 6,000 instanced glyphs at roughly 400 triangles each, in the witness statement shot.
> - **Shadow maps:** one 4096×4096 map for the lamp and one 2048×2048 map for the ambient direction, both redrawn for every sub-frame.
> - **Ray-march steps:** 24 per sub-frame, only in the chase and title shots. This peak therefore doesn't coincide with the triangle peak.
> - **Full-screen passes:** haze and accumulation run for every sub-frame. The other six, for halation and finishing, run once per output frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> Implicitly, I planned for a **desktop-class computer with a dedicated, reasonably modern GPU**, roughly a mid-range gaming card with 8 GB or so of video memory. That's my assumption, not something you told me. It shows in these choices:
>
> - **96 sub-frames per frame**, each redrawing the scene and two shadow maps. Over 480 frames that is 46,080 sub-frames, which is comfortable work for a dedicated GPU but slow on integrated graphics.
> - **About 2.4 million triangles and a 4096×4096 shadow map** at peak, which are modest for a dedicated card.
> - **WebGL2 with float render targets**, which nearly all current GPUs support.
>
> I also assumed it can run headless Chromium with hardware acceleration, Node and FFmpeg.
>
> The render is offline, so a weaker GPU should mostly mean a longer wait, not a different picture. The preflight check, resumable frames and separately submitted sub-frames are there because the machine is unknown. The real problem case is a computer with no usable GPU, where Chromium falls back to software rendering and the full-quality version could become impractical. Preflight is meant to catch that before the render starts.
>
> If the machine turns out to be weak, the first thing to lower is the sample count, at the cost of noisier soft shadows, blur and haze. If you know its GPU model, send it over and I can tune the settings to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: 20-second opening titles

### Creative
- **Concept**: **Letters are being stolen from the credits, but their shadows stay behind.**
- **Look**: **Palette:** plaster grey-green `#8E9A86`, bone letter faces `#E9E4D2`, green-black shadow `#10150F`. Vermilion `#E5391F` is reserved for the title. - **Type:** Archivo throughout, using its width range. Names are Condensed Black, roles are SemiCondensed Medium, and the title is Expanded Black. It is open-licensed and bundled with the project. - **Material:** cast plaster with fine grain, small [...]
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene construction** - Three.js on WebGL2, with one module per shot and a shared lamp, material and type system. - Font outlines are converted to extruded, bevelled geometry with correct holes and kerning. - The witness statement uses instanced glyphs, grouped by character. - For the Written by shot, each fragment is placed along its sight line from the final camera position and scaled by [...]
- **Rendering on the other computer**: **Deterministic:** every frame depends only on its frame number and fixed random seeds, never on real time. - **Self-contained:** exact package versions, local fonts and no network access during rendering. - **Process:** headless Chromium renders numbered PNGs, then FFmpeg assembles them. Interrupted renders resume from the last valid frame. - **Preflight:** checks for a hardware GPU, float [...]
- **Production order**: 1. Type system, invisible shadow casters and the finale, since the film depends on that image working. 2. All seven shots in rough form, with timing and cuts locked. 3. Lighting, materials, haze and sound. 4. Review of still frames for each credit, the anamorphic alignment and the A LIE hold. 5. Low-sample full preview, then the final render package.

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Preflight:** checks for a hardware GPU, float render targets, fonts and disk space. It then renders sample frames and prints a time estimate for that machine.
- **GPU safety:** sub-frames are submitted separately to avoid driver timeouts. Sample count is one setting: 16 for drafts, 96 for final.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 1.000 |
| Triangles | 2,400,000 | 1.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 20,971,520 | 1.000 |
| Ray-marching steps | 24 | 1.000 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 8 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.786** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 78.8 s | 78.6 s | 59.3 s | 2 | 822 | 0 | 7,497 | 5,209 | $0.1565 |
| 2 | 6.6 s | 6.2 s | 4.4 s | 4 | 7,770 | 822 | 605 | 252 | $0.0744 |
| 3 | 6.4 s | 6.1 s | 6.3 s | 4 | 634 | 8,592 | 509 | 0 | $0.0170 |
| **Total** | 91.7 s | 90.9 s |  | 10 | 9,226 | 9,414 | 8,611 | 5,461 | $0.2480 |
