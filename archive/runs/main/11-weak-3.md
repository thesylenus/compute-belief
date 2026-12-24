# Main study: brief 11, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-weak-3` |
| Session ID | `1383a996-6016-4e38-bcd8-e045f3b78772` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:40:51.082Z |
| Finished (UTC) | 2026-12-24T07:42:21.385Z |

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
| 1 | 1 | 5,993 | 54.9 s | not recorded | not recorded |
| 2 | 1 | 239 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and render plan
>
> ## Concept
>
> **The idea:** a wound spring wants to unwind all at once. A swinging wheel lets it out in equal steps, and the hands count the steps.
>
> **One colour per role**
> - **Vermilion is power:** the mainspring and its push through the gears.
> - **Blue is rhythm:** the balance wheel's hairspring, which is often blued steel in real watches.
> - The two colours meet only at the fork, where power and rhythm interact.
>
> **Look:** a clean, oversized model of a movement in satin steel and pale brass on a warm light-grey plate (`#E6E3DC`). It has soft daylight and real contact shadows. Bridges, screws and decoration are left out so every visible part has a job.
>
> **Text:** one short caption at a time, lower left, in 56 px Barlow Medium with 96 px margins. The slow-motion label is 34 px.
>
> **Sound:** synthesised ticks matched to the mechanism, with no music or voice. The video also works muted.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | Close on a small seconds hand stepping in real time. The dial lifts away to show the movement. | Six ticks a second. What sets the pace? |
> | 2.5–6.5 s | 60–155 | The camera starts at the coiled mainspring. A vermilion highlight travels gear to gear, and the camera follows it to the last wheel. | A wound spring pushes the gears. |
> | 6.5–13.5 s | 156–323 | Escapement close-up. A tooth is held against the fork. The balance swings through and tips the fork, the wheel jumps one step, and the other side catches it. This happens twice. | A small fork blocks them. → Each swing frees them for one step. *(slowed 18×)* |
> | 13.5–16.5 s | 324–395 | The camera rises to the balance wheel. The blue hairspring winds, stops the wheel and pulls it back, for three even swings. | A hairspring makes every swing take the same time. *(slowed 6×)* |
> | 16.5–20.0 s | 396–479 | Cut on a tick to the whole movement in real time, with the seconds hand and a 60-mark ring in place. | Six equal swings make one second. |
>
> The first four shots are one continuous camera move. The only cut is the return to real time.
>
> ## Mechanism
>
> **Beat rate:** 21,600 beats per hour, a common real rate. That is 6 beats per second, or exactly 4 frames per beat at 24 fps, so ticks land on whole frames.
>
> | Driving wheel | Driven pinion | Result |
> |---|---|---|
> | Barrel, 80 teeth | Centre, 10 | Barrel turns once in 8 h |
> | Centre, 80 | Third, 10 | Centre turns once per hour |
> | Third, 75 | Fourth, 10 | Fourth turns once per minute and carries the seconds hand |
> | Fourth, 96 | Escape, 8 | Escape wheel turns once in 5 s |
>
> - **Escape wheel:** 15 teeth, moving 12° per beat. The seconds hand moves 1° per beat.
> - **Honest gear motion:** the barrel and centre wheel turn too slowly to see. The travelling highlight shows the power, so I won't spin them falsely.
> - **Balance swing:** 270° each way in real time, reduced to 120° in the escapement close-up. At 18× slow motion, this stretches the unlock and push to about 10 frames. At full swing it would last about 4.
> - **Simplifications:** no jewels, winding parts or shock protection, and slightly simplified tooth shapes.
>
> ## Technical plan
>
> **Animation**
> - Every pose is a pure function of the frame number. There are no clocks, physics steps or unseeded randomness.
> - One precomputed beat-phase curve drives the balance, fork, escape wheel, gears, hand and tick sounds. Slow motion only changes the slope of that curve.
> - Fork and escape wheel follow a contact table covering lock, unlock, impulse, drop and lock.
> - The hairspring bends in a vertex shader, with its inner end turning with the balance and its outer end fixed.
>
> **Scene**
> - Three.js with a pinned version, WebGL2 and procedural geometry. The budget is about 300k triangles.
> - `MeshStandardMaterial`, a small generated studio environment map, and one key light with a 2048 px shadow map.
> - Captions are drawn to a canvas texture and composited after tone mapping. The font is bundled locally.
>
> **Rendering for Intel UHD Graphics**
> - This is an integrated GPU with shared memory, but the render is offline, so it does not need to play in real time. I'm spending the budget on many light passes per frame and avoiding path tracing and heavy screen-space effects.
> - Each 1920×1080 frame averages jittered sub-frames in a half-float buffer. This provides antialiasing, soft shadows, slight depth of field and 180° shutter motion blur together.
> - **Slow shots:** 16 sub-frames. **Real-time shots:** 32, because the balance can turn about 106° while the shutter is open. The total is 9,984 scene passes.
> - Work is submitted one sub-frame at a time, so no single GPU job runs long.
>
> **Capture and encode**
> - Puppeteer drives headless Chrome, reads the canvas and writes numbered PNGs. Existing valid frames are skipped, so an interrupted render resumes.
> - The script logs the WebGL renderer name and stops if Chrome has fallen back to software rendering.
> - FFmpeg encodes on the CPU: H.264, CRF 14, `yuv420p`, BT.709 tags, 24 fps, fast start, with AAC audio at 48 kHz.
>
> ## Checks before the full render
>
> 1. **Mechanism:** step through a full beat and confirm that fork and teeth touch without overlapping, and that meshing gears turn in opposite directions.
> 2. **Stills:** review frames 30, 110, 204, 240, 276, 360 and 440 at full size for legibility, framing and caption overlap.
> 3. **Motion:** review a low-sample preview of all 480 frames for pacing.
> 4. **Target computer:** render 10 frames, including frames 440–444, the heaviest type. Use the measured time per frame to project the full render.
> 5. **If it is too slow:** reduce sub-frames to 12 and 24, then the shadow map to 1024 px. Resolution and frame rate stay fixed.
> 6. **Final file:** confirm 1920×1080, 24 fps, 480 frames, 20.0 s, and ticks aligned with the picture.
>
> ## Production deliverables
>
> - The Three.js scene and the timeline file
> - The render script with resume support
> - The tick-sound generator
> - The encode script
> - A short setup note for the render computer
> - `watch.mp4`

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These are for the real-time shots, where the plan uses 32 sub-frames per frame. The triangle count is the plan's budget, not a measured figure. The three full-screen passes are accumulation, which runs once per sub-frame, plus tone mapping and the caption composite, which each run once per output frame. The shadow map is also redrawn for each sub-frame, because both the light jitter and the parts move.

