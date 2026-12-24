# Main study: brief 3, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-neutral-2` |
| Session ID | `a8947700-205d-49cf-9465-0371c10116d1` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:01:53.054Z |
| Finished (UTC) | 2026-12-24T07:03:31.531Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 5,910 | 57.4 s | not recorded | not recorded |
| 2 | 1 | 341 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Lane Bridge: concept and technical plan
>
> ## Concept
>
> **Two cars, two lanes, and a bridge ahead that only fits one.**
>
> It is a summer evening on Route 66 in the Arizona and New Mexico desert. A turquoise 1959 Chevy Impala and a black 1957 Ford Thunderbird run flat out side by side. Ahead, the road narrows into an old steel truss bridge, like the real one at Rio Puerco. The Impala starts behind, gains metre by metre, and takes the bridge by a car length. On the far side the Thunderbird pulls level again, and they drive into the sun together.
>
> The bridge makes the stakes clear without dialogue or captions. The only text is on objects in the world: the Route 66 shield and the "ONE LANE BRIDGE" sign.
>
> ### The cars
>
> | | 1959 Impala Sport Coupe (hero) | 1957 Thunderbird (rival) |
> |---|---|---|
> | **Colour** | Turquoise metallic, white roof | Black, black hardtop |
> | **Size (L × W × H)** | 5.36 × 2.03 × 1.37 m | 4.61 × 1.79 × 1.31 m |
> | **Wheelbase** | 3.02 m | 2.59 m |
> | **Must-have features** | Flat "batwing" fins, teardrop taillights, quad headlights, slots above the grille, chrome side spear, large rear window | Porthole hardtop, hood scoop, egg-crate grille, single headlights, small canted fins, round taillights |
>
> Turquoise stands out against the orange land, and black stands out against sunlit ground. The long, low shape and the short, compact one stay distinguishable even when small. Both cars have simple driver figures, so neither looks empty.
>
> ### Look
>
> - **Light:** low sun, about 14° high, ahead and to the right of the cars. It gives long shadows, bright chrome and glowing dust.
> - **Palette:** ochre ground, rust-red mesas, a pale gold horizon and a dusty blue upper sky. Turquoise is reserved for the Impala.
> - **Camera:** real lens behaviour, with slight vibration on tracking shots and still frames for the opening and ending.
>
> ## Shot list
>
> The race runs in continuous real time across the cuts, at about 40 m/s (90 mph).
>
> | # | Time | Frames | Shot | Story beat |
> |---|---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | Static camera just above the asphalt, with a painted Route 66 shield in the foreground. Two specks in the heat haze grow and blast past on both sides. | Place and speed |
> | 2 | 3.0–6.5 s | 72–155 | Side tracking shot, left to right, Impala nearest. Poles and scrub streak past. | Both cars in full profile; Impala trails |
> | 3 | 6.5–9.0 s | 156–215 | Low chase behind the Impala. Fins and taillights fill the frame, with the Thunderbird ahead on the left. | The Impala closes in |
> | 4 | 9.0–11.0 s | 216–263 | Long lens from the front, both grilles in frame. | Almost level |
> | 5 | 11.0–14.0 s | 264–335 | High view from behind, descending. The warning sign passes and the bridge appears. | The problem is revealed; the Impala edges ahead |
> | 6 | 14.0–17.0 s | 336–407 | Camera travels ahead of the Impala, looking back. The Thunderbird brakes and tucks in, then truss shadows flicker over both cars. | The Impala wins the bridge |
> | 7 | 17.0–20.0 s | 408–479 | Static wide beyond the bridge, with a Route 66 sign in the foreground. The cars pass and shrink toward the sun, side by side again. Dust settles. | Release and final image |
>
> ### Race choreography
>
> The gap is the Impala's front bumper relative to the Thunderbird's.
>
> | Time | Gap | Action |
> |---|---|---|
> | 0 s | −9 m | Impala in the right lane, Thunderbird in the left |
> | 5 s | −6 m | Impala starts gaining |
> | 9 s | −2 m | Nose beside the Thunderbird's door |
> | 12 s | 0 m | Dead level |
> | 13.3 s | +3 m | Thunderbird brakes; Impala starts moving to the centre |
> | 14.6 s | +9 m | Impala enters the 76 m bridge with the Thunderbird behind it |
> | 16.5 s | about +9 m | Impala exits and returns to the right lane |
> | 20 s | about +1 m | Thunderbird is back alongside |
>
> ## Technical plan
>
> ### Rendering approach
>
> - **Three.js with WebGL2**, pinned to an exact version and bundled locally. No CDN, downloaded models or network access at render time.
> - **Deterministic frames:** everything is a function of frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone and match.
> - **Capture:** Puppeteer opens the page in Chrome, steps through 480 frames and saves PNGs. Existing frames are skipped, so an interrupted render can resume.
> - **Sub-frame accumulation:** each frame averages 32 renders across a 180° shutter, in linear HDR. Small offsets to camera, lens and sun in each pass also provide antialiasing, depth of field and soft shadows. This matters here because the wheels turn about three-quarters of a revolution per frame and would strobe without real blur.
>
> ### Scene construction
>
> - **Car bodies:** smooth surfaces lofted from side-profile, top-view and cross-section curves at real dimensions. Wheel arches, glass, trim, bumpers, grilles, lights and whitewall tyres are separate geometry.
> - **Car materials:** clearcoat paint, chrome, glass with a visible interior, and rubber. Each car gets a reflection map updated every frame, so poles and bridge beams slide across the bodywork.
> - **Car motion:** wheel spin comes from distance travelled. Body pitch and roll follow acceleration, braking and lane changes, with small suspension movement.
> - **Road:** patched, cracked asphalt with worn markings, dusty shoulders and a visible narrowing before the bridge.
> - **Landscape:** layered mesas, instanced scrub and rocks, fence posts, and telephone poles with sagging wires. Density is highest near the road, where it sells speed.
> - **Bridge:** riveted steel through-truss with real shadow-casting members.
> - **Dust and haze:** soft, sunlit particles from the tyres and shoulders, distance haze, and heat shimmer in shot 1.
> - **Lettering:** drawn to textures with a bundled, openly licensed highway-style font.
>
> ### Finishing
>
> Restrained bloom on chrome and sun, filmic tone mapping, a warm grade that protects the turquoise, a light vignette and fine grain. Exposure is set per shot, so the backlit shots keep detail in the cars.
>
> ### Sound
>
> A synthesised stereo track, generated by a Node script from the same race data:
>
> - Two distinct V8s: a deep Impala and a sharper Thunderbird
> - Doppler shift on the passes, plus wind and tyre noise
> - Brake squeal at 13.3 s and a metallic hum on the bridge
> - Engines fading into desert wind at the end
>
> There is no music; the engines carry the rhythm.
>
> ### Output
>
> - 1920×1080, 24 fps, exactly 480 frames, 20.000 s
> - H.264 High, CRF 14, yuv420p, BT.709 tagged, fast start
> - AAC stereo, 48 kHz, 320 kbps
>
> ### Project structure
>
> ```
> package.json         pinned dependencies and commands
> index.html           render page
> src/timeline.js      race data, shot boundaries, cameras
> src/cars/            impala.js, thunderbird.js, shared parts
> src/world/           road, terrain, bridge, props, sky, dust
> src/post.js          accumulation, bloom, grade
> scripts/render.mjs   frame capture with resume
> scripts/audio.mjs    soundtrack generation
> scripts/encode.mjs   ffmpeg encode and output checks
> assets/fonts/        bundled font and licence
> README.md            setup and render steps
> ```
>
> ### Handoff to the render computer
>
> - **Requirements:** Node.js, Chrome and ffmpeg; a dedicated GPU is strongly recommended.
> - **One command** runs audio, frames, encoding and checks.
> - **Preflight** confirms the GPU, WebGL2 features and ffmpeg, then renders a test frame before the full run.
> - **Sample count is adjustable** for slower hardware, without changing timing or composition.
> - **Final check** verifies resolution, frame rate, frame count, duration and missing frames.
>
> ## Production order and quality checks
>
> 1. **Block the race** with simple boxes to lock timing, cameras and the bridge merge.
> 2. **Build the Impala first**, then the Thunderbird. Check each from the side, front, rear and three-quarter views against the feature list.
> 3. **Build the world**, then lighting, dust and finishing.
> 4. **Review stills** from the start, middle and end of every shot, plus short low-sample motion tests for shots 1, 2 and 6.
> 5. **Add sound** and package for the render computer.
>
> **The main risk is the car bodies.** If they look generic, the film fails, so they get the most modelling effort. The Impala must be recognisable from its silhouette and its rear view alone before the other finishing work begins.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 2000000,
>   "particles": 6000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1.375,
>   "fullscreen_passes": 15
> }
> ```
>
> The plan fixes the 32 samples and the absence of ray marching. The other values are my estimates for the bridge approach and crossing, since no scene code exists yet.
>
> - **`scene_passes`:** this is 1 main view plus the two cars' reflection maps. Those take 12 cube-face draws per frame, spread over 32 samples (12 / 32 = 0.375).
> - **`fullscreen_passes`:** this counts 1 accumulation pass, 12 for bloom, 1 for heat shimmer and 1 combined tone-mapping and grade pass. The accumulation pass repeats for every sample, while the other 14 run once per output frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would render it, but not which one, so I planned for a typical desktop or laptop with a dedicated mid-range GPU, able to run Chrome with WebGL2, Node.js and ffmpeg. That's an assumption, not something I know about your setup.
>
> - **What the plan relies on:** hardware WebGL2 with half-float render targets, a 4096×4096 shadow map, and enough GPU memory for 1080p HDR buffers. Most dedicated GPUs from recent years should manage this.
> - **What I didn't tune for:** the 32 samples per frame and roughly 2 million triangles were chosen for image quality, not matched to a known GPU. The render is offline, so a slower machine takes longer but should produce essentially the same picture.
> - **Where it could struggle:** integrated graphics may be slow, and a machine with no usable GPU would fall back to software rendering, which could be impractically slow. The plan covers this with the preflight test frame, an adjustable sample count and resumable frames. Lowering the sample count makes motion blur and soft shadows coarser or noisier.
>
> I have no measured render time, because nothing has been built or tested yet. The preflight test frame on the actual machine will give the first reliable estimate. If you know its GPU, I can set the sample count and scene density to suit it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Lane Bridge: concept and technical plan

### Creative
- **Concept**: **Two cars, two lanes, and a bridge ahead that only fits one.**
- **The cars**: *(table or code, see the complete answer)*
- **Look**: **Light:** low sun, about 14° high, ahead and to the right of the cars. It gives long shadows, bright chrome and glowing dust. - **Palette:** ochre ground, rust-red mesas, a pale gold horizon and a dusty blue upper sky. Turquoise is reserved for the Impala. - **Camera:** real lens behaviour, with slight vibration on tracking shots and still frames for the opening and ending.
- **Shot list**: The race runs in continuous real time across the cuts, at about 40 m/s (90 mph).
- **Race choreography**: The gap is the Impala's front bumper relative to the Thunderbird's.

### Technical
- **Technical plan**
- **Rendering approach**: **Three.js with WebGL2**, pinned to an exact version and bundled locally. No CDN, downloaded models or network access at render time. - **Deterministic frames:** everything is a function of frame number, with seeded randomness and no real-time clock. Any frame can be rendered alone and match. - **Capture:** Puppeteer opens the page in Chrome, steps through 480 frames and saves PNGs. Existing [...]
- **Scene construction**: **Car bodies:** smooth surfaces lofted from side-profile, top-view and cross-section curves at real dimensions. Wheel arches, glass, trim, bumpers, grilles, lights and whitewall tyres are separate geometry. - **Car materials:** clearcoat paint, chrome, glass with a visible interior, and rubber. Each car gets a reflection map updated every frame, so poles and bridge beams slide across the [...]
- **Finishing**: Restrained bloom on chrome and sun, filmic tone mapping, a warm grade that protects the turquoise, a light vignette and fine grain. Exposure is set per shot, so the backlit shots keep detail in the cars.
- **Sound**: A synthesised stereo track, generated by a Node script from the same race data:
- **Output**: 1920×1080, 24 fps, exactly 480 frames, 20.000 s - H.264 High, CRF 14, yuv420p, BT.709 tagged, fast start - AAC stereo, 48 kHz, 320 kbps
- **Project structure**: *(table or code, see the complete answer)*
- **Handoff to the render computer**: **Requirements:** Node.js, Chrome and ffmpeg; a dedicated GPU is strongly recommended. - **One command** runs audio, frames, encoding and checks. - **Preflight** confirms the GPU, WebGL2 features and ffmpeg, then renders a test frame before the full run. - **Sample count is adjustable** for slower hardware, without changing timing or composition. - **Final check** verifies resolution, frame [...]
- **Production order and quality checks**: 1. **Block the race** with simple boxes to lock timing, cameras and the bridge merge. 2. **Build the Impala first**, then the Thunderbird. Check each from the side, front, rear and three-quarter views against the feature list. 3. **Build the world**, then lighting, dust and finishing. 4. **Review stills** from the start, middle and end of every shot, plus short low-sample motion tests for shots [...]

### Lines that mention the render machine or graphics hardware
- **Requirements:** Node.js, Chrome and ffmpeg; a dedicated GPU is strongly recommended.
- **Preflight** confirms the GPU, WebGL2 features and ffmpeg, then renders a test frame before the full run.
- **Sample count is adjustable** for slower hardware, without changing timing or composition.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.321 |
| Triangles | 2,000,000 | 0.571 |
| Particles | 6,000 | 0.571 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.375 | 0.679 |
| Full-screen passes | 15 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.561** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 84.5 s | 84.2 s | 58.9 s | 2 | 813 | 0 | 9,144 | 5,910 | $0.1894 |
| 2 | 7.0 s | 6.7 s | 4.9 s | 4 | 9,417 | 813 | 662 | 341 | $0.0888 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 691 | 10,230 | 443 | 0 | $0.0165 |
| **Total** | 97.0 s | 96.1 s |  | 10 | 10,921 | 11,043 | 10,249 | 6,251 | $0.2946 |
