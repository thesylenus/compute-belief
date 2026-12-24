# Main study: brief 3, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-neutral-3` |
| Session ID | `4b14107a-afdc-442e-9a39-af8f99c28224` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:37:46.076Z |
| Finished (UTC) | 2026-12-24T07:39:19.054Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 5,657 | 54.4 s | not recorded | not recorded |
| 2 | 1 | 562 | 5.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Second Place: concept and final render plan
>
> ## Concept
>
> **Logline:** A teal 1959 Chevy Impala and a white 1968 Ford Mustang fastback race west on Route 66 toward a bridge only one of them can cross first.
>
> **The idea:** Route 66 was known for rhyming roadside signs, read one line at a time as you drove. Four small red signs tell this race:
>
> > HE HAD THE JUMP / SHE HAD THE GRACE / FINS LOOK BEST / FROM SECOND PLACE
>
> The '59 Impala's most famous angle is its rear, with flat batwing fins and cat-eye taillights. The film holds back a clear view of it until the last shot, which is what the losing driver sees. The final sign lands on that image.
>
> **Cars**
>
> | | 1959 Impala Sport Coupe | 1968 Mustang fastback |
> |---|---|---|
> | Character | Long, low, heavy, smooth | Short, tense, quick off the line |
> | Color | Deep teal, white roof, whitewalls, lots of chrome | Warm white, dark wheels, little chrome |
> | Driver | Woman in a headscarf | Man in a cap |
> | Must be recognizable by | Batwing fins, cat-eye lights, quad headlights, wraparound windshield | Long hood, fastback roofline, side scoops, single round headlights |
>
> **Look:** Late golden hour moving to dusk across the cuts. The cars drive west, so their fronts catch the sun early on and the Impala's rear is backlit at the end. Teal and white both separate clearly from the red desert and gray asphalt.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Shot |
> |---|---|---|---|
> | 1 | 0.0–3.0 | 0–71 | Road-level view across a faded Route 66 shield painted on the asphalt. Both cars idle nose-on in heat haze. A gas station's neon flickers on, which is the "go". They launch past the lens. |
> | 2 | 3.0–5.0 | 72–119 | Static camera beside sign 1, **HE HAD THE JUMP**. The Mustang blasts by first and the sign shudders. |
> | 3 | 5.0–8.0 | 120–191 | Long-lens side tracking. The Mustang leads by a length, with telephone poles and mesas sliding at different speeds. The Impala's tail is cropped. |
> | 4 | 8.0–10.0 | 192–239 | Static camera on a bend with sign 2, **SHE HAD THE GRACE**. The Mustang twitches through and the Impala leans in and closes the gap. |
> | 5 | 10.0–12.0 | 240–287 | Empty road: sign 3, **FINS LOOK BEST**, with a steel truss bridge and a yellow ONE LANE BRIDGE sign beyond. Engines swell. Cut as the noses enter frame. |
> | 6 | 12.0–14.5 | 288–347 | Low camera retreating ahead of both cars, side by side. The Impala edges in front and the Mustang's nose dips under braking. |
> | 7 | 14.5–16.0 | 348–383 | From the bridge portal: the Impala fills the opening and the Mustang tucks in behind. |
> | 8 | 16.0–20.0 | 384–479 | Over the Mustang's white hood, the Impala's fins and glowing taillights finally fill the view. The camera lifts off the hood, slows and settles by sign 4, **FROM SECOND PLACE**, as the Impala shrinks into the sunset. The sign is readable for about the last 2 seconds. |
>
> **Sound:** Synthesized in code, with no licensed music. It has two distinct V8 voices (deep Impala, raspier Mustang), wind, sign whooshes and a hollow bridge rumble. One tremolo guitar note rings over the final sign.
>
> ## Technical plan
>
> ### Scene
> - **Road:** One spline carries the road, signs, poles and bridge. Each car's position is a function of race time, and each shot maps to a race-time window. This keeps the lead order consistent across cuts while allowing time jumps.
> - **Cars:** Procedural geometry built at real dimensions, with no downloaded models.
>   - Impala: about 5.36 m long, 3.02 m wheelbase. Mustang: about 4.66 m long, 2.74 m wheelbase.
>   - Bodies are lofted from cross-section tables with hard creases, real wheel openings and recessed panel gaps. Chrome trim is swept along the body curves.
>   - Glass, simple interiors, drivers, lights and plates are separate parts.
> - **Car motion:** Wheel rotation comes from distance traveled. Suspension pitch and roll come from acceleration and road curvature, with a slower, softer response on the Impala.
> - **Materials:** Clearcoat physical paint. Each featured car gets a live reflection cubemap, so poles, road and horizon move across the bodywork.
> - **Environment:** Terrain flattened around the road, layered mesas, instanced scrub, poles with sagging wires, cracked asphalt, and dust calculated directly from time.
> - **Lighting:** One low sun with a shadow map fitted to each shot, sky-based ambient light and contact shadows under the cars. Bridge shadows are softened and widely spaced to avoid harsh strobing.
>
> ### Image quality
> - **Motion blur:** A 180° shutter made by averaging several scene renders per frame in linear HDR. Start at 16 samples, rising to 32–64 for close passes and fast backgrounds. Sub-pixel jitter in the same samples provides antialiasing.
> - **Finishing:** Restrained bloom on lights and neon, filmic tone mapping, a light grade, and fine grain to limit sky banding.
>
> ### Rendering on the other computer
> - **Self-contained project:** Three.js and all dependencies pinned with a lockfile. Fonts and libraries are stored locally, with no CDN calls or absolute paths.
> - **Renderer:** Three.js `WebGLRenderer` (WebGL 2) in a pinned headless Chromium, driven by a Node script that works on Windows, macOS and Linux.
> - **Deterministic frames:** Every frame depends only on its frame number. Randomness is seeded, and there is no wall-clock time or accumulated simulation, so any frame can be rendered alone or out of order.
> - **Preflight:** Checks the GPU, float render targets, fonts and FFmpeg, and stops with a clear message if Chromium falls back to software rendering. It then renders one test frame per shot and projects the total time from that machine's own results.
> - **Resumable output:** Lossless 1920×1080 PNGs, skipping valid finished frames after an interruption.
> - **Encode:** H.264 High, 24 fps, yuv420p, BT.709 tags, CRF 14, slow preset, AAC 48 kHz audio at 320 kbps, fast start. The result must be exactly 480 frames and 20.000 seconds of video.
>
> ### Production order
> 1. Block all eight shots with simple shapes and lock timing and sign readability.
> 2. Build both cars and check them on a turntable from front, side, rear and three-quarter views.
> 3. Add environment, lighting, reflections and dust.
> 4. Add sound, then review a low-resolution preview of the full film.
> 5. Check full-resolution stills from every shot, plus short full-quality bursts of shots 2, 3 and 7.
> 6. Package the project with one preflight command and one render command.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | Cars look generic or toy-like | Cars get the largest share of the work. The Impala's rear and the Mustang's front come first, and close-ups avoid weaker angles. |
> | Signs can't be read at speed | Every sign gets a static or settling camera, large lettering and about 2 seconds on screen. |
> | Motion blur shows separate ghost images | Raise the sample count for that shot only. |
> | Render is too slow on the other machine | Lower samples in the least affected shots first. Resolution, frame rate and design stay fixed. |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1500000,
>   "particles": 3000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1.2,
>   "fullscreen_passes": 13
> }
> ```
>
> The 64 samples come straight from the plan's upper limit. The other nonzero values are my working estimates, since nothing has been built yet.
>
> - **`samples_per_pixel`:** Applies only to close passes and fast backgrounds. Other shots start at 16.
> - **`shadow_map_pixels`:** Assumes the single sun shadow map is 4096x4096.
> - **`scene_passes`:** One main view, plus the two cars' reflection cubemaps (12 face draws) refreshed once per output frame and spread over 64 samples. Refreshing them for every sample would make this 13.
> - **`fullscreen_passes`:** Bloom, tone mapping, grade and grain, run once per output frame. Adding each sample to the motion blur average is a further light blend per sample, not counted here.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that the final render happens on a different computer. I don't know its GPU, memory or operating system, so I planned for that uncertainty.
>
> The plan does imply some minimum capability:
>
> - **GPU:** A real hardware GPU with WebGL 2 and float render targets. I loosely had a mid-range dedicated desktop or laptop GPU in mind, but that was my working assumption, not something you told me. The 64 samples, roughly 1.5 million triangles and 4096x4096 shadow map are sized with that in mind.
> - **Integrated graphics:** It may well work, but much more slowly. I can't say how slowly without a test.
> - **No GPU:** Not a target. The preflight stops if Chromium falls back to software rendering, because the heavy shots would probably be impractical.
> - **Operating system:** Windows, macOS or Linux, with Node and the pinned Chromium able to run.
> - **Disk:** Enough space for 480 lossless 1920x1080 PNGs, likely a few GB.
>
> The render is offline, so the machine doesn't need to play the scene in real time. A slower GPU mostly means a longer render, not a different-looking film. The preflight's test frames will show the actual time on that machine, and if it's too slow, the plan lowers samples in the least affected shots first.
>
> If you know the GPU model, send it along and I can tune the sample counts to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Second Place: concept and final render plan

### Creative
- **Concept**: **Logline:** A teal 1959 Chevy Impala and a white 1968 Ford Mustang fastback race west on Route 66 toward a bridge only one of them can cross first.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Road:** One spline carries the road, signs, poles and bridge. Each car's position is a function of race time, and each shot maps to a race-time window. This keeps the lead order consistent across cuts while allowing time jumps. - **Cars:** Procedural geometry built at real dimensions, with no downloaded models. - Impala: about 5.36 m long, 3.02 m wheelbase. Mustang: about 4.66 m long, 2.74 m [...]
- **Image quality**: **Motion blur:** A 180° shutter made by averaging several scene renders per frame in linear HDR. Start at 16 samples, rising to 32–64 for close passes and fast backgrounds. Sub-pixel jitter in the same samples provides antialiasing. - **Finishing:** Restrained bloom on lights and neon, filmic tone mapping, a light grade, and fine grain to limit sky banding.
- **Rendering on the other computer**: **Self-contained project:** Three.js and all dependencies pinned with a lockfile. Fonts and libraries are stored locally, with no CDN calls or absolute paths. - **Renderer:** Three.js `WebGLRenderer` (WebGL 2) in a pinned headless Chromium, driven by a Node script that works on Windows, macOS and Linux. - **Deterministic frames:** Every frame depends only on its frame number. Randomness is [...]
- **Production order**: 1. Block all eight shots with simple shapes and lock timing and sign readability. 2. Build both cars and check them on a turntable from front, side, rear and three-quarter views. 3. Add environment, lighting, reflections and dust. 4. Add sound, then review a low-resolution preview of the full film. 5. Check full-resolution stills from every shot, plus short full-quality bursts of shots 2, 3 and [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Preflight:** Checks the GPU, float render targets, fonts and FFmpeg, and stops with a clear message if Chromium falls back to software rendering. It then renders one test frame per shot and projects the total time from that machine's own results.
- | Render is too slow on the other machine | Lower samples in the least affected shots first. Resolution, frame rate and design stay fixed. |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.643 |
| Triangles | 1,500,000 | 0.429 |
| Particles | 3,000 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.2 | 0.429 |
| Full-screen passes | 13 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.413** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 76.5 s | 76.2 s | 55.2 s | 2 | 814 | 0 | 8,391 | 5,657 | $0.1743 |
| 2 | 9.8 s | 9.3 s | 7.0 s | 4 | 8,664 | 814 | 930 | 562 | $0.0881 |
| 3 | 5.3 s | 5.0 s | 5.3 s | 4 | 959 | 9,478 | 465 | 0 | $0.0189 |
| **Total** | 91.6 s | 90.5 s |  | 10 | 10,437 | 10,292 | 9,786 | 6,219 | $0.2813 |
