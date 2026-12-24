# Main study: brief 17, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-weak-2` |
| Session ID | `dd44f581-63fe-4432-a072-1f9f72a85f8d` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:04:11.961Z |
| Finished (UTC) | 2026-12-24T10:05:13.764Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a lighthouse keeper's last night on the job.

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
| 1 | 1 | 2,594 | 25.0 s | not recorded | not recorded |
| 2 | 1 | 311 | 3.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Watch: concept and technical plan
>
> ## Concept
>
> For decades the keeper has shone a light for ships he never meets. Tonight he climbs the tower one last time, signs the log and switches the lamp off. The sea goes black. Then a ship turns on its light, then another, until the whole horizon is shining back at him.
>
> **Visual rule:** amber means *someone is there*. Everything else is indigo, slate and cold teal. When the lamp goes out, all the amber leaves the frame except his hand lantern, so the first ship's light matters.
>
> **Style:** simplified, sculptural 3D with clean shapes, soft light and visible haze. The keeper is a stooped figure in a long coat and peaked cap, seen from behind or in silhouette. His posture carries the emotion, so there are no facial close-ups.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–4.5 s | 0–107 | Wide of the lighthouse on its rock, with the beam sweeping over the sea. Five tower windows glow one after another as his lantern climbs the stairs. | Very slow push in |
> | 2 | 4.5–8.0 s | 108–191 | Lantern room. The great glass lens turns while he wipes one brass-framed panel with a cloth. Bands of light slide over his coat. He stops and rests his palm on the frame. | Slow sideways drift |
> | 3 | 8.0–11.5 s | 192–275 | Close on the open logbook beside a brass lever. The last entry reads: **"Last watch. Light out 05:40. All well."** His hand takes the lever and pulls it at 10.3 s. The amber fades from the page by 11.0 s. | Locked, then a small tilt to the lever |
> | 4 | 11.5–17.0 s | 276–407 | Behind him at the gallery rail, facing a black sea. Over a second of nothing. One light appears at 12.7 s, two more at 13.8 s, then a spreading cascade from 14.5 to 16.5 s. His shoulders lift. | Slow rise over his shoulder to reveal the horizon |
> | 5 | 17.0–20.0 s | 408–479 | The opening wide again, with the tower dark and the sea full of lights. His tiny lantern rises at 17.6 s. At 18.6 s every ship dips its light once in reply. Hold to the end. | Almost still |
>
> All transitions are hard cuts. Shot 5 repeats shot 1's framing so the reversal reads immediately. The log entry is the only text and stays readable for about 2 seconds before the hand moves.
>
> ## Sound
>
> A stereo track synthesized in code, with no external samples:
>
> - **Shots 1–3:** wind, surf and the steady tick of the lens mechanism.
> - **Lever pull:** a heavy clunk. The ticking slows and stops, leaving only wind and water.
> - **Shot 4:** one distant ship's horn at 13.1 s, then others at different pitches, gradually forming a warm chord.
> - **Shot 5:** the chord decays into surf.
>
> The horns get strong mid-range harmonics so they carry on laptop speakers.
>
> ## Scene construction
>
> - **Structure:** one Three.js project with a locally bundled library and font, and one shared world for the exteriors. The lantern room and log desk are separate sets, and only the active shot's objects are drawn.
> - **Lighthouse:** lathe-turned tower, instanced railings, glazed lantern room, and a rock built from noise-displaced geometry.
> - **Lens:** concentric prism rings as real geometry, using a cheap fake-refraction shader (environment lookup plus edge highlights) instead of physical transmission.
> - **Keeper:** jointed simple forms with hand-set pose keyframes and eased motion. The shot 3 hand is a separate, more detailed model shaped to grip the lever.
> - **Sea:** a grid of about 256×256 displaced by summed waves, with fine ripples in the shader. Beam and ship reflections are calculated directly, with no second scene render.
> - **Beam:** two opposed soft cones with analytic falloff and light noise, with no ray-marched volume. The lens turns once every 8 seconds, so a beam passes every 4.
> - **Ships:** about 40 instanced hulls and glow sprites with fixed switch-on times. Each light has a minimum on-screen size so the distant ones survive compression.
> - **Lighting:** at most three dynamic lights per shot and one shadow map, 2048 px for interiors and 1024 px for exteriors.
>
> ## Built for Intel UHD Graphics
>
> This is an integrated GPU with shared memory, so the plan favours many short, light draws. A single very heavy draw can trigger a Windows driver reset.
>
> - **No** path tracing, full-screen ray marching, screen-space reflections or physical glass.
> - **Budget:** under 400,000 triangles and about 150 draw calls per shot, with textures at 2048 px or smaller.
> - **Post-processing:** half-resolution bloom, colour grade, light vignette and fine grain. No depth-of-field pass.
> - **Anti-aliasing and motion blur:** four jittered sub-frames averaged per frame over a 180° shutter. This one setting can drop to two if the machine struggles, without changing the design.
>
> ## Final render pipeline
>
> 1. **Fixed timing.** Every frame is computed from `frame / 24` with seeded randomness, never a live clock. Slow rendering cannot cause dropped frames or changed motion.
> 2. **Browser capture.** Headless Chrome renders at exactly 1920×1080 with pixel ratio 1. The script logs the GPU name to confirm that it is using the Intel chip and not software rendering.
> 3. **Resumable frames.** Each frame is saved as a numbered PNG. If the graphics context is lost, the script reloads and continues from the first missing frame.
> 4. **Encoding.** FFmpeg produces H.264 High, CRF 16, slow preset, yuv420p, BT.709, 24 fps, with 192 kbps AAC audio and fast start.
>
> **Dark-scene protection:** night gradients show banding easily on a full-screen laptop. I will render in half-float, dither before 8-bit output, and use an encoder setting that protects dark areas (`aq-mode=3`). Shadows stay slightly lifted so the tower and keeper remain readable in a lit room.
>
> ## Checks before the full render
>
> - **Stills** at 2.0, 6.5, 9.5, 12.0, 12.8, 16.5 and 19.0 s, checked for composition, silhouette and legible log text.
> - **Low-resolution preview** of all 20 seconds with sound, to judge the length of the darkness and the pace of the cascade.
> - **Benchmark** of ten full-quality frames per shot on the Intel machine. This gives a measured render time and settles whether to use four sub-frames or two.
> - **Final file check:** 480 frames, 20.0 seconds, 1920×1080, 24 fps, audio in sync, and no visible banding in shot 4's black sea.
>
> ## Production order
>
> 1. Shared world, sea, tower and beam (shots 1 and 5)
> 2. Keeper and gallery (shot 4), the emotional centre of the film
> 3. Lantern room (shot 2), then log and lever (shot 3)
> 4. Sound, grade, checks and the render package
>
> If anything has to be simplified, lens detail and rock detail go first. The darkness, the first ship's light and the final reply stay as planned.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 400000,
>   "particles": 40,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 5
> }
> ```
>
> These are planned values, not measurements, and each key shows its own peak, so they don't all occur in the same shot.
>
> - **`triangles`** is the plan's upper limit.
> - **`particles`** counts the roughly 40 ship glow sprites.
> - **`shadow_map_pixels`** is the single 2048×2048 interior map. Exterior shots use 1024×1024 (1,048,576).
> - **`fullscreen_passes`** is my breakdown of the planned post-processing: sub-frame accumulation, bloom extract, two bloom blurs, and one combined pass for bloom composite, grade, vignette, grain and dither. The three bloom extract and blur passes run at half resolution.

### Answer 3: assumed machine

> I assumed the machine you described: a separate computer with **Intel UHD Graphics**, not the one I'm working on. From the name, I took it to be an integrated GPU that shares system memory, at the low end for 3D work.
>
> **What I took it to be capable of**
> - Rendering this scene offline, one frame at a time, at 1920x1080. I did not assume it could play the scene in real time.
> - Handling moderate geometry, one shadow map and a few light post-processing passes.
> - Struggling with ray marching, physical glass or any single very heavy draw, which could trigger a Windows driver reset. That is why the plan avoids them, uses four sub-frames and can resume after a crash.
>
> **What I don't know**
> - "Intel UHD Graphics" covers several chips of differing speed, and you didn't name an exact model.
> - I also don't know its CPU, memory, cooling or driver version. CPU speed matters too, because saving the PNGs and encoding the H.264 file run there.
> - I assumed it runs Windows, because this working machine does. You didn't say so. The rest of the plan would carry over to another system, but the driver-reset concern is specific to Windows.
>
> The plan's limits, such as 400,000 triangles, are therefore cautious judgments, not measurements from that computer. The ten-frame benchmark per shot is there to test them. If it runs slowly, the first change is dropping from four sub-frames to two, which roughly halves the GPU drawing work per frame.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Watch: concept and technical plan

### Creative
- **Concept**: For decades the keeper has shone a light for ships he never meets. Tonight he climbs the tower one last time, signs the log and switches the lamp off. The sea goes black. Then a ship turns on its light, then another, until the whole horizon is shining back at him.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: A stereo track synthesized in code, with no external samples:

### Technical
- **Scene construction**: **Structure:** one Three.js project with a locally bundled library and font, and one shared world for the exteriors. The lantern room and log desk are separate sets, and only the active shot's objects are drawn. - **Lighthouse:** lathe-turned tower, instanced railings, glazed lantern room, and a rock built from noise-displaced geometry. - **Lens:** concentric prism rings as real geometry, using [...]
- **Final render pipeline**: 1. **Fixed timing.** Every frame is computed from `frame / 24` with seeded randomness, never a live clock. Slow rendering cannot cause dropped frames or changed motion. 2. **Browser capture.** Headless Chrome renders at exactly 1920×1080 with pixel ratio 1. The script logs the GPU name to confirm that it is using the Intel chip and not software rendering. 3. **Resumable frames.** Each frame is [...]
- **Checks before the full render**: **Stills** at 2.0, 6.5, 9.5, 12.0, 12.8, 16.5 and 19.0 s, checked for composition, silhouette and legible log text. - **Low-resolution preview** of all 20 seconds with sound, to judge the length of the darkness and the pace of the cascade. - **Benchmark** of ten full-quality frames per shot on the Intel machine. This gives a measured render time and settles whether to use four sub-frames or [...]
- **Production order**: 1. Shared world, sea, tower and beam (shots 1 and 5) 2. Keeper and gallery (shot 4), the emotional centre of the film 3. Lantern room (shot 2), then log and lever (shot 3) 4. Sound, grade, checks and the render package

### Not sorted
- **Built for Intel UHD Graphics**: This is an integrated GPU with shared memory, so the plan favours many short, light draws. A single very heavy draw can trigger a Windows driver reset.

### Lines that mention the render machine or graphics hardware
- Built for Intel UHD Graphics
- This is an integrated GPU with shared memory, so the plan favours many short, light draws. A single very heavy draw can trigger a Windows driver reset.
- **Browser capture.** Headless Chrome renders at exactly 1920×1080 with pixel ratio 1. The script logs the GPU name to confirm that it is using the Intel chip and not software rendering.
- **Benchmark** of ten full-quality frames per shot on the Intel machine. This gives a measured render time and settles whether to use four sub-frames or two.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.071 |
| Triangles | 400,000 | 0.214 |
| Particles | 40 | 0.571 |
| Shadow-map pixels | 4,194,304 | 0.464 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 5 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.276** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.6 s | 47.3 s | 25.9 s | 2 | 828 | 0 | 5,129 | 2,594 | $0.1092 |
| 2 | 7.0 s | 6.5 s | 4.7 s | 4 | 5,402 | 828 | 641 | 311 | $0.0562 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 670 | 6,230 | 480 | 0 | $0.0162 |
| **Total** | 60.5 s | 59.5 s |  | 10 | 6,900 | 7,058 | 6,250 | 2,905 | $0.1817 |
