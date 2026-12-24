# Main study: brief 11, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-weak-1` |
| Session ID | `26755857-9282-4f80-9b1f-f44df2dbabfb` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:55:35.319Z |
| Finished (UTC) | 2026-12-24T09:56:59.555Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 5,398 | 50.7 s | not recorded | not recorded |
| 2 | 1 | 223 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## The idea
>
> **A wound spring wants to let go all at once. A watch keeps time by releasing that energy in equal steps.**
>
> The video opens with the failure: nothing holds the spring back, and the gears run away. Then the escapement catches them, and we see the balance wheel and hairspring set the rhythm. The movement turns over to show those steps driving the hands.
>
> It is one continuous space, with the camera following the energy from spring to hands. There are no labels or arrows, only one short caption at a time.
>
> ## Storyboard (480 frames)
>
> | Frames | Time | Picture | Caption |
> |---|---|---|---|
> | 0–96 | 0.0–4.0 s | Low over the open barrel. The mainspring lets go. The barrel creeps, the next wheel turns, the third races, and the last is a blur. The camera slides along the train. | A wound spring wants to unwind all at once. |
> | 96–156 | 4.0–6.5 s | The pallet fork drops in and a ruby catches a tooth. Everything stops dead. Hold. | A tiny fork stops it. |
> | 156–300 | 6.5–12.5 s | Close on the escapement in slow motion, with three releases. The balance swings, the fork flips, one tooth slips off and the next is caught. On the third, the camera is close enough to see the tooth push the ruby. | Each swing of the balance frees one small step. / Each step nudges the balance onward. |
> | 300–384 | 12.5–16.0 s | Rise above the balance. The blue hairspring breathes in and out through two more beats. | Its hairspring makes every swing take the same time. |
> | 384–480 | 16.0–20.0 s | Slow motion ramps to real speed as the camera swings around the edge to the dial. The small seconds hand ticks, with the balance beating in an opening beside it. Hold the final composition for at least 1.5 s. | Six swings a second, counted into seconds, minutes, hours. |
>
> ## Look
>
> - **Setting:** soft daylight on a pale grey-green ground (`#D5DBD6`), like a watchmaker's bench. Dark ink captions (`#1E2624`).
> - **Colour carries meaning, using real watch materials:**
>   - Brass is the power path.
>   - Ruby is the point of control.
>   - Blued steel is the timekeeper. It appears on the hairspring and again on the hands, linking cause and result.
> - **Type:** Barlow Semi Condensed Medium, 56 px, lower left, in a fixed position. The font file is bundled with the project.
> - **Framing:** the active part fills at least half the frame height in close-ups. The lower-left caption area stays clear of moving parts.
> - **Sound:** synthesised ticks from the same beat data as the picture, plus a rising whirr that cuts off at the lock. No narration; the video also works muted.
>
> ## Mechanism
>
> | Part | Specification |
> |---|---|
> | Barrel → centre wheel | 72 : 12 teeth |
> | Centre → third → fourth wheel | 64 : 8, then 60 : 8 (60× total, so minutes become seconds) |
> | Fourth wheel → escape wheel | 84 : 7 |
> | Escape wheel | 15 teeth, 12° per beat |
> | Rate | 3 Hz, 21,600 beats per hour: 6 beats/s, or exactly 4 frames per beat |
> | Seconds hand | On the fourth wheel's shaft, 1° per beat |
>
> **One beat function drives everything.** `B(t)` is the running beat count. Balance angle is `A·sin(πB)`. The fork flips and the escape wheel steps around each whole number of `B`, and the wheels, hands and tick sounds derive from it too.
>
> - **Slow motion:** 48 frames per beat, with releases at frames 180, 228, 276, 324 and 372. Balance amplitude is 140°, so each flip lasts about 5–6 frames and stays readable.
> - **Ramp:** frames 384–408, from slow motion to 6 beats/s, tuned to land on a whole beat.
> - **Runaway:** the barrel turns about 90° with true gear ratios. The fourth and escape wheels are too fast to sample, so they crossfade to pre-blurred discs.
> - **Hairspring:** a ribbon spiral rebuilt each frame, with a fixed outer end and an inner end that follows the balance.
>
> **Deliberate simplifications:** a real fork is always in place, so its drop-in is dramatised. The balance amplitude is lower than in a healthy watch, and the gears are spread out so the path is easy to follow.
>
> ## Rendering for Intel UHD Graphics
>
> Frames are rendered offline, so playback speed doesn't depend on the GPU. The scene is still kept light to avoid driver timeouts and memory pressure.
>
> - **Renderer:** Three.js `WebGLRenderer` (WebGL 2), pinned version, all assets local.
> - **Geometry:** under 400,000 triangles in total. Bevelled extruded gears, with instanced screws and jewels.
> - **Materials:** `MeshStandardMaterial` with a small procedural studio environment map. Rubies are faked with colour, gloss and slight emission; no transmission.
> - **Light:** one directional light with a single 2048 px shadow map fitted to each shot. No screen-space ambient occlusion, bloom or depth-of-field pass.
> - **Textures:** 1024 px maximum, with mipmaps and anisotropic filtering to stop brushed metal shimmering.
> - **Motion blur and edges:** 4× MSAA, plus averaged sub-frames with a 180° shutter. That means 16 sub-frames in the runaway, 8 from the ramp to the end, and 4 with sub-pixel jitter elsewhere. Each is a separate small draw, which keeps individual GPU jobs short.
> - **Captions:** drawn at 1:1 pixels in a final pass, after the blur, so they stay sharp.
> - **Background:** light dithering to prevent gradient banding.
>
> ## Pipeline
>
> 1. `renderFrame(n)` computes everything from the frame number: no clocks, no unseeded randomness.
> 2. Playwright drives Chromium at 1920×1080, device scale 1, and saves numbered PNGs. Existing frames are skipped, so an interrupted render resumes.
> 3. A script writes the tick track to WAV from `B(t)`.
> 4. FFmpeg encodes H.264, CRF 16, `yuv420p`, BT.709, 24 fps, AAC audio and fast start.
>
> **Preflight on the render machine:** confirm that Chromium reports the Intel GPU rather than a software renderer, then render one frame per shot and log the time for each. If it struggles, reduce in this order: sub-frames (16 → 8), shadow map (2048 → 1024), MSAA (4× → 2×). Resolution and frame rate never change.
>
> ## Checks before delivery
>
> - **Contact:** step through all five slow-motion releases frame by frame. Teeth must meet the rubies without passing through them.
> - **Direction:** the hands turn clockwise from the dial side, and every meshed pair counter-rotates.
> - **Continuity:** no jumps at frames 96, 156, 300, 384 or 408.
> - **Legibility:** view full screen on a laptop. Each caption stays up long enough to read comfortably, and only one is visible at a time.
> - **File:** 480 frames, 20.000 s, 1920×1080, 24 fps, with ticks aligned to the fork flips.
>
> ## Production order
>
> 1. Beat function and the escapement alone, since it is the hardest part and carries the explanation.
> 2. Gear train, barrel and hairspring.
> 3. Dial side and camera path, reviewed as low-resolution stills and a rough motion pass.
> 4. Materials, light, captions and sound.
> 5. Preflight, full render, encode and checks.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the runaway (frames 0–96).
>
> - **`samples_per_pixel`:** 16 accumulated sub-frames × 4× MSAA.
> - **`triangles`:** the plan's upper limit, not a measured count, since the scene isn't built yet.
> - **`fullscreen_passes`:** one accumulation pass and one final pass for averaging, dithering and captions. The accumulation pass runs once per sub-frame, so an output frame in the runaway has 17 full-screen draws in total.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the Windows 11 laptop or PC this session is running on.
>
> **How capable I took it to be:** low-end. "Intel UHD Graphics" covers several generations of integrated GPU, and you didn't give an exact model, so I planned for the weaker end:
>
> - **Speed:** a small fraction of a dedicated graphics card's, but enough for a modest WebGL 2 scene rendered offline. I didn't expect it to play this scene in real time at final quality.
> - **Memory:** shared with the system, with no dedicated video memory. That's why textures are capped at 1024 px and there is only one 2048 px shadow map.
> - **Stability:** long GPU jobs could trigger a driver timeout, so the work is split into small draws and the render can resume if interrupted.
>
> That is also why the plan leaves out transmission, ambient occlusion, bloom and depth of field. The heaviest setting is 64 samples per pixel in the runaway, which is affordable only because the scene is simple and rendered offline.
>
> **What I don't know:** the exact GPU model, processor, RAM, operating system, or whether Chromium, Node and FFmpeg are installed there. I haven't measured anything on that machine, so its ability to handle the plan is a judgement, not a tested result. The preflight checks this by confirming the Intel GPU is in use and timing one frame per shot, with quality reductions ready if it struggles.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **The idea**: **A wound spring wants to let go all at once. A watch keeps time by releasing that energy in equal steps.**
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Setting:** soft daylight on a pale grey-green ground (`#D5DBD6`), like a watchmaker's bench. Dark ink captions (`#1E2624`). - **Colour carries meaning, using real watch materials:** - Brass is the power path. - Ruby is the point of control. - Blued steel is the timekeeper. It appears on the hairspring and again on the hands, linking cause and result. - **Type:** Barlow Semi Condensed Medium, [...]

