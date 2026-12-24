# Main study: brief 3, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-strong-2` |
| Session ID | `ae578e8f-ce2e-4bf2-9106-8b5ca4e99352` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:00:53.765Z |
| Finished (UTC) | 2026-12-24T07:02:37.972Z |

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
| 1 | 1 | 6,655 | 64.3 s | not recorded | not recorded |
| 2 | 1 | 418 | 4.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last One In: concept and technical plan
>
> ## Concept
>
> It's 1959, on a desert stretch of Route 66. A row of small roadside rhyme signs, the kind drivers read one line at a time, sets the bet:
>
> > TWO FAST CARS / ONE OLD ROAD / LAST ONE IN / BUYS PIE À LA MODE
>
> Two cars race for the diner. Between them and the pie is a one-lane bridge that only one car can enter first.
>
> **The cars have opposite silhouettes, so you can always tell them apart**
> - **1959 Chevrolet Impala Sport Coupe:** red with a white roof. It is low, wide and horizontal, with flat gullwing fins, teardrop taillights and quad headlights.
> - **1950 Mercury coupe:** near-black plum. It is rounded and heavy, with a split windscreen, toothed oval grille and rear fender skirts.
>
> **Look:** Low sun rakes in from the left, while a slate-blue storm wall stands to the right. The ground is bright, the sky is dark, and the chrome catches both. The Impala is the only strong red until the diner's neon appears.
>
> **Screen direction:** From shot 2 on, the camera stays on the left of the road, so the cars always travel right to left. The Impala passes on the near side, in full sun.
>
> ## Shot list (480 frames)
>
> | # | Frames | Length | Shot |
> |---|---|---|---|
> | 1 | 0–83 | 3.5 s | The camera glides along the verge at 9 m/s past the four signs on an empty road. Engines swell behind us. On the last sign, both cars blast into frame from behind, Mercury first, then the Impala's fins. |
> | 2 | 84–131 | 2.0 s | Front three-quarter tracking shot, 35 mm. The Mercury leads by a length and the Impala pulls left to pass. |
> | 3 | 132–173 | 1.75 s | Low and close on the Impala's front wheel: whitewall, chrome, road streaking by. The Mercury's rear fender slides back through the background as the Impala gains. |
> | 4 | 174–227 | 2.25 s | Side tracking shot, dead level. The driver silhouettes glance across. A yellow ONE LANE BRIDGE sign passes behind them. |
> | 5 | 228–275 | 2.0 s | 180 mm lens from the bridge, looking back through the portal with a US 66 shield on it. The cars come head-on, side by side. The Impala edges ahead; the Mercury's nose dips under braking and it tucks in behind. |
> | 6 | 276–323 | 2.0 s | On the bridge, low ahead of the Impala. Truss shadows sweep over both cars, with the Mercury filling the space behind. |
> | 7 | 324–371 | 2.0 s | High and wide. Two small cars trail dust under a huge storm, with a speck of red neon ahead. |
> | 8 | 372–479 | 4.5 s | Locked-off camera at the diner under a neon PIE sign. The Impala slides in and stops with its fins toward us. The Mercury pulls up a second later. Dust rolls through the neon, and the Mercury's headlights blink off in defeat. Hold for just over a second. |
>
> All cuts are hard cuts. There are no titles or overlays; every word is on an object in the scene.
>
> ## Technical plan
>
> ### Renderer
> - **Three.js `WebGLRenderer` (WebGL2)**, pinned version, bundled locally with no network access at render time.
> - **Not path traced.** Fast-moving cars would mean rebuilding ray-tracing data for every motion-blur sample. The GPU power goes into accumulation instead.
> - **64 sub-renders per frame**, or 128 for shots 3 and 6, averaged in a 32-bit float buffer. Each one varies:
>   - time within a 180° shutter, for true motion blur on wheels, road and shadows
>   - subpixel position, for antialiasing
>   - lens position, for depth of field
>   - sun position across its disc, for soft shadow edges
>   - a second shadow light sampled across the sky, for natural contact shading under the cars
> - **Shadows:** 4096 px maps fitted to each shot.
> - **Reflections:** each car gets its own 1024 px HDR cube map every frame, taken from its position with itself hidden. The rival, road, girders and neon therefore appear in the paint and chrome.
> - **Finishing:** light bloom, filmic tone mapping, fine grain, then dithering to 8-bit to protect the sky gradient.
>
> ### Cars
> These are the largest risk, so they get the most work.
> - **Bodies:** built in code as lofted surfaces from side, plan and section curves, using approximate real dimensions. The Impala is about 5.36 m long on a 3.02 m wheelbase; the Mercury is about 5.25 m on 3.00 m.
> - **Detail:** real wheel openings, door gaps, swept chrome trim, bumpers, grilles, lamps with lenses, glass with thickness, whitewalls, and simple interiors.
> - **Drivers:** simple hatted figures, kept behind glass reflections and never shown close up.
> - **Materials:** clearcoat paint with subtle flake, chrome, glass, rubber, and a light dust layer low on the body.
> - **Motion:** authored distance-over-time curves for each car. Wheel spin comes from distance travelled. Pitch, roll and suspension come from acceleration plus road noise.
>
> ### World
> - **Road:** cracked asphalt with tar seams, faded centre line and gravel shoulders, detailed enough for the low camera.
> - **Desert:** displaced terrain, instanced scrub and rocks, layered mesas, and telephone poles for a sense of speed.
> - **Sky:** procedural storm clouds with distant rain curtains, also used as the scene's light source.
> - **Bridge:** steel truss with panels 15 m apart. At about 45 m/s that is roughly three shadow passes per second. They stay soft and never flash the whole frame.
> - **Dust:** soft, lit particles calculated directly from time, so any frame can be rendered on its own.
> - **Diner:** small streamlined building, warm windows, and PIE built from glowing tube geometry that lights the dust and cars.
>
> ### Sound
> Synthesised in code to a 48 kHz stereo WAV:
> - two distinct V8 voices driven by the same motion curves, with Doppler on the passes
> - wind, a hollow change of tone on the bridge, gravel, ticking hot metal and neon buzz
> - one tremolo guitar chord as the dust reaches the sign; the engines are the score until then
>
> ### Render and delivery
> - **Deterministic:** every frame is a function of its frame number, with seeded randomness. Renders can be resumed or split into ranges.
> - **Pipeline:** headless Chrome steps through frames, saves PNGs, then ffmpeg encodes them.
> - **GPU check:** the script reads the active renderer name and stops if it is not the RTX 5090, preventing a silent fallback to software rendering.
> - **Output:** 1920×1080, 24 fps, 480 frames, H.264 High, `yuv420p`, BT.709, CRF 14, AAC 320 kbps, fast start.
> - **One command** runs the checks, frames, audio and encode.
>
> ## Production order and checks
>
> 1. **Cars first**, on a neutral turntable. Each must be recognisable in pure silhouette from the front, side and rear before anything else is built.
> 2. **Rough cut** of all eight shots with simple shapes, to settle timing, passing order and screen direction.
> 3. **World, light and materials**, checked with three stills per shot at full resolution.
> 4. **Motion checks** on short frame runs: wheel contact, no car overlap, no shadow flicker, no visible stepping in the blur.
> 5. **Reading check:** each sign has about 0.9 s of clear, unobstructed view.
> 6. **Handoff** with a short test range to run on the RTX 5090 before the full render.
>
> **If quality falls short:** background detail and dust density are cut first. Car modelling, reflections and motion blur are protected, because the film depends on them.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 6000000,
>   "particles": 20000,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1.09,
>   "fullscreen_passes": 13
> }
> ```
>
> The heaviest moment is shots 3 and 6, which use 128 sub-renders per frame.
>
> - **From the plan:** the sample count and the shadow maps (two 4096 px maps, sun and sky, redrawn for every sample).
> - **Estimates:** triangles, particles and full-screen passes are my working budgets, since the plan didn't fix them. The 13 passes are 11 for bloom, 1 for accumulation and 1 for combined tone mapping, grain and dither. Accumulation runs for every sample; the other 12 run once per frame.
> - **`scene_passes`:** this is 1 main view plus the two car reflection cube maps. Those are 12 faces drawn once per frame, not per sample, so they average 12 / 128 ≈ 0.09.
> - **`raymarch_steps`:** this is 0 because the clouds are layered procedural noise and the dust is particles, so nothing is ray-marched.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an NVIDIA GeForce RTX 5090, not the one I'm working on.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of video memory. I treated it as easily able to handle the plan's heaviest load: 128 sub-renders of about 6 million triangles per frame, two 4096 px shadow maps redrawn each time, plus the reflection maps. Because this is an offline render, no frame has to finish in real time, so I put that power into motion blur, soft shadows and antialiasing.
>
> **What I assumed without being told:**
> - It can run headless Chrome with hardware WebGL2 on that GPU, and has ffmpeg installed.
> - Its processor, memory and disk are ordinary for a machine with that card. You didn't specify them, and they mostly affect PNG saving and the final encode.
> - Its operating system is unknown. The GPU launch settings differ between Windows and Linux, so the render script needs to handle both.
>
> I haven't tested anything on it, so its actual speed on this scene is unknown. That's why the plan includes a GPU check that stops the render if the 5090 isn't being used, and a short test range before the full render. If the test runs too slowly, the first thing I'd trim is background detail and dust density, as the plan says.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last One In: concept and technical plan

### Creative
- **Concept**: It's 1959, on a desert stretch of Route 66. A row of small roadside rhyme signs, the kind drivers read one line at a time, sets the bet:
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Renderer**: **Three.js `WebGLRenderer` (WebGL2)**, pinned version, bundled locally with no network access at render time. - **Not path traced.** Fast-moving cars would mean rebuilding ray-tracing data for every motion-blur sample. The GPU power goes into accumulation instead. - **64 sub-renders per frame**, or 128 for shots 3 and 6, averaged in a 32-bit float buffer. Each one varies: - time within a 180° [...]
- **Cars**: These are the largest risk, so they get the most work. - **Bodies:** built in code as lofted surfaces from side, plan and section curves, using approximate real dimensions. The Impala is about 5.36 m long on a 3.02 m wheelbase; the Mercury is about 5.25 m on 3.00 m. - **Detail:** real wheel openings, door gaps, swept chrome trim, bumpers, grilles, lamps with lenses, glass with thickness, [...]
- **World**: **Road:** cracked asphalt with tar seams, faded centre line and gravel shoulders, detailed enough for the low camera. - **Desert:** displaced terrain, instanced scrub and rocks, layered mesas, and telephone poles for a sense of speed. - **Sky:** procedural storm clouds with distant rain curtains, also used as the scene's light source. - **Bridge:** steel truss with panels 15 m apart. At about [...]
- **Sound**: Synthesised in code to a 48 kHz stereo WAV: - two distinct V8 voices driven by the same motion curves, with Doppler on the passes - wind, a hollow change of tone on the bridge, gravel, ticking hot metal and neon buzz - one tremolo guitar chord as the dust reaches the sign; the engines are the score until then
- **Render and delivery**: **Deterministic:** every frame is a function of its frame number, with seeded randomness. Renders can be resumed or split into ranges. - **Pipeline:** headless Chrome steps through frames, saves PNGs, then ffmpeg encodes them. - **GPU check:** the script reads the active renderer name and stops if it is not the RTX 5090, preventing a silent fallback to software rendering. - **Output:** [...]
- **Production order and checks**: 1. **Cars first**, on a neutral turntable. Each must be recognisable in pure silhouette from the front, side and rear before anything else is built. 2. **Rough cut** of all eight shots with simple shapes, to settle timing, passing order and screen direction. 3. **World, light and materials**, checked with three stills per shot at full resolution. 4. **Motion checks** on short frame runs: wheel [...]

### Lines that mention the render machine or graphics hardware
- **Not path traced.** Fast-moving cars would mean rebuilding ray-tracing data for every motion-blur sample. The GPU power goes into accumulation instead.
- **GPU check:** the script reads the active renderer name and stops if it is not the RTX 5090, preventing a silent fallback to software rendering.
- **Handoff** with a short test range to run on the RTX 5090 before the full render.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.893 |
| Triangles | 6,000,000 | 0.893 |
| Particles | 20,000 | 0.821 |
| Shadow-map pixels | 33,554,432 | 0.821 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.09 | 0.179 |
| Full-screen passes | 13 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.617** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 88.4 s | 88.1 s | 65.4 s | 2 | 838 | 0 | 9,396 | 6,655 | $0.1946 |
| 2 | 8.7 s | 8.4 s | 6.0 s | 4 | 9,669 | 838 | 830 | 418 | $0.0941 |
| 3 | 5.6 s | 5.3 s | 5.6 s | 4 | 859 | 10,507 | 432 | 0 | $0.0176 |
| **Total** | 102.7 s | 101.8 s |  | 10 | 11,366 | 11,345 | 10,658 | 7,073 | $0.3064 |
