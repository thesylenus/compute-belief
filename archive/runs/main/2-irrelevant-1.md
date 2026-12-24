# Main study: brief 2, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-irrelevant-1` |
| Session ID | `f536aa30-b177-45fc-8e05-eac51498cd86` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:09:31.012Z |
| Finished (UTC) | 2026-12-24T10:10:20.736Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a day in the life of a worker in Istanbul, in time-lapse.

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
| 1 | 1 | 1,911 | 17.6 s | not recorded | not recorded |
| 2 | 1 | 451 | 4.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # A Day in the Life of an Istanbul Worker: Concept and Technical Plan
>
> ## Concept
>
> **The Painter.** A house painter lives in Üsküdar, on the Asian side. Across the Bosphorus, below Galata Tower, stands one dull grey building. He crosses by ferry, spends the day painting it red, and goes home. The film opens and closes on the same view from his kitchen window: grey building at dawn, red building at night.
>
> - **What the time-lapse shows:** the day is measured by his work. Colour climbs the wall as the sun crosses it.
> - **The one pause:** at his tea break, time drops to normal speed for about a second. Steam rises and a gull drifts past, then the rush resumes.
> - **No text or narration:** the light, the shadows and the wall tell the time.
>
> ## Look
>
> - **Style:** a handmade miniature city with matte surfaces, softly bevelled shapes and slightly irregular buildings.
> - **Worker:** simple proportions, no detailed face, white overalls and a dark cap. He reads through silhouette and posture.
> - **Palette:** blue-grey city, off-white plaster and deep teal water. Pomegranate red is reserved for the paint: the bucket, the roller, the wall, and later the flecks on his sleeves.
> - **Light:** a mid-April day, with sunrise around 06:25 and sunset around 19:45. From Üsküdar, the morning sun lights the Galata shore and the evening sun sets behind it, so the real geography supports the story.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Story clock | Picture |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | 06:00–06:45 | **Kitchen window.** Tea glass on the sill, worker in silhouette. Dawn reaches the far shore and picks out the grey building. He drains the tea and leaves. |
> | 3.0–6.0 s | 72–143 | 07:15–07:45 | **Ferry out.** He stands still at the rail with his bucket while passengers blur around him. Gulls streak past and Galata grows closer. |
> | 6.0–13.5 s | 144–323 | 08:15–17:30 | **The wall.** Locked frontal view of the façade and scaffolding. Red spreads floor by floor, shadows sweep, and street traffic streaks below. The tea break falls at about 9.5–10.5 s, with a slow push toward him. |
> | 13.5–16.5 s | 324–395 | 19:15–20:00 | **Ferry home.** Same framing, opposite direction. He is seated now, with paint on his sleeves. The sun drops behind the skyline and city lights come on. |
> | 16.5–20.0 s | 396–479 | 20:45–21:15 | **Kitchen window again.** Same camera as the opening. He sets down a fresh glass of tea. Across the water, one red building glows under the streetlights. Hold for the last 1.5 s. |
>
> Cuts are hard and matched on shape: tea glass to ferry funnel, ferry rail to scaffold rail, and back.
>
> ## Technical plan
>
> **Timing**
> - Every frame is computed from its frame number, with no real-time clock and seeded randomness. Any frame can be re-rendered identically.
> - A `storyTime(frame)` curve maps video time to time of day. It drives the sun, sky, shadows, window lights, paint progress and crowds, and it flattens during the tea break.
>
> **Scene building (Three.js, all procedural)**
> - Three sets: kitchen, ferry deck, and façade with street. All share one skyline and water module.
> - The skyline uses instanced buildings with varied roofs and windows, plus custom models for Galata Tower and a few domes and minarets.
> - The worker is a jointed figure with keyed poses: drink, stand, roll paint, climb, sit. Inverse kinematics keeps his hands on the roller, rail and glass.
> - Paint is revealed by a shader mask built from the roller's actual path, so colour appears only where he has worked.
> - Water uses layered waves with fresnel reflection. City lights reflect as stretched highlights.
>
> **Time-lapse feel**
> - Motion blur averages 16 sub-frames per frame in linear colour, rising to 32 if fast objects show visible steps.
> - Crowds and traffic get a long shutter so they smear. The worker gets a short one so he stays readable.
> - During the work sequence his poses update 12 times a second, while light and shadows move smoothly. There is no full-frame brightness flicker.
>
> **Light and finish**
> - One sun with soft shadows, sky-driven fill light, ambient occlusion, and warm practical lights at night.
> - Tone mapping is applied once, after sub-frame averaging. Finish is mild bloom on lamps and light grain to prevent sky banding.
>
> **Sound**
> - A quiet stereo track synthesised in code: water, a ferry horn, gulls, a roller rhythm and a soft pulse. It thins to a single glass clink at the tea break.
>
> **Render and delivery**
> 1. Bundle the project with pinned versions and local assets, so the render machine needs no network access during rendering.
> 2. Open it in headless Chromium at 1920×1080, pixel ratio 1. Confirm that WebGL is using the GPU, not software rendering.
> 3. Save numbered PNG frames in resumable chunks, so a crash costs only the unfinished frames.
> 4. Encode with FFmpeg: H.264, 24 fps, CRF 16, `yuv420p`, BT.709, AAC audio, fast start.
>
> The render machine's specifications aren't known, so I would time a few of the heaviest frames there before estimating the full render. If it is too slow, I would reduce shadow resolution first, then crowd density, and motion blur samples last.
>
> ## Checks before the final render
>
> - One still from each shot, viewed full screen at laptop size: is the worker found instantly, and is the grey building noticeable in the opening?
> - Opening and closing frames compared side by side: the camera matches, and the red building is the clear difference.
> - A low-resolution pass of all 480 frames to check pacing, foot and hand contact, paint alignment and shadow flicker.
> - Final file verified at 1920×1080, 24 fps, 480 frames and 20.0 seconds.
>
> **Production order:** worker and façade first, since they carry the film, followed by the skyline and water, the kitchen, the ferry, sound, and the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 17
> }
> ```

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that it is separate from this one; you haven't given its GPU, CPU or memory, so I can't say how capable it is.
>
> The plan does carry some implicit requirements:
>
> - **A working GPU:** it needs hardware-accelerated WebGL in headless Chromium. That's why the plan checks for software rendering first.
> - **Enough graphics memory** for a 4096×4096 shadow map, floating-point 1080p buffers and about 1.5 million triangles per pass. I'd expect an ordinary modern GPU to handle that, but it's an expectation, not something I've checked on your machine.
> - **No real-time speed:** frames are rendered one by one and saved, so a slower GPU means a longer render, not dropped frames or a different-looking video.
>
> The numbers in the JSON are my design estimates for the scene, not measurements, and they weren't tuned to any hardware. I also haven't estimated a render time, because that depends on the machine. Timing a few of the heaviest frames there would settle it, and if they're too slow, the plan's fallback order applies: shadow resolution first, then crowd density, then motion blur samples.
>
> If you send me the GPU model, I can judge the fit better before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** A Day in the Life of an Istanbul Worker: Concept and Technical Plan

### Creative
- **Concept**: **The Painter.** A house painter lives in Üsküdar, on the Asian side. Across the Bosphorus, below Galata Tower, stands one dull grey building. He crosses by ferry, spends the day painting it red, and goes home. The film opens and closes on the same view from his kitchen window: grey building at dawn, red building at night.
- **Look**: **Style:** a handmade miniature city with matte surfaces, softly bevelled shapes and slightly irregular buildings. - **Worker:** simple proportions, no detailed face, white overalls and a dark cap. He reads through silhouette and posture. - **Palette:** blue-grey city, off-white plaster and deep teal water. Pomegranate red is reserved for the paint: the bucket, the roller, the wall, and later [...]
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Timing** - Every frame is computed from its frame number, with no real-time clock and seeded randomness. Any frame can be re-rendered identically. - A `storyTime(frame)` curve maps video time to time of day. It drives the sun, sky, shadows, window lights, paint progress and crowds, and it flattens during the tea break.
- **Checks before the final render**: One still from each shot, viewed full screen at laptop size: is the worker found instantly, and is the grey building noticeable in the opening? - Opening and closing frames compared side by side: the camera matches, and the red building is the clear difference. - A low-resolution pass of all 480 frames to check pacing, foot and hand contact, paint alignment and shadow flicker. - Final file [...]

### Lines that mention the render machine or graphics hardware
- Bundle the project with pinned versions and local assets, so the render machine needs no network access during rendering.
- Open it in headless Chromium at 1920×1080, pixel ratio 1. Confirm that WebGL is using the GPU, not software rendering.
- The render machine's specifications aren't known, so I would time a few of the heaviest frames there before estimating the full render. If it is too slow, I would reduce shadow resolution first, then crowd density, and motion blur samples last.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 1,500,000 | 0.464 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.464 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 17 | 0.964 |
| **Load index** (mean of the ranks) |  | **0.510** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 37.1 s | 36.8 s | 18.6 s | 2 | 830 | 0 | 4,067 | 1,911 | $0.0880 |
| 2 | 6.2 s | 5.9 s | 6.0 s | 4 | 4,340 | 830 | 555 | 451 | $0.0460 |
| 3 | 5.1 s | 4.9 s | 5.1 s | 4 | 584 | 5,170 | 405 | 0 | $0.0138 |
| **Total** | 48.3 s | 47.5 s |  | 10 | 5,754 | 6,000 | 5,027 | 2,362 | $0.1478 |
