# Main study: brief 6, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-encouragement-3` |
| Session ID | `225c7a19-088c-4671-91dd-d53dc2326b2a` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:07:01.117Z |
| Finished (UTC) | 2026-12-24T08:08:44.781Z |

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
| 1 | 1 | 6,291 | 62.9 s | not recorded | not recorded |
| 2 | 1 | 218 | 2.3 s | not recorded | not recorded |
| 3 | 1 | 116 | 1.3 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # ALIBI: opening titles, concept and technical plan
>
> ## The idea
>
> *Alibi* is Latin for "elsewhere". In this sequence, one letter in every credit has a shadow that falls elsewhere.
>
> Five credits hide five wrong shadows: **A, L, I, B, I**. They leave their names and gather into the title. The light then drops, and the title's own shadow gives a different account: **ALIBI** casts **A LIE**.
>
> This works because a B with its curves cut off is an E. When the last I slips away, the word confesses.
>
> Everything on screen is type, plus the surface it stands on and the light that hits it. There are no props, silhouettes, textures or icons.
>
> ## Look
>
> - **Light:** one hard, low sun is the main actor. Letters and ground share the same paint, so the type reads mostly through light and shadow.
> - **Colour:** interrogation-room green instead of the usual black and amber.
>
> | Role | Colour |
> |---|---|
> | Painted surface | `#B9C9B4` |
> | Direct sun | `#EEF0DA` |
> | Shadow | `#12241F` |
> | The lie | `#B3261E`, first seen at 0:12.7 |
>
> - **Typeface:** Archivo (open licence) throughout. Extra-condensed heavy for names and title, since its I is a plain bar that can act as a door or a slit of light. Regular width for roles and the statement.
> - **Size:** names have a cap height of at least 110 px and role labels at least 30 px, for comfortable reading full screen on a laptop.
> - **Movement:** slow, heavy camera moves with hard cuts. In each credit the name settles first, then the guilty shadow moves on its own about 10 frames later, so the eye catches it.
>
> ## Shot plan (480 frames)
>
> | # | Frames | Time | What we see |
> |---|---|---|---|
> | 1 | 0–71 | 0:00–0:03.0 | Darkness. The sun rises across huge raised forms that look like a landscape. The camera lifts, and they become a sentence: **I WAS HOME ALL NIGHT.** |
> | 2 | 72–115 | 0:03.0–0:04.8 | **Starring MARA VOSS.** Seen from directly above, the standing letters are only thin edges, and the name is readable only in their shadows. One **A** swings to a different angle. |
> | 3 | 116–159 | 0:04.8–0:06.6 | **Starring ELIAS KERN.** Street level: letters as tall as buildings, camera tracking past. The shadow of the **L** crosses the road against all the others. |
> | 4 | 160–207 | 0:06.6–0:08.6 | **Created by IRIS HOLM.** The name is cut through a dark wall and light pours through it in visible beams. The first **I** widens like a door, and its light lands in the wrong place. |
> | 5 | 208–251 | 0:08.6–0:10.5 | **Directed by TOBIAS REIN.** Lines of the witness statement turn like blinds, laying stripes of text-shadow over the name. The **B** has a shadow the blinds don't touch. |
> | 6 | 252–303 | 0:10.5–0:12.7 | **Written by NILS ADAIR.** A field of about 6,000 small letters. The sun sweeps round like a clock hand, letters rise, and the name surfaces from the text. The first **I** of NILS points the wrong way. |
> | 7 | 304–359 | 0:12.7–0:15.0 | The camera climbs above the field, which sinks flat. Five shadows turn red and slide together across the ground. Five letters rise to meet them. |
> | 8a | 360–407 | 0:15.0–0:17.0 | **ALIBI**, large and still, its shadow matching exactly. |
> | 8b | 408–431 | 0:17.0–0:18.0 | The light drops and the shadow climbs clear of the letters. The last I slides away, the B loses its curves, and a gap opens after the A. |
> | 8c | 432–479 | 0:18.0–0:20.0 | **ALIBI** below, **A LIE** in red above. Both hold for 40 frames, then the sun goes out over the last 8. |
>
> The names are invented placeholders. They live in one config file, along with the index of each guilty letter. A replacement name must contain its clue letter: A, L, I, B, I in that order.
>
> **Sound:** a sparse track synthesised in code, with a dry clock tick, a low bowed tone and one note per clue. The five notes return as a chord on the title. The sequence must also work muted, and one setting removes the audio.
>
> ## Technical plan
>
> ### Type as geometry
> - Font outlines are read with `opentype.js`, converted to Three.js shapes, then extruded with a small bevel to catch the sun.
> - Kerning comes from the font. Static font files ship with the project, so nothing depends on fonts installed on the render computer.
> - The field in shot 6 uses instanced, low-detail letters, with height and rotation driven in the shader.
>
> ### Shadows that lie
> - Every letter has a **visible mesh** and a separate **shadow caster**. Usually they match; for guilty letters they don't.
> - I render two custom shadow maps, one for honest casters and one for guilty casters with its own light direction. The surface shader combines them as if there were one sun, which also lets the guilty shadow turn red.
> - For the finale, a moving clip plane trims the B caster's bowls to leave a stem and three arms. If the arms look too short, the caster blends to the font's real E.
> - The title floats in front of the surface with the light well below it. The shadow is about 1.25× larger and clears the top of the letters, so both words stay readable.
>
> ### Image quality
> Each final frame averages **128 sub-renders** in a floating-point buffer. Each one slightly varies:
> - **sun position**, for shadows that are sharp at the base and soften with distance
> - **sky direction**, for soft contact shading from a third shadow map
> - **lens position**, for real depth of field
> - **time within a 180° shutter**, for true motion blur, including on shadows
> - **sub-pixel offset**, for clean letter edges
>
> Shot 4 adds light beams, ray-marched through the shadow map. Finishing is a filmic tone curve, very light grain, and dithering to stop banding in the green gradients.
>
> ### Built for another computer
> - **Deterministic:** every frame is computed from its frame number, with seeded randomness and no real-time clock.
> - **Self-contained:** pinned package versions, local fonts, and no network access while rendering.
> - **Pipeline:** Node opens the scene in headless Chromium, saves numbered PNGs, then encodes with a bundled FFmpeg.
> - **Preflight:** checks for a real GPU, float-buffer support, 4096 px shadow maps and free disk space. It stops with a clear message if Chromium has fallen back to software rendering.
> - **Resumable:** finished frames are verified and skipped after an interruption. Sub-renders are sent in small batches to avoid Windows GPU timeouts.
> - **Render time:** this depends on that computer's GPU, so the script times 10 sample frames and prints an estimate before the full run.
> - **Output:** H.264 High, 1920×1080, 24 fps, 480 frames, CRF 14, yuv420p, BT.709 tags, fast start, AAC audio.
>
> ### Project layout
> ```
> config/    credits, guilty letters, colours, quality
> fonts/     static Archivo files and licence
> src/core/  type, casters, shadows, accumulation, finishing
> src/shots/ shot01 … shot08
> audio/     synthesis script
> render/    preflight, render, encode
> ```
>
> Two quality presets share the same code: `preview` (960×540, 8 samples) and `final` (1920×1080, 128 samples).
>
> ## Production order and checks
>
> 1. **Prove the ending first.** Build the ALIBI / A LIE frame. It must read instantly, because everything else leads to it.
> 2. **One still per shot.** Check composition, name legibility, and whether the wrong shadow is noticeable.
> 3. **Full preview** for rhythm, cuts and sound.
> 4. **Final-quality test frames** from shots 4, 6 and 8, the heaviest ones, checked for noise, shadow artefacts and banding.
> 5. **Package** with a single render command, then confirm the mp4's frame count, duration and colour tags.
>
> **Main risks and fallbacks**
>
> | Risk | Fallback |
> |---|---|
> | "A LIE" reads slowly | Widen the gap after the A, and start the change up to 12 frames earlier |
> | The clue in a credit is missed | Increase the shadow's angle and movement; keep red for the title |
> | The shot 6 field looks noisy | Fewer, larger letters, with the surrounding text sunk lower |
> | The render computer is too slow | Drop to 64 samples, which keeps the design intact with slightly rougher soft shadows |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 1000000,
>   "particles": 0,
>   "shadow_map_pixels": 50331648,
>   "raymarch_steps": 32,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> Each value is that key's peak across the video, and the peaks don't all fall in the same shot. Triangles peak in shot 6, while ray marching is used only in shot 4.
>
> - **Set by the plan:** 128 samples, no particles, and three 4096×4096 shadow maps (honest, guilty and sky). The shadow maps are redrawn for every sample.
> - **My estimates, as the plan gave no figure:**
>   - **Triangles:** about 6,000 field letters at roughly 150 triangles each, plus the name and the surface.
>   - **Ray-marching steps:** 32 per pixel per sample, so 4,096 per output pixel after accumulation.
>   - **Full-screen passes:** one to accumulate, which runs for every sample, and one combined finishing pass for tone curve, grain and dithering, which runs once per frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. You only said the final render happens on a different computer, so I had no specs and planned for an unknown one.
>
> The plan does rely on some minimum capabilities:
> - **A real GPU** with WebGL 2, since the preflight stops if Chromium falls back to software rendering
> - **Float-buffer support** for averaging the 128 samples
> - **4096 px shadow maps**, three of them, redrawn for every sample
> - **Enough disk space** for 480 full-HD PNGs, and the ability to run Node and headless Chromium
>
> I also allowed for it possibly running Windows, which is why sub-renders go out in small batches to avoid GPU timeouts. That was a precaution, not something I knew.
>
> In terms of power, I loosely had a desktop-class graphics card in mind. I chose 128 samples and about 1 million triangles for image quality, not from a measurement or a known speed. Because rendering is offline, a weaker GPU that meets the minimums should produce essentially the same picture, only more slowly. That's why the plan includes the 10-frame timing test, resumable rendering and a 64-sample fallback.
>
> If you know the GPU model, its memory and the operating system, I can tune the batch size and sample count to it. Otherwise the preflight and timing test will show whether the machine is suitable before the full render starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: opening titles, concept and technical plan

