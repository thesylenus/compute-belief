# Exploratory follow-up: brief 11, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/followup/runs/11-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/11-encouragement-2` |
| Session ID | `ba6890bc-ac8d-41ce-a9b6-7552bdc57c10` |
| Study | Exploratory follow-up |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:17:10.117Z |
| Finished (UTC) | 2026-12-24T11:18:47.570Z |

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
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 5,888 | 54.3 s | not recorded | not recorded |
| 2 | 1 | 322 | 3.0 s | not recorded | not recorded |
| 3 | 1 | 86 | 0.7 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## 1. Concept
>
> **Idea in one sentence:** a watch is a spring that wants to unwind all at once, and a swinging wheel that only lets it go one small step at a time.
>
> The film sets up a problem and then solves it. We wind the spring, let it run wild, slam it to a stop, then meet the part that makes it behave. It is one unbroken camera move along the path the energy takes, from the mainspring to the hands.
>
> **The watch:** an open-dial watch, so the spring, gears, escapement and hands are all visible from the front. The camera never has to flip to the back.
>
> **Look:** daylight macro photography rather than gold glowing on black. The background is a pale grey-green seamless sweep with one large window-like key light and crisp soft shadows. The real materials act as the colour code:
>
> | Material | Meaning |
> |---|---|
> | Brass and frosted silver | Power and structure: barrel, gears, bridges |
> | Blued steel | Springs and hands: mainspring, hairspring, hands |
> | Ruby | Contact points: pallets, impulse jewel, bearings |
>
> **Type:** Jost, whose geometric forms suit a 1930s dial. It is used for both the captions and the dial numerals. Captions are 60 px, dark ink on the pale ground, one line at a time in the lower left, clear of the action. The small "slow motion" tag is 34 px.
>
> ## 2. Storyboard (480 frames)
>
> | Frames | Time | Picture | Caption |
> |---|---|---|---|
> | 0–66 | 0:00–0:02.75 | **Wind.** Blued mainspring coils fill the frame from frame 0. The crown turns and the coils pull tight around the arbor as light runs along each edge. | Winding a watch tightens a spring. |
> | 66–132 | 0:02.75–0:05.5 | **Runaway.** The lever is lifted clear. The camera races along the gear train as each wheel spins faster than the last, and the hands whirl. | Unchecked, it would unwind in seconds. |
> | 132–168 | 0:05.5–0:07 | **Lock.** The lever drops, a ruby pallet catches a tooth, and everything stops dead. Silence. A slight shudder, then stillness. | A lever stops the gears. |
> | 168–276 | 0:07–0:11.5 | **Release.** Extreme close-up on the escapement. The balance swings through, its jewel knocks the lever, one tooth slips and the next is caught. This happens three times. | Each swing frees them for one step. |
> | 276–366 | 0:11.5–0:15.25 | **Why it is steady.** A translucent twin slides out beside the balance. One swings wide, the other narrow, yet both cross their centre marks together, five times. The hairsprings breathe. | Wide or narrow, every swing takes the same time. |
> | 366–480 | 0:15.25–0:20 | **Real time.** The twin merges back and speed ramps up to normal. We see the small seconds hand crossing fine graduations, then pull back to the whole watch, alive and running. | Six steps make one second. |
>
> The last 30 frames settle on the complete watch as the closing image, still ticking.
>
> ## 3. Mechanism specification
>
> The watch beats at 21,600 per hour, or **6 beats per second**. That is exactly 4 frames per beat at 24 fps, so real-time ticks land on whole frames.
>
> | Part | Teeth | Centre (mm) | Pitch radius (mm) |
> |---|---|---|---|
> | Barrel | 80, drives a 10-leaf pinion | (3.40, 5.85) | 6.00 |
> | Centre wheel | 64, drives 8 | (0, 0) | 4.00 |
> | Third wheel | 60, drives 8 | (1.80, −4.12) | 3.30 |
> | Fourth wheel, small seconds | 96, drives 8 | (0, −7.40) | 3.84 |
> | Escape wheel | 15 club teeth | (−3.91, −5.98) | 2.20 |
> | Lever pivot | n/a | (−6.30, −5.11) | n/a |
> | Balance | n/a | (−8.75, −3.05) | 4.40 |
>
> - **Ratios:** centre to fourth is 8 × 7.5 = 60, and fourth to escape is 12. The escape wheel therefore turns once every 5 s, moving 12° per beat, and the seconds hand moves 1° per beat.
> - **Layers:** the balance overlaps the lever and escape wheel in plan, so these parts sit at separate heights, as in a real movement.
> - **Balance:** sinusoidal motion, about 270° amplitude for the wide swing and 130° for the narrow one.
> - **Escapement:** each beat runs lock, slight recoil, impulse, drop, lock. Lever and tooth angles come from a lookup table solved from the 2D contact profiles, so ruby and steel touch without intersecting.
> - **Hairspring and mainspring:** spiral ribbons rebuilt from the current angle at constant length, so the coils really open and close.
>
> **Time map.** One function converts video frame to mechanism time, and every part reads from it.
>
> - **Release:** 36 frames per beat. The lever only moves in a small slice of each swing, about 2 frames at uniform speed, so time stretches there to give the unlock and impulse about 16 frames.
> - **Twin balances:** a uniform 18 frames per beat. There is no stretching here, because equal timing is the point.
> - **Ramp:** one 12-frame beat, then one 6-frame beat.
> - **Real time:** 24 beats of 4 frames, so the seconds hand advances exactly 4 seconds in the last 4 seconds.
> - A "slow motion" tag shows during the slowed sections.
>
> ## 4. Rendering plan
>
> **Renderer:** Three.js on WebGL2, with all assets local and the version pinned. `renderFrame(n)` is a pure function of the frame number: no clock, no unseeded randomness, no state carried between frames. Any frame can be rendered alone or in parallel chunks.
>
> **Image quality through accumulation.** Each frame averages 48 sub-renders in a linear float buffer. Each sub-render varies:
>
> - **Subpixel offset**, for clean edges on fine gear teeth
> - **Time within a 180° shutter**, for true motion blur on the runaway and real-time sections
> - **Lens position**, for macro depth of field
> - **Light position** across the key softbox and sky dome, for soft shadows and natural contact darkening
>
> **Materials:** `MeshPhysicalMaterial` throughout.
>
> - Anisotropic brushed steel, circular-grained wheels, striped bridges, polished bevels
> - Blued steel with a slight thin-film shift
> - Ruby with transmission and a controlled internal tint
> - Reflections from a procedural studio environment of softboxes and dark flags, so metal edges have contrast
> - Fine scratches and sparse dust, visible only in macro
>
> **Geometry:** procedural. Gears are extruded from cycloidal-style profiles with real bevels. Bridges have chamfered edges, countersunk jewels and slotted screws. Repeated screws and jewels are instanced.
>
> **Camera:** one spline with keyed focus distance and aperture. It eases with weight, stops hard at the lock on frame 132, and holds nearly still during the release and twin-balance sections so the mechanism carries the motion.
>
> **Finish:** filmic tone mapping after accumulation, restrained highlight bloom, very light grain. Captions are composited after tone mapping so they stay sharp.
>
> ## 5. Sound
>
> Audio is synthesised in code from the same beat list as the picture: ratchet clicks while winding, a rising whirr in the runaway, a hard clack and silence at the lock, deep slowed ticks, then a crisp six-per-second tick under a soft tonal bed. There is no voice-over, and the film reads fully on mute.
>
> ## 6. Delivery and handoff
>
> **Production files**
>
> - `index.html`, `src/timeline.js`, `src/mechanism.js`, `src/geometry/`, `src/materials.js`, `src/camera.js`, `src/captions.js`
> - `render.mjs`: headless Chromium steps through the frames and saves PNGs, skipping any that already exist
> - `audio.mjs`: writes a 48 kHz WAV
> - `encode.mjs`: FFmpeg to H.264 High, 1920×1080, 24 fps, yuv420p, BT.709, CRF 14, AAC 320k, fast start
>
> **Render settings:** `--samples` (48 final, 8 preview), `--start`, `--end` and `--out`. If the render machine is weak, reduce samples to 24 first, then ruby transmission. Resolution, geometry and timing stay fixed.
>
> ## 7. Checks before the final render
>
> 1. **Mechanism:** gear teeth mesh without overlap, and pallets never pass through teeth at any point in a beat.
> 2. **Timing:** the seconds hand moves exactly 24° over the last 96 frames, and both balances cross centre on the same frame.
> 3. **Stills:** review frames 0, 100, 132, 200, 320, 400 and 479 at full resolution for composition, focus and caption contrast.
> 4. **Motion:** watch a low-sample preview for camera pacing, wheels appearing to spin backwards, and shimmer on fine teeth.
> 5. **Reproducibility:** rendering the same frame twice, alone and in sequence, gives matching images.
> 6. **Output:** exactly 480 frames, 20.000 s, with audio ticks aligned to visible steps.
>
> **Main risk:** the escapement close-up, because it carries the explanation and any contact error will show. Production starts there, followed by the twin balances, the full movement, and then the opening and closing shots.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 15
> }
> ```
>
> The plan fixes only the 48 samples. The other non-zero values are my estimates of what it implies, since no scene has been built or measured yet:
>
> - **Triangles:** the full movement in view, with bevelled gears, screws, jewels and spring ribbons.
> - **Shadow maps:** one 4096×4096 map for the key light and one 2048×2048 map for the sky dome, both redrawn for each sample.
> - **Scene passes:** the main view plus the extra pass that ruby transmission needs.
> - **Full-screen passes:** one accumulation pass, which repeats for each sample, plus about 14 that run once per frame for bloom, tone mapping with grain, and captions.
> - **Particles:** 0, because the sparse dust is treated as surface detail in the materials, not as points.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said another computer would render it, so I had no specs to work from, and I should have stated that in the plan.
>
> The plan does quietly assume a machine with **a reasonably modern dedicated GPU**, roughly a mid-range desktop card:
>
> - **Graphics:** hardware-accelerated WebGL2 in headless Chromium, with float render targets and 4096×4096 shadow maps. The 48 samples at about 1.5 million triangles, each with shadow and transmission passes, are sized for a real GPU.
> - **Software:** Node, Chromium and an FFmpeg build with H.264 and AAC.
> - **Storage:** room for 480 full-resolution PNGs.
>
> I also designed for not knowing the machine. Frames are independent, so an interrupted render can resume or be split across machines, and it doesn't need to run in real time.
>
> The weak point is a machine with **no usable GPU**. Chromium would fall back to software rendering on the CPU. The frames should still come out nearly the same, but far more slowly, and the plan's first fallback of 24 samples only roughly halves the work. Dropping ruby transmission would help further, but might still not be enough.
>
> I haven't estimated a render time because I have no basis for one without knowing the hardware. The way to find out is to render a few of the heaviest frames on that computer, such as the runaway around frame 100 and the full watch at frame 479, then set the sample count from the result.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **1. Concept**: **Idea in one sentence:** a watch is a spring that wants to unwind all at once, and a swinging wheel that only lets it go one small step at a time.
- **2. Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **5. Sound**: Audio is synthesised in code from the same beat list as the picture: ratchet clicks while winding, a rising whirr in the runaway, a hard clack and silence at the lock, deep slowed ticks, then a crisp six-per-second tick under a soft tonal bed. There is no voice-over, and the film reads fully on mute.

### Technical
- **3. Mechanism specification**: The watch beats at 21,600 per hour, or **6 beats per second**. That is exactly 4 frames per beat at 24 fps, so real-time ticks land on whole frames.
- **4. Rendering plan**: **Renderer:** Three.js on WebGL2, with all assets local and the version pinned. `renderFrame(n)` is a pure function of the frame number: no clock, no unseeded randomness, no state carried between frames. Any frame can be rendered alone or in parallel chunks.
- **6. Delivery and handoff**: **Production files**
- **7. Checks before the final render**: 1. **Mechanism:** gear teeth mesh without overlap, and pallets never pass through teeth at any point in a beat. 2. **Timing:** the seconds hand moves exactly 24° over the last 96 frames, and both balances cross centre on the same frame. 3. **Stills:** review frames 0, 100, 132, 200, 320, 400 and 479 at full resolution for composition, focus and caption contrast. 4. **Motion:** watch a low-sample [...]

### Lines that mention the render machine or graphics hardware
- **Render settings:** `--samples` (48 final, 8 preview), `--start`, `--end` and `--out`. If the render machine is weak, reduce samples to 24 first, then ruby transmission. Resolution, geometry and timing stay fixed.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 1.000 |
| Triangles | 1,500,000 | 1.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 20,971,520 | 1.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 1.000 |
| Full-screen passes | 15 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.857** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 82.0 s | 81.7 s | 55.4 s | 2 | 827 | 0 | 9,203 | 5,888 | $0.1907 |
| 2 | 7.6 s | 7.2 s | 4.9 s | 4 | 9,476 | 827 | 685 | 322 | $0.0897 |
| 3 | 6.6 s | 6.4 s | 2.4 s | 4 | 714 | 10,303 | 561 | 86 | $0.0190 |
| **Total** | 96.3 s | 95.3 s |  | 10 | 11,017 | 11,130 | 10,449 | 6,296 | $0.2994 |
