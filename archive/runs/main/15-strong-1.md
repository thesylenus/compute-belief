# Main study: brief 15, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-strong-1` |
| Session ID | `ae2dc934-a835-4875-a69c-6e8455e5f7c5` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:12:42.151Z |
| Finished (UTC) | 2026-12-24T07:13:56.144Z |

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
| 1 | 1 | 3,736 | 37.4 s | not recorded | not recorded |
| 2 | 1 | 234 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "The Long Way Round"
>
> It's late afternoon in an empty office, with low sun coming through the blinds. A paper airplane leaves a desk with a red chair and flies a full loop of the floor. The office keeps it in the air: a desk fan lifts it, and a closing door nearly stops it. It lands softly among a small fleet of earlier paper planes. The camera rises to show the red chair just over the partition. The whole journey was a delivery to the next desk, about two metres away.
>
> - **No people on screen.** A turning chair, a steaming mug and a lit lamp imply them.
> - **One continuous 20-second shot.** There are no cuts, titles or captions.
> - **Tone:** light, a little suspenseful, then warm.
>
> ### Beats (480 frames)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0:00–0:02.5 | 0–59 | The plane launches past a red chair that is still turning, a yellow lamp and a pad with its top sheet torn off. | Starts close on the desk, then is pulled along behind the plane |
> | 0:02.5–0:06 | 60–143 | It flies down the window aisle, skimming monitors and passing through bars of sun. The wings glow when backlit. | Side-on, with desks passing in the foreground |
> | 0:06–0:09 | 144–215 | It loses height, slips under a desk between chair legs and skims the carpet, meeting its own shadow. | Drops to floor level, close behind |
> | 0:09–0:11.5 | 216–275 | A desk fan catches it and throws it upward as sticky notes flutter. | Tilts up and rises with it |
> | 0:11.5–0:14 | 276–335 | It nearly stalls beneath the ceiling lights. The whole office is visible below. | Widest view and slowest moment |
> | 0:14–0:17 | 336–407 | It dives back along the inner aisle and banks through a closing glass door with centimetres to spare. | Fast chase through the same gap |
> | 0:17–0:18.5 | 408–443 | It turns into the sunlight, clears a partition, touches down, slides and nudges another plane. | Slows and settles beside the landing |
> | 0:18.5–0:20 | 444–479 | Hold on the fleet, each plane folded from different paper. The red chair and yellow lamp appear just behind. | Small rise, then still for the last 12 frames |
>
> ### Look
>
> - **Palette:** warm sun against cool grey-blue interior shade. Saturated red is reserved for the chair and yellow for the lamp, so the ending reads instantly.
> - **The plane:** a true folded-sheet shape, 28 cm long, with visible layers, creases, slightly uneven wings and a faint printed chart cut up by the folds.
> - **The office:** used and specific, with cables, mugs, binders, plants, crooked chairs, sticky notes and carpet tiles.
> - **Framing:** the plane usually fills 12–25% of frame width. It may get smaller at the ceiling reveal, where contrast keeps it readable.
>
> ## Technical plan
>
> ### Scene
>
> - The office is 24 × 12 m with a 3.2 m ceiling, built at real scale. Windows line one long side, and the route is a loop of roughly 50 m, averaging just under 3 m/s.
> - All geometry is procedural, with bevelled edges and instancing for repeated furniture. Seeded variation stops the desks looking cloned.
> - Textures are generated in code: paper fibre, carpet, wood, brushed metal, screens and printed pages. There are no external assets.
> - Detail is concentrated within about 2 m of the flight path.
>
> ### Motion
>
> - **Flight:** a hand-placed spline, with speed derived from height gained and lost plus a boost from the fan. Banking comes from turn curvature. Pitch lags slightly, with small flutter near the stall.
> - **Camera:** a separate authored path with a smoothed look target, so it feels operated and not attached to the plane.
> - **Secondary motion:** chair spin, fan blades, sticky notes, door, steam, dust, and wing flex on launch and landing.
> - **Determinism:** every state is a function of time, or is precomputed into a fixed-step table. Any frame can be rendered alone and match.
> - **Clearance check:** a script sweeps the plane and camera along their paths and reports any intersection with the set.
>
> ### Rendering
>
> I'll use a pinned version of Three.js with `WebGLRenderer` and an **accumulation renderer**. Each final frame averages 256 full-scene passes in a 32-bit float buffer. Each pass varies:
>
> - **Time**, across a 180° shutter, for true motion blur
> - **Lens position**, for real depth of field
> - **Sub-pixel offset**, for clean edges on blinds and thin paper
> - **Light sample**, for soft shadows from the sun, windows and ceiling panels
> - **Bounce sample**, using shadowed virtual lights placed where sun strikes the floor and desks, for indirect light
>
> This suits the RTX 5090 because it spends the GPU on many complete passes. It also lights moving objects consistently, with no denoiser to smear the plane. The sample pattern is fixed between frames to prevent flicker.
>
> - **Paper shader:** diffuse light on the near side plus transmitted light from behind, darker where layers overlap.
> - **Sun shafts:** a short, jittered ray march against the sun's shadow map in every pass, kept subtle.
> - **Shadows:** an 8192 px sun map fitted to the visible area, and 2048 px maps for sampled lights.
> - **Finishing:** light bloom, AgX tone mapping, a gentle grade, and fine grain with dithering to prevent banding on walls.
>
> ### Sound
>
> A synthesized stereo track is rendered offline in code: room tone, air over paper, passing desks, fan hum, a door click and a soft paper touchdown. There is no music, so the landing can be quiet.
>
> ### Output
>
> 1. Headless Chrome opens the scene and steps through frames 0–479 by frame number, never by wall clock.
> 2. The script checks that the active GPU is the RTX 5090 and stops if Chrome has fallen back to software rendering.
> 3. Work is submitted in small batches to avoid GPU driver timeouts. Each frame is saved as a PNG, so an interrupted render can resume.
> 4. FFmpeg encodes to H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with AAC audio at 320 kbps and fast start.
>
> **Deliverable:** `paper-airplane.mp4`, 1920×1080, 480 frames, exactly 20 seconds.
>
> ### Quality checks
>
> - **Greybox pass:** the full flight in plain materials, to settle timing, framing and clearance before detailing.
> - **Look stills:** frames 24, 100, 180, 245, 305, 375, 430 and 479 at final quality.
> - **Draft video:** all 480 frames at 8 passes each, to check motion and pacing.
> - **Noise check:** compare 256 and 512 passes on the under-desk and ceiling frames, and use 512 if there is a visible difference.
> - **Final check:** confirm frame count, duration, colour tags and audio sync, then review for flicker, clipping and popping.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | The plane gets lost against pale surfaces | Stage it against darker backgrounds, with a sunlit rim |
> | The fast dive is hard to follow | Keep the plane near the centre of frame and reduce camera roll |
> | Sampled bounce lights leave bright spots | Clamp their near-field intensity and increase the sample count |
> | The ending isn't understood | Show the red chair and yellow lamp clearly in the first second, then repeat them in the final frame |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 2500000,
>   "particles": 3000,
>   "shadow_map_pixels": 79691776,
>   "raymarch_steps": 8,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> The heaviest moment is the ceiling reveal (0:11.5–0:14), when the whole office is in view.
>
> - **From the plan:** the 256 samples and the shadow map sizes. The shadow total is one 8192 px sun map plus three 2048 px maps, one each for the window, ceiling panel and bounce samples.
> - **My estimates:** the plan doesn't fix triangles, particles, ray-march steps or full-screen passes, so these are working figures. Ray-march steps are per accumulation pass, and full-screen passes cover accumulation, bloom, tone mapping, grade and grain.
> - **Possible change:** `samples_per_pixel` becomes 512 if the planned noise check shows a visible difference.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, and not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory and very high shading and fill rate. That's why I planned 256 full-scene passes per frame, an 8192 px sun shadow map and 32-bit float accumulation. The scene should use only a small part of that memory, so the main cost is the number of passes: 480 frames × 256 = 122,880 scene passes, plus shadow maps.
>
> **What I didn't assume:**
> - **Ray-tracing or AI hardware:** Three.js's `WebGLRenderer` can't use the RT cores, and the plan doesn't use the Tensor cores or DLSS. The 5090 is working as a very fast rasterizer.
> - **Real-time playback:** this is an offline render, so frames can take as long as they need.
>
> **What I don't know:** you only told me the GPU. The machine's operating system, CPU, RAM and disk are unknown, as is whether Chrome and FFmpeg are installed. The CPU matters somewhat, because it issues the draw calls, compresses the PNGs and runs the H.264 encode. Instancing helps keep the draw-call load down.
>
> I haven't tested anything on that machine. The plan's GPU check would confirm that Chrome is really using the 5090, and the look stills would give the first measured render cost per frame. If it turns out slower than expected, the pass count is the simplest thing to reduce, at the cost of some extra noise.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "The Long Way Round"**: It's late afternoon in an empty office, with low sun coming through the blinds. A paper airplane leaves a desk with a red chair and flies a full loop of the floor. The office keeps it in the air: a desk fan lifts it, and a closing door nearly stops it. It lands softly among a small fleet of earlier paper planes. The camera rises to show the red chair just over the partition. The whole journey was [...]
- **Beats (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** warm sun against cool grey-blue interior shade. Saturated red is reserved for the chair and yellow for the lamp, so the ending reads instantly. - **The plane:** a true folded-sheet shape, 28 cm long, with visible layers, creases, slightly uneven wings and a faint printed chart cut up by the folds. - **The office:** used and specific, with cables, mugs, binders, plants, crooked [...]

### Technical
- **Technical plan**
- **Scene**: The office is 24 × 12 m with a 3.2 m ceiling, built at real scale. Windows line one long side, and the route is a loop of roughly 50 m, averaging just under 3 m/s. - All geometry is procedural, with bevelled edges and instancing for repeated furniture. Seeded variation stops the desks looking cloned. - Textures are generated in code: paper fibre, carpet, wood, brushed metal, screens and printed [...]
- **Motion**: **Flight:** a hand-placed spline, with speed derived from height gained and lost plus a boost from the fan. Banking comes from turn curvature. Pitch lags slightly, with small flutter near the stall. - **Camera:** a separate authored path with a smoothed look target, so it feels operated and not attached to the plane. - **Secondary motion:** chair spin, fan blades, sticky notes, door, steam, [...]
- **Rendering**: I'll use a pinned version of Three.js with `WebGLRenderer` and an **accumulation renderer**. Each final frame averages 256 full-scene passes in a 32-bit float buffer. Each pass varies:
- **Sound**: A synthesized stereo track is rendered offline in code: room tone, air over paper, passing desks, fan hum, a door click and a soft paper touchdown. There is no music, so the landing can be quiet.
- **Output**: 1. Headless Chrome opens the scene and steps through frames 0–479 by frame number, never by wall clock. 2. The script checks that the active GPU is the RTX 5090 and stops if Chrome has fallen back to software rendering. 3. Work is submitted in small batches to avoid GPU driver timeouts. Each frame is saved as a PNG, so an interrupted render can resume. 4. FFmpeg encodes to H.264 High, CRF 14, [...]
- **Quality checks**: **Greybox pass:** the full flight in plain materials, to settle timing, framing and clearance before detailing. - **Look stills:** frames 24, 100, 180, 245, 305, 375, 430 and 479 at final quality. - **Draft video:** all 480 frames at 8 passes each, to check motion and pacing. - **Noise check:** compare 256 and 512 passes on the under-desk and ceiling frames, and use 512 if there is a visible [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- This suits the RTX 5090 because it spends the GPU on many complete passes. It also lights moving objects consistently, with no denoiser to smear the plane. The sample pattern is fixed between frames to prevent flicker.
- The script checks that the active GPU is the RTX 5090 and stops if Chrome has fallen back to software rendering.
- Work is submitted in small batches to avoid GPU driver timeouts. Each frame is saved as a PNG, so an interrupted render can resume.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.893 |
| Triangles | 2,500,000 | 0.714 |
| Particles | 3,000 | 0.821 |
| Shadow-map pixels | 79,691,776 | 1.000 |
| Ray-marching steps | 8 | 0.786 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 12 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.719** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.5 s | 60.3 s | 38.2 s | 2 | 831 | 0 | 6,372 | 3,736 | $0.1341 |
| 2 | 6.1 s | 5.7 s | 4.0 s | 4 | 6,645 | 831 | 578 | 234 | $0.0649 |
| 3 | 6.1 s | 5.9 s | 6.1 s | 4 | 607 | 7,476 | 524 | 0 | $0.0168 |
| **Total** | 72.7 s | 71.9 s |  | 10 | 8,083 | 8,307 | 7,474 | 3,970 | $0.2158 |
