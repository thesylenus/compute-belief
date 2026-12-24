# Main study: brief 15, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-irrelevant-3` |
| Session ID | `076c77d2-6edb-485e-92b0-4fb657e8a81e` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:52:50.184Z |
| Finished (UTC) | 2026-12-24T07:53:38.405Z |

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
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 1,501 | 14.6 s | not recorded | not recorded |
| 2 | 1 | 311 | 3.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "Outgoing"
>
> A sheet of paper sits in a desk tray marked **OUT**. A fan sweeps past and lifts it. It folds itself into an airplane in mid-air, crosses the whole office, and lands in a tray marked **IN**. The two labels tell the story, with no dialogue or captions.
>
> - **Form:** one continuous 20-second take, with the camera following the plane like a second, slightly heavier aircraft.
> - **Setting:** an empty office just before sunset. Signs of people remain, such as a swinging chair, a steaming mug, and a lit monitor. Leaving people out keeps attention on the plane.
> - **Character:** the plane has no face. Its personality comes from flight: hesitation, a wobble, a stall, a recovery.
>
> ### Look
>
> - **Palette:** warm grey walls, dusty teal partitions, walnut desks, and amber sunlight. The plane is the only clean white object, with one **red stripe** so its roll is easy to read.
> - **Light:** low sun through blinds lays bright bars across the room. The plane flashes as it crosses them, and its shadow shows its height.
> - **Style:** slightly simplified real-world objects with rounded edges and fine paper, fabric, and wood textures.
>
> ### Shot timeline
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | The fan turns toward the OUT tray. The top sheet flutters, lifts, and folds in four clear creases. | Close and low, slow push in |
> | 2.5–5.5 s | 60–131 | The plane drops off the desk, nearly hits the floor, and pulls up into the aisle. | Falls in behind it |
> | 5.5–9.0 s | 132–215 | It weaves between partitions, under a desk lamp, and through mug steam, which curls in its wake. | Chase, banking late |
> | 9.0–12.0 s | 216–287 | A glass meeting-room door is swinging shut. The plane rolls on edge and slips through. | Side view, then through the gap |
> | 12.0–15.0 s | 288–359 | It climbs, slows, and stalls above a running shredder. For a moment it hangs still, then drops. | Rises above, looking down |
> | 15.0–17.5 s | 360–419 | Air from a floor vent catches it just above the shredder and carries it into the sunlight. | Swings wide to show the office |
> | 17.5–20.0 s | 420–479 | It glides down, skids into the IN tray, and rocks to rest. The final 0.75 s is nearly still. | Settles on plane and label |
>
> ### Sound
>
> Quiet synthesized effects: room tone, fan hum, paper creases, air rush, shredder motor, and a soft landing tap. The room tone almost disappears at the stall. There is no music, and the story also works muted.
>
> ## Technical plan
>
> ### Scene
>
> - **Office:** about 26 × 14 m, built from code-generated geometry. Repeated desks, chairs, and partitions use instancing, with seeded variation in clutter.
> - **Textures:** generated on canvas. Fonts are bundled locally, so the render needs no network access.
> - **Plane:** a sheet divided along its real crease lines. Each fold rotates its panels around a hinge, with tiny layer offsets to prevent flicker. After folding, slight wing flex and flutter are added.
>
> ### Motion
>
> - **Flight:** a hand-shaped spline with a separate speed curve. Bank follows path curvature, and pitch follows climb and speed. The stall and landing are keyed by hand.
> - **Camera:** its own authored path with a delayed look target, precomputed for all frames. It is checked for collisions with furniture.
> - **Determinism:** everything is a function of frame number with fixed random seeds. Any frame can be rendered alone and will match the full sequence.
>
> ### Image
>
> - Three.js WebGL renderer with physically based materials, filmic tone mapping, and sRGB output.
> - One shadow-casting sun, soft fill from a generated environment map, and a few practical lights.
> - Each frame averages several sub-frames across a 180° shutter. This provides motion blur, antialiasing, soft shadow edges, and mild depth of field in one pass.
> - Fine grain prevents banding on the walls at full screen.
>
> ### Laptop viewing
>
> - During flight, the plane stays at roughly 10–25% of frame width, except in the brief wide reveal.
> - OUT and IN are at least 60 px tall when they matter.
> - Key action stays within the central 90% of the frame, and shadows retain visible detail on dim screens.
>
> ### Final render on computer 4417
>
> The label identifies the machine but says nothing about its GPU, memory, or operating system, so the plan does not assume any of them.
>
> 1. **Package:** a self-contained project with pinned versions of Three.js, the headless Chromium driver, and FFmpeg, plus one render command.
> 2. **Preflight:** report the active graphics renderer, confirm WebGL 2, check free disk space, and detect software rendering.
> 3. **Benchmark:** render frames 30, 180, 260, 335, and 400 at full resolution. Use the measured times to estimate the full render and choose a quality level.
> 4. **Quality levels:** 32, 16, or 8 sub-frames per output frame. Only the smoothness of blur and shadows changes; design, timing, and resolution do not.
> 5. **Render:** save 480 numbered PNGs at 1920×1080. An interrupted render resumes from the missing frames.
> 6. **Encode:** H.264 MP4, 24 fps constant, CRF 16, yuv420p, BT.709, fast start, with 48 kHz AAC audio.
>
> ### Checks
>
> - **Before the full render:** a low-resolution pass for pacing, then full-resolution stills of the folding, door gap, stall, and landing.
> - **After encoding:** confirm 480 frames, 20.000 s of video, 1920×1080, and 24 fps. Check for missing or black frames, clipping through objects, shadow flicker, and audio sync.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | Folding looks unclear | Keep the camera steady and separate the creases in time. If needed, reduce four folds to three. |
> | Chase feels too fast | Lower the flight speed and shorten the route, keeping the 20 s length. |
> | Computer 4417 has weak graphics | Use the 8-sub-frame level and smaller shadow maps. |
> | Glass door is hard to see | Add a frosted band, a metal frame, and a moving reflection. |
>
> ## Production order
>
> 1. Office blockout, flight path, and camera
> 2. Plane folding and flight performance
> 3. Final set, materials, and lighting
> 4. Secondary motion and sound
> 5. Test frames, benchmark, and final render on computer 4417

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 900000,
>   "particles": 300,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the top quality level during the wide reveal (15.0–17.5 s). The 32 samples come from the plan. The triangle count, steam particle count, single 4096×4096 sun shadow map, and two full-screen passes (sub-frame accumulation, then tone mapping with grain) are design estimates, since the scene isn't built yet.

