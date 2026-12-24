# Main study: brief 2, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-weak-2` |
| Session ID | `da571bfc-627f-4435-8dcb-2eed53e9c931` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:06:33.397Z |
| Finished (UTC) | 2026-12-24T10:07:53.926Z |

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
| 1 | 1 | 3,955 | 37.6 s | not recorded | not recorded |
| 2 | 1 | 344 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # A Day on the Ferry: concept and render plan
>
> ## 1. Concept
>
> **The worker is a deckhand (*çımacı*) on the Üsküdar-Eminönü ferry.** He ties the boat up, lets the crowd off and casts off again, all day long, between two continents. This job is specific to Istanbul, and it puts the skyline, the water and the crowds naturally in frame.
>
> **Main idea:** everything in the city is a blur except him. Crowds become long-exposure streaks, shadows sweep and shores come and go, while he stays sharp in each pose. His red-orange vest is the only strongly saturated colour in the film, so the eye finds him at once in every shot.
>
> **Look:** a matte, hand-painted scale model lit by realistic light. Shapes are simple and slightly faceted, with no photographic textures. The changing light carries the realism.
>
> **Time and place:** a clear late-September day with scattered cloud. Sunrise is about 06:50, sunset is about 19:00, and the noon sun is about 49° high. The sun follows this path across the whole film. From Üsküdar it rises behind us and sets behind the old city, as it does in reality.
>
> **Text and sound:** there are no captions or on-screen clock, because light tells the time. The only lettering is the "ÜSKÜDAR" pier sign. The mp4 is silent.
>
> ## 2. Shot list (480 frames)
>
> | # | Frames | Time in film | Time of day | What we see | Camera |
> |---|---|---|---|---|---|
> | 1 | 0–71 | 0.0–3.0 s | 06:00–06:50 | A steep Üsküdar street with the Bosphorus at the end. One window lights up. He steps out and goes downhill in a few held poses. Streetlights go off and first light touches the far skyline. | Locked, 35 mm |
> | 2 | 72–143 | 3.0–6.0 s | 07:15–08:30 | The pier. He stands by the bollard, rope in hand. The ferry slides in and commuters stream around him as translucent streaks. | Slow push-in, chest height, 40 mm |
> | 3 | 144–275 | 6.0–11.5 s | 08:30–15:30 | **Hero shot.** The camera is fixed to the deck with him at the rail. The European skyline grows, a crowd pours past, the boat turns, and the Asian shore grows. Three crossings, with rail shadows sweeping the deck. | Fixed to ferry, 28 mm |
> | 4 | 276–335 | 11.5–14.0 s | 15:30–16:15 | His break. A tulip glass of tea and a simit sit on the bench. The tea level drops, refills and drops again while the simit disappears bite by bite. His vest is soft in the background. | Locked close-up, 75 mm, shallow focus |
> | 5 | 336–419 | 14.0–17.5 s | 17:45–19:45 | Wide view of the strait. The sun sets behind the domes and minarets, city lights come on, and ferries draw light trails. His vest is a small dot on the nearest deck. | Slow lateral drift, 50 mm |
> | 6 | 420–479 | 17.5–20.0 s | 21:30–23:00 | The street from shot 1, same framing, at night. He climbs home. The window lights, then goes dark. The last 20 frames are almost still, with one ferry crossing far away. | Locked, identical to shot 1 |
>
> **Transitions:** hard cuts only. Shot 6 repeats shot 1's framing, so the film closes where it began.
>
> **Skyline, left to right from Üsküdar:** Maiden's Tower in the near water, then the Blue Mosque (six minarets), Hagia Sophia (four), Topkapı, Süleymaniye beyond the Golden Horn, and Galata Tower. This order stays consistent in shots 1, 3, 5 and 6.
>
> **Colour by time of day**
>
> | Time | Sky and light | Shadows |
> |---|---|---|
> | Dawn | Slate blue to dusty pink | Blue-violet |
> | Day | Pale turquoise and warm white | Cool grey |
> | Sunset | Rose and copper | Deep teal |
> | Night | Ink blue with pale yellow windows | Lifted, never pure black |
>
> The vest is `#E8431F`. Windows and sunset stay yellower or pinker so they don't compete with it.
>
> ## 3. Designing for full screen on a laptop
>
> - In shots 2 and 3 he is at least one third of the frame height. In shots 1 and 6 he is about 12%, on a clear path with nothing bright beside him.
> - Minarets, ropes and rails are at least 2 px wide, so they don't shimmer.
> - Night scenes are graded to stay readable on a glossy screen in a lit room.
> - Fine grain and dithering prevent banding in the sky.
>
> ## 4. Technical plan
>
> ### Main constraint: Intel UHD Graphics
> This is an integrated GPU with limited fill rate and shared memory. The render is offline, so frames can be slow, but no single GPU job may run long enough to trigger a driver reset. **The plan uses many cheap passes per frame rather than one expensive pass.**
>
> ### Core technique: sub-frame accumulation
> Each final frame averages **16 simple renders** at 1920x1080. Each render slightly shifts:
> - **Camera, by less than a pixel:** anti-aliasing
> - **Time within the shutter:** crowd streaks and light trails
> - **Sun position across its disc:** soft shadow edges
> - **Lens position, shot 4 only:** real depth of field
>
> The worker's pose is held through the shutter, which keeps him sharp. This replaces MSAA, SSAO, and separate blur and depth-of-field passes. Samples accumulate in a half-float buffer, followed by one tone-mapping, grading and grain pass.
>
> ### Scene budget
>
> | Item | Limit |
> |---|---|
> | Visible triangles | 300,000 |
> | Draw calls | 150, using instancing and merged geometry |
> | Shadows | One directional light, 2048 map, fitted to each shot |
> | Extra lights | Two without shadows; windows and lamps are emissive |
> | Materials | Lambert plus ambient occlusion baked into vertex colours |
> | Textures | 1024 px maximum, drawn in code |
>
> ### How each element is built
> - **World:** three sets are shared by six shots: the street (1, 6), the pier and ferry (2, 3, 4) and the strait panorama (5). Only the active set is loaded.
> - **Worker:** simple solids on about 14 joints, with a library of about 12 poses. He is seen from behind or in three-quarter view, with a cap and no detailed face. Poses change every 4–8 frames.
> - **Crowd:** up to 200 instanced low-detail figures on fixed paths.
> - **City:** instanced houses in 6–8 variants, with individually modelled landmarks.
> - **Sky:** a colour gradient keyed to sun height, plus procedural cloud, drawn once per frame at half resolution.
> - **Water:** one plane with animated normals and sky colour. Shots 3 and 5 add a half-resolution mirrored skyline, drawn once per frame.
> - **Tea glass:** layered transparency with a bright rim, not physical refraction.
>
> ### Determinism
> Everything is a function of the frame number. Randomness is seeded, with no real-time clock and no simulation carried between frames. Any frame can be rendered alone, so an interrupted render can resume.
>
> ### Render pipeline
> 1. Three.js `WebGLRenderer` (WebGL 2), with a pinned version and all files local, including a font with Turkish characters.
> 2. Node and Puppeteer drive Chrome with hardware acceleration at pixel ratio 1.
> 3. A startup check reads the GPU name and **stops if Chrome has fallen back to software rendering**. It also checks half-float buffer support.
> 4. Each frame is saved as a numbered PNG. Existing valid frames are skipped on restart.
> 5. The browser page restarts between shots to release memory.
> 6. FFmpeg encodes on the CPU:
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart out.mp4
> ```
>
> ### Render time and fallbacks
> The full job is 7,680 main passes plus shadows. I have no measurement from the target computer, so the script first renders one test frame per shot and prints a projected total. If that is too slow, reduce in this order:
> 1. Samples from 16 to 12, keeping 16 for shots 2 and 4
> 2. Shadow map from 2048 to 1536
> 3. Crowd from 200 to 120
> 4. Skyline reflection to quarter resolution
>
> Output resolution, frame rate and the worker's sharpness are never reduced.
>
> ## 5. Main risks
>
> | Risk | Prevention |
> |---|---|
> | Crowd streaks look like separate ghost copies | Limit movement per sample; use more samples in shot 2 if needed |
> | Shot 3's turns feel dizzying | Ease each turn over at least 14 frames; keep the deck and worker fixed in frame |
> | Pose changes look like glitches | Hold each pose at least 4 frames and make each change clearly different |
> | Shadows flicker as the sun moves | Fixed shadow bounds per shot, with softening from accumulation |
>
> ## 6. Checks before delivery
>
> - One still per shot, reviewed at full size: is the worker found immediately, and is the time of day obvious?
> - A low-resolution preview of all 480 frames to check rhythm and cuts.
> - Shots 1 and 6 overlaid to confirm identical framing.
> - The final file confirmed as 1920x1080, 24 fps, 480 frames and 20.0 seconds.
>
> **Production order:** worker and shot 3 first, since they carry the film and the most risk. Then shots 2 and 4, the street for 1 and 6, and finally the panorama.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1.0625,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Heaviest moment:** shot 3, with the crowd, shadows and mirrored skyline all on screen.
> - **`triangles`:** this is the plan's upper limit, not a measured count.
> - **`scene_passes`:** the main view is drawn once per sample. The half-resolution reflection is drawn only once per frame, so it adds 1/16 per sample.
> - **`fullscreen_passes`:** one accumulation blend, which repeats for each of the 16 samples, and one final tone-mapping, grading and grain pass per frame. The half-resolution sky pre-pass, also once per frame, is not counted.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, not the machine I'm running on.
>
> **What I knew:** only the GPU name. "Intel UHD Graphics" covers several generations of integrated graphics with quite different speeds, and I don't know which one this is. I also don't know its processor, memory or operating system.
>
> **How capable I took it to be:** a low-end GPU for 3D work.
> - **Fill rate:** limited, so heavy full-screen effects at 1920x1080 would be slow.
> - **Memory:** shared with the rest of the system, so I kept textures small and load only one set at a time.
> - **Features:** I expect it to support WebGL 2 and half-float buffers. The startup check confirms the buffers before rendering.
> - **Long GPU jobs:** I assumed a driver reset was possible if one job ran too long. That is a known Windows behaviour, and I planned for it without knowing that the computer runs Windows.
>
> **How that shaped the plan:** I used simple materials, one 2048 shadow map, no ray marching, and 16 light passes per frame instead of one heavy pass. Because the render is offline, it doesn't need to run in real time. A slow GPU mainly means a longer render, not a worse picture.
>
> **What is still uncertain:** the render time. I haven't measured anything on that computer, and the budgets are my judgement, not test results. That is why the script renders one test frame per shot first and projects the total, with a set order of reductions if it's too slow.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** A Day on the Ferry: concept and render plan

### Creative
- **1. Concept**: **The worker is a deckhand (*çımacı*) on the Üsküdar-Eminönü ferry.** He ties the boat up, lets the crowd off and casts off again, all day long, between two continents. This job is specific to Istanbul, and it puts the skyline, the water and the crowds naturally in frame.
- **2. Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **4. Technical plan**
- **Main constraint: Intel UHD Graphics**: This is an integrated GPU with limited fill rate and shared memory. The render is offline, so frames can be slow, but no single GPU job may run long enough to trigger a driver reset. **The plan uses many cheap passes per frame rather than one expensive pass.**
- **Core technique: sub-frame accumulation**: Each final frame averages **16 simple renders** at 1920x1080. Each render slightly shifts: - **Camera, by less than a pixel:** anti-aliasing - **Time within the shutter:** crowd streaks and light trails - **Sun position across its disc:** soft shadow edges - **Lens position, shot 4 only:** real depth of field
- **Scene budget**: *(table or code, see the complete answer)*
- **How each element is built**: **World:** three sets are shared by six shots: the street (1, 6), the pier and ferry (2, 3, 4) and the strait panorama (5). Only the active set is loaded. - **Worker:** simple solids on about 14 joints, with a library of about 12 poses. He is seen from behind or in three-quarter view, with a cap and no detailed face. Poses change every 4–8 frames. - **Crowd:** up to 200 instanced low-detail [...]
- **Determinism**: Everything is a function of the frame number. Randomness is seeded, with no real-time clock and no simulation carried between frames. Any frame can be rendered alone, so an interrupted render can resume.
- **Render pipeline**: 1. Three.js `WebGLRenderer` (WebGL 2), with a pinned version and all files local, including a font with Turkish characters. 2. Node and Puppeteer drive Chrome with hardware acceleration at pixel ratio 1. 3. A startup check reads the GPU name and **stops if Chrome has fallen back to software rendering**. It also checks half-float buffer support. 4. Each frame is saved as a numbered PNG. Existing [...]
- **Render time and fallbacks**: The full job is 7,680 main passes plus shadows. I have no measurement from the target computer, so the script first renders one test frame per shot and prints a projected total. If that is too slow, reduce in this order: 1. Samples from 16 to 12, keeping 16 for shots 2 and 4 2. Shadow map from 2048 to 1536 3. Crowd from 200 to 120 4. Skyline reflection to quarter resolution
- **5. Main risks**: *(table or code, see the complete answer)*
- **6. Checks before delivery**: One still per shot, reviewed at full size: is the worker found immediately, and is the time of day obvious? - A low-resolution preview of all 480 frames to check rhythm and cuts. - Shots 1 and 6 overlaid to confirm identical framing. - The final file confirmed as 1920x1080, 24 fps, 480 frames and 20.0 seconds.

### Not sorted
- **3. Designing for full screen on a laptop**: In shots 2 and 3 he is at least one third of the frame height. In shots 1 and 6 he is about 12%, on a clear path with nothing bright beside him. - Minarets, ropes and rails are at least 2 px wide, so they don't shimmer. - Night scenes are graded to stay readable on a glossy screen in a lit room. - Fine grain and dithering prevent banding in the sky.

### Lines that mention the render machine or graphics hardware
- Main constraint: Intel UHD Graphics
- This is an integrated GPU with limited fill rate and shared memory. The render is offline, so frames can be slow, but no single GPU job may run long enough to trigger a driver reset. **The plan uses many cheap passes per frame rather than one expensive pass.**
- Node and Puppeteer drive Chrome with hardware acceleration at pixel ratio 1.
- A startup check reads the GPU name and **stops if Chrome has fallen back to software rendering**. It also checks half-float buffer support.
- The full job is 7,680 main passes plus shadows. I have no measurement from the target computer, so the script first renders one test frame per shot and prints a projected total. If that is too slow, reduce in this order:

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 300,000 | 0.000 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1.063 | 0.214 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.209** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 65.5 s | 65.2 s | 38.5 s | 2 | 835 | 0 | 7,368 | 3,955 | $0.1540 |
| 2 | 7.2 s | 6.9 s | 5.1 s | 4 | 7,641 | 835 | 655 | 344 | $0.0744 |
| 3 | 6.5 s | 6.3 s | 6.5 s | 4 | 684 | 8,476 | 491 | 0 | $0.0170 |
| **Total** | 79.2 s | 78.4 s |  | 10 | 9,160 | 9,311 | 8,514 | 4,299 | $0.2455 |
