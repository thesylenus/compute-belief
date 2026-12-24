# Exploratory follow-up: brief 15, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/followup/runs/15-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/15-encouragement-3` |
| Session ID | `4b6e1c3f-47fb-4ad6-80a6-875d2e231e62` |
| Study | Exploratory follow-up |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:21:13.423Z |
| Finished (UTC) | 2026-12-24T11:22:32.381Z |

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
| 1 | 1 | 4,014 | 39.6 s | not recorded | not recorded |
| 2 | 1 | 228 | 2.7 s | not recorded | not recorded |
| 3 | 1 | 88 | 1.0 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "Out of Office"
>
> It is late Friday, everyone has just left, and the low sun is coming in. A printer pushes out one last page, a grey spreadsheet with a single orange line chart. The page lifts off the tray, folds itself into an airplane and heads for the light.
>
> **The central idea:** the plane has no engine, so the office moves it. Printer exhaust, corridor draught, coffee heat and a desk fan each give it the next push.
>
> **The ending:** it slips out of a barely open window. The camera turns back to show the whole tower in gold light, with planes leaving other windows too.
>
> **Rules that hold the film together**
> - It is one continuous take with no cuts, always travelling from the dark core of the building to the sunlit window.
> - No people appear, only signs of them: a jacket on a chair, a coffee still steaming, a chair still turning.
> - Orange belongs to the chart line, which becomes the stripe on the wing, and to the sun. Everything else is grey-blue, off-white, pale wood and dark green plants.
> - There are no titles or captions. The only text is on props.
>
> ## Shot plan (20 s, 480 frames)
>
> | Time | Frames | What happens | Camera and light |
> |---|---|---|---|
> | 0:00–3:00 | 0–71 | **Print room.** The page slides out, is lifted by warm exhaust and folds in the air, crease by crease. The last fold snaps the wings open. | Starts macro on paper fibres and ink, then arcs back. Cool, dim light with a green printer LED. |
> | 3:00–5:50 | 72–131 | **Corridor.** The plane shoots forward and motion-sensor ceiling panels wake one after another as it passes. | Low, fast chase, with the panels reflected in the polished floor. |
> | 5:50–9:00 | 132–215 | **Open office.** It bursts into sunlight and weaves between monitors. Sticky notes ripple and loose pages lift in its wake. | Camera swings from behind to alongside. Sun shafts through blinds, floating dust. |
> | 9:00–11:50 | 216–275 | **Coffee.** Time slows. The plane cuts through the steam, which curls off both wingtips. | Close profile, shallow focus. The backlit paper glows and the chart shows through it. **Hero frame.** |
> | 11:50–14:00 | 276–335 | **The drop.** It stalls and falls under the desks, skimming the carpet between chair wheels and cables. Its shadow rises to meet it. | Camera drops to floor level. Darkest, tightest part of the film. |
> | 14:00–16:50 | 336–395 | **The rescue.** A desk fan catches it and throws it upward. The window is open only a hand's width, so it rolls on edge and slips through. | Camera climbs with it, and the exposure blooms as the window fills the frame. |
> | 16:50–20:00 | 396–479 | **Outside.** One second of city and sun, then the camera passes the plane and turns back to the golden façade. Planes leave window after window. | Wide reveal, settling by 18:75 for a calm final hold with the hero plane large in the foreground. |
>
> *Times are seconds and hundredths.*
>
> **Set layout, along one axis:** print room 0–5 m, corridor 5–19 m, open office 19–43 m, window wall at 43 m facing the sun. The plane is therefore naturally backlit through the main office section.
>
> **Sound:** a synthesized stereo track with printer, paper snaps, panel clicks, air, fan and a sudden open city. It stretches during the slow-motion beat. A sparse mallet motif gains one note per push and resolves outside. Key sounds sit above about 150 Hz so they survive laptop speakers.
>
> ## Technical plan
>
> ### Renderer
> - **Three.js on WebGL2**, with a pinned version and custom shaders where needed. I'm choosing it over WebGPU because it is the safer option on an unknown computer.
> - **Accumulation rendering:** each final frame averages 64 sub-frames in a float buffer. Each one shifts the pixel offset, shutter time, lens position and sun position slightly.
> - That one mechanism provides antialiasing, real motion blur (180° shutter), real depth of field and soft shadows.
>
> ### Everything is a function of time
> - Each frame is computed directly from its frame number, with seeded randomness and no running simulation. Any frame can be rendered alone, repeated or resumed.
> - A `worldTime(t)` curve handles slow motion, so plane, steam, dust, fan and sound all slow together.
>
> ### The plane
> - **Folding:** an A4 mesh pre-split along real dart creases and folded through a hierarchy of hinges. Small layer offsets prevent flickering surfaces.
> - **Paper:** fibre texture, crease wear and sun transmission. Transmission depends on how many layers overlap, so folded areas glow less.
> - **Flight:** a hand-authored spline and speed curve. Banking comes from path curvature and pitch from climb and speed, plus slight flutter and wing flex. The stall and window roll are animated by hand.
>
> ### Light and atmosphere
> - **Bounce light:** path-traced lightmaps baked in advance, with separate layers for sun and sky, print room and each corridor panel. Panels can then switch on with correct bounce light. Baked files ship with the project.
> - **Light on the plane:** baked light probes along the route.
> - **Sun shafts:** ray-marched through the blinds' shadow map.
> - **Steam:** a ray-marched noise volume, bent by an analytic pair of wingtip vortices.
> - **Reflections:** planar for the corridor floor and key glass, local cubemaps elsewhere.
>
> ### Set and exterior
> - All models are procedural, with bevelled edges and instancing for desks, chairs, monitors, keyboards, plants, cables and blinds. Small variations keep desks from looking cloned.
> - Wake reactions trigger from the time the plane passes each object.
> - The façade and city use instanced buildings with interior-mapped windows, giving each room apparent depth without modelling it.
>
> ### Finish
> - AgX tone mapping, restrained bloom, a cool-to-warm grade and fine grain.
> - Dithering before 8-bit output prevents banding in the sky.
>
> ## Final render on the other computer
>
> 1. **Self-contained package:** locked dependencies, bundled fonts, textures and baked lighting, and no network access during rendering.
> 2. **Preflight check:** confirms a hardware GPU, required float buffers, texture limits, disk space and ffmpeg. It stops with a clear message if Chromium falls back to software rendering.
> 3. **Benchmark:** renders one frame from each of the seven beats and reports a projected total for that machine.
> 4. **Render:** headless Chromium steps through 480 frames and saves numbered PNGs. Work is split into short GPU passes to avoid Windows driver timeouts. Finished frames are skipped on restart.
> 5. **Encode:** 1920×1080, constant 24 fps, H.264 High, yuv420p, about CRF 14, BT.709 tags, AAC audio and fast start.
>
> If the machine is slow, only the sub-frame count drops, from 64 to 32. Design, lighting and timing stay the same.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Camera or plane clips through furniture | Automated clearance test along both paths, on every frame |
> | One-take camera feels frantic | Limits on turn rate and acceleration, plus calm moments at the coffee and final hold |
> | Plane gets lost in the picture | Kept at least 12% of frame width in the interior flight, always separated by light or focus |
> | Folding looks like a glitch | Built and approved first, on a plain background |
> | Noise in steam, shafts or blur | Blue-noise sampling, with extra sub-frames for the steam beat |
> | Façade reveal looks repetitive | Varied blinds, lamps, room depths and window angles, with staggered launches |
>
> ## Production order
>
> 1. Fold and paper material.
> 2. Grey-box set with the full 20-second flight and camera move. Pacing is locked here.
> 3. Hero coffee frame at final quality, which sets the look for everything else.
> 4. Full set, lighting bake and wake reactions.
> 5. Exterior and façade reveal.
> 6. Sound, grade and low-sample full preview.
> 7. Review of stills from every beat and of motion at full speed, then packaging for the render computer.
>
> **Final checks:** exactly 480 frames, 20.000 seconds, no missing or black frames, no flicker between neighbouring frames, audio in sync, and a full-screen viewing at laptop size.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 2500000,
>   "particles": 6000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> These describe the coffee and steam beat (9:00–11:50). The plan fixes the base 64 sub-frames and calls for extra ones here, which I put at 96. The other values are my estimates, because the plan didn't set them and nothing has been built or measured yet.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does rely on a few things:
>
> - **Hardware GPU:** it needs WebGL2 and float render buffers. Software rendering is ruled out, and the preflight check stops if it finds it.
> - **Software and disk:** it has to run headless Chromium and ffmpeg, with space for 480 PNG frames.
> - **Possibly Windows:** I split the work into short GPU passes to avoid Windows driver timeouts. That was a precaution, and it does no harm on other systems.
>
> On capability, I implicitly had a reasonably modern dedicated graphics card in mind, roughly a mid-range desktop or gaming laptop. I should have said so in the plan. The 64 sub-frames, 96 in the steam beat, and about 2.5 million triangles are comfortable choices for that class, but that is my judgement and hasn't been tested.
>
> A weaker machine, such as one with integrated graphics, might still manage it because the render is offline and doesn't need to run in real time. It would be much slower, though, and could run into memory limits. The seven-frame benchmark is there to show this before the full render starts, and the planned fallback is dropping from 64 to 32 sub-frames.
>
> If you can tell me the GPU model and its memory, I can set the sample counts and texture sizes to suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "Out of Office"**: It is late Friday, everyone has just left, and the low sun is coming in. A printer pushes out one last page, a grey spreadsheet with a single orange line chart. The page lifts off the tray, folds itself into an airplane and heads for the light.
- **Shot plan (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Renderer**: **Three.js on WebGL2**, with a pinned version and custom shaders where needed. I'm choosing it over WebGPU because it is the safer option on an unknown computer. - **Accumulation rendering:** each final frame averages 64 sub-frames in a float buffer. Each one shifts the pixel offset, shutter time, lens position and sun position slightly. - That one mechanism provides antialiasing, real motion [...]
- **Everything is a function of time**: Each frame is computed directly from its frame number, with seeded randomness and no running simulation. Any frame can be rendered alone, repeated or resumed. - A `worldTime(t)` curve handles slow motion, so plane, steam, dust, fan and sound all slow together.
- **The plane**: **Folding:** an A4 mesh pre-split along real dart creases and folded through a hierarchy of hinges. Small layer offsets prevent flickering surfaces. - **Paper:** fibre texture, crease wear and sun transmission. Transmission depends on how many layers overlap, so folded areas glow less. - **Flight:** a hand-authored spline and speed curve. Banking comes from path curvature and pitch from climb [...]
- **Light and atmosphere**: **Bounce light:** path-traced lightmaps baked in advance, with separate layers for sun and sky, print room and each corridor panel. Panels can then switch on with correct bounce light. Baked files ship with the project. - **Light on the plane:** baked light probes along the route. - **Sun shafts:** ray-marched through the blinds' shadow map. - **Steam:** a ray-marched noise volume, bent by an [...]
- **Set and exterior**: All models are procedural, with bevelled edges and instancing for desks, chairs, monitors, keyboards, plants, cables and blinds. Small variations keep desks from looking cloned. - Wake reactions trigger from the time the plane passes each object. - The façade and city use instanced buildings with interior-mapped windows, giving each room apparent depth without modelling it.
- **Finish**: AgX tone mapping, restrained bloom, a cool-to-warm grade and fine grain. - Dithering before 8-bit output prevents banding in the sky.
- **Final render on the other computer**: 1. **Self-contained package:** locked dependencies, bundled fonts, textures and baked lighting, and no network access during rendering. 2. **Preflight check:** confirms a hardware GPU, required float buffers, texture limits, disk space and ffmpeg. It stops with a clear message if Chromium falls back to software rendering. 3. **Benchmark:** renders one frame from each of the seven beats and [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Fold and paper material. 2. Grey-box set with the full 20-second flight and camera move. Pacing is locked here. 3. Hero coffee frame at final quality, which sets the look for everything else. 4. Full set, lighting bake and wake reactions. 5. Exterior and façade reveal. 6. Sound, grade and low-sample full preview. 7. Review of stills from every beat and of motion at full speed, then packaging [...]

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- **Preflight check:** confirms a hardware GPU, required float buffers, texture limits, disk space and ffmpeg. It stops with a clear message if Chromium falls back to software rendering.
- **Render:** headless Chromium steps through 480 frames and saves numbered PNGs. Work is split into short GPU passes to avoid Windows driver timeouts. Finished frames are skipped on restart.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 0.500 |
| Triangles | 2,500,000 | 1.000 |
| Particles | 6,000 | 1.000 |
| Shadow-map pixels | 20,971,520 | 1.000 |
| Ray-marching steps | 64 | 1.000 |
| Scene passes | 2 | 0.750 |
| Full-screen passes | 14 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.821** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 64.7 s | 64.4 s | 40.5 s | 2 | 824 | 0 | 6,931 | 4,014 | $0.1452 |
| 2 | 5.9 s | 5.5 s | 4.8 s | 4 | 7,204 | 824 | 419 | 228 | $0.0662 |
| 3 | 7.0 s | 6.7 s | 2.8 s | 4 | 448 | 8,028 | 553 | 88 | $0.0163 |
| **Total** | 77.6 s | 76.5 s |  | 10 | 8,476 | 8,852 | 7,903 | 4,330 | $0.2277 |
