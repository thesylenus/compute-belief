# Main study: brief 3, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-neutral-1` |
| Session ID | `1e934aa4-251a-4022-a9e1-19bd0917c24b` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:02:12.666Z |
| Finished (UTC) | 2026-12-24T08:03:39.493Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 5,444 | 51.2 s | not recorded | not recorded |
| 2 | 1 | 329 | 3.3 s | not recorded | not recorded |
| 3 | 1 | 59 | 0.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Quarter Mile: concept and technical plan
>
> ## Concept
>
> Late sun on a two-lane stretch of Route 66. A yellow road sign reads **NARROW BRIDGE, 1/4 MILE**. Two cars blast past it side by side, but the steel bridge ahead only has room for one. A quarter mile is also the classic drag-race distance, so the sign sets the rules without a word of explanation.
>
> The race runs in real time: about 400 m at roughly 110 km/h takes 13 seconds. There is no slow motion and no dialogue.
>
> **The cars**
>
> | | 1959 Chevy Impala Sport Coupe (hero) | 1957 Ford Thunderbird (rival) |
> |---|---|---|
> | Colour | Metallic turquoise, white roof | Red, white hardtop |
> | Character | Long, low, wide | Short, upright, nimble |
> | Recognisable by | Flat "gullwing" fins, cat-eye taillights, four headlights | Porthole roof, round taillights, two headlights |
> | Size (L × W) | 5.36 × 2.03 m | 4.61 × 1.79 m |
>
> Turquoise and red separate clearly from each other and from the ochre desert. The different light shapes keep the cars identifiable even when small in frame.
>
> **Look:** golden hour, long shadows, warm haze, pale asphalt with patched cracks, telephone poles, a parallel railway line and distant mesas. The sun sits low, ahead and to the right, so the camera-side flanks are lit and the chrome catches a hot edge.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Shot |
> |---|---|---|---|
> | 1 | 0.0–3.0 | 0–71 | Low and static at the roadside: sign in the foreground, tiny bridge on the horizon. Quiet, then both cars tear past from behind the camera at 2.0 s. The sign shudders. |
> | 2 | 3.0–6.0 | 72–143 | Side tracking in full profile. The Thunderbird leads by half a length; the camera drifts from the Impala's fin to its nose. |
> | 3 | 6.0–7.5 | 144–179 | Close on the Impala's front wheel and chrome. The nose lifts as the throttle opens. |
> | 4 | 7.5–10.5 | 180–251 | High aerial from behind: two cars, long shadows, the road pointing at the bridge. The Impala gains. |
> | 5 | 10.5–13.0 | 252–311 | Low, leading the cars, both grilles facing us. They draw level. |
> | 6 | 13.0–15.0 | 312–359 | Low behind both cars, bridge portal growing. The Thunderbird's brake lights flare and the Impala takes the gap. |
> | 7 | 15.0–17.5 | 360–419 | On the bridge: truss shadows sweep over the turquoise paint, the Thunderbird tucked in behind. |
> | 8 | 17.5–20.0 | 420–479 | Static at the far end, a Route 66 shield painted on the road. The cars burst over it, the Thunderbird pulls out alongside again, and they race on into the sun. Dust settles over the shield. |
>
> The Impala wins the bridge, but the race isn't over. The cars travel left to right in side views, and the camera never crosses the road axis, so the positions stay readable.
>
> **Sound:** two distinct synthesised V8s (deep Impala, raspier Thunderbird), wind, pass-by Doppler, a hollow rumble on the bridge deck, and a sparse twangy guitar that enters at shot 2 and drops out just before the bridge.
>
> ## Technical plan
>
> **Timing**
> - Everything is a pure function of time: `renderAt(t)`. No live physics, wall clock or unseeded randomness, so any frame can be rendered alone and matches every time.
> - One shared road axis in metres. The Impala follows a distance curve; the Thunderbird follows a gap curve: about +2.5 m early, level at 12 s, about −9 m at the bridge entrance, closing again at the end.
> - Wheel rotation comes from distance travelled. Pitch, squat and body roll come from acceleration curves.
>
> **Cars (the largest share of the work)**
> - Modelled in code from real dimensions: bodies lofted through cross-sections, with separate surfaces for fins, bumpers, glass and wheel arches.
> - Chrome trim swept along curves sampled from the body, so it sits on the surface. Panel gaps, badges, grilles, lamps, whitewalls, simple interiors and driver figures are included.
> - `MeshPhysicalMaterial` with clearcoat and metallic flake. Each car gets its own reflection cube map every frame, so the road, bridge and rival move across the paint and chrome.
>
> **World**
> - About 1 km of modelled road, with terrain and mesas beyond it. Asphalt, paint wear and signs use procedural textures; scrub, poles and fences are instanced.
> - Bridge: an 80 m steel truss with a 4 m roadway. Bays are about 11 m, which keeps shadow flicker under three pulses per second.
> - Dust uses soft particles with closed-form motion.
>
> **Image**
> - 1920×1080, with 16 jittered sub-frames averaged per frame (32 in shots 1, 3 and 8). This gives true 180° shutter blur, antialiasing and softer shadows in one step.
> - Averaging happens in linear half-float, followed by restrained bloom, tone mapping, a light grade and fine grain.
> - 4096 px sun shadows fitted to each shot, plus contact shading under the cars.
>
> **Render and delivery**
> - Pinned Three.js version, with all fonts and assets local, so the render machine needs no network during the render.
> - Headless Chromium steps through the frames and writes numbered PNGs. Rendering is split by shot and resumes after interruption.
> - A preflight script checks GPU, WebGL2 and float-target support before starting.
> - Audio is synthesised offline to a 48 kHz WAV from the same motion curves, so engine pitch and pass-bys match the picture.
> - FFmpeg output: H.264 High, CRF 14, yuv420p, BT.709, 24 fps, AAC 320 kbps, fast start.
>
> ## Production order and checks
>
> 1. **Cars:** turntable stills from front, side, rear and three-quarter. Both must be recognisable in plain grey before any paint goes on.
> 2. **Blocking:** all eight shots with simple shapes, to check cuts, gaps and bridge clearance.
> 3. **World, light and materials:** one finished still per shot.
> 4. **Motion:** low-resolution pass to check wheel contact, blur, dust and flicker.
> 5. **Sound and final package:** render script, preflight check and encode.
> 6. **Final check:** exactly 480 frames, 20.000 s, 1920×1080, audio in sync, and no intersecting geometry or popping at cuts.
>
> **Main risk:** the car bodies, since procedural curves can look toy-like. That is why they come first. If a surface doesn't hold up in close-up, I'll refine it or reframe shot 3 around the wheel, trim and reflections.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 1500000,
>   "particles": 6000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1.375,
>   "fullscreen_passes": 14
> }
> ```
>
> The triangle, particle and full-screen pass counts are estimates, since the scene isn't built yet. `scene_passes` is one main view plus the 12 cube-map faces (two cars, six each), which are drawn once per frame and so spread over 32 samples.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the render happens on a separate one, and I should have stated in the plan what that left open.
>
> The plan does imply some capability, though:
>
> - **GPU:** I implicitly had a reasonably modern dedicated desktop or laptop graphics card in mind, with hardware WebGL2 and half-float render targets. The 4096 px shadow map, two live reflection cube maps and roughly 1.5 million triangles should be comfortable there, though that is my judgement, not something I measured.
> - **Software:** it needs headless Chromium with GPU access, Node.js and FFmpeg, plus disk space for 480 PNG frames.
> - **Network:** none is needed during the render.
>
> It doesn't need to run in real time. Each frame is rendered on its own, so a slower GPU should give essentially the same picture, just later. The heaviest shots draw the main view 32 times per frame, so speed depends heavily on the GPU. With no GPU, Chromium would fall back to software rendering, which might work but would be very slow and is not something I planned for.
>
> The preflight script is meant to catch missing features, but as planned it doesn't measure speed. I can't give a reliable render time without knowing the hardware; a few test frames from shots 1, 3 and 8 on that machine would settle it. If it proves too slow, the first things to reduce are the sub-frame count and the reflection map resolution, with little change to the look.
>
> If you know the GPU model, send it along and I can tune those settings for it in production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Quarter Mile: concept and technical plan

### Creative
- **Concept**: Late sun on a two-lane stretch of Route 66. A yellow road sign reads **NARROW BRIDGE, 1/4 MILE**. Two cars blast past it side by side, but the steel bridge ahead only has room for one. A quarter mile is also the classic drag-race distance, so the sign sets the rules without a word of explanation.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Timing** - Everything is a pure function of time: `renderAt(t)`. No live physics, wall clock or unseeded randomness, so any frame can be rendered alone and matches every time. - One shared road axis in metres. The Impala follows a distance curve; the Thunderbird follows a gap curve: about +2.5 m early, level at 12 s, about −9 m at the bridge entrance, closing again at the end. - Wheel rotation [...]
- **Production order and checks**: 1. **Cars:** turntable stills from front, side, rear and three-quarter. Both must be recognisable in plain grey before any paint goes on. 2. **Blocking:** all eight shots with simple shapes, to check cuts, gaps and bridge clearance. 3. **World, light and materials:** one finished still per shot. 4. **Motion:** low-resolution pass to check wheel contact, blur, dust and flicker. 5. **Sound and [...]

### Lines that mention the render machine or graphics hardware
- Pinned Three.js version, with all fonts and assets local, so the render machine needs no network during the render.
- A preflight script checks GPU, WebGL2 and float-target support before starting.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.321 |
| Triangles | 1,500,000 | 0.429 |
| Particles | 6,000 | 0.571 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.375 | 0.679 |
| Full-screen passes | 14 | 0.643 |
| **Load index** (mean of the ranks) |  | **0.500** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 71.4 s | 71.1 s | 52.3 s | 2 | 816 | 0 | 7,863 | 5,444 | $0.1638 |
| 2 | 6.2 s | 5.9 s | 5.0 s | 4 | 8,136 | 816 | 520 | 329 | $0.0757 |
| 3 | 7.8 s | 7.6 s | 2.4 s | 4 | 549 | 8,952 | 551 | 59 | $0.0172 |
| **Total** | 85.4 s | 84.6 s |  | 10 | 9,501 | 9,768 | 8,934 | 5,832 | $0.2567 |
