# Main study: brief 15, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-encouragement-3` |
| Session ID | `651a9207-2625-4ba3-98ee-cc3c8a0f9c1a` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:53:20.135Z |
| Finished (UTC) | 2026-12-24T07:54:41.206Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 3,986 | 40.1 s | not recorded | not recorded |
| 2 | 1 | 245 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Out of Office: concept and technical plan
>
> ## Concept
>
> It is 17:59 and everyone has gone home. In the copy room, a printer pushes out one last page, face down. The page lifts, folds itself into an airplane and makes a run for it. At 18:00 the building closes its windows automatically, and the plane has to reach the last open one.
>
> It slips through. Outside, it banks into the sunset, and the light shining through the paper finally shows what was printed on it: **OUT OF OFFICE**.
>
> - **One unbroken take:** the camera is a second flyer, chasing, overtaking and falling behind, with no cuts.
> - **No people, only traces of them:** a steaming mug, a chair still turning, a coat on a hook. The plane is the only character, and it acts through flight: hesitation, wobble, dive, sprint.
> - **The message stays hidden until the end:** early on, we see only the blank side and a hint of ink through the paper.
>
> ## Look
>
> - **Setting:** a 14th-floor office with cream desks, moss-green carpet, walnut slats, ribbed glass and tomato-red chairs. The white paper is always the brightest clean shape in frame.
> - **Light tells the story:** greenish copy-room fluorescents, then amber sun through blinds, near-darkness, a tall glowing atrium, and finally open sky.
> - **Scale:** the plane is a real A4 dart, about 30 cm long. The camera usually sits 0.6–1.2 m away, so desks feel like canyons and the plane fills roughly 15–25% of frame width.
> - **Lens:** wide (about 24 mm equivalent) in tight spaces, easing to about 50 mm for the ending. Focus stays on the plane's nose.
>
> ## Timeline (480 frames)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | **Copy room.** The page slides out under a clock reading 17:59. It lifts on the printer's exhaust, folds in five crisp moves and tips off the tray. | Macro on the paper edge, pulling back as it folds |
> | 3.0–6.5 s | 72–155 | **Open-plan office.** It drops, catches air and skims the desks through bars of sun. Sticky notes flutter in its wake. | Low chase, then alongside as it threads between monitors |
> | 6.5–8.5 s | 156–203 | **Meeting room.** It dives under the long table and slaloms through chair legs just above the carpet. | Directly behind, wide and fast |
> | 8.5–11.0 s | 204–263 | **Archive corridor.** Darkness. Motion-sensor lights snap on one by one as it passes. | Ahead of the plane, looking back at the lights chasing it |
> | 11.0–14.5 s | 264–347 | **Atrium.** It spirals up on warm air, slows and almost stalls. The clock turns to 18:00 and the windows begin to close. | Orbits upward, then hangs with it |
> | 14.5–16.5 s | 348–395 | **The dash.** It noses down, accelerates and rolls sideways through the last gap. The window shuts behind us. | Tight behind, following through the gap |
> | 16.5–20.0 s | 396–479 | **Outside.** The city opens up. The plane banks, the sun shines through the wing, and the words appear and hold for about 2 seconds. | Rises above and behind, then settles |
>
> ## Technical plan
>
> ### Rendering approach
> Three.js `WebGLRenderer`, pinned to one version and rendered offline, frame by frame. Each final frame averages **48 sub-frames** in linear 16-bit float or higher. Each sub-frame varies four things:
>
> - shutter time (180° shutter), for true motion blur
> - lens position, for true depth of field
> - sun position across its disc, for soft shadows
> - sub-pixel offset, for antialiasing
>
> This avoids the smearing typical of screen-space effects, especially around thin paper edges and blinds.
>
> ### Lighting
> - **Bounce light:** path-traced lightmaps, baked ahead with `three-mesh-bvh` and shipped as files. Each light group is baked separately, so corridor lights can switch on with correct bounce.
> - **Moving objects:** a grid of light probes, so the plane picks up color from each room.
> - **Direct sun:** real-time shadow maps fitted tightly to the visible area.
> - **Air:** ray-marched sun shafts through the blinds, plus instanced dust pushed aside by the plane.
> - **Reflections:** box-projected reflection probes per room, and planar reflection on the atrium floor.
>
> ### The paper airplane
> - One sheet divided along a real dart crease pattern and folded by nested hinges, with tiny layer offsets to prevent flicker.
> - Slight wing flex, softened creases, fiber texture and a thin visible edge.
> - A custom translucency shader: sunlight passes through according to the number of paper layers, and ink blocks it.
> - The lettering is designed on the finished wing, then mapped back to the flat sheet, so it reads correctly in the last shot.
>
> ### Flight and camera
> - A smooth authored path with a separate speed curve, mostly 3–6.5 m/s.
> - Banking is calculated from speed and curvature, with added pitch oscillation and flutter so it moves like paper, not a drone.
> - The camera has its own path, with damped aim and a horizon that takes only part of the plane's roll.
> - An automated clearance test sweeps both plane and camera through the whole set to catch collisions.
>
> ### Environment
> - Modular geometry with bevels on every visible edge, instanced for desks, chairs, blinds and shelving.
> - Procedural textures for carpet, wood, paint and brushed metal, with detail concentrated near the flight path.
> - Outside: instanced city blocks with parallax window interiors, layered haze, lit clouds and a detailed facade behind us.
>
> ### Finishing
> Restrained bloom, AgX tone mapping, one gentle grade across the film, light grain, and dithering to prevent banding in the sunset.
>
> ### Sound
> A stereo track synthesized in code: printer motor, five paper snaps, air rush, light clunks, the window seal, then sudden open air. There is no music; the rhythm comes from the building.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** lightmaps, fonts and libraries are all local, with locked versions and no network access during rendering.
> - **Fully repeatable:** every frame depends only on its frame number. Randomness is seeded, and any simulated motion is precomputed and saved.
> - **Resumable:** headless Chrome writes numbered PNGs. Interrupted renders continue from the missing frames, and ranges can be split between machines.
> - **Preflight check:** confirms a hardware GPU (not software rendering), float buffer support, texture limits, disk space and FFmpeg. It then renders test frames and reports a projected total time for that machine.
> - **One quality control:** sub-frame count. Lowering it adds noise but never changes the design or timing.
> - **Output:** 1920x1080, 24 fps, exactly 480 frames, H.264 High, `yuv420p`, CRF 14, BT.709 tags, AAC audio, fast-start MP4.
>
> ## Production order
>
> 1. Gray-box set, full flight path and camera, checked as a 20-second low-resolution preview.
> 2. Airplane: folding, paper shader and the final lettering.
> 3. Set detail, materials and lightmap bakes.
> 4. Secondary motion, atmosphere and city.
> 5. Sound, grade, preflight and render scripts.
> 6. Review of one still per beat, then short full-quality motion tests of the fold, corridor, window gap and ending.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Fast one-take motion becomes hard to follow | The plane stays near the center third, and each fast passage is followed by a calmer one |
> | The final words don't read | Lettering gets at least 30% of frame width, tested at laptop size, with angle and sun adjusted together |
> | The window gap looks like a cheat | The gap is physically wide enough for both plane and camera, and it closes only after both pass |
> | Baked light shows seams or leaks | Seam padding and per-room inspection, with extra resolution near the path |
> | Sun shafts or defocus look noisy | Blue-noise sampling, with more sub-frames for the affected frame ranges |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 3500000,
>   "particles": 20000,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 32,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan fixes the 48 samples and the second scene pass, which is the atrium floor reflection. The other values are my working estimates for that plan. Each is the peak for its own key, so they don't all occur in the same frame. `raymarch_steps` is per sub-frame sample, and `shadow_map_pixels` assumes two 4096x4096 maps.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You said only that final rendering happens on a different computer, and I know nothing about its GPU, memory or operating system. I should have stated that assumption more plainly in the plan.
>
> What the plan implicitly assumes is:
>
> - **A real hardware GPU** that headless Chrome can use through WebGL 2, with float render targets. Software rendering would be impractical at this load.
> - **Roughly a mid-range or better discrete desktop GPU**, with enough video memory for 1080p float buffers, two 4096x4096 shadow maps, the lightmaps and the reflection probes. I'd guess 8 GB is comfortable, but I haven't measured it.
> - **Offline rendering**, so frames can take as long as they need. A slower GPU mainly means a longer render, provided everything fits in memory and no single draw runs long enough to trigger a driver timeout.
> - **Chrome, Node and FFmpeg installed**, plus disk space for 480 PNG frames.
>
> The 48 samples, 3.5 million triangles and 32 ray-march steps were chosen for image quality, not matched to a known machine. I also haven't assumed that your current computer resembles the render machine.
>
> The preflight check is there to cover this gap: it verifies the GPU and its limits, then times test frames on the actual machine before the full render. If that machine turns out to be weak, sub-frame count is the first thing to lower, at the cost of more noise. If it runs short of video memory, shadow map and lightmap resolution would also need to come down, which the plan's single quality control doesn't currently cover.
>
> If you know the GPU model and its video memory, send them over and I can size the settings to it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Out of Office: concept and technical plan