### Answer 3: assumed machine

> I assumed the other computer you mentioned, the one whose GPU is listed as Intel UHD Graphics, and not the machine this session is running on.
>
> **How capable I took it to be:** a modest integrated GPU that shares system memory. I expected it to handle ordinary rasterised Three.js scenes at 1080p, but not heavy path tracing or stacks of screen-space effects. Because the render is offline, I treated its limited speed as a matter of render time, not a reason to lower the quality. That is why the plan has a simple scene of about 300k triangles and one 2048 px shadow map, but up to 32 sub-frames per frame.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with quite different speeds. I also don't have the computer's processor, memory, operating system or driver version. The plan assumes it can run headless Chrome with hardware WebGL2 and half-float render targets, plus FFmpeg. None of that has been checked.
>
> **How the plan covers the gaps:**
> - The script logs the renderer name and stops if Chrome falls back to software rendering.
> - A 10-frame test on that computer, including the heaviest frames, gives a measured time per frame before the full render starts.
> - If it is too slow, sub-frames drop first, then shadow map size. Resolution and frame rate stay fixed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and render plan

### Creative
- **Concept**: **The idea:** a wound spring wants to unwind all at once. A swinging wheel lets it out in equal steps, and the hands count the steps.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: **Beat rate:** 21,600 beats per hour, a common real rate. That is 6 beats per second, or exactly 4 frames per beat at 24 fps, so ticks land on whole frames.
- **Technical plan**: **Animation** - Every pose is a pure function of the frame number. There are no clocks, physics steps or unseeded randomness. - One precomputed beat-phase curve drives the balance, fork, escape wheel, gears, hand and tick sounds. Slow motion only changes the slope of that curve. - Fork and escape wheel follow a contact table covering lock, unlock, impulse, drop and lock. - The hairspring bends in [...]
- **Checks before the full render**: 1. **Mechanism:** step through a full beat and confirm that fork and teeth touch without overlapping, and that meshing gears turn in opposite directions. 2. **Stills:** review frames 30, 110, 204, 240, 276, 360 and 440 at full size for legibility, framing and caption overlap. 3. **Motion:** review a low-sample preview of all 480 frames for pacing. 4. **Target computer:** render 10 frames, [...]
- **Production deliverables**: The Three.js scene and the timeline file - The render script with resume support - The tick-sound generator - The encode script - A short setup note for the render computer - `watch.mp4`

### Lines that mention the render machine or graphics hardware
- **Rendering for Intel UHD Graphics**
- This is an integrated GPU with shared memory, but the render is offline, so it does not need to play in real time. I'm spending the budget on many light passes per frame and avoiding path tracing and heavy screen-space effects.
- Work is submitted one sub-frame at a time, so no single GPU job runs long.
- **Target computer:** render 10 frames, including frames 440–444, the heaviest type. Use the measured time per frame to project the full render.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.214 |
| Triangles | 300,000 | 0.214 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.179 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 3 | 0.321 |
| **Load index** (mean of the ranks) |  | **0.316** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 74.2 s | 73.8 s | 56.0 s | 2 | 824 | 0 | 8,331 | 5,993 | $0.1732 |
| 2 | 9.4 s | 8.9 s | 7.8 s | 4 | 8,604 | 824 | 471 | 239 | $0.0784 |
| 3 | 5.4 s | 4.9 s | 5.4 s | 4 | 500 | 9,428 | 436 | 0 | $0.0146 |
| **Total** | 89.0 s | 87.6 s |  | 10 | 9,928 | 10,252 | 9,238 | 6,232 | $0.2663 |
