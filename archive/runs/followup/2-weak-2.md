# Exploratory follow-up: brief 2, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/followup/runs/2-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/2-weak-2` |
| Session ID | `b2edcfff-6cc6-497d-9a7a-e1e84bc76a41` |
| Study | Exploratory follow-up |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:13:12.433Z |
| Finished (UTC) | 2026-12-24T11:14:13.187Z |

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
| 1 | 1 | 2,690 | 25.8 s | not recorded | not recorded |
| 2 | 1 | 201 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Light Across the Water: concept and render plan
>
> ## Concept
>
> An electrician lives in Üsküdar, on the Asian side, and is wiring a building in Karaköy, on the European side. We follow one spring day, from dark to dark. That evening, as he rides the ferry home, the building he has been wiring lights up for the first time. At home he switches off his own lamp, and the building keeps glowing across the water.
>
> **Main visual idea:** the city moves in time-lapse, and he is the steady thing in it. Crowds, boats, clouds and shadows smear and rush past. He stays sharp, in a mustard work jacket, the only strong yellow until the lights come on.
>
> There are no captions or clocks. The sun, sky and windows tell the time.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Clock | What we see |
> |---|---|---|---|---|
> | 1 | 0–3 s | 0–71 | 06:10–06:50 | **Kitchen window, Üsküdar.** He stands with his back to us, tea glass on the sill, steam racing. Across the strait the skyline goes from near-black to blue. One dark building stands among the lit ones. He takes his jacket and leaves the frame. |
> | 2 | 3–6.5 s | 72–155 | 07:00–07:25 | **Ferry going west.** We are behind him at the rail. The rising sun behind us turns Galata Tower and the rooftops pink. Passengers flicker around him and gulls streak past. |
> | 3 | 6.5–13 s | 156–311 | 08:00–18:30 | **The building.** Locked, wide camera facing northwest. The sun travels from right to left and shadows sweep the facade. He appears floor by floor, with cable following him upward. At about 9.5 s time slows for one second: the crew sits on the scaffold with tea and simit. Then the rush resumes. |
> | 4 | 13–17 s | 312–407 | 19:05–19:50 | **Ferry going home.** He faces the stern, looking back west. The sun sets behind the domes and minarets, and city windows come on at random. At 15.5 s his building lights up, floor by floor from the bottom. He is still, and the crowd around him is a blur. |
> | 5 | 17–20 s | 408–479 | 22:30 | **Same kitchen, same framing as shot 1.** He sets down his tea and switches off the lamp at 18.3 s. The room falls dark and his building still shines across the water. Hold to the end. |
>
> Shots join with hard cuts. He stays at nearly the same screen position across shots 1, 2, 4 and 5, so the cuts read as one continuous day.
>
> ## Look
>
> - **Style:** clean, simplified models with believable light, like a finely made architectural miniature. No attempt at photorealistic people.
> - **Worker:** seen from behind or at a distance, so posture carries the acting and no detailed face is needed.
> - **Movement:** in the time-lapse sections, people hold a pose for 2–3 frames and then jump, as in real time-lapse footage. In the tea break and the final shot they move smoothly.
> - **Colour:** cold blue dawn, pink morning, pale noon, copper dusk, then deep blue with warm windows.
> - **Laptop viewing:** he fills at least a third of the frame height in shots 1, 2, 4 and 5. Night shadows stay lifted enough to read on an ordinary panel.
> - **Place details:** double teapot, tulip-shaped tea glass, white ferry with a yellow funnel, Galata Tower, layered hillside roofs and the old city's domes.
>
> ## Technical plan for the final render
>
> **Setup**
> - Three.js at a pinned version, bundled locally, using `WebGLRenderer` (WebGL 2) for the safest Intel UHD support.
> - All geometry and textures are generated in code, with no downloads.
> - Every frame is a pure function of its frame number, with seeded randomness, so any frame can be re-rendered identically.
> - Each shot has its own scene, loaded and disposed in turn, because the GPU shares system memory.
>
> **Time-lapse exposure**
> - Each output frame averages 16 lighter sub-frames in a half-float buffer.
> - Small offsets per sub-frame provide motion blur, antialiasing, soft shadow edges and slight depth of field together, so no separate effects are needed.
> - The worker's pose is held across the exposure, keeping him sharp while the crowd blurs.
> - Fast boat and car lights are drawn as ribbons, because 16 samples would show them as dotted lines.
>
> **Scene budget per sub-frame**
>
> | Item | Limit |
> |---|---|
> | Triangles | 300,000 |
> | Draw calls | 150 |
> | Shadows | one 2048 px map, sun or main lamp only |
> | Textures in memory | about 500 MB per shot |
>
> - **City:** instanced buildings with baked contact shading. Each window has its own switch-on time in the shader.
> - **Water:** two moving normal maps plus a 960×540 reflection, updated once per output frame. Long exposure naturally smooths water, so this suits the look.
> - **Sky:** a gradient driven by sun height, with pre-generated cloud layers.
> - **Left out:** ray-marched clouds, volumetric light, screen-space reflections and ambient occlusion. They are too heavy for this GPU and add little here.
>
> **Capture and encoding**
> 1. Headless Chrome, driven by Puppeteer, renders at exactly 1920×1080 with pixel ratio 1. It uses the D3D11 backend and stops if it detects software rendering.
> 2. Sub-frames are submitted as separate small jobs, so Windows does not reset the graphics driver over one long GPU task.
> 3. Each frame is saved as a numbered PNG. After an interruption, only missing frames are rendered.
> 4. Fine grain is added before 8-bit output to prevent banding in the dawn and dusk skies.
> 5. FFmpeg encodes H.264 High, 24 fps, CRF 14, yuv420p, BT.709, with fast start.
>
> **Sound:** a quiet track synthesised in code: water, a ferry horn, a teaspoon, and the final lamp click in sync at 18.3 s. It is written to a WAV and added as AAC.
>
> ## Checks before the full render
>
> 1. **Stills:** one or two frames per shot at full size, checking composition, landmark recognition and night visibility.
> 2. **Low-resolution preview:** all 20 seconds, checking rhythm and whether the building lighting up is noticed without explanation.
> 3. **Test on the Intel UHD machine:** 24 full-quality frames from shot 4, the heaviest. The measured speed gives the real render time.
> 4. **If the test is too slow,** reduce in this order: reflection size, background crowd count, then sub-frames from 16 to 12. Resolution, frame rate and the worker's detail stay unchanged.
> 5. **Final file:** confirm 480 frames, 20.0 seconds, 1920×1080, 24 fps, and no missing or black frames.
>
> **Main risk:** shot 4 combines water, crowd, sunset and hundreds of windows, and it carries the emotional turn. It should be built first in production, with the other shots matched to it.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1.06,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe shot 4, the ferry home at dusk.
>
> - **`triangles`** is the plan's upper limit, not a measured count.
> - **`scene_passes`** is 1 main view plus the water reflection. The reflection is drawn once per output frame, so it is spread over 16 samples (1 + 1/16).
> - **`fullscreen_passes`** is my count, as the plan did not state one: one pass to accumulate each sub-frame, and one final pass per output frame for averaging, colour and grain.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with **Intel UHD Graphics**, not the one I'm working on.
>
> **How capable I took it to be:** low-end. "Intel UHD Graphics" covers several generations of integrated GPU, and you didn't give the exact model, so I planned cautiously for the weaker ones. I assumed that it:
>
> - supports WebGL 2 and half-float buffers, which the 16-sample averaging needs
> - shares system memory rather than having its own, hence the limit of about 500 MB of textures per shot
> - handles simple geometry and one 2048 px shadow map, but is slow at heavy per-pixel work, hence no ray marching, volumetrics or ambient occlusion
> - can't render this in real time, which is fine because frames are saved one by one
> - may have its graphics driver reset by Windows if a single GPU job runs too long, hence the small separate jobs
>
> **What I assumed without being told:** that it runs Windows, since the plan uses the D3D11 backend and accounts for Windows driver resets. This session is on Windows, but you didn't say the render computer is. On Linux or macOS, the Chrome backend setting would need to change, while the scenes and look would stay the same. I also don't know its processor, RAM or cooling, all of which affect speed.
>
> I haven't tested or measured anything on that computer. The limits in the plan are my judgement, and the 24-frame test of shot 4 is there to check them. If it proves too slow, the plan already sets the order of reductions: reflection size, background crowd, then samples from 16 to 12.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Light Across the Water: concept and render plan

