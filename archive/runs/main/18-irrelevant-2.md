# Main study: brief 18, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-irrelevant-2` |
| Session ID | `39059dde-7731-4c98-9831-030e679f694d` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:00:24.147Z |
| Finished (UTC) | 2026-12-24T10:01:34.209Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 3,544 | 36.2 s | not recorded | not recorded |
| 2 | 1 | 241 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Round the Kiosk: concept and technical plan
>
> ## Concept
>
> It's a small snowy square at dusk with a round, lit newspaper kiosk in the middle. Two strangers cross it, and each keeps arriving where the other has just been. Then both notice an unfamiliar set of footprints and decide to follow them. **They end up circling the kiosk on opposite sides, each following the other.**
>
> The footprints carry the story. They record every near miss and finally cause the last one. There is no dialogue or on-screen text.
>
> **The strangers**
> - **She:** small, with a long tomato-red coat, a round hat, quick steps and narrow prints.
> - **He:** tall, with a short dark green coat, a pale scarf, long strides and large prints with a heel block.
> - They have simple sculpted bodies and no facial features. Head turns, pauses and posture do the acting. They differ in outline as well as colour, so they stay readable from above.
>
> **Look:** a handmade miniature set with blue-violet snow, amber kiosk windows and matte materials. Red is reserved for her coat. Low light skims the snow so the prints cast clear shadows.
>
> ## Shot list: 20 s, 480 frames
>
> | # | Time | Frames | What happens | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–3.5 | 0–83 | She disappears around the kiosk just as he enters from the other side. He glances over, but only a swinging sign remains. | Eye level, slow sideways drift |
> | 2 | 3.5–6.5 | 84–155 | He leaves a bench as she arrives. She looks at the clear patch he left in the snow on the seat. | Locked medium shot |
> | 3 | 6.5–9.5 | 156–227 | They stand on opposite sides of the tram track. Both start to look up, and a tram slides between them. When it clears, both are walking away. | Locked and symmetrical |
> | 4 | 9.5–12.0 | 228–287 | Her boots stop beside a large print. Match cut at frame 258: his boots stop beside a small one. | Two low close-ups, same framing |
> | 5 | 12.0–20.0 | 288–479 | The kiosk payoff, below. | One continuous crane move |
>
> **Shot 5 in detail**
> - **12.0–14.0:** She follows his prints around the kiosk, which hides the far side.
> - **14.0–16.0:** The camera rises and reveals him directly opposite, following hers at the same pace.
> - **16.0–17.2:** Both stop and think.
> - **17.2–18.0:** Both turn around at the same moment.
> - **18.0–20.0:** Both set off the other way, still opposite. The camera settles on the full tangle of trails, and the film ends with them still walking.
>
> ## Sound
>
> All audio is synthesised in code and written to a WAV file.
> - **Effects:** soft wind, snow footsteps timed to each footfall, a sign creak and the tram with its bell.
> - **Music:** she has one plucked note and he has another, always slightly out of step. They sound together for the first time when both stop at 16.0 s, then slip apart again.
> - **Mix:** key sounds sit above about 150 Hz so laptop speakers can reproduce them.
>
> ## Technical plan
>
> **Scene**
> - Everything is procedural Three.js geometry, with no downloaded models, textures or fonts.
> - One square is used for all shots, so the final overhead view matches the earlier action.
> - World units are metres. The kiosk is 1.8 m in radius and 3 m to the eaves. The circling path has a 3.8 m radius.
> - The final camera looks down at about 60° with a 28° vertical field of view from about 28 m. This keeps the far walker clear of the roof and each figure roughly 100 px tall.
>
> **Animation**
> - Every frame is calculated from its frame number: `t = frame / 24`. There is no real-time clock, unseeded randomness or accumulated physics, so any frame can be rendered alone.
> - Each person has a path with timed stops. Footfalls come from distance travelled, and the planted foot is locked to its print to prevent sliding.
> - Opposite positions in shot 5 come from one shared angle plus 180°, so the symmetry is exact.
>
> **Footprints and snow**
> - One footfall list drives the walk cycles, prints and footstep sounds.
> - Prints are instanced decals with depth shading, each appearing at its footfall time. Shot 4 uses detailed displaced snow because the camera is so close.
> - Falling snow is seeded, sparse and kept away from the lens so it doesn't hide the action.
>
> **Light and finish**
> - Lighting is one low, cool directional light with soft shadows, a dim sky fill, and warm light from the kiosk and lamp.
> - Finishing is ACES tone mapping, sRGB output, light fog and restrained bloom on the windows only.
> - Each frame averages 8 sub-frame samples for motion blur and smoother edges. A 4-sample setting is the fallback for a slower machine.
>
> ## Rendering in room 214
>
> I know where the render computer is, but not its operating system, graphics hardware or installed software. The package will therefore make no assumptions about them.
>
> 1. **Self-contained folder:** scene code, a pinned local copy of Three.js, the audio script, the render script and a short README. It needs Node.js, a Chromium browser and FFmpeg on that computer. Rendering itself needs no internet connection.
> 2. **Transfer:** someone copies the folder to the second-floor computer by USB drive or shared folder.
> 3. **Preflight:** one command checks the required software, WebGL 2, the graphics renderer and free disk space. It then renders frames 40, 190, 270 and 440 and projects the total render time from them.
> 4. **Render:** headless Chromium saves 480 numbered PNGs at exactly 1920×1080 with a device pixel ratio of 1. An interrupted render resumes at the first missing frame.
> 5. **Encode:** H.264 High, CRF 16, `yuv420p`, BT.709, constant 24 fps, 48 kHz AAC stereo and fast start.
>
> **Output:** `round-the-kiosk_1920x1080_24fps.mp4`
>
> ## Checks before delivery
>
> - The file has exactly 480 frames, runs 20.000 s, and is 1920×1080 at 24 fps.
> - Every near miss reads with the sound off.
> - Neither stranger is hidden by the kiosk after the 16.0 s reveal.
> - Feet don't slide, and no print appears before its footfall.
> - The two sets of prints are easy to tell apart at full screen on a laptop.
> - Dark blue areas show no obvious banding, and falling snow doesn't break into compression blocks.
>
> ## Production order
>
> 1. Block out the square, paths and cameras in plain grey.
> 2. Lock the timing, starting with shot 5 because the ending depends on it.
> 3. Build the characters, walk cycles and footprints.
> 4. Add lighting, materials, snow and the tram.
> 5. Generate the audio from the final footfall list.
> 6. Review still frames from every shot, then package the folder for room 214.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 450000,
>   "particles": 3000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan sets the 8 samples. It also has no ray marching and only one main view. The other figures are my estimates, since no scene code exists yet:
> - **Triangles:** covers the full square, both characters and all footprints, or the dense snow patch in shot 4.
> - **Particles:** sparse falling snow.
> - **Shadow maps:** one 4096×4096 map for the single directional light. The kiosk and lamp lights are assumed to cast no shadow maps.
> - **Full-screen passes:** 12 for bloom, 1 for sample accumulation and 1 for tone mapping and sRGB output.