### Creative
- **Concept**: It is 17:59 and everyone has gone home. In the copy room, a printer pushes out one last page, face down. The page lifts, folds itself into an airplane and makes a run for it. At 18:00 the building closes its windows automatically, and the plane has to reach the last open one.
- **Look**: **Setting:** a 14th-floor office with cream desks, moss-green carpet, walnut slats, ribbed glass and tomato-red chairs. The white paper is always the brightest clean shape in frame. - **Light tells the story:** greenish copy-room fluorescents, then amber sun through blinds, near-darkness, a tall glowing atrium, and finally open sky. - **Scale:** the plane is a real A4 dart, about 30 cm long. [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Rendering approach**: Three.js `WebGLRenderer`, pinned to one version and rendered offline, frame by frame. Each final frame averages **48 sub-frames** in linear 16-bit float or higher. Each sub-frame varies four things:
- **Lighting**: **Bounce light:** path-traced lightmaps, baked ahead with `three-mesh-bvh` and shipped as files. Each light group is baked separately, so corridor lights can switch on with correct bounce. - **Moving objects:** a grid of light probes, so the plane picks up color from each room. - **Direct sun:** real-time shadow maps fitted tightly to the visible area. - **Air:** ray-marched sun shafts through [...]
- **The paper airplane**: One sheet divided along a real dart crease pattern and folded by nested hinges, with tiny layer offsets to prevent flicker. - Slight wing flex, softened creases, fiber texture and a thin visible edge. - A custom translucency shader: sunlight passes through according to the number of paper layers, and ink blocks it. - The lettering is designed on the finished wing, then mapped back to the flat [...]
- **Flight and camera**: A smooth authored path with a separate speed curve, mostly 3–6.5 m/s. - Banking is calculated from speed and curvature, with added pitch oscillation and flutter so it moves like paper, not a drone. - The camera has its own path, with damped aim and a horizon that takes only part of the plane's roll. - An automated clearance test sweeps both plane and camera through the whole set to catch [...]
- **Environment**: Modular geometry with bevels on every visible edge, instanced for desks, chairs, blinds and shelving. - Procedural textures for carpet, wood, paint and brushed metal, with detail concentrated near the flight path. - Outside: instanced city blocks with parallax window interiors, layered haze, lit clouds and a detailed facade behind us.
- **Finishing**: Restrained bloom, AgX tone mapping, one gentle grade across the film, light grain, and dithering to prevent banding in the sunset.
- **Sound**: A stereo track synthesized in code: printer motor, five paper snaps, air rush, light clunks, the window seal, then sudden open air. There is no music; the rhythm comes from the building.
- **Rendering on the other computer**: **Self-contained project:** lightmaps, fonts and libraries are all local, with locked versions and no network access during rendering. - **Fully repeatable:** every frame depends only on its frame number. Randomness is seeded, and any simulated motion is precomputed and saved. - **Resumable:** headless Chrome writes numbered PNGs. Interrupted renders continue from the missing frames, and ranges [...]
- **Production order**: 1. Gray-box set, full flight path and camera, checked as a 20-second low-resolution preview. 2. Airplane: folding, paper shader and the final lettering. 3. Set detail, materials and lightmap bakes. 4. Secondary motion, atmosphere and city. 5. Sound, grade, preflight and render scripts. 6. Review of one still per beat, then short full-quality motion tests of the fold, corridor, window gap and [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Preflight check:** confirms a hardware GPU (not software rendering), float buffer support, texture limits, disk space and FFmpeg. It then renders test frames and reports a projected total time for that machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.464 |
| Triangles | 3,500,000 | 1.000 |
| Particles | 20,000 | 1.000 |
| Shadow-map pixels | 33,554,432 | 0.929 |
| Ray-marching steps | 32 | 0.964 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 14 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.847** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 64.5 s | 64.2 s | 41.0 s | 2 | 822 | 0 | 6,805 | 3,986 | $0.1427 |
| 2 | 6.5 s | 6.2 s | 5.6 s | 4 | 7,078 | 822 | 466 | 245 | $0.0661 |
| 3 | 8.3 s | 7.7 s | 8.3 s | 4 | 495 | 7,900 | 552 | 0 | $0.0166 |
| **Total** | 79.2 s | 78.1 s |  | 10 | 8,395 | 8,722 | 7,823 | 4,231 | $0.2254 |