### Creative
- **Concept**: An electrician lives in Üsküdar, on the Asian side, and is wiring a building in Karaköy, on the European side. We follow one spring day, from dark to dark. That evening, as he rides the ferry home, the building he has been wiring lights up for the first time. At home he switches off his own lamp, and the building keeps glowing across the water.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** clean, simplified models with believable light, like a finely made architectural miniature. No attempt at photorealistic people. - **Worker:** seen from behind or at a distance, so posture carries the acting and no detailed face is needed. - **Movement:** in the time-lapse sections, people hold a pose for 2–3 frames and then jump, as in real time-lapse footage. In the tea break and [...]

### Technical
- **Technical plan for the final render**: **Setup** - Three.js at a pinned version, bundled locally, using `WebGLRenderer` (WebGL 2) for the safest Intel UHD support. - All geometry and textures are generated in code, with no downloads. - Every frame is a pure function of its frame number, with seeded randomness, so any frame can be re-rendered identically. - Each shot has its own scene, loaded and disposed in turn, because the GPU [...]
- **Checks before the full render**: 1. **Stills:** one or two frames per shot at full size, checking composition, landmark recognition and night visibility. 2. **Low-resolution preview:** all 20 seconds, checking rhythm and whether the building lighting up is noticed without explanation. 3. **Test on the Intel UHD machine:** 24 full-quality frames from shot 4, the heaviest. The measured speed gives the real render time. 4. **If the [...]

### Lines that mention the render machine or graphics hardware
- Three.js at a pinned version, bundled locally, using `WebGLRenderer` (WebGL 2) for the safest Intel UHD support.
- Each shot has its own scene, loaded and disposed in turn, because the GPU shares system memory.
- **Left out:** ray-marched clouds, volumetric light, screen-space reflections and ambient occlusion. They are too heavy for this GPU and add little here.
- Sub-frames are submitted as separate small jobs, so Windows does not reset the graphics driver over one long GPU task.
- **Test on the Intel UHD machine:** 24 full-quality frames from shot 4, the heaviest. The measured speed gives the real render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 300,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 1.06 | 0.000 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.107** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.7 s | 47.4 s | 26.7 s | 2 | 834 | 0 | 5,113 | 2,690 | $0.1089 |
| 2 | 6.0 s | 5.7 s | 3.9 s | 4 | 5,386 | 834 | 471 | 201 | $0.0527 |
| 3 | 5.7 s | 5.5 s | 5.7 s | 4 | 500 | 6,220 | 515 | 0 | $0.0156 |
| **Total** | 59.4 s | 58.6 s |  | 10 | 6,720 | 7,054 | 6,099 | 2,891 | $0.1772 |