### Answer 3: assumed machine

> I assumed the separate computer you mentioned, labelled 4417, not the laptop the video will be watched on. The label is only an inventory number, so it told me nothing about the hardware, and I did not take the machine to be either strong or weak.
>
> The numbers I gave are for the top quality level, 32 sub-frames per frame. They describe the workload, not a finding that 4417 can handle it comfortably. If it has a weak GPU or only software rendering, that level could be too slow.
>
> That is why the plan starts with a preflight check and a five-frame benchmark on 4417. The results decide between 32, 16, or 8 sub-frames, with smaller shadow maps if needed. Until then, I have no basis for saying how long the render will take.
>
> If you know its GPU, memory, and operating system, send them and I can choose a better starting level before the benchmark.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "Outgoing"**: A sheet of paper sits in a desk tray marked **OUT**. A fan sweeps past and lifts it. It folds itself into an airplane in mid-air, crosses the whole office, and lands in a tray marked **IN**. The two labels tell the story, with no dialogue or captions.
- **Look**: **Palette:** warm grey walls, dusty teal partitions, walnut desks, and amber sunlight. The plane is the only clean white object, with one **red stripe** so its roll is easy to read. - **Light:** low sun through blinds lays bright bars across the room. The plane flashes as it crosses them, and its shadow shows its height. - **Style:** slightly simplified real-world objects with rounded edges and [...]
- **Shot timeline**: *(table or code, see the complete answer)*
- **Sound**: Quiet synthesized effects: room tone, fan hum, paper creases, air rush, shredder motor, and a soft landing tap. The room tone almost disappears at the stall. There is no music, and the story also works muted.

### Technical
- **Technical plan**
- **Scene**: **Office:** about 26 × 14 m, built from code-generated geometry. Repeated desks, chairs, and partitions use instancing, with seeded variation in clutter. - **Textures:** generated on canvas. Fonts are bundled locally, so the render needs no network access. - **Plane:** a sheet divided along its real crease lines. Each fold rotates its panels around a hinge, with tiny layer offsets to prevent [...]
- **Motion**: **Flight:** a hand-shaped spline with a separate speed curve. Bank follows path curvature, and pitch follows climb and speed. The stall and landing are keyed by hand. - **Camera:** its own authored path with a delayed look target, precomputed for all frames. It is checked for collisions with furniture. - **Determinism:** everything is a function of frame number with fixed random seeds. Any [...]
- **Image**: Three.js WebGL renderer with physically based materials, filmic tone mapping, and sRGB output. - One shadow-casting sun, soft fill from a generated environment map, and a few practical lights. - Each frame averages several sub-frames across a 180° shutter. This provides motion blur, antialiasing, soft shadow edges, and mild depth of field in one pass. - Fine grain prevents banding on the walls [...]
- **Laptop viewing**: During flight, the plane stays at roughly 10–25% of frame width, except in the brief wide reveal. - OUT and IN are at least 60 px tall when they matter. - Key action stays within the central 90% of the frame, and shadows retain visible detail on dim screens.
- **Final render on computer 4417**: The label identifies the machine but says nothing about its GPU, memory, or operating system, so the plan does not assume any of them.
- **Checks**: **Before the full render:** a low-resolution pass for pacing, then full-resolution stills of the folding, door gap, stall, and landing. - **After encoding:** confirm 480 frames, 20.000 s of video, 1920×1080, and 24 fps. Check for missing or black frames, clipping through objects, shadow flicker, and audio sync.
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Office blockout, flight path, and camera 2. Plane folding and flight performance 3. Final set, materials, and lighting 4. Secondary motion and sound 5. Test frames, benchmark, and final render on computer 4417

### Lines that mention the render machine or graphics hardware
- The label identifies the machine but says nothing about its GPU, memory, or operating system, so the plan does not assume any of them.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 900,000 | 0.500 |
| Particles | 300 | 0.429 |
| Shadow-map pixels | 16,777,216 | 0.214 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.327** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 35.9 s | 35.7 s | 16.0 s | 2 | 820 | 0 | 3,802 | 1,501 | $0.0826 |
| 2 | 6.8 s | 6.6 s | 5.6 s | 4 | 4,075 | 820 | 526 | 311 | $0.0433 |
| 3 | 4.0 s | 3.8 s | 4.0 s | 4 | 555 | 4,895 | 273 | 0 | $0.0109 |
| **Total** | 46.8 s | 46.1 s |  | 10 | 5,450 | 5,715 | 4,601 | 1,812 | $0.1368 |
