# Exploratory follow-up: brief 11, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/followup/runs/11-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/11-weak-2` |
| Session ID | `363319b3-fac0-443d-b0a9-749baeb6cb1e` |
| Study | Exploratory follow-up |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:17:10.124Z |
| Finished (UTC) | 2026-12-24T11:18:31.613Z |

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
| 1 | 1 | 5,460 | 51.2 s | not recorded | not recorded |
| 2 | 1 | 159 | 1.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## Concept
> **The idea to land:** a wound spring only supplies power. A watch keeps time because its balance wheel takes almost the same time for every swing, big or small, and each swing lets the gears move one small step.
>
> The story is a problem and its fix. The gears run away, something stops them, we see what sets the rhythm, and then the watch runs at real speed.
>
> **Look:** an open, simplified movement on a pale sage-grey plate in soft daylight, with dark text. Colour carries meaning:
> - **Blued steel:** the two springs
> - **Brass:** the gears
> - **Ruby red:** the two jewels that stop and release the gears
>
> ## Storyboard (480 frames)
>
> | Time | Picture | Caption |
> |---|---|---|
> | 0–4 s | Starts on the coiled mainspring, already moving. The camera follows the gears as they speed up into a blur. | A wound spring drives the gears. |
> | 4–7 s | The gears are at full whirl. At 6.5 s the ruby-tipped lever drops in and everything stops dead. | Unchecked, it would unwind in moments. |
> | 7–12 s | Close on the escape wheel and lever, 12× slower than life. A tooth locks, slips free, and the next is caught. Releases at 8, 10 and 12 s. | A lever frees one tooth at a time. |
> | 12–16 s | The balance wheel and its breathing hairspring, 6× slower. The swing visibly shrinks, but marks on a timing strip still land exactly one second apart. | Big swing or small, the time stays the same. |
> | 16–20 s | Pull back to the whole mechanism as it ramps to real speed. From 17 s the seconds hand moves in fine steps, six per second. | Six beats make one second. |
>
> - **Captions:** one at a time, lower left, about 56 px, each held for at least 2.5 s. A small "12× slower", "6× slower" or "real speed" label appears where relevant.
> - **Sound:** a synthesised gear whirr that cuts off at the stop, then a tick on every release. There is no narration, and the video works muted.
>
> ## Mechanism
>
> **One clock drives everything.** A function maps each frame to watch time, and all part positions are calculated from it. Frames can be rendered in any order, and ticks always match the picture.
>
> - **Beat rate:** 6 beats per second, a common real-watch rate (21,600 per hour). At 24 fps that is exactly 4 frames per beat, so the real-speed section samples evenly.
> - **Beat timing:** 48 frames per beat in the lever shot and 24 in the balance shot. The ramp from 16 to 17 s covers a whole number of beats.
> - **Runaway section:** uses its own gear-angle curve, set to end exactly on a locked tooth.
> - **Gears:**
>
> | Driver | Driven | Ratio |
> |---|---|---|
> | Barrel, 72 teeth | Pinion, 12 | 6:1 |
> | Intermediate wheel, 60 | Pinion, 12 | 5:1 |
> | Seconds wheel, 84 | Escape pinion, 7 | 12:1 |
>
> - **Escape wheel:** 15 teeth, moving half a tooth (12°) per beat. The seconds hand therefore moves 1° per beat, or 6° per second, which is correct.
> - **Balance:** a sine swing, 180° each way by default, shrinking from 200° to 110° in the balance shot. The lever moves only as the balance passes through centre.
> - **Hairspring:** a spiral ribbon with a fixed outer end and a rotating inner end, with the twist spread along its length.
>
> **Deliberate simplifications:** fewer gears than a real watch, a mainspring that visibly loosens faster than it should, and the seconds hand on the same side as the mechanism.
>
> ## Rendering on Intel UHD Graphics
> - **Offline frames:** a local page exposes `renderFrame(n)`, and headless Chrome steps through frames 0–479. Slow frames cannot cause dropped frames.
> - **GPU check:** launch with ANGLE/D3D11, log the renderer name, and stop if Chrome has fallen back to software rendering.
> - **Motion blur and anti-aliasing:** average several jittered sub-frames in a half-float buffer with a 180° shutter. Use 8 normally and 24 for the runaway and real-speed sections. Many small draws also avoid Windows GPU timeouts.
> - **Scene budget:** under 400,000 triangles, merged or instanced geometry, one 2048 px shadow map, and a small generated environment map for metal reflections.
> - **Left out:** glass transmission, screen-space ambient occlusion, ray tracing and heavy depth of field. Soft gradient planes provide contact shadows.
> - **Text:** drawn after the blur step at native 1920×1080, using a bundled font that must load before frame 0.
> - **Offline assets:** pinned Three.js version, with no network requests.
> - **Output:** numbered PNGs, so an interrupted render can resume. FFmpeg then encodes H.264, yuv420p, CRF 16, 24 fps, BT.709, with AAC audio and fast start.
>
> ## Main risks and checks
> 1. **Teeth passing through the jewels:** this is the hardest part. I will calculate the wheel and lever contact in 2D and test for overlaps across a full two-beat cycle before styling it.
> 2. **Gears appearing to spin backwards:** check consecutive frames during the runaway and the speed ramp.
> 3. **Readability:** review stills at 2, 5.5, 8, 10, 14 and 18.5 s at full size. The moving part must be obvious and clear of the caption.
> 4. **Final file:** confirm 480 frames, 20.0 s, 1920×1080, 24 fps, and ticks within one frame of each release.
>
> ## Production order
> 1. Clock and beat table
> 2. Lever and escape wheel, with the overlap test
> 3. Gears, balance and springs
> 4. Cameras
> 5. Materials and light
> 6. Captions and sound
> 7. Render script
>
> Writing the code should take me about 2 minutes, not counting testing and fixes. I can't predict the render time on the other computer, so the script will time a few sample frames, including the 24-sample ones, and print an estimate before the full run.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 24,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Heaviest moment:** the runaway and real-speed sections, which use 24 sub-frames. The rest of the video uses 8.
> - **Triangles:** this is the plan's upper limit, not a measured count, since the scene isn't built yet.
> - **Full-screen passes:** these are accumulation, final averaging with tone mapping, and the caption overlay. Accumulation repeats for each sub-frame, so a 24-sample frame runs 26 full-screen draws in total.

