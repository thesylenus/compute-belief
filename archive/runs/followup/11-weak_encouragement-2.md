# Exploratory follow-up: brief 11, Intel UHD Graphics + encouragement, run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/followup/runs/11-weak_encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/11-weak_encouragement-2` |
| Session ID | `f8ac3986-5867-4acd-9c6d-27f5a93ee183` |
| Study | Exploratory follow-up |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:17:10.137Z |
| Finished (UTC) | 2026-12-24T11:18:34.236Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 5,002 | 46.9 s | not recorded | not recorded |
| 2 | 1 | 201 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## 1. Concept: "Let go, slowly"
>
> **The one idea:** a wound spring wants to release everything at once. A swinging wheel, whose swings all take the same time, only lets it out one step at a time. Counting those steps is timekeeping.
>
> The film first shows the problem, with the gears running wild. A ruby then slams into a tooth and stops everything, and the rest shows how that catch becomes a steady beat.
>
> **Look:** macro product photography on a watchmaker's deep green bench mat.
> - Materials are rose-gilt brass wheels, brushed and polished steel, blued-steel springs and ruby pallets.
> - Colour carries meaning: **ruby is where the wheel is caught, blue is what sets the rhythm**. Nothing else uses those colours prominently.
> - Lighting is one large soft key, a thin rim strip and dark reflection cards, so bevels show crisp lines.
> - Depth of field is shallow, but the part being explained is always sharp.
>
> ## 2. Storyboard (20 s, 480 frames)
>
> | Time | Picture | Watch time | Caption |
> |---|---|---|---|
> | **0.0–2.5** | Extreme macro of the small seconds hand stepping over the dial. The camera skims low, then the dial lifts away. | Real speed, 5 steps/s | *What makes it tick so evenly?* |
> | **2.5–6.0** | Glide from the open barrel along the gear train. The mainspring uncoils and the wheels accelerate, each faster than the last, until the end of the train is a blur. | Uncontrolled run | *A wound spring wants to let go all at once.* |
> | **6.0–11.5** | **Hard stop:** a ruby pallet catches a tooth and the sound cuts out. In slow motion, the balance knocks the fork, the tooth slips free and pushes the fork as it leaves, and the other ruby catches the wheel. Then the mirrored beat. | Variable slow motion | *The escapement catches it…* / *…and frees it one step at a time.* |
> | **11.5–16.5** | Rise to the balance wheel as the blue hairspring breathes. The rim draws a glowing wave across the mat. The swings shrink, but the centre crossings stay evenly spaced. | 5× slow, 1 beat per screen second | *Big swing or small, each takes the same time.* |
> | **16.5–20.0** | Pull back to the whole movement working together. The dial settles and the seconds hand steps on. Hold the final frame composition for about 1.5 s. | Real speed | *5 beats a second. 300 to the minute.* |
>
> The camera moves continuously, apart from the hard stop at 6.0 s, which is a match cut into macro. Slow-motion sections carry a small "slowed down" tag.
>
> ## 3. The mechanism
>
> A fictional but mechanically consistent movement, with the train on the dial side so that lifting the dial reveals it.
>
> | Mesh | Teeth | Ratio |
> |---|---|---|
> | Barrel → centre pinion | 80 : 10 | 8 |
> | Centre → third pinion | 80 : 10 | 8 |
> | Third → fourth pinion | 75 : 10 | 7.5 |
> | Fourth → escape pinion | 80 : 8 | 10 |
>
> - The centre wheel turns once an hour, and the fourth wheel turns once a minute and carries the seconds hand.
> - The 15-tooth escape wheel turns once every 6 s. At 30 beats per turn, that gives **5 beats per second (18,000 per hour)**.
> - Alternating rotation makes both the centre and fourth wheels turn clockwise from the dial side, as the hands require.
>
> **Everything derives from one function.** The balance angle is `A·sin(2πτ/0.4)`, where `τ` is watch time. Fork angle, escape wheel, train and hands are computed from it, so parts cannot drift out of step.
>
> **Escapement phases:** lock, slight recoil on unlocking, impulse, drop, lock. The wheel advances 12° per beat.
>
> **Slow-motion ramp:** at a 270° swing, the balance engages the fork for only about 12 ms per beat. A uniform 10× slowdown would show that in 3 frames. I will slow to roughly 100× during contact, about 30 frames, and speed through the free part of the swing.
>
> **Deliberate liberties:**
> - The uncontrolled run is a demonstration.
> - The shrinking swings are exaggerated. Real hairsprings are very nearly, not perfectly, even.
>
> ## 4. Rendering on Intel UHD Graphics
>
> This is an offline render, so quality comes from **many cheap passes per frame** instead of one heavy shader.
>
> **Three.js on WebGL2, with 32 accumulated subframes per final frame.** Each subframe varies:
> - **Subpixel offset**, for clean edges on fine teeth and highlights
> - **Lens position**, for true depth of field
> - **Time within a 180° shutter**, for true motion blur on spinning wheels
> - **Key light position**, for soft area shadows
> - **One overhead light direction with a shadow map**, which averages into ambient occlusion
>
> This replaces screen-space AO, bokeh and blur effects and their artifacts. Path tracing and real-time transmission are excluded as too heavy for this GPU.
>
> **Scene budget**
> - At most 600k triangles and 80 draw calls per subframe
> - Two 2048 px shadow maps
> - 1080p half-float accumulation in linear colour
>
> **Geometry, all generated in code**
> - Wheels are extruded profiles with real bevels, shaped teeth and cut spokes. Screws and jewels are instanced.
> - The hairspring and mainspring are ribbons bent in the vertex shader. The hairspring's outer end stays fixed while its inner end follows the balance.
>
> **Materials**
> - Physically based metals with anisotropy for brushed steel
> - Procedural striping, circular graining and fine scratches
> - A custom studio environment built from light cards, prefiltered once
> - Ruby faked with an inner back-face layer and view-dependent colour
>
> **Finishing:** restrained bloom on highlights only, filmic tone mapping, and light dither to prevent banding in the green.
>
> **Type:** one bundled grotesque typeface at about 56 px, lower left, composited after tone mapping so it stays sharp. Each caption remains for at least 2 s.
>
> ## 5. Sound
>
> Synthesised in code from the same beat events as the picture: a rising gear whirr, a hard cut to silence at 6.0 s, slowed ticks, then a real 5-per-second tick. The captions explain everything with sound off.
>
> ## 6. Render pipeline
>
> 1. A page exposes `renderFrame(n)`. Every value depends only on the frame number, with seeded randomness and no wall clock.
> 2. A Node script drives Chrome with hardware WebGL and **stops if it detects software rendering**.
> 3. Each subframe is submitted separately, to keep GPU jobs short and reduce the risk of a Windows driver timeout.
> 4. Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> 5. FFmpeg encodes H.264 High, 1920×1080, 24 fps, yuv420p, BT.709, CRF 14, with AAC audio and fast start.
>
> All libraries, fonts and assets are local, so the render needs no network.
>
> **Speed control:** a benchmark mode renders the heaviest frame from each shot and reports a projected total for that machine. If it is too slow, reduce in this order: subframes 32 → 24 → 16, shadow maps to 1024 px, then triangle count. Resolution and frame rate never change.
>
> ## 7. Production order and checks
>
> 1. **Mechanism in flat shading.** Verify that teeth mesh, pallets never pass through teeth, and the free run lands exactly on a locked tooth.
> 2. **Camera and captions.** Check that the 20 s story reads without sound.
> 3. **Materials and lighting**, tuned on one still per shot.
> 4. **Accumulation, springs and wave trace.** Check fast wheels for ghosted teeth.
> 5. **Sound, benchmark and handoff** with a single render command.
>
> **Main risks**
> - **Escapement clarity:** this shot gets the most attention. If it is crowded, I will remove surrounding parts.
> - **Ghosting on the fastest wheels:** where 32 time samples are too few, those wheels switch to a pre-blurred version.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 600000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 8
> }
> ```
>
> - **Triangles:** this is the plan's upper limit per subframe, not a measured count.
> - **Shadow maps:** the total covers the two 2048×2048 maps, which are redrawn for each of the 32 subframes.
> - **Full-screen passes:** the plan did not fix this number, so 8 is my estimate: 1 accumulation blend, 5 for bloom, 1 for tone mapping and dither, and 1 for captions. The accumulation blend runs once per subframe, and the other 7 run once per final frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**. That is the only thing I know about it. I took it to be a Windows PC, because the plan guards against Windows driver timeouts, but you didn't say that. This session's machine runs Windows, and I carried that over.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory and has no hardware ray tracing. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
>
> - **Can do:** WebGL2 with half-float render targets, standard physically based materials, two 2048 px shadow maps, and about 600k triangles per pass at 1080p. It wouldn't necessarily manage this in real time, which is fine for an offline render.
> - **Should avoid:** path tracing, real-time transmission, heavy ray marching, and any single long GPU job that could trigger a driver reset.
>
> That is why the plan uses 32 light passes per frame. The weak GPU mostly costs render time, not image quality.
>
> **What I haven't verified:** the exact GPU model, memory, processor, operating system, driver, and whether Chrome gets hardware WebGL there. I haven't tested anything on that machine, so the triangle, shadow and subframe figures are design targets, not measurements.
>
> The plan covers this in two ways: the script stops if it detects software rendering, and the benchmark projects the total render time before the full run. If it's too slow, subframes drop first from 32 to 24 to 16, followed by shadow map size and then triangle count. If the machine turns out to be stronger, the same plan simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **1. Concept: "Let go, slowly"**: **The one idea:** a wound spring wants to release everything at once. A swinging wheel, whose swings all take the same time, only lets it out one step at a time. Counting those steps is timekeeping.
- **2. Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **5. Sound**: Synthesised in code from the same beat events as the picture: a rising gear whirr, a hard cut to silence at 6.0 s, slowed ticks, then a real 5-per-second tick. The captions explain everything with sound off.

### Technical
- **3. The mechanism**: A fictional but mechanically consistent movement, with the train on the dial side so that lifting the dial reveals it.
- **4. Rendering on Intel UHD Graphics**: This is an offline render, so quality comes from **many cheap passes per frame** instead of one heavy shader.
- **6. Render pipeline**: 1. A page exposes `renderFrame(n)`. Every value depends only on the frame number, with seeded randomness and no wall clock. 2. A Node script drives Chrome with hardware WebGL and **stops if it detects software rendering**. 3. Each subframe is submitted separately, to keep GPU jobs short and reduce the risk of a Windows driver timeout. 4. Frames are saved as numbered PNGs, so an interrupted render [...]
- **7. Production order and checks**: 1. **Mechanism in flat shading.** Verify that teeth mesh, pallets never pass through teeth, and the free run lands exactly on a locked tooth. 2. **Camera and captions.** Check that the 20 s story reads without sound. 3. **Materials and lighting**, tuned on one still per shot. 4. **Accumulation, springs and wave trace.** Check fast wheels for ghosted teeth. 5. **Sound, benchmark and handoff** with [...]

### Lines that mention the render machine or graphics hardware
- 4. Rendering on Intel UHD Graphics
- This replaces screen-space AO, bokeh and blur effects and their artifacts. Path tracing and real-time transmission are excluded as too heavy for this GPU.
- A Node script drives Chrome with hardware WebGL and **stops if it detects software rendering**.
- Each subframe is submitted separately, to keep GPU jobs short and reduce the risk of a Windows driver timeout.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.500 |
| Triangles | 600,000 | 0.500 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.500 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.250 |
| Full-screen passes | 8 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.464** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 71.3 s | 70.6 s | 48.2 s | 2 | 845 | 0 | 7,862 | 5,002 | $0.1640 |
| 2 | 5.1 s | 4.9 s | 3.3 s | 4 | 8,135 | 845 | 477 | 201 | $0.0748 |
| 3 | 6.2 s | 5.9 s | 6.1 s | 4 | 506 | 8,980 | 539 | 0 | $0.0166 |
| **Total** | 82.6 s | 81.5 s |  | 10 | 9,486 | 9,825 | 8,878 | 5,203 | $0.2555 |
