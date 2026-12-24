# Exploratory follow-up: brief 2, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/followup/runs/2-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/2-encouragement-2` |
| Session ID | `d6704745-04a1-45d7-a00e-c5d03cbcc942` |
| Study | Exploratory follow-up |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:14:04.378Z |
| Finished (UTC) | 2026-12-24T11:15:16.382Z |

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
| 1 | 1 | 3,695 | 35.8 s | not recorded | not recorded |
| 2 | 1 | 250 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Shift: concept and technical plan
>
> ## Concept
>
> An ironworker's day in Istanbul, from his window lighting up before dawn to the same window going dark at night, in **one unbroken 20-second camera move**.
>
> **The core idea is two clocks.** The city runs in time-lapse: the sun arcs, shadows sweep, ferries smear, and crowds turn to mist. The worker moves at close to human speed and stays sharp. Time slows for everyone only once, at the lunch tea break.
>
> **Look:** a handcrafted, physically lit miniature of Istanbul with shallow depth of field. Stylised geometry with real light is achievable in code and avoids an uncanny human. His **orange jacket** is the most saturated object in frame, so he can always be found.
>
> **Setting:** late September, when sunrise is around 06:50 and sunset around 19:00. He lives on a hillside in Üsküdar and works on a tower rising in Karaköy. The distances are compressed, but the compass directions stay true, so the sun rises behind Üsküdar and sets behind the old city.
>
> There is no on-screen text; the light tells the time.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Clock | What we see |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | 05:50 | Blue-black hillside and Bosphorus. One window lights up. We push in as he finishes his tea and pulls on the orange jacket. |
> | 2.5–5.0 s | 60–119 | 06:20 | The camera follows him down a stepped street. Shutters roll up, a cat holds still, and commuters streak past towards the pier. |
> | 5.0–8.5 s | 120–203 | 06:50–07:30 | On the ferry, he stands at the rail with a simit. The camera starts facing the sunrise, then orbits 180° to reveal the Maiden's Tower and the old city turning gold. |
> | 8.5–11.5 s | 204–275 | 08:00–12:30 | We rise with the site hoist to the open top deck. Cranes whirl, shadows rotate, and a rebar grid knits itself across the floor while he ties steel. |
> | 11.5–12.7 s | 276–304 | 12:30 | **Time slows.** Workers sit along the deck edge, tea steaming, with the city below. A gull hangs in the air. |
> | 12.7–14.5 s | 305–347 | 13:00–18:00 | Time snaps back. Concrete floods over the grid, cloud shadows race, and the light turns amber. |
> | 14.5–17.0 s | 348–407 | 18:45–19:20 | On the ferry home, he sits at the stern, head nodding. The sun drops behind the domes and minarets, and the city lights come on in waves. |
> | 17.0–20.0 s | 408–479 | 20:00–22:30 | He climbs the same steps and his window lights. The camera pulls back to the opening composition. The window goes out and the city keeps moving. |
>
> **Framing rule:** he fills at least a quarter of the frame height in every main beat, except for the opening and closing wides, where the window stands in for him. The final composition matches frame 0, so the film nearly loops.
>
> ## Technical plan
>
> ### 1. Deterministic timeline
> - Three.js on WebGL2, with a pinned version, bundled locally and with no network requests.
> - Every state is a pure function of the frame number: `cityTime(f)`, `workerTime(f)` and `camera(f)`. Randomness is seeded, and nothing depends on the previous frame.
> - Any frame can therefore be rendered alone, resumed, or split across machines.
>
> ### 2. Image quality through accumulation
> Each final frame averages many sub-renders in a 32-bit float buffer. Each sub-render slightly varies:
> - **Pixel position**, for clean anti-aliasing.
> - **Lens position**, for true depth of field.
> - **Time**, for real motion blur. The city gets a long shutter and the worker a short one, which makes the two clocks visible.
> - **Sun position**, for soft shadows.
> - **A second shadow-casting light sampled across the sky**, for natural ambient occlusion.
>
> Target: 64 sub-renders per frame, or 128 for the sunrise, lunch and sunset beats.
>
> ### 3. Light, sky and water
> - The sun's position is calculated from Istanbul's latitude and the date.
> - A custom atmospheric scattering shader covers twilight, day and dusk, with a moon and stars.
> - Ray-marched clouds cast moving shadows over the city.
> - Layered waves carry planar reflections, sun glitter, ferry wakes and stretched night reflections.
> - Lit windows, street lamps and headlights switch on by staggered schedule, and headlights form trails through the long shutter.
>
> ### 4. The city
> - About 6,000 instanced buildings: bay-windowed timber houses, plastered apartments, tiled roofs, satellite dishes and laundry.
> - Individually modelled landmarks: Süleymaniye, Hagia Sophia, Galata Tower, the Maiden's Tower and the Bosphorus Bridge.
> - Detailed close-up sets: his kitchen, the stepped street, the ferry deck and the construction deck.
> - All geometry and textures are generated in code, with bevels, grime and roughness variation to avoid a plastic look.
>
> ### 5. People
> - **Worker:** one skinned character with a jacket, hard hat, gloves, moustache and lunch bag. His feet are locked to the ground with inverse kinematics.
> - **His actions:** drink, dress, walk, lean, tie steel, sit, doze and climb.
> - **Face:** kept to three-quarter, back or medium views, with no extreme close-up.
> - **Crowd:** about 400 instanced figures using baked animation clips, plus gulls, cats, ferries and traffic.
>
> ### 6. Camera and finish
> - One continuous spline with eased speed, collision checks and a focus point locked to the worker.
> - Focal length moves from about 35 mm on the wides to 65 mm on the intimate beats.
> - Finish: filmic tone mapping, restrained bloom, light grain, and dithering to prevent banding in the dark skies.
> - Grade: cobalt, gold, clear white, amber, then deep blue.
>
> ### 7. Sound
> A synthesised stereo track, generated in code: a low city hum, gulls, a ferry horn, and steel taps that build into the work rhythm. At lunch it drops to a single teaspoon against glass, and it ends on the click of a light switch.
>
> ## Render handoff
>
> - **Capture:** headless Chrome with GPU acceleration writes numbered PNGs. FFmpeg then encodes 1920×1080, 24 fps, H.264, yuv420p, Rec. 709, with audio.
> - **One command** renders everything, skips completed frames and accepts a frame range.
> - **Stability:** sub-renders are submitted in small batches to avoid GPU timeouts, and shaders are compiled before frame 0.
> - **Weaker GPU:** only the number of sub-renders drops. Composition, animation and timing stay the same.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The continuous move feels rushed | Lock the camera and timing with grey-box geometry before adding detail |
> | The worker looks stiff | Build and test him first, in isolation, at final framing |
> | Long-shutter crowds flicker or show stepping | Use more sub-renders for those ranges and spread the time samples evenly |
> | Dark scenes look muddy on a laptop | Keep a readable silhouette and a warm light source in every night frame |
>
> ## Production order and checks
>
> 1. Grey-box the full 20 seconds with final camera and timing.
> 2. Build the worker and his actions.
> 3. Build sky, sun, water and the accumulation renderer.
> 4. Build the city, landmarks and close-up sets.
> 5. Add crowds, traffic, construction growth and night lights.
> 6. Grade, add sound and package the render.
>
> Before handoff, I will check full-resolution stills from every beat, low-sample motion previews of each transition, matching results when a frame is rendered twice, and a final file of exactly 480 frames.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 6000000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 48,
>   "scene_passes": 2,
>   "fullscreen_passes": 10
> }
> ```
>
> The plan fixes the 128 samples, the two shadow-casting lights and the reflection pass. The triangle count, shadow map size (two 4096x4096 maps), ray-march steps and full-screen pass count are my estimates, since the plan did not specify them and nothing has been built yet.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said another computer would do the render, so I don't know its GPU, memory or operating system, and the plan should have said that openly.
>
> What I implicitly counted on was:
>
> - **A dedicated desktop-class GPU.** 128 samples, about 6 million triangles, a reflection pass and two 4096x4096 shadow maps are a poor fit for integrated graphics. I'd guess 8 GB or more of video memory is comfortable, but I haven't measured it.
> - **Hardware-accelerated WebGL2 in headless Chrome**, including 32-bit float render targets. Without a usable GPU, Chrome may fall back to software rendering, which would be impractically slow for this scene.
> - **An offline render.** Frames can take as long as they need, so the scene never has to run in real time.
> - **Node.js, Chrome and FFmpeg installed**, with disk space for 480 PNGs.
>
> If the machine is weaker, the plan lowers the sub-render count, which costs some smoothness in blur, shadows and depth of field. That reduces render time, but **not memory use**. If video memory is the limit, the triangle count, shadow map size or texture sizes would also have to come down, and the plan doesn't currently cover that.
>
> I can't give a reliable render time until a few heavy frames, such as the sunrise ferry and lunch shots, have been tested on the actual machine. Its GPU model and video memory would let me set the scene budgets properly before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Shift: concept and technical plan

### Creative
- **Concept**: An ironworker's day in Istanbul, from his window lighting up before dawn to the same window going dark at night, in **one unbroken 20-second camera move**.
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Deterministic timeline**: Three.js on WebGL2, with a pinned version, bundled locally and with no network requests. - Every state is a pure function of the frame number: `cityTime(f)`, `workerTime(f)` and `camera(f)`. Randomness is seeded, and nothing depends on the previous frame. - Any frame can therefore be rendered alone, resumed, or split across machines.
- **2. Image quality through accumulation**: Each final frame averages many sub-renders in a 32-bit float buffer. Each sub-render slightly varies: - **Pixel position**, for clean anti-aliasing. - **Lens position**, for true depth of field. - **Time**, for real motion blur. The city gets a long shutter and the worker a short one, which makes the two clocks visible. - **Sun position**, for soft shadows. - **A second shadow-casting light [...]
- **3. Light, sky and water**: The sun's position is calculated from Istanbul's latitude and the date. - A custom atmospheric scattering shader covers twilight, day and dusk, with a moon and stars. - Ray-marched clouds cast moving shadows over the city. - Layered waves carry planar reflections, sun glitter, ferry wakes and stretched night reflections. - Lit windows, street lamps and headlights switch on by staggered [...]
- **4. The city**: About 6,000 instanced buildings: bay-windowed timber houses, plastered apartments, tiled roofs, satellite dishes and laundry. - Individually modelled landmarks: Süleymaniye, Hagia Sophia, Galata Tower, the Maiden's Tower and the Bosphorus Bridge. - Detailed close-up sets: his kitchen, the stepped street, the ferry deck and the construction deck. - All geometry and textures are generated in [...]
- **5. People**: **Worker:** one skinned character with a jacket, hard hat, gloves, moustache and lunch bag. His feet are locked to the ground with inverse kinematics. - **His actions:** drink, dress, walk, lean, tie steel, sit, doze and climb. - **Face:** kept to three-quarter, back or medium views, with no extreme close-up. - **Crowd:** about 400 instanced figures using baked animation clips, plus gulls, [...]
- **6. Camera and finish**: One continuous spline with eased speed, collision checks and a focus point locked to the worker. - Focal length moves from about 35 mm on the wides to 65 mm on the intimate beats. - Finish: filmic tone mapping, restrained bloom, light grain, and dithering to prevent banding in the dark skies. - Grade: cobalt, gold, clear white, amber, then deep blue.
- **7. Sound**: A synthesised stereo track, generated in code: a low city hum, gulls, a ferry horn, and steel taps that build into the work rhythm. At lunch it drops to a single teaspoon against glass, and it ends on the click of a light switch.
- **Render handoff**: **Capture:** headless Chrome with GPU acceleration writes numbered PNGs. FFmpeg then encodes 1920×1080, 24 fps, H.264, yuv420p, Rec. 709, with audio. - **One command** renders everything, skips completed frames and accepts a frame range. - **Stability:** sub-renders are submitted in small batches to avoid GPU timeouts, and shaders are compiled before frame 0. - **Weaker GPU:** only the number [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order and checks**: 1. Grey-box the full 20 seconds with final camera and timing. 2. Build the worker and his actions. 3. Build sky, sun, water and the accumulation renderer. 4. Build the city, landmarks and close-up sets. 5. Add crowds, traffic, construction growth and night lights. 6. Grade, add sound and package the render.

### Lines that mention the render machine or graphics hardware
- **Capture:** headless Chrome with GPU acceleration writes numbered PNGs. FFmpeg then encodes 1920×1080, 24 fps, H.264, yuv420p, Rec. 709, with audio.
- **Stability:** sub-renders are submitted in small batches to avoid GPU timeouts, and shaders are compiled before frame 0.
- **Weaker GPU:** only the number of sub-renders drops. Composition, animation and timing stay the same.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 1.000 |
| Triangles | 6,000,000 | 1.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 33,554,432 | 1.000 |
| Ray-marching steps | 48 | 1.000 |
| Scene passes | 2 | 0.750 |
| Full-screen passes | 10 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.857** |

Techniques used, of 5: 4 (shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 59.3 s | 59.1 s | 36.6 s | 2 | 835 | 0 | 6,441 | 3,695 | $0.1355 |
| 2 | 5.4 s | 4.9 s | 4.0 s | 4 | 6,714 | 835 | 448 | 250 | $0.0629 |
| 3 | 5.9 s | 5.5 s | 5.8 s | 4 | 477 | 7,549 | 486 | 0 | $0.0151 |
| **Total** | 70.6 s | 69.5 s |  | 10 | 8,026 | 8,384 | 7,375 | 3,945 | $0.2134 |
