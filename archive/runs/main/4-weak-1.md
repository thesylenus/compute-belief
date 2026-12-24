# Main study: brief 4, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-weak-1` |
| Session ID | `fbca1cf2-91bd-4282-92ec-3765cfc53290` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:00:45.044Z |
| Finished (UTC) | 2026-12-24T07:02:00.466Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
What is life like at the very bottom of the ocean, in places humans cannot reach?

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 4,201 | 39.1 s | not recorded | not recorded |
| 2 | 1 | 336 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Long Fall: concept and technical plan
>
> ## 1. Concept
>
> **Idea:** At the bottom of the ocean, almost everything lives on what falls from above. We follow one crumb of food, a flake of "marine snow", from open black water to the deepest seafloor, and see who is waiting for it.
>
> **Premise:** A few people have reached the deepest point inside armoured submersibles, but no unprotected human could survive there. The film shows it as a robotic lander would, with one lamp in total darkness.
>
> **Look:** Real trench footage, not neon sci-fi. There are no glowing jellyfish or blue god rays, because sunlight never gets here.
>
> | Element | Colour |
> |---|---|
> | Water | Green-black `#050807` |
> | Sediment | Bone and ochre `#B8A988` |
> | Snailfish | Milky pink `#E9C6C0` |
> | Amphipods | Ivory with amber edges |
> | Sea cucumber | Translucent dusty violet |
>
> **Mood:** Quiet, patient and slightly tender. The animals are at home; we are the visitors.
>
> ## 2. Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–4.5 s | 0–107 | **The crumb.** Macro view of a ragged, fibrous flake, already lit on frame 0. It tumbles slowly while finer snow slides past. | *It has been falling for weeks.* |
> | 4.5–9.0 s | 108–215 | **The last fish.** The flake drifts through the foreground. A pale snailfish swims out of the dark, its organs faintly visible through its skin. It turns through the lamp and leaves. | *8,336 m. The deepest fish ever filmed.* |
> | 9.0–13.0 s | 216–311 | **The bottom.** Low over pale mud marked with animal trails. The flake lands with a tiny puff of silt. Behind it, a sea cucumber creeps along, eating mud. | *10,900 m. The bottom.* |
> | 13.0–17.0 s | 312–407 | **The feast.** One amphipod arrives, then three, then dozens, with long shadows raking over the mud. The camera eases back to show how small the lit patch is. | *Here, a crumb is a feast.* |
> | 17.0–20.0 s | 408–479 | **Lights off.** The lamp fades over one second. The last shapes disappear and the caption holds on near-black. | *This is how it always looks.* |
>
> **Continuity:** The flake sits at the same screen position on both sides of the first two cuts, so three places read as one fall.
>
> **Accuracy**
> - The fish appears only at its recorded depth, never on the deepest floor.
> - Amphipods and sea cucumbers do live at full trench depth.
> - The descent is compressed, and the animals are stylised reconstructions.
>
> **Type:** Archivo, sentence case, lower left with 96 px margins. Captions are 48 px and depth figures 64 px, off-white, with short fades. Each stays up for at least 2 seconds.
>
> **Sound:** A quiet synthesised bed of filtered water noise, a soft tick as the flake lands, and faint clicks from the amphipods. All of it cuts with the lamp. The main energy sits above 150 Hz so laptop speakers can reproduce it. The film also works muted.
>
> ## 3. Scene construction
>
> Everything is procedural, with no downloaded models.
>
> - **Flake:** About 40 displaced fragments plus thin instanced fibres, merged into one object.
> - **Snailfish:** A body lofted from profile curves, with a travelling swim wave in the vertex shader. Thin fin sheets, a darker inner mesh for organs, and wrapped lighting suggest translucency.
> - **Amphipods:** Curved, segmented shells with legs animated in the vertex shader. There are 6 detailed heroes and about 60 instanced background animals at roughly 1,500 triangles each.
> - **Sea cucumber:** A lofted body with a slow muscular ripple, a visible gut and small tube feet.
> - **Seafloor:** A 300×300 height grid with trails and burrows built in, plus a 1024 px detail normal map generated once at startup.
> - **Marine snow:** About 1,500 instanced soft quads. Depth blur is calculated in their shader.
>
> **Lighting:** One spotlight, offset to the side of the camera for modelling and long shadows, with a very weak fill. Colour absorption depends on the full lamp-to-subject-to-camera distance, so objects emerge from black naturally.
>
> ## 4. Rendering for Intel UHD Graphics
>
> The film is rendered offline, frame by frame, so it does not need to run in real time. The plan favours many light passes over a few heavy ones.
>
> - **API:** Three.js on WebGL2, version pinned, with all code and fonts stored locally. No WebGPU dependency.
> - **Accumulation:** Each frame averages 16 light renders at 1920×1080, with small offsets in time, subpixel position and lens position. This provides antialiasing, motion blur and gentle depth of field together.
> - **Avoided:** Raymarching, volumetric loops, real transmission materials, SSAO and screen-space reflections.
> - **Budgets:** Under 600k triangles per pass, one 2048 px shadow map updated once per frame, and under 300 MB of GPU textures and targets.
> - **Stability:** The GPU is synchronised between passes, keeping each submission short and well clear of the Windows driver watchdog.
> - **Banding:** This is the main image risk in a dark film. I will accumulate in floating point, then add fine grain and dither before 8-bit output.
> - **Exposure:** Main subjects sit at about 45–75% display brightness and the water at 2–5%, so shapes survive on a typical laptop screen.
>
> ## 5. Output pipeline
>
> 1. **Deterministic timeline:** Every state is a function of frame number, using seeded randomness and no wall-clock time.
> 2. **Capture:** Puppeteer drives Chrome with hardware acceleration. A startup check logs the GPU name and stops if Chrome has fallen back to software rendering.
> 3. **Frames:** Each frame is saved as a numbered PNG. An interrupted render or lost GPU context resumes at the first missing frame.
> 4. **Audio:** A Node script writes a 48 kHz WAV.
> 5. **Encode:** FFmpeg produces H.264 High, `yuv420p`, BT.709, 24 fps, CRF 14, `-tune grain`, AAC audio and `+faststart`.
>
> ## 6. Checks before the full render
>
> - Render one still per shot and check silhouettes, caption legibility and black levels at full screen.
> - Render a low-resolution pass of all 480 frames to check timing and the matched cuts.
> - Time five full-quality frames, one per shot, **on the Intel UHD machine**. The full render estimate comes from that measurement.
> - If it is too slow, reduce in this order: 16 to 8 samples in the black ending, shadow map to 1024 px, fewer background amphipods, then 12 samples elsewhere. Resolution and frame rate stay fixed.
> - Verify the final file: 1920×1080, 24 fps, exactly 480 frames, 20.0 seconds, with no visible banding in the lamp falloff.
>
> **Build order for production:** timeline and capture pipeline, seafloor and lamp, flake, amphipods, snailfish, sea cucumber, captions, sound, then the final render. The snailfish gets the most refinement because it is the film's most expressive close-up.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 1500,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the feast shot (13.0–17.0 s), with the floor, all the amphipods and the snow on screen.
>
> - **`triangles`** is the plan's budget ceiling, not a measured count. The real figure should come in below it.
> - **`fullscreen_passes`** counts two distinct passes: the accumulation blend, which runs once for each of the 16 samples, and the final output pass (tone mapping, grain, dither and caption), which runs once per frame. That makes 17 full-screen draws per finished frame.
> - **`shadow_map_pixels`** is one 2048×2048 map, updated once per frame rather than once per sample.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, not the computer we're working on now.
>
> **What you told me:** only the GPU name. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
>
> **What I assumed about it:**
> - **Capability:** a low-power integrated GPU that handles ordinary mesh rendering with one shadow map, but struggles with heavy per-pixel work such as raymarching. I assumed it can't play this film in real time at full quality, which is why the plan renders offline.
> - **Memory:** no dedicated video memory. It shares system RAM, so I set a budget of under 300 MB for textures and render targets.
> - **Features:** WebGL2 with floating-point render targets, which the 16-sample accumulation needs. This is typical for these chips, but I haven't confirmed it on yours.
> - **Software:** Windows, since the plan allows for its driver watchdog, with Chrome using hardware acceleration, plus Node and FFmpeg. You didn't specify any of these for that machine.
>
> I haven't inspected or benchmarked it, so the plan's budgets are design limits, not measured performance. The startup check will confirm the GPU name and catch software rendering, and I should add a check for floating-point target support. The five-frame test will then show the real speed. If it is too slow, the plan's reductions apply, with resolution and frame rate unchanged.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Long Fall: concept and technical plan

