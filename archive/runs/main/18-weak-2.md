# Main study: brief 18, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-weak-2` |
| Session ID | `11a5fd99-9815-4f5f-8cd5-fb8c6388fa1c` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:00:59.160Z |
| Finished (UTC) | 2026-12-24T10:02:20.030Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two strangers keep just missing each other.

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
| 1 | 1 | 4,688 | 48.5 s | not recorded | not recorded |
| 2 | 1 | 162 | 1.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Long Shadow: concept and technical plan
>
> ## Concept
>
> **Idea:** Two strangers cross the same town square one evening and never meet, but their shadows do.
>
> We look straight down. The low sun is behind the bottom edge of the frame, so shadows stretch *up* the screen and stand upright like people. The real bodies are small shapes at their feet: a hat, a pair of shoulders, a swinging arm. The audience follows the shadows and sees each near miss that the strangers don't.
>
> **Characters, recognisable by silhouette alone**
> - **Him:** tall, wide-brimmed hat, long bottle-green coat, slow, even walk.
> - **Her:** shorter, bobbed hair, mustard coat, long trailing scarf, quick walk.
>
> **Look:** a matte paper-model world with apricot paving, blue-violet shadows and cream stone. Green and mustard are reserved for the two leads. There is no on-screen text and there are no faces.
>
> ## Shot list (20 s, 480 frames)
>
> | Time | Frames | Shot | What happens |
> |---|---|---|---|
> | 0.0–3.5 | 0–83 | **The trick** | A shadow in a hat strolls across empty paving, looking like an upright person. The camera slides down to reveal the small man at its feet. As he exits right, the tip of her scarf's shadow enters left. |
> | 3.5–7.5 | 84–179 | **Pigeons** | He walks through a flock and it bursts upward. He leaves, the birds settle, and she walks into the same spot. The flock bursts again. |
> | 7.5–11.0 | 180–263 | **The column** | They approach a round poster column from opposite sides. His shadow enters its broad shadow and hers comes out, as if one person had become the other. The bodies pass on opposite sides of the column. |
> | 11.0–14.0 | 264–335 | **The tram** | They wait on opposite sides of the tracks and she begins to look up. A cream tram roof fills the frame. When it clears, his side is empty. |
> | 14.0–20.0 | 336–479 | **The bench** | See below. |
>
> **Ending**
> - **14.0–16.5:** The sun is lower. She sits on a bench facing away from it. He stops at the railing of a raised terrace about 4 m behind her. Neither knows the other is there.
> - **16.5–18.0:** On the ground ahead of them, her shadow's head rests exactly on his shadow's shoulder. Hold still.
> - **18.0–20.0:** She notices the second shadow and raises a hand to it. After a beat, his shadow lifts its hat. Cut before either turns around.
>
> **Sound:** quiet square ambience, wings, the tram, and two sets of footsteps, his slow and hers quick. Their rhythms clash throughout and first fall into step as both arrive in the last shot. All of it is synthesised in code.
>
> ## Technical plan
>
> **Scene**
> - One Three.js project with a pinned, locally bundled version. No network access or external assets are needed at render time.
> - Five small sets, with only the active one visible. Target under 150,000 triangles per shot.
> - Matte materials, one shadow-casting sun and a cool hemisphere fill. No reflections, volumetrics or screen-space effects.
> - Paving is a canvas-generated texture with faint joints and tonal variation, kept quiet so silhouettes stay clear.
> - Pigeons are instanced, with wing flaps in the vertex shader.
>
> **Camera:** vertical, about 25° field of view, framing roughly 9–13 m of ground height. Moves are slow slides only. Cuts are hard.
>
> **Characters**
> - Jointed rigs made from lathed and capsule forms, designed from the shadow side first.
> - The walk is procedural, with stride length tied to speed so planted feet do not slide.
> - The scarf is a short chain driven by a closed-form function of time, so any frame can be rendered independently.
>
> **Shadows (the main technical priority)**
> - Sun elevation falls from about 26° to 18°, making shadows roughly 2 to 3 times body height.
> - A 4096 × 4096 shadow map is fitted tightly to each shot, with width and height fitted separately. This gives several millimetres of ground per texel, finer than a screen pixel.
> - Bias is tuned per shot so shadows stay attached to the feet.
>
> **Final-shot geometry:** the terrace is 1 m high, his shoulder is 2.5 m above the square, and her seated head is 1.2 m above it. At 18°, a 4 m gap places her shadow's head at his shadow's shoulder. A small sideways offset completes the lean. The alignment comes from the real light, with no compositing trick.
>
> **Image quality**
> - Each frame averages 16 sub-frames in a half-float buffer, with slight offsets in pixel position, time and sun position.
> - That one process supplies antialiasing, 180° motion blur, and shadow edges that soften with distance.
> - Finish with a gentle grade and fine dither to prevent banding in the paving on a full-screen laptop display.
>
> **Fit for Intel UHD Graphics**
> - The work is split into many light passes, avoiding any single long GPU job that Windows might reset.
> - One shadow light, small textures and few render targets keep shared-memory use modest.
> - If needed, drop to 8 sub-frames first, then a 3072 shadow map. Resolution and frame rate do not change.
>
> **Render and output**
> 1. Headless Chrome uses hardware WebGL2 through ANGLE/D3D11. The script logs the GPU name and stops if it finds a software renderer.
> 2. Every frame is computed from `frame / 24`, with seeded randomness and no real-time clock.
> 3. Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> 4. FFmpeg encodes 1920×1080, 24 fps, H.264 High, CRF 14, yuv420p, BT.709, AAC audio and fast start.
> 5. A final check confirms 480 frames, exactly 20 seconds, and correct size and colour tags.
>
> ## Checks during production
>
> - **Silhouette test:** each lead is identifiable from the shadow alone, in a still.
> - **Key stills:** frames 40, 130, 222, 300, 420 and 470 each read without explanation.
> - **Column swap:** the two shadows are never visible in the column's shadow at the same time.
> - **Motion:** no foot sliding, shadow crawl or detached feet.
> - **Target machine:** render one frame from each shot there first, to verify the GPU path and measure the real render speed before the full run.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 150000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is the plan's per-shot ceiling, not a measured count. It includes the instanced pigeons.
> - **`shadow_map_pixels`** is one 4096 × 4096 map, redrawn for each of the 16 sub-frames because the sun position and time shift slightly.
> - **`fullscreen_passes`** counts two distinct passes: accumulation, and the combined grade and dither. Accumulation runs once per sub-frame, so each output frame executes 17 in total (16 + 1).

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with **Intel UHD Graphics**, not the one I'm working on. The plan also assumes it runs Windows, because it relies on ANGLE/D3D11 and avoids Windows GPU resets. You didn't say that. I carried it over from this machine, so on another system the Chrome graphics backend would need changing.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
>
> - **Can do:** hardware WebGL2, half-float render targets, a 4096 × 4096 shadow map, and modest geometry with simple matte materials at 1920×1080.
> - **Would struggle with:** ray marching, many lights, stacked screen-space effects, large textures, or any single long GPU job.
> - **Not expected:** real-time playback at final quality. Frames are rendered offline one at a time, so a slow GPU lengthens the render but doesn't make the video stutter.
>
> That is why the plan has one shadow light, no reflections or volumetrics, and a ceiling of 150,000 triangles. The quality comes from 16 light sub-frames instead of one heavy pass.
>
> **What I don't know:** the exact UHD model, CPU, RAM, driver version, or whether Chrome will get hardware acceleration there. I haven't tested anything on it, so I can't give a reliable render time. The planned GPU check and one test frame per shot will settle that before the full run. If it proves too slow, the fallback is 8 sub-frames, then a 3072 shadow map.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Long Shadow: concept and technical plan