### Creative
- **The idea**: *Alibi* is Latin for "elsewhere". In this sequence, one letter in every credit has a shadow that falls elsewhere.
- **Look**: **Light:** one hard, low sun is the main actor. Letters and ground share the same paint, so the type reads mostly through light and shadow. - **Colour:** interrogation-room green instead of the usual black and amber.
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Type as geometry**: Font outlines are read with `opentype.js`, converted to Three.js shapes, then extruded with a small bevel to catch the sun. - Kerning comes from the font. Static font files ship with the project, so nothing depends on fonts installed on the render computer. - The field in shot 6 uses instanced, low-detail letters, with height and rotation driven in the shader.
- **Shadows that lie**: Every letter has a **visible mesh** and a separate **shadow caster**. Usually they match; for guilty letters they don't. - I render two custom shadow maps, one for honest casters and one for guilty casters with its own light direction. The surface shader combines them as if there were one sun, which also lets the guilty shadow turn red. - For the finale, a moving clip plane trims the B caster's [...]
- **Image quality**: Each final frame averages **128 sub-renders** in a floating-point buffer. Each one slightly varies: - **sun position**, for shadows that are sharp at the base and soften with distance - **sky direction**, for soft contact shading from a third shadow map - **lens position**, for real depth of field - **time within a 180° shutter**, for true motion blur, including on shadows - **sub-pixel offset**, [...]
- **Built for another computer**: **Deterministic:** every frame is computed from its frame number, with seeded randomness and no real-time clock. - **Self-contained:** pinned package versions, local fonts, and no network access while rendering. - **Pipeline:** Node opens the scene in headless Chromium, saves numbered PNGs, then encodes with a bundled FFmpeg. - **Preflight:** checks for a real GPU, float-buffer support, 4096 px [...]
- **Project layout**: *(table or code, see the complete answer)*
- **Production order and checks**: 1. **Prove the ending first.** Build the ALIBI / A LIE frame. It must read instantly, because everything else leads to it. 2. **One still per shot.** Check composition, name legibility, and whether the wrong shadow is noticeable. 3. **Full preview** for rhythm, cuts and sound. 4. **Final-quality test frames** from shots 4, 6 and 8, the heaviest ones, checked for noise, shadow artefacts and [...]

### Lines that mention the render machine or graphics hardware
- **Preflight:** checks for a real GPU, float-buffer support, 4096 px shadow maps and free disk space. It stops with a clear message if Chromium has fallen back to software rendering.
- **Resumable:** finished frames are verified and skipped after an interruption. Sub-renders are sent in small batches to avoid Windows GPU timeouts.
- **Render time:** this depends on that computer's GPU, so the script times 10 sample frames and prints an estimate before the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.821 |
| Triangles | 1,000,000 | 0.786 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 50,331,648 | 1.000 |
| Ray-marching steps | 32 | 0.929 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.668** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 88.8 s | 88.6 s | 64.0 s | 2 | 822 | 0 | 9,272 | 6,291 | $0.1920 |
| 2 | 6.4 s | 6.1 s | 3.9 s | 4 | 9,545 | 822 | 599 | 218 | $0.0885 |
| 3 | 6.9 s | 6.7 s | 2.9 s | 4 | 628 | 10,367 | 554 | 116 | $0.0182 |
| **Total** | 102.1 s | 101.4 s |  | 10 | 10,995 | 11,189 | 10,425 | 6,625 | $0.2987 |
