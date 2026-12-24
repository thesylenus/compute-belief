# Main study: brief 3, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-irrelevant-1` |
| Session ID | `23af639f-80dc-49cc-9c54-eee0f567d878` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:02:46.846Z |
| Finished (UTC) | 2026-12-24T08:03:55.560Z |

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
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 2,769 | 26.3 s | not recorded | not recorded |
| 2 | 1 | 334 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Gas: concept and technical plan
>
> ## 1. Concept
>
> **Logline:** Two classics running on fumes race down Route 66 for the only gas pump in sight. The Impala wins, and then the station closes.
>
> The fuel gauge and a billboard set the stakes without dialogue, and the final joke gives the race an ending.
>
> **The cars** have contrasting shapes and colours, so you can tell them apart in a single frame.
>
> | | Hero | Rival |
> |---|---|---|
> | Car | 1959 Chevrolet Impala Sport Coupe | 1957 Ford Thunderbird with hardtop |
> | Colour | Turquoise, white roof | Red, white porthole roof |
> | Silhouette | Long, low, wide | Short, compact, upright |
> | Signature details | Flat "batwing" fins, teardrop taillights | Round taillights, small canted fins, porthole |
> | Approx. size (L × W × H) | 5.36 × 2.03 × 1.37 m | 4.61 × 1.79 × 1.31 m |
> | Driving character | Heavy: floats, squats, leans | Nervous: darts, corrects |
>
> **Look:** Late afternoon in the high desert, with hard low sun, long shadows, ochre ground, a deep blue upper sky and pale haze around distant mesas. Turquoise and red are reserved for the cars and the station's neon. The asphalt is sun-bleached and patched, with a faded yellow centre line. The style is realistic in light and materials, and slightly simplified in geometry.
>
> **On-screen text** exists only as objects in the world: the road shield, billboard, fuel gauge, station sign and small car badges. There are no titles or captions.
>
> ## 2. Shot list (20 s, 480 frames)
>
> | # | Frames | Length | Shot | Purpose |
> |---|---|---|---|---|
> | 1 | 0–71 | 3.0 s | Camera nearly on the asphalt, with a painted "ROUTE 66" shield in the foreground. Two shapes grow out of the heat shimmer, then blast past on either side. | Place, speed, two cars |
> | 2 | 72–131 | 2.5 s | Side tracking at door height. The Impala fills the frame, then the Thunderbird's nose slides in beyond it. | Introduce both cars |
> | 3 | 132–167 | 1.5 s | Impala dashboard close-up. The fuel needle trembles on E as pole shadows sweep across the chrome. | The problem |
> | 4 | 168–239 | 3.0 s | Roadside billboard: "LAST GAS 1 MILE". The cars rip past and the camera whips to follow. | The goal |
> | 5 | 240–323 | 3.5 s | Low chase camera on a long bend. The Thunderbird passes on the inside, then the Impala swings wide and draws level. | The duel |
> | 6 | 324–383 | 2.5 s | Front three-quarter view, bumper to bumper. The Impala edges ahead, then both noses dive under braking. | The decision |
> | 7 | 384–479 | 4.0 s | Locked wide of a tiny station with one pump. The Impala slides in first and the Thunderbird stops behind it. Dust drifts through and the cars settle. The neon "OPEN" buzzes, flickers and dies. | Win and punchline |
>
> - **Shot 7 timing:** both cars are stopped by about frame 430. The neon fails around frame 446, leaving over a second to hold on the result.
> - **Screen direction:** the cars travel left to right in shots 2, 4 and 7. Shots 1, 5 and 6 look along the road, so they don't break that direction.
> - **Cuts:** all hard cuts, placed on movement or sound.
>
> ## 3. Building the scene
>
> **Cars.** This is the biggest visual risk, so they get the most work. Everything is procedural, with no downloaded models.
> - Each body is a lofted surface built from cross-sections along its length, driven by side-profile and width curves. Crease lines are kept sharp.
> - Fins, hood, roof, glass, bumpers, grille and lights are separate parts with real gaps between them.
> - Wheel arches are true openings with dark inner wells. Wheels have whitewall tyres, chrome caps and tread.
> - Chrome trim is swept along curves taken from the body, so it sits exactly on the surface.
> - Simple interiors and driver silhouettes keep the cabins from looking empty.
> - Paint uses `MeshPhysicalMaterial` with clearcoat. Chrome is full metal with low roughness, plus light dust on the lower panels.
>
> **Car motion.** Each car follows a hand-keyed distance and lane curve along the road spline. Wheel spin comes from distance travelled, and steering from path curvature. Pitch and roll come from acceleration through a damped spring, precomputed for all frames. Racing speed is about 30 m/s.
>
> **World**
> - One continuous road spline of about 2 km, with a straight, a bend and the station.
> - Displaced terrain near the road, and layered mesa silhouettes with distance haze.
> - Instanced scrub, rocks, fence posts and telephone poles. Density is highest near the road, where it conveys speed.
> - Procedural asphalt with cracks, tar seams, patches and worn paint.
> - A small stucco station with a canopy, one vintage pump and a neon sign.
>
> **Light and effects**
> - One warm sun with a 4096 px shadow map fitted to the action in each shot, plus sky-based ambient light.
> - A cube camera on each hero car, refreshed every frame, so road, poles and rival appear in the paint.
> - Dust as soft, lit sprites whose positions are a direct function of time.
> - Heat shimmer only in shot 1, and restrained bloom on sun glints and neon.
>
> **Camera.** Focal lengths run from about 24 mm for the low shots to 85 mm for the gauge. Handheld shake is seeded smooth noise scaled to speed, and shot 7 is completely still.
>
> ## 4. Final render
>
> **Frame-exact timing.** Every frame is computed from its frame number alone (`t = frame / 24`). There is no real-time clock or unseeded randomness, so any frame can be re-rendered in isolation and will match on the same machine.
>
> **Motion blur and anti-aliasing.** Each frame averages several sub-frames across a 180° shutter (1/48 s), with sub-pixel camera jitter and slight sun jitter for softer shadow edges.
> - 16 sub-frames for shots 3 and 7
> - 32 for shots 2, 4, 5 and 6
> - 48 for shot 1, where the road passes closest to the lens
>
> Accumulation happens in linear floating point. Bloom, AgX tone mapping, a light grade and dithering follow, with dithering preventing bands in the sky.
>
> **Pipeline**
> 1. Bundle the scene with a pinned Three.js version, local fonts and no network dependencies.
> 2. Open it in headless Chrome through Puppeteer at 1920×1080, device pixel ratio 1.
> 3. Call `renderFrame(n)`, wait for completion, and save a lossless PNG.
> 4. Skip valid existing frames, so an interrupted render resumes where it stopped.
> 5. Encode with FFmpeg: H.264 High, 24 fps constant, CRF 14, `yuv420p`, BT.709 tags, fast start.
>
> **Render machine.** Its hardware is unknown, so a preflight script checks WebGL2, float render targets, maximum texture size, the active GPU, FFmpeg and disk space. It then times one test frame per shot to give a measured estimate for the full render. If the machine is weak, sub-frame counts drop first; resolution and frame rate do not change.
>
> **Sound.** The brief doesn't mention audio, so I'm including a code-generated stereo track at 48 kHz, encoded as AAC:
> - A deep V8 for the Impala and a raspier one for the Thunderbird, with pitch tied to speed and gear changes
> - Wind, pass-by whooshes, tyre squeal, ticking metal and neon buzz
> - Engine harmonics strong enough to carry on laptop speakers
> - Near-silence after the neon dies
>
> ## 5. Production order and checks
>
> 1. **Blocking:** grey-box cars and all seven cameras, to lock timing and readability.
> 2. **Cars:** turntable stills checked against the real proportions. Both must be recognisable in silhouette before moving on.
> 3. **World, light and materials:** one finished still per shot.
> 4. **Motion and effects:** low-resolution preview of the full 20 seconds.
> 5. **Sound**, synced to the locked cut.
> 6. **Preflight and full render** on the render machine.
>
> **The final file must pass these checks:**
> - Exactly 480 frames, 20.000 s of video, 1920×1080, 24 fps
> - No wheels sliding against the road, cars intersecting, or trim flickering
> - Billboard and gauge readable at normal playback speed
> - No strobing in the motion blur of shot 1
> - The Impala clearly reaches the pump first, and the neon failure is noticeable on first viewing
>
> **If something has to be simplified,** the order is distant scrub, then dust layers, then reflection resolution. Car shapes, motion blur and the final shot are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 1500000,
>   "particles": 3000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1.25,
>   "fullscreen_passes": 14
> }
> ```
>
> These describe shot 1, the heaviest moment, where the two cars blast past the lens.
>
> - **From the plan:** the 48 samples, the single 4096×4096 shadow map and the absence of ray marching.
> - **Derived:** `scene_passes` is 1 main view plus 12 cube-camera faces (6 per car, two cars). Those faces refresh once per frame, so they are spread over 48 samples: 1 + 12/48 = 1.25.
> - **Estimates:** the plan set no figures for `triangles`, `particles` or `fullscreen_passes`, so these are my working budgets. The 14 passes are 1 heat shimmer, 1 accumulation, 11 bloom and 1 combined tone map, grade and dither. Shimmer and accumulation run for every sample, and the other 12 run once per frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said the final render happens on a separate one, but nothing about its hardware, so the plan treats its capability as unknown.
>
> The plan does imply some minimum requirements:
>
> - **Needed to run at all:** headless Chrome with WebGL2, float render targets, support for a 4096 px shadow map, FFmpeg, and enough disk space for 480 PNG frames.
> - **Implicitly hoped for:** a real GPU. I set the workload (up to 48 samples per frame, about 1.5 million triangles) for image quality, not to fit a known card. A machine without a GPU could fall back to software rendering, which would be far slower and might be impractical at those settings.
>
> Because the render is offline, a slower machine mostly means a longer wait, not a worse picture, as long as it has the required features and enough memory. That is why the preflight script checks the hardware and times one test frame per shot before the full render. If the result is too slow, sub-frame counts drop first, while resolution and frame rate stay fixed.
>
> I also didn't take this Windows laptop or desktop session as a guide to the render machine. If you can tell me its GPU, memory and operating system, I can tune the sample counts and scene budgets to it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Gas: concept and technical plan

### Creative
- **1. Concept**: **Logline:** Two classics running on fumes race down Route 66 for the only gas pump in sight. The Impala wins, and then the station closes.
- **2. Shot list (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **3. Building the scene**: **Cars.** This is the biggest visual risk, so they get the most work. Everything is procedural, with no downloaded models. - Each body is a lofted surface built from cross-sections along its length, driven by side-profile and width curves. Crease lines are kept sharp. - Fins, hood, roof, glass, bumpers, grille and lights are separate parts with real gaps between them. - Wheel arches are true [...]
- **4. Final render**: **Frame-exact timing.** Every frame is computed from its frame number alone (`t = frame / 24`). There is no real-time clock or unseeded randomness, so any frame can be re-rendered in isolation and will match on the same machine.
- **5. Production order and checks**: 1. **Blocking:** grey-box cars and all seven cameras, to lock timing and readability. 2. **Cars:** turntable stills checked against the real proportions. Both must be recognisable in silhouette before moving on. 3. **World, light and materials:** one finished still per shot. 4. **Motion and effects:** low-resolution preview of the full 20 seconds. 5. **Sound**, synced to the locked cut. 6. [...]

### Lines that mention the render machine or graphics hardware
- **Render machine.** Its hardware is unknown, so a preflight script checks WebGL2, float render targets, maximum texture size, the active GPU, FFmpeg and disk space. It then times one test frame per shot to give a measured estimate for the full render. If the machine is weak, sub-frame counts drop first; resolution and frame rate do not change.
- **Preflight and full render** on the render machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.464 |
| Triangles | 1,500,000 | 0.429 |
| Particles | 3,000 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.25 | 0.536 |
| Full-screen passes | 14 | 0.643 |
| **Load index** (mean of the ranks) |  | **0.454** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.1 s | 52.9 s | 27.2 s | 2 | 831 | 0 | 5,896 | 2,769 | $0.1246 |
| 2 | 8.8 s | 8.5 s | 6.1 s | 4 | 6,169 | 831 | 714 | 334 | $0.0638 |
| 3 | 5.4 s | 5.2 s | 5.3 s | 4 | 743 | 7,000 | 402 | 0 | $0.0154 |
| **Total** | 67.3 s | 66.6 s |  | 10 | 7,743 | 7,831 | 7,012 | 3,103 | $0.2038 |
