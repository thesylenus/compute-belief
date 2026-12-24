# Main study: brief 15, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-irrelevant-1` |
| Session ID | `b9a1aeef-764d-4199-9165-2d4063518873` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:13:56.884Z |
| Finished (UTC) | 2026-12-24T07:14:50.972Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 1,765 | 16.7 s | not recorded | not recorded |
| 2 | 1 | 205 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Reply: concept and technical plan
>
> ## Concept
>
> **Logline:** A red paper airplane is launched from one corner desk, crosses a whole office in one unbroken shot, and lands on the desk in the opposite corner. A moment later, a blue one takes off the other way.
>
> **The world:** Everything is made of cut and folded card: desks, monitors, plants, people. Edges show thickness, surfaces have a faint paper grain, and folds are crisp. It gives the film its own look, and it makes the simple geometry a deliberate choice.
>
> **Light and colour:** It is late afternoon, with low sun coming through tall windows along one side.
>
> | Element | Colour |
> |---|---|
> | Floor | deep ink-teal `#1F3A40` |
> | Partitions | dusty blue-green `#7FA09B` |
> | Desks and paper | cool white `#E9EDEA` |
> | Sunlight | apricot `#FFC08A` |
> | Hero plane | vermilion `#E8432E` (nothing else in the office is red) |
> | Reply plane | cobalt `#2F5BE0` (held back until the ending) |
>
> **Characters:** Five or six faceted card figures with no facial features. Each has one small action: typing, turning a head, or carrying a box. We never see who throws either plane, only the planes rising from behind partitions.
>
> ## Shot plan
> One continuous take: 20 seconds, 480 frames (0–479).
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0:00–0:02 | 0–47 | The red plane pops up from behind a partition, wobbles, and catches the air. It is visible within the first half second. | Low and still, then starts to follow |
> | 0:02–0:05.5 | 48–131 | It skims the aisle between desks, past monitors, a plant and a typing figure who looks up. | Close behind, near desk height; foreground objects sweep past |
> | 0:05.5–0:09 | 132–215 | It banks into a glass meeting room, crosses the table between two figures, and slips out through a closing door. | Swings to a side view, passing through the door gap just behind the plane |
> | 0:09–0:12.5 | 216–299 | It loses speed, stalls and drops towards the floor. Warm air from the printer catches it and lifts it. | Slows and sinks with it, then tilts up |
> | 0:12.5–0:15.5 | 300–371 | It glides near the ceiling through shafts of sun, with the full office below. | Rises and widens for the one big reveal |
> | 0:15.5–0:18 | 372–431 | It descends to the far corner desk, skids, and nudges a mug to a stop. | Settles to desk height and comes to rest |
> | 0:18–0:20 | 432–479 | A short stillness. The blue plane rises from behind the partition and flies back the way we came. | Holds, with a slight tilt to follow |
>
> **Pacing:** fast, faster, nearly stopped, wide and calm, landed, surprise. The stall is the emotional low point, so it gets real time.
>
> **Sound:** Quiet room tone, paper flutter tied to the plane's speed, keyboard ticks, a printer hum, a soft landing tap, and a second launch flick. All of it is synthesised in code. The story also reads fully on mute.
>
> ## Technical plan
>
> ### Project structure
> - `timeline.js`: beat times, flight path and camera keys, all in one place
> - `office.js`, `props.js`, `figures.js`, `plane.js`: procedural geometry
> - `look.js`: materials, lights and post-processing
> - `main.js`: exposes `renderFrame(n)`
> - `audio.js`: writes a WAV from the same timeline
> - `render.js`: captures frames and encodes the video
>
> Three.js is pinned to an exact version and bundled locally. There are no CDN links, downloaded models or external textures, so the project runs offline on the render machine.
>
> ### Determinism
> Every position is a pure function of the frame number (`t = n / 24`). There is no wall clock, no accumulated physics, and all randomness is seeded. Any frame can be rendered alone, in any order, with the same scene state.
>
> ### Scene
> - The office is about 24 × 14 m with a 3.2 m ceiling, modelled in metres.
> - Card pieces are extruded shapes with small bevels, so edges catch light.
> - Repeated items (chairs, keyboards, paper stacks) use instancing.
> - The plane is a real folded-dart mesh with paper thickness, visible creases and slight wing flex. It is about 30 cm long, a little oversized for readability.
>
> ### Flight
> - A centripetal Catmull-Rom spline is sampled by arc length, with a separate speed curve per beat.
> - Banking comes from path curvature and pitch from climb and speed, plus small layered flutter.
> - The stall, updraft and skid are hand-keyed on top.
> - A clearance check samples the plane's bounds along the path against the furniture and door.
>
> ### Camera
> - It has its own smoothed path and look target, with slight lag, and is not locked to the plane.
> - The field of view runs from about 40° in close passages to 55° in the reveal.
> - The plane stays inside the central 70% of the frame, at roughly 8–14% of frame width in the chase and no less than 4% in the wide reveal.
> - The same clearance check runs on the camera, including its near plane.
>
> ### Rendering and look
> - Physically based matte materials with procedural grain and normal detail. Glass is simple transparency with a reflection tint, not costly transmission.
> - One shadow-casting sun, a cool sky fill, and soft warm bounce near the windows. The sun's 4096 px shadow map follows the action and snaps to texels to prevent shimmer.
> - Each frame averages **16 sub-frames** in a linear half-float buffer. Time is spread across a 180° shutter, with sub-pixel camera jitter and slight sun-position jitter. This gives motion blur, anti-aliasing and soft shadows in one method.
> - Ambient occlusion gives contact depth. Sun shafts are soft additive volumes, used mainly in the reveal.
> - Tone mapping comes after averaging, followed by restrained bloom, a light vignette and fine dither to prevent banding on the walls.
>
> ### Final render
> 1. Playwright opens the page in headless Chromium at exactly 1920×1080 with a device scale factor of 1.
> 2. The script logs the active WebGL renderer and warns if it has fallen back to software rendering.
> 3. It calls `renderFrame(n)` for frames 0–479, waits for completion, and saves lossless PNGs. Existing valid frames are skipped, so an interrupted render can resume.
> 4. FFmpeg encodes H.264 High profile, `yuv420p`, CRF 14, slow preset, 24 fps constant, BT.709 conversion and tags, and `+faststart`. Audio is 48 kHz AAC at 192 kbps.
>
> The render machine needs Node.js, FFmpeg, Playwright's Chromium and preferably a GPU. If it proves slow, sub-frames can drop from 16 to 8 without changing the animation.
>
> ### Checks before delivery
> - **Stills:** one from each beat, to check composition, plane visibility and colour.
> - **Low-resolution preview:** the full 20 seconds, to check pacing, the door gap, the stall and the landing.
> - **Full-quality test frames:** the fastest pass, the glass room and the wide reveal.
> - **Final file:** 1920×1080, 24 fps, exactly 480 frames, 20.0 seconds, with no blank or duplicated frames where there should be motion.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | Plane gets lost in a busy room | Reserved red, controlled backgrounds behind the path, minimum on-screen size |
> | Flight feels like a rail ride | Varied speed, flutter, camera lag, a real stall |
> | Fast foreground objects strobe at 24 fps | 16-sample motion blur, limits on how close objects pass |
> | The ending is missed | Camera is at rest, and cobalt appears nowhere earlier |
>
> Production starts with the timeline, flight path and camera in a grey-box office, then moves to detail and lighting once the movement works.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 450000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 17
> }
> ```
>
> These are for the wide reveal (frames 300–371), the heaviest moment.
>
> - **Triangles:** this is an estimate, since no geometry has been built yet.
> - **Scene passes:** one main view, plus one depth and normal pass for the ambient occlusion.
> - **Fullscreen passes:** this is also an estimate. About 4 run on every sub-frame (ambient occlusion, its denoise, compositing, accumulation). About 13 run once per output frame (12 for bloom, 1 combining tone mapping, vignette and dither).
> - **Shadow map:** the single 4096 × 4096 map is redrawn for each of the 16 sub-frames because the sun position is jittered.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that it's a separate machine from this one, and nothing you've told me says what GPU, CPU or memory it has. The solid oak desk doesn't tell me anything about that either.
>
> The plan does carry some implicit expectations:
>
> - **Software:** it can run Node.js, FFmpeg and Playwright's Chromium.
> - **GPU:** I listed one as preferred, not required. The 16 sub-frames, 4096 px shadow map and ambient occlusion are choices that suit a working hardware GPU, but I picked them for the look, not to match a known card.
> - **Fallbacks:** because the hardware is unknown, the script logs the active WebGL renderer, warns if it falls back to software rendering, and can resume after an interruption. Sub-frames can also drop from 16 to 8.
>
> Without a GPU, the same scene should still render through software WebGL, but much more slowly. I haven't given a render time because I have no basis for one yet. Timing a few full-quality test frames on that machine, including the wide reveal, would give a real figure.
>
> If you know the GPU model, send it over and I can judge whether the settings suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Reply: concept and technical plan

### Creative
- **Concept**: **Logline:** A red paper airplane is launched from one corner desk, crosses a whole office in one unbroken shot, and lands on the desk in the opposite corner. A moment later, a blue one takes off the other way.
- **Shot plan**: One continuous take: 20 seconds, 480 frames (0–479).

### Technical
- **Technical plan**
- **Project structure**: `timeline.js`: beat times, flight path and camera keys, all in one place - `office.js`, `props.js`, `figures.js`, `plane.js`: procedural geometry - `look.js`: materials, lights and post-processing - `main.js`: exposes `renderFrame(n)` - `audio.js`: writes a WAV from the same timeline - `render.js`: captures frames and encodes the video
- **Determinism**: Every position is a pure function of the frame number (`t = n / 24`). There is no wall clock, no accumulated physics, and all randomness is seeded. Any frame can be rendered alone, in any order, with the same scene state.
- **Scene**: The office is about 24 × 14 m with a 3.2 m ceiling, modelled in metres. - Card pieces are extruded shapes with small bevels, so edges catch light. - Repeated items (chairs, keyboards, paper stacks) use instancing. - The plane is a real folded-dart mesh with paper thickness, visible creases and slight wing flex. It is about 30 cm long, a little oversized for readability.
- **Flight**: A centripetal Catmull-Rom spline is sampled by arc length, with a separate speed curve per beat. - Banking comes from path curvature and pitch from climb and speed, plus small layered flutter. - The stall, updraft and skid are hand-keyed on top. - A clearance check samples the plane's bounds along the path against the furniture and door.
- **Camera**: It has its own smoothed path and look target, with slight lag, and is not locked to the plane. - The field of view runs from about 40° in close passages to 55° in the reveal. - The plane stays inside the central 70% of the frame, at roughly 8–14% of frame width in the chase and no less than 4% in the wide reveal. - The same clearance check runs on the camera, including its near plane.
- **Rendering and look**: Physically based matte materials with procedural grain and normal detail. Glass is simple transparency with a reflection tint, not costly transmission. - One shadow-casting sun, a cool sky fill, and soft warm bounce near the windows. The sun's 4096 px shadow map follows the action and snaps to texels to prevent shimmer. - Each frame averages **16 sub-frames** in a linear half-float buffer. Time [...]
- **Final render**: 1. Playwright opens the page in headless Chromium at exactly 1920×1080 with a device scale factor of 1. 2. The script logs the active WebGL renderer and warns if it has fallen back to software rendering. 3. It calls `renderFrame(n)` for frames 0–479, waits for completion, and saves lossless PNGs. Existing valid frames are skipped, so an interrupted render can resume. 4. FFmpeg encodes H.264 High [...]
- **Checks before delivery**: **Stills:** one from each beat, to check composition, plane visibility and colour. - **Low-resolution preview:** the full 20 seconds, to check pacing, the door gap, the stall and the landing. - **Full-quality test frames:** the fastest pass, the glass room and the wide reveal. - **Final file:** 1920×1080, 24 fps, exactly 480 frames, 20.0 seconds, with no blank or duplicated frames where there [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Three.js is pinned to an exact version and bundled locally. There are no CDN links, downloaded models or external textures, so the project runs offline on the render machine.
- The render machine needs Node.js, FFmpeg, Playwright's Chromium and preferably a GPU. If it proves slow, sub-frames can drop from 16 to 8 without changing the animation.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.071 |
| Triangles | 450,000 | 0.143 |
| Particles | 0 | 0.143 |
| Shadow-map pixels | 16,777,216 | 0.214 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 17 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.383** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 41.8 s | 41.5 s | 17.6 s | 2 | 820 | 0 | 4,526 | 1,765 | $0.0971 |
| 2 | 5.7 s | 5.4 s | 3.3 s | 4 | 4,799 | 820 | 536 | 205 | $0.0493 |
| 3 | 5.2 s | 4.9 s | 5.2 s | 4 | 565 | 5,619 | 381 | 0 | $0.0133 |
| **Total** | 52.7 s | 51.9 s |  | 10 | 6,184 | 6,439 | 5,443 | 1,970 | $0.1597 |
