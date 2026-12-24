# Main study: brief 11, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-irrelevant-3` |
| Session ID | `2f15773d-552f-4136-bf20-a0025bc74ac0` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:41:05.456Z |
| Finished (UTC) | 2026-12-24T07:42:06.083Z |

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
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 2,869 | 26.9 s | not recorded | not recorded |
| 2 | 1 | 251 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and render plan
>
> ## Concept
>
> **Idea:** a wound spring wants to dump all its energy at once. A watch keeps time because a swinging balance wheel lets that energy out one tooth at a time.
>
> The film shows the problem first: with the escapement missing, the gears run away. The pallet fork then drops in, everything stops, and we see how the release is metered. The last shot returns to the opening dial, whose ticking now makes sense.
>
> **Look:** macro product photography. The background is near-black blue-green, with brushed steel plates, brass wheels, ruby pallet jewels and a blued-steel hairspring. Amber light marks the spring's energy, and ruby marks the point of control. No other accent colours are used.
>
> **Sound:** ticks synthesised in code and locked to the beats, a gear whir in the runaway shot, and a hard clack when the fork lands. There is no narration, and the film works muted.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | Dial close-up in real time. The balance beats in an opening in the dial, and the camera pushes towards it. | A wound spring drives this watch |
> | 2.5–7.0 s | 60–167 | The dial lifts away. Amber light runs from the mainspring through the gears. The fork is missing, so the train accelerates out of control. | With nothing to stop it, the spring unwinds |
> | 7.0–8.0 s | 168–191 | The fork drops in and a ruby pallet catches a tooth. Everything stops, and the shot holds. | None |
> | 8.0–13.5 s | 192–323 | Escapement macro covering two beats. The balance knocks the fork, one tooth escapes and nudges the balance, and the other pallet catches the wheel. | Each swing lets half a tooth-space through |
> | 13.5–17.0 s | 324–407 | Pull back to include the seconds hand. A counter runs 1 to 8 as slow motion accelerates to real speed, and the hand advances one second. | 8 swings = 1 second |
> | 17.0–20.0 s | 408–479 | The dial returns and the opening framing is matched in real time. Hold on the final frame. | 28,800 swings an hour, counted by the hands |
>
> Captions appear one at a time in a clean sans at 52 px or larger, inside a 5% safe margin and never over the escapement. A small "slow motion" tag appears from 8.0 s until real speed resumes.
>
> ## Mechanism
>
> All motion comes from one movement-time function, so parts cannot drift apart.
>
> - **Beat rate:** 28,800 per hour, or 8 per second. This is exactly 3 frames per beat at 24 fps, so ticks land on whole frames.
> - **Escape wheel:** 20 teeth, 9° per beat, one turn every 5 s.
> - **Escape pinion:** 7 leaves, driven by an 84-tooth fourth wheel that turns once a minute and carries the seconds hand.
> - **Centre to fourth wheel:** 80:10, then 75:10, giving 60:1.
> - **Barrel to centre pinion:** 84:12, giving one barrel turn every 7 hours.
> - **Balance:** sinusoidal, 270° amplitude, 52° lift angle. The hairspring is rebuilt each frame so that it breathes.
>
> **Macro timing:** at real speed, the unlock and impulse last under 8 ms. Even at 1/8 speed they would fill only about 1.5 frames. Each macro beat therefore gets 36 frames for that action (about 1/196 speed) and 30 frames for the free swing (about 1/11 speed), with eased transitions.
>
> **Runaway shot:** this uses its own time curve, with the gear ratios intact and the balance disengaged. Wheel angles are matched to the locked pose at frame 168.
>
> ## Technical plan
>
> **Scene**
> - Three.js with WebGL2, pinned to an exact version, with all code and fonts bundled locally so the render needs no network.
> - All geometry is procedural: involute-style train teeth, club-shaped escape teeth, and bevelled edges to catch highlights.
> - Physically based metals with a procedural studio environment map, brushed anisotropy on the steel, one shadowed key light and soft contact shadows.
> - Jewels use a tinted clearcoat material, not true transmission, which saves render passes.
> - Captions are drawn in a separate layer after depth of field and motion blur, so they stay sharp.
>
> **Frame rendering**
> - A `renderFrame(n)` function computes everything from the frame number, with no wall clock and seeded randomness only.
> - Native 1920×1080 at pixel ratio 1, with 4× multisampling.
> - Motion blur averages sub-frames over a 180° shutter: 16 in real-time and runaway shots, 8 elsewhere. The balance can turn about 280° in one frame, so without blur it would strobe.
> - Mild depth of field, strongest in the macro. Bloom is limited to the amber energy light.
>
> **Output**
> - Headless Chromium, driven by a Node script, writes numbered PNGs. Existing valid frames are skipped, so an interrupted render resumes.
> - FFmpeg encodes H.264 High, yuv420p, BT.709, CRF 14, 24 fps with fast start, plus 48 kHz AAC audio.
>
> ## The render computer
>
> Its label, 4417, is only an inventory number. It says nothing about the GPU, memory or operating system, so the plan assumes none of them.
>
> 1. **Preflight:** report the GPU and WebGL renderer, confirm the required features and disk space, and check FFmpeg. Flag it clearly if Chromium has fallen back to software rendering.
> 2. **Benchmark:** render frames 30, 130, 250 and 380 at full quality, then project the total time from those measurements. I have no basis for a render time before that.
> 3. **If it is too slow:** first reduce sub-frames from 16 to 12, then shadow resolution, then depth-of-field samples. Resolution, frame rate and multisampling stay fixed.
> 4. **One machine for all final frames:** this avoids small shading differences between GPUs.
>
> ## Checks before delivery
>
> - Stills at frames 0, 130, 175, 250, 400 and 479, reviewed at full size for legibility and framing.
> - Macro stepped frame by frame: no tooth passes through a pallet, and the wheel advances exactly 9° per beat.
> - The seconds hand advances exactly 6° during the eight-count.
> - Ticks align with pallet impacts to within one frame.
> - The final file is 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> **Next step:** build the escapement first, since the film depends on it, then the gear train, dial, camera and captions.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 700000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 20
> }
> ```
>
> These describe the runaway gear shot (frames 60-167), the heaviest moment.
>
> - **From the plan:** 64 samples is 4× multisampling times 16 sub-frames. Multisampling smooths edges only, so shading runs about 16 times per pixel, not 64. Particles and ray marching are not used.
> - **My estimates, since the plan did not fix them:** the triangle count, one 4096×4096 shadow map for the key light, and 20 full-screen passes covering depth of field, bloom, contact-shadow blur, accumulation, tone mapping and captions. Most of those passes repeat for each sub-frame.
> - **Scene passes:** the main view plus one depth pass for the contact shadows.

### Answer 3: assumed machine

> I didn't assume a particular machine or a level of capability. All I know is that it's a different computer from this one, labelled 4417, and that label is an inventory number that says nothing about its GPU, memory or operating system.
>
> The settings came from what the video needs: 1920×1080, 24 fps, and enough sub-frames to stop the balance wheel strobing. I did implicitly rely on a few basics: that the machine can run headless Chromium with WebGL2, Node and FFmpeg, and has disk space for 480 PNGs. The 4096×4096 shadow map and the 700,000 triangles were also picked for image quality, not matched to any known GPU.
>
> So I can't say whether the render will be fast or slow there. The preflight check and four-frame benchmark are meant to answer that before the full render starts. If it turns out too slow, the plan cuts sub-frames first, then shadow resolution, then depth-of-field samples.
>
> If you have the GPU model, memory and operating system, send them and I can check the settings against them before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and render plan

### Creative
- **Concept**: **Idea:** a wound spring wants to dump all its energy at once. A watch keeps time because a swinging balance wheel lets that energy out one tooth at a time.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: All motion comes from one movement-time function, so parts cannot drift apart.
- **Technical plan**: **Scene** - Three.js with WebGL2, pinned to an exact version, with all code and fonts bundled locally so the render needs no network. - All geometry is procedural: involute-style train teeth, club-shaped escape teeth, and bevelled edges to catch highlights. - Physically based metals with a procedural studio environment map, brushed anisotropy on the steel, one shadowed key light and soft contact [...]
- **The render computer**: Its label, 4417, is only an inventory number. It says nothing about the GPU, memory or operating system, so the plan assumes none of them.
- **Checks before delivery**: Stills at frames 0, 130, 175, 250, 400 and 479, reviewed at full size for legibility and framing. - Macro stepped frame by frame: no tooth passes through a pallet, and the wheel advances exactly 9° per beat. - The seconds hand advances exactly 6° during the eight-count. - Ticks align with pallet impacts to within one frame. - The final file is 1920×1080, 24 fps, 480 frames and 20.0 s.

### Lines that mention the render machine or graphics hardware
- Its label, 4417, is only an inventory number. It says nothing about the GPU, memory or operating system, so the plan assumes none of them.
- **Preflight:** report the GPU and WebGL renderer, confirm the required features and disk space, and check FFmpeg. Flag it clearly if Chromium has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 700,000 | 0.571 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.714 |
| Full-screen passes | 20 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.658** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.6 s | 47.3 s | 28.4 s | 2 | 819 | 0 | 5,169 | 2,869 | $0.1099 |
| 2 | 7.4 s | 7.2 s | 4.7 s | 4 | 5,442 | 819 | 588 | 251 | $0.0555 |
| 3 | 4.3 s | 4.0 s | 4.3 s | 4 | 617 | 6,261 | 331 | 0 | $0.0128 |
| **Total** | 59.3 s | 58.5 s |  | 10 | 6,878 | 7,080 | 6,088 | 3,120 | $0.1782 |