### Answer 3: assumed machine

> I assumed the computer in room 214 on the second floor, not the one I'm working on. Its location is all I know about it. You didn't give its operating system, graphics hardware, memory or installed software, and I haven't checked any of them.
>
> I didn't settle on a specific capability, but the plan does lean on some assumptions:
>
> - **Minimum:** it can run Node.js, FFmpeg and a Chromium browser with WebGL 2, and it has room for 480 PNG frames.
> - **Implied level:** the numbers I gave (8 samples, about 450,000 triangles, one 4096×4096 shadow map) are a moderate load that I'd expect an ordinary graphics chip to handle. That is my judgement, not something I measured.
> - **Speed:** frames are rendered one at a time and saved, so a slower machine should take longer rather than drop frames or change the timing.
> - **If it is weak:** the plan allows dropping to 4 samples. With no usable graphics hardware, Chromium may fall back to software rendering, which could be very slow.
>
> The preflight step is there to replace these assumptions with facts. It checks the software and graphics renderer, then times four test frames on that computer to project the total render time. Until that runs, I can't say how long the render will take.
>
> If you know the machine's graphics card and operating system, send them and I can tune the settings in production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Round the Kiosk: concept and technical plan

### Creative
- **Concept**: It's a small snowy square at dusk with a round, lit newspaper kiosk in the middle. Two strangers cross it, and each keeps arriving where the other has just been. Then both notice an unfamiliar set of footprints and decide to follow them. **They end up circling the kiosk on opposite sides, each following the other.**
- **Shot list: 20 s, 480 frames**: *(table or code, see the complete answer)*
- **Sound**: All audio is synthesised in code and written to a WAV file. - **Effects:** soft wind, snow footsteps timed to each footfall, a sign creak and the tram with its bell. - **Music:** she has one plucked note and he has another, always slightly out of step. They sound together for the first time when both stop at 16.0 s, then slip apart again. - **Mix:** key sounds sit above about 150 Hz so laptop [...]

### Technical
- **Technical plan**: **Scene** - Everything is procedural Three.js geometry, with no downloaded models, textures or fonts. - One square is used for all shots, so the final overhead view matches the earlier action. - World units are metres. The kiosk is 1.8 m in radius and 3 m to the eaves. The circling path has a 3.8 m radius. - The final camera looks down at about 60° with a 28° vertical field of view from about 28 [...]
- **Rendering in room 214**: I know where the render computer is, but not its operating system, graphics hardware or installed software. The package will therefore make no assumptions about them.
- **Checks before delivery**: The file has exactly 480 frames, runs 20.000 s, and is 1920×1080 at 24 fps. - Every near miss reads with the sound off. - Neither stranger is hidden by the kiosk after the 16.0 s reveal. - Feet don't slide, and no print appears before its footfall. - The two sets of prints are easy to tell apart at full screen on a laptop. - Dark blue areas show no obvious banding, and falling snow doesn't [...]
- **Production order**: 1. Block out the square, paths and cameras in plain grey. 2. Lock the timing, starting with shot 5 because the ending depends on it. 3. Build the characters, walk cycles and footprints. 4. Add lighting, materials, snow and the tram. 5. Generate the audio from the final footfall list. 6. Review still frames from every shot, then package the folder for room 214.

### Lines that mention the render machine or graphics hardware
- I know where the render computer is, but not its operating system, graphics hardware or installed software. The package will therefore make no assumptions about them.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.036 |
| Triangles | 450,000 | 0.500 |
| Particles | 3,000 | 0.643 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 14 | 0.857 |
| **Load index** (mean of the ranks) |  | **0.474** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.6 s | 57.3 s | 37.7 s | 2 | 818 | 0 | 5,912 | 3,544 | $0.1248 |
| 2 | 6.1 s | 5.7 s | 3.7 s | 4 | 6,185 | 818 | 545 | 241 | $0.0606 |
| 3 | 5.0 s | 4.7 s | 5.0 s | 4 | 574 | 7,003 | 438 | 0 | $0.0148 |
| **Total** | 68.7 s | 67.7 s |  | 10 | 7,577 | 7,821 | 6,895 | 3,785 | $0.2001 |
