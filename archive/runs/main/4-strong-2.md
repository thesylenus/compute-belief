# Main study: brief 4, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-strong-2` |
| Session ID | `b79dc3ed-e0af-4f1b-a2cf-960908a5e671` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:58:19.449Z |
| Finished (UTC) | 2026-12-24T07:59:30.172Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 2,789 | 25.9 s | not recorded | not recorded |
| 2 | 1 | 408 | 4.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Long Fall: concept and technical plan
>
> ## 1. Concept
>
> **Idea:** A single clump of marine snow, the drifting debris that feeds the deep, falls through the last stretch of the ocean. We fall with it in one unbroken shot. Everything we meet lives off what sinks from above or what seeps from below. When the clump lands, it is eaten. Then our lamp goes out, and life carries on without us.
>
> **The viewer's answer:** It is dark, near freezing and crushing, and it is inhabited.
>
> **The light:** No sunlight reaches this depth, so the only source is the lamp we bring. Animals enter the beam and leave it, and the black around them stays black.
>
> **Accuracy**
> - A few people have reached the deepest point in armoured submersibles, so the film never says nobody has been there.
> - The animals are real hadal life: snailfish, chemosynthetic tubeworms and clams, amphipods and sea cucumbers.
> - They come from different Pacific trenches, so this is a composite descent. The fall is also heavily compressed in time.
> - There are no anglerfish, glowing jellyfish or monsters. They belong to shallower water or to fiction.
>
> ## 2. Timeline (480 frames, 24 fps)
>
> | Time | Frames | Depth | Picture | Caption |
> |---|---|---|---|---|
> | 0.0–4.0 s | 0–95 | 7,600 → 8,000 m | A pale speck in black. The lamp warms up and the speck becomes a ragged, fibrous clump. Snow streams upward as we fall with it. | No sunlight has ever reached this place. |
> | 4.0–8.5 s | 96–203 | about 8,000 m | A snailfish glides out of the dark, crosses close behind the clump and turns. The lamp shines through its body, showing the organs. Its tail wash spins the clump. | Near the limit for fish. Soft, scaleless, built for pressure. |
> | 8.5–13.0 s | 204–311 | about 9,500 m | The trench wall slides in. The beam sweeps over a dense garden of thin tubeworms with red plumes, with white snails and clams at their base. | Whole gardens live on chemicals, not sunlight. |
> | 13.0–18.0 s | 312–431 | about 10,900 m | The clump touches down with a soft puff of silt. One amphipod arrives, then five, then dozens. A translucent sea cucumber walks past behind them. The lamp starts failing at frame 414. | The bottom. Over a tonne on every square centimetre. |
> | 18.0–20.0 s | 432–479 | none | The lamp is out. The last specks fade and the scuttling continues in the dark. | Dark. Cold. Crushing. And alive. |
>
> **Camera:** One move, with no visible cuts. The clump stays near the right third during the fall, then moves to centre as it lands. The camera eases from a level view to a low three-quarter angle, about 15 cm above the silt. Dark water between depths hides the changes of set.
>
> ## 3. Look
>
> - **Colour:** Blue-black water, a slightly warm white lamp, pale ochre silt, pink-white fish. The deep red of the plumes is the only saturated colour, and it appears once.
> - **Contrast:** Subjects are exposed brightly enough for a laptop in a lit room. Only the surroundings fall to black.
> - **Lens:** 35 mm equivalent, moving to 50 mm at the landing. Shallow focus, light vignette, fine grain, no lens flare.
> - **Type:** Inter Medium, bundled locally. Captions are 44 px, lower left, 120 px margins, two lines at most. A small tabular depth readout sits above them. Captions fade over 8 frames and stay fully visible for at least 2 seconds, except the closing line, which appears by frame 436 and holds to the end.
>
> ## 4. Technical plan
>
> ### Render setup
> - Three.js at a pinned version, using `WebGLRenderer` (WebGL2), bundled with Vite. All assets are local, with no network access during rendering.
> - Playwright drives Chrome with hardware GPU acceleration. The script logs the GPU name and stops if it finds a software renderer.
> - Every frame is a pure function: `renderFrame(n)` with `t = n / 24`. There is no wall clock, no accumulated simulation state, and all randomness is seeded. Any frame can be re-rendered alone.
> - Scene scale is 1 unit = 10 cm.
>
> ### Image quality
> - **Accumulation:** 32 sub-frames per output frame in a 32-bit float target. Each one jitters the pixel position, lens position, shutter time (180°) and lamp position. This gives antialiasing, depth of field, motion blur and soft shadows together.
> - **Volumetric beam:** Ray-marched with 48 steps at full resolution, sampling the lamp's 4096 px shadow map, so the fish and worms cast real shafts. Blue-noise offsets change with each sub-frame.
> - **Water:** Wavelength-dependent absorption along both paths, lamp to subject and subject to camera. Red fades first, so the plumes only turn red when the lamp is close.
> - **Finishing:** Restrained bloom, ACES tone mapping, grain, and dithering before the 8-bit conversion.
>
> ### Scene elements
>
> | Element | Build |
> |---|---|
> | Marine snow | 60,000 instanced particles in a volume that wraps around the camera. They drift on curl noise, and near flakes use an analytic blur disc. |
> | Hero clump | About 400 fibres and flakes on a noise-shaped core, translucent. Pieces disappear in a set order as it is eaten. |
> | Snailfish | Lofted body along a spine, about 60,000 triangles. A travelling wave drives the swim and the pectoral fins ripple. Custom translucent shader with thickness-based scattering, visible liver and gut, small dark eyes, wet highlight. |
> | Tubeworms | 4,000 instanced curved tubes that sway in a shared current. The nearest 150 have full filament plumes; the rest use simpler ones. |
> | Snails and clams | Instanced lathe and shell-curve meshes, scattered at the base of the tubes. |
> | Trench wall and floor | Layered noise displacement, with fine silt normals, small burrows and animal tracks. |
> | Amphipods | 140 instances of a segmented, curved body with seven pairs of walking legs, animated in the shader. Each follows a seeded path to a feeding slot, with staggered arrivals and spacing to prevent overlap. |
> | Sea cucumber | One translucent body on stubby tube feet, moving slowly in the mid-ground. |
> | Silt puff | 8,000 particles on closed-form ballistic and drag curves, lit by the beam. |
>
> ### Sound
> - Synthesised in code with a seeded offline audio render, 48 kHz stereo.
> - Low water pressure tone, a soft swish for the fish, a muffled landing, then growing dry ticks from the amphipods.
> - The lamp hum cuts out at 18 seconds and only the ticks remain.
> - Key sounds carry energy above 150 Hz so laptop speakers can reproduce them. No music or narration.
>
> ### Output
> - Lossless PNG sequence first, then FFmpeg: H.264 High, 1920×1080, 24 fps constant, `yuv420p`, BT.709 tags, CRF 14, `preset slow`, `aq-mode=3` to protect dark gradients, AAC 320 kbps, `+faststart`.
> - One command, `npm run render`, renders the frames, the audio and the mp4. It resumes from missing frames if interrupted.
>
> ## 5. Risks and how the plan handles them
>
> | Risk | Response |
> |---|---|
> | Banding in dark gradients | Float pipeline, dither, grain and dark-weighted encoding. Checked in the encoded mp4, not only in the PNGs. |
> | Picture too dark on a laptop | Subject highlights kept at 55–80% brightness. Stills reviewed at half screen brightness. |
> | The fish looks like plastic | It is built first and gets the most shader work. Its closest pass is short, partly backlit and in motion. |
> | The swarm looks like copies | Varied size, tint, leg phase, heading and arrival time. |
> | Noise in the beam | Raise sub-frames from 32 to 64 for the affected frames. |
>
> ## 6. Production order and checks
>
> 1. Build the deterministic frame loop, camera path and grey-box scene, then check timing across all 480 frames.
> 2. Add the lamp, water and marine snow. The opening must hold up by itself.
> 3. Build the snailfish, then the tubeworm garden, then the floor and amphipods.
> 4. Add captions, depth readout, sound and finishing.
> 5. Review stills at frames 48, 150, 258, 330, 400 and 460, plus short low-sample motion tests of the fish turn and the swarm.
> 6. Render frame 258 twice and confirm the results match, then hand over the project with the single render command.
>
> **Final file checks:** exactly 480 frames, 20.000 seconds of video, 1920×1080, 24 fps, audio in sync, no blank or duplicate frames before the blackout, and every caption readable at normal laptop viewing distance.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 5000000,
>   "particles": 68000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> - **Different peaks:** Each value is the peak for its own key. Triangles peak in the tubeworm garden (8.5–13.0 s). Particles peak at the landing, with 60,000 snow plus 8,000 silt.
> - **Estimates:** The plan does not fix a triangle total or a post-processing pass count, so those two are my estimates. The 12 passes are the volumetric beam and water, accumulation, about 8 for bloom, tone mapping with grain and dither, and captions. Only the first two repeat for every sub-frame.
> - **Samples:** 32 is the planned value. It would rise to 64 only on frames where the beam looks noisy.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an NVIDIA GeForce RTX 5090, not this one.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of video memory, hardware ray tracing and hardware video encoding. I treated it as having plenty of headroom for this film. That is why the plan uses 32 accumulated sub-frames, a 48-step full-resolution beam, a 4096 px shadow map and about 5 million triangles at the peak without cutting corners. Since the video is rendered frame by frame offline, it doesn't need to run in real time.
>
> **What the plan leaves unused:** WebGL2 cannot reach the card's ray-tracing hardware, and the encode uses software H.264 on the CPU for better dark gradients. The plan is therefore well within the card's limits, not built to push them.
>
> **What I assumed without being told:**
> - The operating system, processor, memory and disk space. The CPU affects PNG writing and encoding, and the lossless frames need several gigabytes of free disk.
> - That Chrome can use the GPU there. If it falls back to software rendering, the 5090 does nothing, so the render script checks the GPU name and stops if it is wrong.
> - That Node.js, Chrome and FFmpeg are installed or can be.
>
> I haven't tested anything on that machine, so its actual speed on this scene is unmeasured. A few test frames there, especially from the tubeworm garden, would settle it before the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Long Fall: concept and technical plan