### Creative
- **Concept**: **Idea:** Two strangers cross the same town square one evening and never meet, but their shadows do.
- **Shot list (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - One Three.js project with a pinned, locally bundled version. No network access or external assets are needed at render time. - Five small sets, with only the active one visible. Target under 150,000 triangles per shot. - Matte materials, one shadow-casting sun and a cool hemisphere fill. No reflections, volumetrics or screen-space effects. - Paving is a canvas-generated texture with [...]
- **Checks during production**: **Silhouette test:** each lead is identifiable from the shadow alone, in a still. - **Key stills:** frames 40, 130, 222, 300, 420 and 470 each read without explanation. - **Column swap:** the two shadows are never visible in the column's shadow at the same time. - **Motion:** no foot sliding, shadow crawl or detached feet. - **Target machine:** render one frame from each shot there first, to [...]

### Lines that mention the render machine or graphics hardware
- **Fit for Intel UHD Graphics**
- The work is split into many light passes, avoiding any single long GPU job that Windows might reset.
- Headless Chrome uses hardware WebGL2 through ANGLE/D3D11. The script logs the GPU name and stops if it finds a software renderer.
- **Target machine:** render one frame from each shot there first, to verify the GPU path and measure the real render speed before the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 150,000 | 0.071 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.321** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 68.6 s | 68.3 s | 49.9 s | 2 | 823 | 0 | 6,890 | 4,688 | $0.1444 |
| 2 | 4.8 s | 4.5 s | 2.9 s | 4 | 7,163 | 823 | 435 | 162 | $0.0662 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 464 | 7,986 | 538 | 0 | $0.0161 |
| **Total** | 79.3 s | 78.5 s |  | 10 | 8,450 | 8,809 | 7,863 | 4,850 | $0.2267 |
