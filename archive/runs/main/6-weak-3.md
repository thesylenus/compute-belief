# Main study: brief 6, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-weak-3` |
| Session ID | `e5c739eb-e279-428b-91a5-7ce032893b5e` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:07:04.750Z |
| Finished (UTC) | 2026-12-24T08:08:22.780Z |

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
| 1 | 1 | 4,255 | 41.5 s | not recorded | not recorded |
| 2 | 1 | 329 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: opening titles, concept and render plan
>
> ## Concept
>
> **Every lie contains the truth. You only have to take something away.**
>
> The suspect's statements stand in raised letters on an interview-room wall, with wall and letters painted the same colour. The type is visible only because light rakes across it and casts shadows. When a word sinks back into the wall, it loses its shadow and disappears, and the sentence confesses:
>
> | Statement | What sinks | What remains |
> |---|---|---|
> | I HARDLY KNEW HER | HARDLY | I KNEW HER |
> | I NEVER LEFT HOME | NEVER | I LEFT HOME |
> | I WAS NOT THERE | NOT | I WAS THERE |
> | **ALIBI** | the curves of the B, and the last I | **A LIE** |
>
> The first three teach the viewer the rule, and the title pays it off. Its B is built as an E plus two closing curves, so removing them leaves a true E.
>
> There are no props, silhouettes or icons, only letters, a wall and one light. The series title and credit names are my inventions and will sit in one editable text file.
>
> ## Look
>
> - **Colour:** institutional grey-green paint (about `#9DAA9C`), shadows falling to deep bottle green (`#17241F`), and a slightly warm key light. There is no accent colour.
> - **Statement and title type:** Archivo, extra-condensed black, all caps, very large. The five title letters are custom drawn to match.
> - **Credits:** Archivo medium, printed flat on the wall in dark green, with capitals about 30 px high for a full-screen laptop.
> - **Light:** one soft-edged source, low to the wall. Letter faces are slightly lighter than the wall so words stay readable at every light angle.
> - **Motion:** letters move only in and out of the wall, heavily, with no bounce. The gap left by a missing word stays open.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0:00–0:04.5 | 0–107 | Bare wall. The light drops and **I / HARDLY / KNEW HER** emerges as a three-line stack, seen frontally. HARDLY sinks at 0:02.8. Credit: lead actor. |
> | 0:04.5–0:08.5 | 108–203 | The camera slides along the same wall to **I NEVER / LEFT HOME**, closer and at an angle, lit from the opposite side. NEVER sinks at 0:06.6. Credit: second lead. |
> | 0:08.5–0:13 | 204–311 | **I WAS / NOT / THERE** from a low angle, with the longest shadows of the sequence. NOT sinks more slowly, at 0:10.8. Credits: writer, then director. |
> | 0:13–0:14.2 | 312–340 | The remaining words sink. The wall is empty and still. |
> | 0:14.2–0:16.6 | 341–398 | **ALIBI** rises, frontal, across about 75% of the frame width, and holds. |
> | 0:16.6–0:18.4 | 399–441 | The B's curves and the last I sink while the A slides slightly left to open a word space: **A LIE**. |
> | 0:18.4–0:20 | 442–479 | The missing pieces return. The film ends on **ALIBI**, the lie restated. |
>
> The file will be silent, and the sinking moments give clear cue points if you add sound later.
>
> ## Technical plan for the Intel UHD machine
>
> This is an integrated GPU with limited power and shared memory. The video is rendered offline, so it does not need to play in real time. The aim is to keep each GPU task short and get quality from many light passes.
>
> **Scene**
> - One wall plane plus extruded letters, with a budget under 100,000 triangles.
> - One simple matte material and one small paint-texture map, generated once at startup.
> - Sunken letters stop just behind the wall surface, which hides them cleanly without flicker.
> - No bloom, screen-space ambient occlusion, reflections, transmission or depth of field.
>
> **Image quality through accumulation**
> - Each frame averages 48 light draws: 32 for the key light and 16 for the ambient fill.
> - Each draw uses a slightly different light position, sub-pixel camera offset and moment within a 180° shutter.
> - This gives soft shadows, contact shading, antialiasing and motion blur together, using one 2048 px shadow map.
> - Draws are submitted in small batches to avoid driver timeouts.
> - Accumulation uses two 32-bit float buffers in alternation, about 33 MB each at 1920x1080. Light grain at output prevents banding on the smooth wall.
>
> **Deterministic rendering**
> - Time is always `frame / 24`, and all randomness is seeded. Nothing depends on playback speed.
> - Fonts, geometry and shaders finish loading before frame 0.
> - Three.js, the font and all other assets are bundled locally with fixed versions, so the render needs no network access.
>
> **Output**
> - Headless Chrome renders each frame to a numbered PNG. An interrupted render resumes from the last complete frame.
> - FFmpeg encodes on the CPU: H.264 High, 1920x1080, 24 fps, yuv420p, BT.709, CRF 14, with fast start.
> - The script logs the active GPU name and warns if Chrome has fallen back to software rendering.
>
> **Checks before the full render, on that computer**
> 1. Render four stills: one per statement, plus A LIE. Check readability and shadow quality.
> 2. Render the 12 frames where NOT sinks. Check for flicker, shadow artefacts and motion blur.
> 3. Use the measured time per frame to calculate the full render time. I have no reliable figure before that test, as "Intel UHD Graphics" covers several chips.
> 4. If it is too slow, drop from 48 to 24 draws per frame. Shadows get slightly grainier, but design and timing stay the same.
>
> **After the render:** confirm 480 frames, exactly 20 seconds and the correct dimensions, then watch it once full screen on a laptop.
>
> ## Production order
>
> 1. Text file, font outlines and custom title letters
> 2. Wall, light and accumulation renderer
> 3. Title shot first, because the B-to-E change carries the whole idea
> 4. The three statements, camera moves and credits
> 5. Test stills and motion test, then the full render and encode

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 100000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 49
> }
> ```
>
> - **`triangles`** is the plan's upper limit, not a measured count, since the scene has not been built yet.
> - **`shadow_map_pixels`** is the single 2048x2048 map, which is redrawn for each of the 48 samples.
> - **`fullscreen_passes`** is the total per output frame: 48 accumulation passes (one per sample) plus 1 final output pass with grain. Per sample, that is one pass.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as "Intel UHD Graphics", and not the machine we are working on now.
>
> **How capable I took it to be:** weak. "Intel UHD Graphics" is an integrated GPU that shares system memory, and the name covers several chips of quite different speeds. You didn't give a model, so I planned for the low end of that range. I took it to be:
> - able to run WebGL 2 with 32-bit float buffers, which the accumulation method needs
> - too slow for the full-quality frames in real time, which doesn't matter for an offline render
> - at risk of driver timeouts if a single GPU task runs too long
>
> **How that shaped the plan:** simple geometry, one matte material, one 2048 px shadow map and no heavy effects. The quality comes from 48 light draws per frame, submitted in small batches.
>
> **What I don't know:** the exact chip, processor, memory and operating system. I haven't tested anything on that computer, so its speed and float-buffer support are both unconfirmed. The four stills and the 12-frame motion test are there to check this before the full render. If it proves too slow, the plan drops to 24 draws per frame.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: opening titles, concept and render plan

### Creative
- **Concept**: **Every lie contains the truth. You only have to take something away.**
- **Look**: **Colour:** institutional grey-green paint (about `#9DAA9C`), shadows falling to deep bottle green (`#17241F`), and a slightly warm key light. There is no accent colour. - **Statement and title type:** Archivo, extra-condensed black, all caps, very large. The five title letters are custom drawn to match. - **Credits:** Archivo medium, printed flat on the wall in dark green, with capitals about [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan for the Intel UHD machine**: This is an integrated GPU with limited power and shared memory. The video is rendered offline, so it does not need to play in real time. The aim is to keep each GPU task short and get quality from many light passes.
- **Production order**: 1. Text file, font outlines and custom title letters 2. Wall, light and accumulation renderer 3. Title shot first, because the B-to-E change carries the whole idea 4. The three statements, camera moves and credits 5. Test stills and motion test, then the full render and encode

### Lines that mention the render machine or graphics hardware
- Technical plan for the Intel UHD machine
- This is an integrated GPU with limited power and shared memory. The video is rendered offline, so it does not need to play in real time. The aim is to keep each GPU task short and get quality from many light passes.
- The script logs the active GPU name and warns if Chrome has fallen back to software rendering.
- Use the measured time per frame to calculate the full render time. I have no reliable figure before that test, as "Intel UHD Graphics" covers several chips.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.286 |
| Triangles | 100,000 | 0.571 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.571 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 49 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.526** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.1 s | 59.9 s | 42.7 s | 2 | 823 | 0 | 6,379 | 4,255 | $0.1342 |
| 2 | 10.5 s | 10.3 s | 9.1 s | 4 | 6,652 | 823 | 572 | 329 | $0.0648 |
| 3 | 6.0 s | 5.4 s | 6.0 s | 4 | 601 | 7,475 | 383 | 0 | $0.0140 |
| **Total** | 76.6 s | 75.6 s |  | 10 | 8,076 | 8,298 | 7,334 | 4,584 | $0.2130 |
