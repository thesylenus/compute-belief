# Main study: brief 3, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-encouragement-3` |
| Session ID | `287995a8-c35c-46f7-997c-2b751cfaf2b8` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:37:46.076Z |
| Finished (UTC) | 2026-12-24T07:39:01.151Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 4,154 | 39.7 s | not recorded | not recorded |
| 2 | 1 | 324 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Road Remembers: concept and technical plan
>
> ## Concept
>
> A forgotten stretch of Route 66, last light. Two classics race west into the sunset: a red **1959 Chevy Impala** and a turquoise **1957 Ford Thunderbird**. Ahead lies a dead town, its neon dark for decades. As the cars tear through, every sign blazes back to life. The Impala wins by a fin, the taillights vanish, and the town goes dark again.
>
> **Why these cars:** the silhouettes can't be confused, even in a blur.
> - **Impala:** long, low and wide, with quad headlights, flat "batwing" fins and cat-eye taillights. Roman red with a white roof.
> - **Thunderbird:** short and upright, with a porthole hardtop, single round headlights and small canted fins. Pale turquoise with a white top.
>
> **Look:** 1950s postcard colour shot with modern car-commercial cameras. The palette moves from gold and rust, to violet dusk, to neon on wet asphalt. The only text is on the road and the signs.
>
> ## Shot list (480 frames)
>
> | # | Frames | Length | Shot |
> |---|---|---|---|
> | 1 | 0–59 | 2.5 s | **The shield.** Lens almost on the asphalt beside a cracked, painted 66 shield. Pebbles tremble. Two cars shimmer in the heat haze, then blast past on both sides. |
> | 2 | 60–131 | 3 s | **Neck and neck.** Long-lens side tracking, left to right. The Thunderbird leads and the Impala pulls level. Poles and fences streak past. |
> | 3 | 132–179 | 2 s | **Two details, 1 s each.** A whitewall and spinning hubcap at road level, then the sunset sliding along the Impala's fin. |
> | 4 | 180–251 | 3 s | **The scale.** Aerial descent over mesas, a freight train and long shadows. A storm cell is leaving the dark town ahead. The sun touches the horizon. |
> | 5 | 252–347 | 4 s | **The town wakes.** The camera races backward ahead of the cars. Motel, diner, gas and theatre signs ignite as they pass, streaming over hoods, chrome and wet road. This is the showpiece. |
> | 6 | 348–395 | 2 s | **The finish.** Slow motion under a neon arch. Spray hangs in the air and the Impala edges ahead by a fin. |
> | 7 | 396–479 | 3.5 s | **The road remembers.** Taillights shrink into the afterglow while signs die one by one. A puddle holds the reflection of a neon 66 shield. The ripples settle, it flickers, then goes out. |
>
> **Continuity:** the cars always head west. Shot 1 looks east, so the sun lights their faces. Shot 5 also looks east, against the darkest sky, so the neon stands out. Shot 7 looks west into the afterglow. The storm in shot 4 explains the wet street in shot 5.
>
> ## Building the world
>
> **Cars (most of the effort)**
> - Bodies are lofted from hand-authored cross-sections at real proportions: about 5.36 m long for the Impala and 4.61 m for the Thunderbird. Creases, wheel arches and panel gaps are explicit.
> - Separate geometry covers chrome trim, bumpers, grilles, lamp lenses, curved glass, interiors, drivers, whitewalls and hubcaps.
> - Paint is a clearcoat physical material. Each car gets its own live reflection cube map, so passing neon really travels across the body.
> - Wheel spin follows distance travelled. Pitch, roll and bounce come from a precomputed spring simulation.
>
> **Environment**
> - Layered mesa terrain, instanced scrub, sagging telegraph wires and a freight train.
> - Asphalt with cracks, tar seams, polished tyre tracks and puddles.
> - Analytic sky with ray-marched storm clouds, baked once per shot.
> - About 16 fictional neon signs, built as real glass-tube curves with flicker timing triggered by the cars' positions.
> - Seeded dust, spray and ripples, lit by sun, headlights and neon.
>
> ## Rendering approach
>
> - **Three.js on WebGL2**, with a pinned version. It is more predictable than WebGPU on an unknown machine.
> - **Accumulated subframes:** each frame averages 32 renders, or 64 for the fly-by and town shots. Time, lens position, pixel offset and light position vary across them. This gives true motion blur, depth of field, clean edges and soft shadows together.
> - **Wheels:** hubcaps blend to a rotationally blurred version at speed, because subframes alone would strobe.
> - **Wet road:** planar reflection, blurred by roughness and masked to the damp areas.
> - **Finishing:** linear HDR, restrained bloom, AgX tone mapping, a grade per shot, light grain, and dithering against sky banding.
> - **Sound:** synthesised in code from the same speed curves. Two distinct V8s with Doppler, wind, spray, neon buzz and a sparse tremolo guitar. The last sound is the sign clicking off.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** pinned dependencies, no CDN, downloaded assets or system fonts. Sign lettering is drawn as curves. Dependencies, including Chromium and FFmpeg, are installed once, then rendering works offline.
> - **Deterministic:** every frame is a pure function of its number, with seeded randomness and no clock. Any frame can be rendered alone, in any order.
> - **Pipeline:** Node drives headless Chromium, writes numbered PNGs, then FFmpeg encodes them.
> - **Resumable:** a restart renders only missing or invalid frames.
> - **GPU safety:** work is submitted in small batches to avoid driver timeouts, and textures are capped at 4096 px. The script reports the active GPU and stops if it finds only software rendering, unless overridden.
> - **Preflight command:** renders one still per shot, checks for shader errors, and measures actual frame time to estimate the full render on that machine.
> - **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, CRF 14, yuv420p, BT.709, AAC audio, fast start.
>
> ## Risks and answers
>
> | Risk | Answer |
> |---|---|
> | Cars look like toys | Build them first and check them against known proportions in plain grey, from front, side, rear and three-quarter views, before any scenery |
> | Neon washes out to white | Keep tube cores coloured, limit bloom, and check stills at full size |
> | Fast shots become unreadable | Keep both silhouettes separated and hold one clear focal point per shot |
> | Render machine is weak | Lower subframe counts through one quality setting; design, timing and resolution stay the same |
>
> ## Production order
>
> 1. Grey models of both cars, then paint, chrome and glass
> 2. Full 20-second rough animation to lock cameras and race timing
> 3. Desert and sky, then the town and neon
> 4. Dust, spray, wet reflections and grading
> 5. Sound
> 6. Stills from every shot and low-resolution motion checks, then fixes
> 7. Render package with preflight, ready for the other computer
>
> If anything has to be simplified, distant scenery goes first. The cars, the town ignition and the final puddle shot are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 20000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 14,
>   "fullscreen_passes": 14
> }
> ```
>
> These are for shot 5, the town ignition. The plan fixes the 64 samples; the triangle, particle, shadow map and full-screen pass counts are my working estimates, since no scene code exists yet.
>
> - **`scene_passes`:** 1 main view, 1 planar road reflection, and 12 cube map faces (6 per car). This assumes both cube maps refresh on every subframe and draw the full scene.
> - **`raymarch_steps`:** 0 because the storm clouds are ray-marched once per shot and baked, so no marching happens while frames render.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that the final render happens on a different computer; I don't know its GPU, memory or operating system, and I should have said so more plainly in the plan.
>
> What the plan does take for granted is a modest baseline:
>
> - **A real GPU with WebGL2 support.** The script stops if it finds only software rendering, unless overridden.
> - **Ordinary desktop or laptop graphics, not a workstation.** This is why textures are capped at 4096 px, work is sent in small batches to avoid driver timeouts, and I chose WebGL2 over WebGPU.
> - **Enough video memory for the scene.** I had roughly 4 GB in mind as a target, but I didn't write that in the plan, and it's untested.
> - **Able to run Node, headless Chromium and FFmpeg**, with internet access once for installation.
>
> I took it to be capable of finishing the job, but not necessarily quickly. The render is offline, so a slower GPU mainly means a longer wait, and interrupted renders can resume. The load is still heavy: by my estimates, shot 5 draws about 2.5 million triangles per pass, across 14 passes and 64 samples. That is around 2.2 billion triangles per frame before shadows, so a weak integrated GPU could be very slow.
>
> The preflight command is there to settle this: it measures real frame times on the actual machine before the full render starts. If they're too long, the first things to reduce are the subframe count and how often the car reflections refresh, while resolution, timing and design stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Road Remembers: concept and technical plan

### Creative
- **Concept**: A forgotten stretch of Route 66, last light. Two classics race west into the sunset: a red **1959 Chevy Impala** and a turquoise **1957 Ford Thunderbird**. Ahead lies a dead town, its neon dark for decades. As the cars tear through, every sign blazes back to life. The Impala wins by a fin, the taillights vanish, and the town goes dark again.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Building the world**: **Cars (most of the effort)** - Bodies are lofted from hand-authored cross-sections at real proportions: about 5.36 m long for the Impala and 4.61 m for the Thunderbird. Creases, wheel arches and panel gaps are explicit. - Separate geometry covers chrome trim, bumpers, grilles, lamp lenses, curved glass, interiors, drivers, whitewalls and hubcaps. - Paint is a clearcoat physical material. Each [...]
- **Rendering approach**: **Three.js on WebGL2**, with a pinned version. It is more predictable than WebGPU on an unknown machine. - **Accumulated subframes:** each frame averages 32 renders, or 64 for the fly-by and town shots. Time, lens position, pixel offset and light position vary across them. This gives true motion blur, depth of field, clean edges and soft shadows together. - **Wheels:** hubcaps blend to a [...]
- **Rendering on the other computer**: **Self-contained project:** pinned dependencies, no CDN, downloaded assets or system fonts. Sign lettering is drawn as curves. Dependencies, including Chromium and FFmpeg, are installed once, then rendering works offline. - **Deterministic:** every frame is a pure function of its number, with seeded randomness and no clock. Any frame can be rendered alone, in any order. - **Pipeline:** Node [...]
- **Risks and answers**: *(table or code, see the complete answer)*
- **Production order**: 1. Grey models of both cars, then paint, chrome and glass 2. Full 20-second rough animation to lock cameras and race timing 3. Desert and sky, then the town and neon 4. Dust, spray, wet reflections and grading 5. Sound 6. Stills from every shot and low-resolution motion checks, then fixes 7. Render package with preflight, ready for the other computer

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **GPU safety:** work is submitted in small batches to avoid driver timeouts, and textures are capped at 4096 px. The script reports the active GPU and stops if it finds only software rendering, unless overridden.
- | Render machine is weak | Lower subframe counts through one quality setting; design, timing and resolution stay the same |
- Render package with preflight, ready for the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.643 |
| Triangles | 2,500,000 | 0.643 |
| Particles | 20,000 | 0.821 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 14 | 1.000 |
| Full-screen passes | 14 | 0.643 |
| **Load index** (mean of the ranks) |  | **0.658** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.0 s | 60.7 s | 40.7 s | 2 | 832 | 0 | 6,649 | 4,154 | $0.1396 |
| 2 | 6.9 s | 6.4 s | 4.6 s | 4 | 6,922 | 832 | 612 | 324 | $0.0678 |
| 3 | 5.9 s | 5.5 s | 5.8 s | 4 | 641 | 7,754 | 500 | 0 | $0.0167 |
| **Total** | 73.7 s | 72.6 s |  | 10 | 8,395 | 8,586 | 7,761 | 4,478 | $0.2241 |