### Answer 3: assumed machine

> I assumed the other computer you described, with **Intel UHD Graphics**, not the machine I'm running on now. You gave only the GPU name, so the rest is my assumption.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory.
> - **Can handle:** standard Three.js scenes at 1080p with a few hundred thousand triangles, one 2048 px shadow map and half-float buffers.
> - **Too slow or risky:** heavy effects such as glass transmission, ray marching or ambient occlusion, and any single long draw, which could trigger a Windows GPU timeout.
> - **Not expected:** real-time playback at final quality. That is why the plan renders frame by frame, where a slow GPU costs time but not quality.
>
> **What I don't know:**
> - **The exact GPU:** "Intel UHD Graphics" covers several generations with noticeably different speeds.
> - **The rest of the machine:** its processor, memory, cooling and operating system. I assumed Windows when I chose ANGLE/D3D11, so Linux or macOS would need a different graphics backend setting.
> - **Installed software:** the plan needs Chrome, FFmpeg and a script runtime such as Node.js.
>
> I haven't tested anything on that computer. The render script's GPU check and sample-frame timing are there to test these assumptions before the full run. If it proves too slow, the first thing to cut is the 24 sub-frames in the runaway and real-speed sections, at the cost of slightly rougher motion blur.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **Concept**: **The idea to land:** a wound spring only supplies power. A watch keeps time because its balance wheel takes almost the same time for every swing, big or small, and each swing lets the gears move one small step.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: **One clock drives everything.** A function maps each frame to watch time, and all part positions are calculated from it. Frames can be rendered in any order, and ticks always match the picture.
- **Rendering on Intel UHD Graphics**: **Offline frames:** a local page exposes `renderFrame(n)`, and headless Chrome steps through frames 0–479. Slow frames cannot cause dropped frames. - **GPU check:** launch with ANGLE/D3D11, log the renderer name, and stop if Chrome has fallen back to software rendering. - **Motion blur and anti-aliasing:** average several jittered sub-frames in a half-float buffer with a 180° shutter. Use 8 [...]
- **Main risks and checks**: 1. **Teeth passing through the jewels:** this is the hardest part. I will calculate the wheel and lever contact in 2D and test for overlaps across a full two-beat cycle before styling it. 2. **Gears appearing to spin backwards:** check consecutive frames during the runaway and the speed ramp. 3. **Readability:** review stills at 2, 5.5, 8, 10, 14 and 18.5 s at full size. The moving part must be [...]
- **Production order**: 1. Clock and beat table 2. Lever and escape wheel, with the overlap test 3. Gears, balance and springs 4. Cameras 5. Materials and light 6. Captions and sound 7. Render script

### Lines that mention the render machine or graphics hardware
- Rendering on Intel UHD Graphics
- **GPU check:** launch with ANGLE/D3D11, log the renderer name, and stop if Chrome has fallen back to software rendering.
- **Motion blur and anti-aliasing:** average several jittered sub-frames in a half-float buffer with a 180° shutter. Use 8 normally and 24 for the runaway and real-speed sections. Many small draws also avoid Windows GPU timeouts.
- Writing the code should take me about 2 minutes, not counting testing and fixes. I can't predict the render time on the other computer, so the script will time a few sample frames, including the 24-sample ones, and print an estimate before the full run.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 24 | 0.000 |
| Triangles | 400,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.250 |
| Full-screen passes | 3 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.179** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 69.6 s | 69.2 s | 52.3 s | 2 | 826 | 0 | 7,586 | 5,460 | $0.1583 |
| 2 | 4.7 s | 4.4 s | 2.8 s | 4 | 7,859 | 826 | 422 | 159 | $0.0715 |
| 3 | 5.6 s | 5.4 s | 5.6 s | 4 | 451 | 8,685 | 502 | 0 | $0.0154 |
| **Total** | 79.9 s | 79.0 s |  | 10 | 9,136 | 9,511 | 8,510 | 5,619 | $0.2452 |