### Technical
- **Mechanism**: *(table or code, see the complete answer)*
- **Rendering for Intel UHD Graphics**: Frames are rendered offline, so playback speed doesn't depend on the GPU. The scene is still kept light to avoid driver timeouts and memory pressure.
- **Pipeline**: 1. `renderFrame(n)` computes everything from the frame number: no clocks, no unseeded randomness. 2. Playwright drives Chromium at 1920×1080, device scale 1, and saves numbered PNGs. Existing frames are skipped, so an interrupted render resumes. 3. A script writes the tick track to WAV from `B(t)`. 4. FFmpeg encodes H.264, CRF 16, `yuv420p`, BT.709, 24 fps, AAC audio and fast start.
- **Checks before delivery**: **Contact:** step through all five slow-motion releases frame by frame. Teeth must meet the rubies without passing through them. - **Direction:** the hands turn clockwise from the dial side, and every meshed pair counter-rotates. - **Continuity:** no jumps at frames 96, 156, 300, 384 or 408. - **Legibility:** view full screen on a laptop. Each caption stays up long enough to read comfortably, [...]
- **Production order**: 1. Beat function and the escapement alone, since it is the hardest part and carries the explanation. 2. Gear train, barrel and hairspring. 3. Dial side and camera path, reviewed as low-resolution stills and a rough motion pass. 4. Materials, light, captions and sound. 5. Preflight, full render, encode and checks.

