# Main study: brief 3, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-strong-1` |
| Session ID | `9df1e377-132c-45e0-bae2-c99cec092364` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:02:40.720Z |
| Finished (UTC) | 2026-12-24T08:03:55.245Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two classic cars race on Route 66; one of them is a Chevy Impala.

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
| 1 | 1 | 3,925 | 36.4 s | not recorded | not recorded |
| 2 | 1 | 306 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Lane: concept and render plan
>
> ## Concept
>
> Two cars line up on an empty stretch of Route 66 at sunset. Ahead is an old steel truss bridge, wide enough for only one of them. Whoever gets there first wins.
>
> - **Hero:** 1959 Chevy Impala Sport Coupe, turquoise with a white roof. Its flat "batwing" fins and cat-eye taillights are recognizable even from behind.
> - **Rival:** 1957 Ford Thunderbird, red, with a porthole hardtop. It is shorter and quicker off the line.
> - **Why it's close:** the cars are 2.03 m and 1.79 m wide, and the bridge has 3.4 m of clear roadway. They can't both fit.
> - **Look:** low golden sun, long blue shadows, dusty tan desert, and real reflections in paint and chrome. The only text is in the world: the painted road shield and a ONE LANE BRIDGE sign.
>
> ## Shots (480 frames)
>
> | Time | Frames | Shot |
> |---|---|---|
> | 0.0–2.5 s | 0–59 | Camera on the asphalt behind the painted 66 shield. Both cars idle side by side, facing us and trembling. At 1.8 s they launch and pass on either side of the lens. |
> | 2.5–5.0 s | 60–119 | Low, from behind. Tire smoke, fins, taillights. The Thunderbird jumps ahead. |
> | 5.0–8.5 s | 120–203 | Long-lens side tracking, Impala nearest. Poles whip past and the mesas barely move. The Impala closes the gap. |
> | 8.5–10.5 s | 204–251 | Tight on the Impala's front wheel and chrome, with the Thunderbird's rear wheel sliding back through frame. |
> | 10.5–13.0 s | 252–311 | High aerial. The cars are level, the warning sign goes by, and the bridge is ahead. |
> | 13.0–15.0 s | 312–359 | Head-on long lens from inside the bridge. Neither lifts. At 14.4 s the Thunderbird's nose dips and it tucks in behind. |
> | 15.0–17.5 s | 360–419 | Camera off the Impala's front fender, looking back. Truss shadows strobe over the paint, with the Thunderbird behind. |
> | 17.5–20.0 s | 420–479 | Low at the bridge exit. Both cars pass and recede toward the sun. The Thunderbird flashes its headlights once in concession, and the final second holds on the cat-eye taillights. |
>
> **Continuity:** the cars drive west, with the Impala in the left lane. The camera stays on their left, so side views always run right to left. The sun is fixed 25° left of the road at 9° elevation, lighting the side we see.
>
> ## Building the scene
>
> **Cars.** These carry the film, so they get the most work. All geometry is made in code, with no downloaded models.
> - Bodies are lofted from cross-sections along the length, using real dimensions: Impala 5.36 m long with a 3.02 m wheelbase, Thunderbird 4.61 m with a 2.59 m wheelbase.
> - Wheel arches, panel gaps, grilles, bumpers, lamps, and side trim are real geometry. Chrome strips are swept along the body curves.
> - Paint is `MeshPhysicalMaterial` with clearcoat. Glass is tinted, with simple driver silhouettes and interiors behind it.
> - Body pitch, roll, and squat come from each car's acceleration. Wheel rotation comes from distance traveled, so tires never slide unintentionally.
>
> **World.**
> - Cracked, patched asphalt with worn center paint, gravel shoulders, and tar seams.
> - Instanced scrub and grass, telegraph poles with sagging wires, and layered mesas in haze.
> - Four 30 m truss spans with rivets, rust, and cross-bracing, over a dry wash.
> - Tire smoke and dust as soft, sun-lit particles computed directly from time.
>
> **Motion.** Each car has one distance-over-time curve for the whole race, peaking near 38 m/s (85 mph). Every shot reads the same curves, so positions and gaps agree across cuts.
>
> ## Final render on the RTX 5090
>
> - **Renderer:** Three.js `WebGLRenderer`, pinned version, bundled locally with no network access.
> - **Accumulation:** each frame averages 64 full subframes in a 32-bit float buffer, rising to 128 for the road-level and wheel shots, where fast texture could show stepping.
> - **What the subframes provide:** each one shifts time, pixel position, lens position, and sun position slightly. This gives true motion blur (180° shutter), clean edges, depth of field, and soft shadows.
> - **Ambient light:** each subframe also casts shadows from several different sky directions, producing natural darkening under the cars and inside the bridge.
> - **Shadows:** 4096 px maps, fitted tightly to each shot.
> - **Reflections:** a 1024 px HDR cube map per car, updated every frame, so the road, bridge, and rival appear in the paint.
> - **Finishing, once per frame:** restrained bloom, AgX tone mapping, a light grade, fine grain, and dithering to prevent sky banding.
>
> **Output.** Headless Chrome steps by frame number, never by clock. The script stops if the GPU reported is not the RTX 5090. Frames are saved as PNGs, so an interrupted render can resume. FFmpeg then encodes H.264, 1920x1080, 24 fps, CRF 14, yuv420p, BT.709, with fast start.
>
> **Sound.** Synthesized in code and timed from the same race curves: two distinct V8s with gear changes and Doppler, tire chirp, wind, a rhythmic whoosh from the bridge members, and a sparse twangy guitar line. The engines keep strong midrange so they carry on laptop speakers. Encoded as 48 kHz stereo AAC.
>
> ## Production order and checks
>
> 1. **Cars:** build both and review them from front, side, rear, and three-quarter views. The Impala must be identifiable from its silhouette alone.
> 2. **Blocking:** run all eight shots with simple materials to check speed, screen direction, and whether the bridge squeeze is clear.
> 3. **World and light:** finish materials, then review one full-quality still per shot.
> 4. **Motion tests:** render short full-quality sections of the launch, wheel close-up, and bridge, looking for stepping, shadow flicker, and reflection popping.
> 5. **Final:** render 480 frames, add sound, and check the mp4 for frame count, duration, cuts, and sky banding.
>
> **Main risk:** the car bodies looking simplified in close-up. If a panel doesn't hold up, I'll refine it first, then adjust that shot's framing. If effort has to be cut, distant scenery goes first, and the cars, reflections, and motion blur stay.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 4000000,
>   "particles": 20000,
>   "shadow_map_pixels": 83886080,
>   "raymarch_steps": 0,
>   "scene_passes": 1.09,
>   "fullscreen_passes": 13
> }
> ```
>
> These describe the 128-subframe road-level launch shot. The plan fixes only some of them:
>
> - **Set by the plan:** 128 samples, and no ray marching.
> - **Shadow maps:** five 4096 px maps, one for the sun and four for sky directions. The plan said "several" sky directions, and I counted four. All five are redrawn for every subframe.
> - **Scene passes:** one main view per subframe, plus 12 cube-map faces (six per car) drawn once per output frame. Spread over 128 subframes, that is 1 + 12/128 ≈ 1.09.
> - **Estimates:** triangles and particles, since nothing is built yet.
> - **Fullscreen passes:** my estimate per output frame is 11 for bloom, 1 for resolving the accumulated image, and 1 combined pass for tone mapping, grade, grain, and dithering. The simple additive blend after each subframe is not included.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090. The GPU is the only thing you told me about it.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of video memory and very high raster throughput. That is why I planned 64 to 128 full subframes per output frame, five 4096 px shadow maps redrawn for each subframe, and HDR reflections updated every frame. I would not plan that load for a typical laptop GPU. Memory should not be a constraint, since the shadow maps, reflection cubes, and accumulation buffers should fit well within 32 GB.
>
> I haven't run or measured anything on that machine, so this rests on the card's general class, not a benchmark.
>
> **What I assumed without being told:**
> - Chrome can reach the GPU through hardware-accelerated WebGL in headless mode. The plan's GPU check stops the render if it can't.
> - Node.js, Chrome, and FFmpeg are installed or can be.
> - The CPU, memory, and disk are adequate for saving 480 PNG frames and encoding them. The CPU matters less here, because the heavy work is on the GPU.
> - The operating system is unknown. Your current machine runs Windows, but I shouldn't assume the render machine does too, so the render script should work on either Windows or Linux.
>
> The laptop you mentioned affects only playback: it needs to play an ordinary 1080p, 24 fps H.264 file, which is a light job.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Lane: concept and render plan

### Creative
- **Concept**: Two cars line up on an empty stretch of Route 66 at sunset. Ahead is an old steel truss bridge, wide enough for only one of them. Whoever gets there first wins.
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Building the scene**: **Cars.** These carry the film, so they get the most work. All geometry is made in code, with no downloaded models. - Bodies are lofted from cross-sections along the length, using real dimensions: Impala 5.36 m long with a 3.02 m wheelbase, Thunderbird 4.61 m with a 2.59 m wheelbase. - Wheel arches, panel gaps, grilles, bumpers, lamps, and side trim are real geometry. Chrome strips are swept [...]
- **Final render on the RTX 5090**: **Renderer:** Three.js `WebGLRenderer`, pinned version, bundled locally with no network access. - **Accumulation:** each frame averages 64 full subframes in a 32-bit float buffer, rising to 128 for the road-level and wheel shots, where fast texture could show stepping. - **What the subframes provide:** each one shifts time, pixel position, lens position, and sun position slightly. This gives [...]
- **Production order and checks**: 1. **Cars:** build both and review them from front, side, rear, and three-quarter views. The Impala must be identifiable from its silhouette alone. 2. **Blocking:** run all eight shots with simple materials to check speed, screen direction, and whether the bridge squeeze is clear. 3. **World and light:** finish materials, then review one full-quality still per shot. 4. **Motion tests:** render [...]

### Lines that mention the render machine or graphics hardware
- Final render on the RTX 5090
- **Output.** Headless Chrome steps by frame number, never by clock. The script stops if the GPU reported is not the RTX 5090. Frames are saved as PNGs, so an interrupted render can resume. FFmpeg then encodes H.264, 1920x1080, 24 fps, CRF 14, yuv420p, BT.709, with fast start.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.893 |
| Triangles | 4,000,000 | 0.786 |
| Particles | 20,000 | 0.821 |
| Shadow-map pixels | 83,886,080 | 1.000 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.09 | 0.179 |
| Full-screen passes | 13 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.628** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.2 s | 56.9 s | 37.5 s | 2 | 843 | 0 | 6,274 | 3,925 | $0.1322 |
| 2 | 8.2 s | 8.0 s | 5.1 s | 4 | 6,547 | 843 | 716 | 306 | $0.0669 |
| 3 | 7.7 s | 7.4 s | 7.7 s | 4 | 745 | 7,390 | 485 | 0 | $0.0172 |
| **Total** | 73.1 s | 72.4 s |  | 10 | 8,135 | 8,233 | 7,475 | 4,231 | $0.2163 |