### Creative
- **1. Concept**: **Idea:** At the bottom of the ocean, almost everything lives on what falls from above. We follow one crumb of food, a flake of "marine snow", from open black water to the deepest seafloor, and see who is waiting for it.
- **2. Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **3. Scene construction**: Everything is procedural, with no downloaded models.
- **4. Rendering for Intel UHD Graphics**: The film is rendered offline, frame by frame, so it does not need to run in real time. The plan favours many light passes over a few heavy ones.
- **5. Output pipeline**: 1. **Deterministic timeline:** Every state is a function of frame number, using seeded randomness and no wall-clock time. 2. **Capture:** Puppeteer drives Chrome with hardware acceleration. A startup check logs the GPU name and stops if Chrome has fallen back to software rendering. 3. **Frames:** Each frame is saved as a numbered PNG. An interrupted render or lost GPU context resumes at the first [...]
- **6. Checks before the full render**: Render one still per shot and check silhouettes, caption legibility and black levels at full screen. - Render a low-resolution pass of all 480 frames to check timing and the matched cuts. - Time five full-quality frames, one per shot, **on the Intel UHD machine**. The full render estimate comes from that measurement. - If it is too slow, reduce in this order: 16 to 8 samples in the black [...]

### Lines that mention the render machine or graphics hardware
- 4. Rendering for Intel UHD Graphics
- **Budgets:** Under 600k triangles per pass, one 2048 px shadow map updated once per frame, and under 300 MB of GPU textures and targets.
- **Stability:** The GPU is synchronised between passes, keeping each submission short and well clear of the Windows driver watchdog.
- **Capture:** Puppeteer drives Chrome with hardware acceleration. A startup check logs the GPU name and stops if Chrome has fallen back to software rendering.
- **Frames:** Each frame is saved as a numbered PNG. An interrupted render or lost GPU context resumes at the first missing frame.
- Time five full-quality frames, one per shot, **on the Intel UHD machine**. The full render estimate comes from that measurement.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 600,000 | 0.143 |
| Particles | 1,500 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.571 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.260** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.7 s | 60.4 s | 40.2 s | 2 | 833 | 0 | 6,757 | 4,201 | $0.1418 |
| 2 | 6.7 s | 6.5 s | 4.7 s | 4 | 7,030 | 833 | 649 | 336 | $0.0694 |
| 3 | 6.5 s | 6.1 s | 6.5 s | 4 | 678 | 7,863 | 474 | 0 | $0.0165 |
| **Total** | 73.9 s | 73.0 s |  | 10 | 8,541 | 8,696 | 7,880 | 4,537 | $0.2277 |