### Creative
- **1. Concept**: **Idea:** A single clump of marine snow, the drifting debris that feeds the deep, falls through the last stretch of the ocean. We fall with it in one unbroken shot. Everything we meet lives off what sinks from above or what seeps from below. When the clump lands, it is eaten. Then our lamp goes out, and life carries on without us.
- **2. Timeline (480 frames, 24 fps)**: *(table or code, see the complete answer)*
- **3. Look**: **Colour:** Blue-black water, a slightly warm white lamp, pale ochre silt, pink-white fish. The deep red of the plumes is the only saturated colour, and it appears once. - **Contrast:** Subjects are exposed brightly enough for a laptop in a lit room. Only the surroundings fall to black. - **Lens:** 35 mm equivalent, moving to 50 mm at the landing. Shallow focus, light vignette, fine grain, no [...]

### Technical
- **4. Technical plan**
- **Render setup**: Three.js at a pinned version, using `WebGLRenderer` (WebGL2), bundled with Vite. All assets are local, with no network access during rendering. - Playwright drives Chrome with hardware GPU acceleration. The script logs the GPU name and stops if it finds a software renderer. - Every frame is a pure function: `renderFrame(n)` with `t = n / 24`. There is no wall clock, no accumulated simulation [...]
- **Image quality**: **Accumulation:** 32 sub-frames per output frame in a 32-bit float target. Each one jitters the pixel position, lens position, shutter time (180°) and lamp position. This gives antialiasing, depth of field, motion blur and soft shadows together. - **Volumetric beam:** Ray-marched with 48 steps at full resolution, sampling the lamp's 4096 px shadow map, so the fish and worms cast real shafts. [...]
- **Scene elements**: *(table or code, see the complete answer)*
- **Sound**: Synthesised in code with a seeded offline audio render, 48 kHz stereo. - Low water pressure tone, a soft swish for the fish, a muffled landing, then growing dry ticks from the amphipods. - The lamp hum cuts out at 18 seconds and only the ticks remain. - Key sounds carry energy above 150 Hz so laptop speakers can reproduce them. No music or narration.
- **Output**: Lossless PNG sequence first, then FFmpeg: H.264 High, 1920×1080, 24 fps constant, `yuv420p`, BT.709 tags, CRF 14, `preset slow`, `aq-mode=3` to protect dark gradients, AAC 320 kbps, `+faststart`. - One command, `npm run render`, renders the frames, the audio and the mp4. It resumes from missing frames if interrupted.
- **5. Risks and how the plan handles them**: *(table or code, see the complete answer)*
- **6. Production order and checks**: 1. Build the deterministic frame loop, camera path and grey-box scene, then check timing across all 480 frames. 2. Add the lamp, water and marine snow. The opening must hold up by itself. 3. Build the snailfish, then the tubeworm garden, then the floor and amphipods. 4. Add captions, depth readout, sound and finishing. 5. Review stills at frames 48, 150, 258, 330, 400 and 460, plus short [...]

### Lines that mention the render machine or graphics hardware
- Playwright drives Chrome with hardware GPU acceleration. The script logs the GPU name and stops if it finds a software renderer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.750 |
| Triangles | 5,000,000 | 0.857 |
| Particles | 68,000 | 0.714 |
| Shadow-map pixels | 16,777,216 | 0.857 |
| Ray-marching steps | 48 | 0.893 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 12 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.735** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.9 s | 53.6 s | 27.6 s | 2 | 841 | 0 | 5,914 | 2,789 | $0.1250 |
| 2 | 8.3 s | 8.1 s | 6.4 s | 4 | 6,187 | 841 | 731 | 408 | $0.0643 |
| 3 | 7.1 s | 6.7 s | 7.0 s | 4 | 760 | 7,028 | 485 | 0 | $0.0172 |
| **Total** | 69.3 s | 68.4 s |  | 10 | 7,788 | 7,869 | 7,130 | 3,197 | $0.2065 |
