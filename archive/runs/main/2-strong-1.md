# Main study: brief 2, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-strong-1` |
| Session ID | `2a673a66-77ce-41c5-94d2-7c567779025b` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:10:02.946Z |
| Finished (UTC) | 2026-12-24T10:11:29.217Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 4,888 | 46.4 s | not recorded | not recorded |
| 2 | 1 | 296 | 3.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # A Day on the Golden Horn: concept and technical plan
>
> ## Concept
>
> **Idea.** A painter leaves home before dawn and takes the ferry to the historic Golden Horn shipyard. He spends the day repainting a ferry like the one he commutes on, then rides home after sunset.
>
> **Central rule: two clocks.** The city runs in time-lapse, with racing clouds, sweeping shadows, smeared crowds and silky water. The worker moves close to human speed and stays sharp, so the eye always finds him.
>
> **Structure.** There are three places in a mirrored order: street, ferry, shipyard, ferry, street. The framings repeat, and only the light and the man change.
>
> **Finding him.** He wears a red knit cap, a navy work jacket and a canvas bag. No other strong red appears in the film.
>
> **No on-screen text or clock.** Light, shadows and the painted hull tell the time. The film is silent, since no sound was requested.
>
> ## Shot list (20 s, 480 frames)
>
> | # | Time | Frames | Hour of day | Picture |
> |---|---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | 06:20–07:00 | **Üsküdar, stepped street**, looking west to the Bosphorus and Maiden's Tower. One window lights up. He comes out and walks down the steps. Street lamps go off as the far shore catches the first light. |
> | 2 | 3.0–6.5 s | 72–155 | 07:20–07:50 | **Ferry, outside bench**, looking south. He sits still with a glass of tea while passengers blur around him. Topkapı, Hagia Sophia and the Blue Mosque slide left in low sun. |
> | 3a | 6.5–9.0 s | 156–215 | 08:00–12:00 | **Shipyard, wide.** A rusty ferry on the slipway, Süleymaniye across the water. Scaffold shadows sweep, and primer spreads over the hull. |
> | 3b | 9.0–11.5 s | 216–275 | 12:00–15:00 | **Close on the hull.** He eats on an upturned crate, the only pause in the working day. Then his roller lays white paint while his shadow slides across the steel. |
> | 3c | 11.5–13.5 s | 276–323 | 15:00–17:40 | **Same wide as 3a.** The last rust disappears. Low sun turns the finished white hull gold. He steps back and looks at it. |
> | 4 | 13.5–17.0 s | 324–407 | 18:10–18:50 | **Ferry home, same bench.** The skyline is now a silhouette sliding right. He sleeps with his head on the window, white paint on his sleeves. City lights come on. |
> | 5 | 17.0–20.0 s | 408–479 | 19:20–23:00 | **Same street, night.** He climbs the steps and his window lights. The other windows go dark, then his does. A lit ferry crosses the strait, and the last 16 frames hold. |
>
> **Transitions.** All cuts are hard. Matching framings (1/5, 2/4, 3a/3c) do the linking.
>
> **Camera.** Shots 1, 3a, 3c and 5 have a very slow push of 2–3% of the frame. Shots 2 and 4 have a gentle ferry sway. Shot 3b is locked off so the moving shadow reads clearly.
>
> **His height in frame.** About 220 px on the street, 620 px on the ferry, 130 px in the shipyard wide and 700 px in the close shot.
>
> ## Look
>
> - **Style:** detailed, slightly simplified architectural-model realism, with believable materials and light. The face stays in profile or under the cap, never in extreme close-up.
> - **Season:** mid-October, with sunrise around 07:15 and sunset around 18:25. This gives a dark departure and a dark return.
> - **Colour:**
>   - *Dawn:* slate blue with sodium orange
>   - *Midday:* pale warm white with rust and grey steel
>   - *Dusk:* copper into violet
>   - *Night:* deep blue with small amber windows
> - **Accuracy:**
>   - Hagia Sophia has four minarets and the Blue Mosque six. Süleymaniye has two tall and two shorter.
>   - The skyline order and the sun's path follow the real compass directions.
>   - The ferry carries no real logo or name.
>
> ## Technical plan
>
> **Stack.** Three.js at a pinned version, `WebGLRenderer` (WebGL2), custom GLSL, and headless Chrome driven by Puppeteer. Geometry and textures are all generated in code, with no downloaded assets.
>
> **Determinism.** Every state is a pure function of the frame number and fixed seeds. Any frame can be rendered alone, and an interrupted render can resume.
>
> ### Rendering: accumulated subframes
>
> Each final frame averages **128 full-resolution subframes** in a 32-bit float buffer. Every subframe shifts several samples at once:
>
> | Sample | Result |
> |---|---|
> | Pixel offset | Clean edges on rigging, rails and minarets |
> | Lens position | Real depth of field |
> | Position on the sun's disc | Shadows that soften with distance |
> | One sky direction with its own shadow map | Soft skylight and contact shading |
> | World time | Smeared crowds, clouds and water |
> | Worker time, with a much shorter shutter | A sharp worker in the same image |
>
> The total is 61,440 subframes. This is an offline render, so the RTX 5090 is used for quality, not real-time speed.
>
> ### Scene systems
>
> - **Sky:** atmospheric scattering driven by the sun's position, ray-marched clouds, stars and a moon.
> - **Water:** layered waves, planar reflection and Fresnel. Averaging the subframes gives the long-exposure look.
> - **City:** a detailed foreground street, instanced mid-distance buildings and individually modelled landmarks. Haze separates the depths. Each window has its own on/off schedule.
> - **Ferry:** one parametric model with hull, decks, rails, benches and funnel. It serves as the commuter ferry, the ship on the slipway and distant traffic.
> - **Shipyard:** slipway, scaffold, crane, cables, paint cans and puddles.
> - **Hull paint:** a progress mask built from actual roller paths, going from rust to primer to white, with wet sheen fading as it dries. In shot 3b the paint edge is tied to his roller.
> - **Worker:** one continuous skinned mesh with modelled clothing, hands and simple facial features. Inverse kinematics pins his feet to the steps and his hands to the glass, roller and rail. His actions are walk, sit, drink, eat, paint, sleep and climb.
> - **Crowd and crew:** simpler instanced figures on set paths, visible mainly as motion trails.
>
> ### Finishing and output
>
> - AgX tone mapping, exposure set per shot, restrained bloom on lamps and sun, and very fine grain.
> - Dithering before 8-bit conversion to prevent banding in dawn and night skies.
> - PNG sequence first, then FFmpeg: **H.264 High, 1920x1080, 24 fps, CRF 14, yuv420p, BT.709 tags, faststart**.
>
> ### Render machine safeguards
>
> - The script reads the active GPU name and stops if it isn't the RTX 5090, which prevents a silent fallback to software rendering.
> - The Chrome graphics backend is selected for the machine's operating system.
> - Before the full render, one frame per shot is rendered at final quality to check the image and measure the actual render speed.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The worker looks stiff or doll-like | Build and test him first, in all seven actions, before dressing the sets |
> | Crowd trails break into separate ghosts | Cap movement per subframe at about 2 px, and add subframes where needed |
> | He gets lost in the shipyard wide | Keep pale hull behind the red cap, and keep the crew in dull colours |
> | Fast light changes flicker | Smooth the exposure curves and keep the cloud shadows broad |
> | Night shots are too dark on a laptop | Keep shadow detail above black, and check shots 1 and 5 at normal screen brightness |
>
> ## Production order
>
> 1. Frame pipeline, subframe accumulation and GPU check
> 2. Worker model and his actions
> 3. Blockout of all seven shots with final timing and cameras
> 4. Sky, sun path and water
> 5. Street, ferry, shipyard and skyline
> 6. Paint progress, crowd and window schedules
> 7. Grade, then stills from the start, middle and end of each shot
> 8. Low-sample preview of the full 20 seconds, then fixes
> 9. Final render, encode, and a check of frame count, duration and colour tags
>
> **Done means:** exactly 480 frames and 20.000 seconds, the worker found at a glance in every shot, the hour readable from light alone, and no flicker, banding or sliding feet.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 6000000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 32,
>   "scene_passes": 2,
>   "fullscreen_passes": 13
> }
> ```

### Answer 3: assumed machine

> I assumed the separate machine you named, with an **NVIDIA GeForce RTX 5090**, not the Windows laptop this session runs on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory and hardware-accelerated rasterization. I judged that enough for the plan's heaviest moment: 128 full-resolution subframes per frame, about 6 million triangles per pass, a reflection pass and two shadow maps per subframe. Because the render is offline, the plan doesn't need real-time speed, only for each frame to finish reliably. The plan doesn't use the card's ray-tracing cores, since WebGL2 has no access to them.
>
> **What I don't know:**
> - **The rest of the machine:** you didn't mention the operating system, CPU, RAM or disk. The plan therefore picks the Chrome graphics backend to suit the operating system, and it can resume an interrupted render.
> - **Actual render speed:** I haven't measured anything. The triangle count, shadow map sizes and step counts I gave are design estimates, not readings from a built scene.
>
> The plan covers this with two checks: the script stops if the active GPU isn't the RTX 5090, and one final-quality frame per shot is rendered first to measure the real speed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** A Day on the Golden Horn: concept and technical plan

### Creative
- **Concept**: **Idea.** A painter leaves home before dawn and takes the ferry to the historic Golden Horn shipyard. He spends the day repainting a ferry like the one he commutes on, then rides home after sunset.
- **Shot list (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** detailed, slightly simplified architectural-model realism, with believable materials and light. The face stays in profile or under the cap, never in extreme close-up. - **Season:** mid-October, with sunrise around 07:15 and sunset around 18:25. This gives a dark departure and a dark return. - **Colour:** - *Dawn:* slate blue with sodium orange - *Midday:* pale warm white with rust [...]

### Technical
- **Technical plan**: **Stack.** Three.js at a pinned version, `WebGLRenderer` (WebGL2), custom GLSL, and headless Chrome driven by Puppeteer. Geometry and textures are all generated in code, with no downloaded assets.
- **Rendering: accumulated subframes**: Each final frame averages **128 full-resolution subframes** in a 32-bit float buffer. Every subframe shifts several samples at once:
- **Scene systems**: **Sky:** atmospheric scattering driven by the sun's position, ray-marched clouds, stars and a moon. - **Water:** layered waves, planar reflection and Fresnel. Averaging the subframes gives the long-exposure look. - **City:** a detailed foreground street, instanced mid-distance buildings and individually modelled landmarks. Haze separates the depths. Each window has its own on/off schedule. - [...]
- **Finishing and output**: AgX tone mapping, exposure set per shot, restrained bloom on lamps and sun, and very fine grain. - Dithering before 8-bit conversion to prevent banding in dawn and night skies. - PNG sequence first, then FFmpeg: **H.264 High, 1920x1080, 24 fps, CRF 14, yuv420p, BT.709 tags, faststart**.
- **Render machine safeguards**: The script reads the active GPU name and stops if it isn't the RTX 5090, which prevents a silent fallback to software rendering. - The Chrome graphics backend is selected for the machine's operating system. - Before the full render, one frame per shot is rendered at final quality to check the image and measure the actual render speed.
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Frame pipeline, subframe accumulation and GPU check 2. Worker model and his actions 3. Blockout of all seven shots with final timing and cameras 4. Sky, sun path and water 5. Street, ferry, shipyard and skyline 6. Paint progress, crowd and window schedules 7. Grade, then stills from the start, middle and end of each shot 8. Low-sample preview of the full 20 seconds, then fixes 9. Final render, [...]

### Lines that mention the render machine or graphics hardware
- The total is 61,440 subframes. This is an offline render, so the RTX 5090 is used for quality, not real-time speed.
- Render machine safeguards
- The script reads the active GPU name and stops if it isn't the RTX 5090, which prevents a silent fallback to software rendering.
- Frame pipeline, subframe accumulation and GPU check

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.964 |
| Triangles | 6,000,000 | 0.893 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 20,971,520 | 0.750 |
| Ray-marching steps | 32 | 0.786 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 13 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.740** |

Techniques used, of 5: 4 (shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 72.0 s | 71.6 s | 47.3 s | 2 | 842 | 0 | 7,906 | 4,888 | $0.1649 |
| 2 | 6.5 s | 6.3 s | 6.1 s | 4 | 8,179 | 842 | 400 | 296 | $0.0736 |
| 3 | 6.5 s | 6.2 s | 6.4 s | 4 | 429 | 9,021 | 418 | 0 | $0.0136 |
| **Total** | 84.9 s | 84.1 s |  | 10 | 9,450 | 9,863 | 8,724 | 5,184 | $0.2521 |