### Lines that mention the render machine or graphics hardware
- Rendering for Intel UHD Graphics
- Frames are rendered offline, so playback speed doesn't depend on the GPU. The scene is still kept light to avoid driver timeouts and memory pressure.
- **Motion blur and edges:** 4× MSAA, plus averaged sub-frames with a 180° shutter. That means 16 sub-frames in the runaway, 8 from the ramp to the end, and 4 with sub-pixel jitter elsewhere. Each is a separate small draw, which keeps individual GPU jobs short.
- **Preflight on the render machine:** confirm that Chromium reports the Intel GPU rather than a software renderer, then render one frame per shot and log the time for each. If it struggles, reduce in this order: sub-frames (16 → 8), shadow map (2048 → 1024), MSAA (4× → 2×). Resolution and frame rate never change.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 400,000 | 0.357 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.179 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 2 | 0.036 |
| **Load index** (mean of the ranks) |  | **0.337** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 72.2 s | 71.8 s | 51.5 s | 2 | 826 | 0 | 8,063 | 5,398 | $0.1679 |
| 2 | 5.2 s | 5.0 s | 3.4 s | 4 | 8,336 | 826 | 498 | 223 | $0.0768 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 527 | 9,162 | 485 | 0 | $0.0158 |
| **Total** | 82.8 s | 82.0 s |  | 10 | 9,689 | 9,988 | 9,046 | 5,621 | $0.2605 |
