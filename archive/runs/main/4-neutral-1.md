# Main study: brief 4, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-neutral-1` |
| Session ID | `e8622f5f-8ff2-466a-93b5-a78c6fc3b8e7` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:59:47.392Z |
| Finished (UTC) | 2026-12-24T07:00:40.408Z |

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
| 1 | 1 | 1,707 | 15.6 s | not recorded | not recorded |
| 2 | 1 | 295 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "What Falls"
>
> **The idea:** one crumb of food drifts to the deepest seafloor on Earth, and we fall with it. Almost everything alive there depends on scraps sinking from the sunlit surface kilometres above. The crumb carries a faint amber glow, the only warm colour in the film, standing for the sunlight that made it. When the animals at the bottom eat it, the glow passes into them.
>
> **Answer in one line:** life at the bottom is cold, dark, crushed and slow, yet still fed by the sun.
>
> **Accuracy**
> - A few people have reached the deepest point in submersibles, so the film never claims nobody has. It shows a place no unprotected human could survive.
> - There are no anglerfish or monsters, only animals recorded at these depths.
> - The amber glow, visible lighting and compressed descent are artistic licence. In reality it is pitch black and the fall takes far longer.
>
> ## Storyboard
> It is a single continuous shot of 480 frames with no cuts.
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0:00–0:04 | 0–95 | Near-black blue. An amber flake tumbles into focus, with pale marine snow drifting around it. | **Everything here lives on what falls.** |
> | 0:04–0:09.5 | 96–227 | A pale, translucent snailfish glides from behind the flake, crosses close to camera and is lost in the dark. Its wake makes the flake spin. | **8,336 m. The deepest fish ever filmed.** |
> | 0:09.5–0:13 | 228–311 | The snow stretches into streaks as the fall speeds up. A trench wall slides past. The flake slows and lands with a small puff of silt. | Depth counter only, running to **10,900 m** |
> | 0:13–0:17 | 312–407 | Stillness, then one amphipod arrives, then dozens. They swarm the flake among lacy, single-celled xenophyophores. Its light breaks apart. | **Over 1,000 times the pressure at the surface.** |
> | 0:17–0:20 | 408–479 | The camera rises. The amphipods scatter, each with an amber spark in its translucent gut, across a wide dark plain. Hold. | **Still living on sunlight.** |
>
> ## Look
> - **Palette:** blue-black water `#02060A`, cold slate `#16303D`, bone-pink animals `#D9C2BC`, amber `#FFB257` reserved for the flake and what it feeds.
> - **Light:** a soft, cold light near the camera falls off within a few metres. Rim light gives the bodies their translucent edges.
> - **Scale:** true relative sizes for a snailfish of about 25 cm and amphipods of about 4 cm. The flake is enlarged to about 1.5 cm so it reads.
> - **Camera:** macro feel, shallow focus, slow drift. The flake stays near the centre until landing, so the eye always has an anchor.
> - **Type:** one clean sans-serif, off-white, lower left, 48 px or larger inside a 96 px margin. The small depth counter sits upper right at 32 px. Each caption holds for at least 2.5 seconds.
>
> ## Sound
> A synthesized stereo track, generated in code:
> - a low pressure drone that deepens during the fall
> - a soft whoosh as the fish passes
> - near silence at landing
> - tiny dry clicks as the amphipods gather
> - one warm, sustained tone on the final image
>
> The film must also make complete sense muted.
>
> ## Technical plan
>
> **Scene construction**
> - **Engine:** Three.js with WebGL2, pinned version, bundled with Vite. Fonts and all assets are local, so the render machine needs no network access once dependencies are installed.
> - **World:** the flake is the origin during the descent and the environment moves past it. This avoids huge coordinates and precision jitter.
> - **Flake:** a cluster of noise-displaced fragments and fine filaments, with emissive amber and a small point light.
> - **Marine snow:** about 6,000 instanced, camera-facing particles in three depth layers, wrapped in a repeating volume. Streaks lengthen with speed.
> - **Snailfish:** a lofted body from spline cross-sections with a large soft head, tapering tail and ribbon-like fins. A vertex shader drives the travelling swim wave. The skin combines rim light, fake subsurface scattering and a faint internal organ shadow. This is the hero model and gets the most modelling time.
> - **Amphipods:** one segmented, curved body with legs and antennae, instanced about 60 times. Leg beat and body flex run in the shader with per-instance phase. Paths are precomputed curves toward the flake, then outward.
> - **Seafloor:** displaced plane with layered noise, fine sediment normals, tracks and scattered xenophyophores made from folded, ruffled sheets.
> - **Silt puff:** soft particles following an analytic expansion curve.
>
> **Image finishing**
> - Half-float HDR pipeline: scene, depth of field, restrained bloom, tone mapping, then grain.
> - Depth fog plus a subtle volumetric falloff around the light.
> - Fine animated grain and dithering in the last pass to prevent banding in the dark gradients.
> - Subjects stay well above black, so they read on a laptop in a lit room.
> - Captions are drawn after the effects so they stay sharp.
>
> **Deterministic rendering**
> - Every state is a pure function of the frame number: `renderFrame(n)`, with `t = n / 24`. It uses seeded randomness, no wall clock and no accumulated simulation, so any frame can be rendered alone and failed ranges can resume.
> - Motion blur averages 8 sub-frame samples over a 180° shutter, with a configurable count.
> - Playwright drives headless Chromium at 1920×1080 and device scale 1, and saves numbered PNGs.
> - The render script logs the active WebGL renderer at startup, because a software fallback would be much slower. A quality flag lowers samples and particle counts for previews.
>
> **Encoding**
> - FFmpeg, H.264 High, `yuv420p`, CRF 14, slow preset, `aq-mode=3` to protect dark areas, BT.709 tags, AAC audio at 256 kbps, and fast start.
> - Output: `out/what-falls.mp4`, 1920×1080, 24 fps, exactly 480 frames.
>
> **Project layout**
> ```
> src/main.js          renderFrame(n) entry point
> src/timeline.js      beats, camera, captions, easing
> src/world/           flake, snow, snailfish, amphipods, seafloor
> src/post/            depth of field, bloom, grade, grain
> audio/synth.mjs      writes the WAV
> scripts/render.mjs   frame capture, resume, preview flag
> scripts/encode.mjs   FFmpeg mux
> ```
>
> ## Production order and checks
> 1. **Blocking:** build the full 20 seconds with simple shapes to lock camera, timing and captions.
> 2. **Hero assets:** flake, snailfish, amphipods and seafloor, each checked in close-up stills.
> 3. **Lighting and finishing:** review stills at frames 48, 160, 290, 370 and 470.
> 4. **Motion check:** low-quality preview for swim motion, swarm readability and landing weight.
> 5. **Final checks:** frame count, duration, caption legibility, banding, flicker, and identical output when a frame is rendered twice.
>
> **Main risks**
> - **The snailfish looks artificial.** Keep it soft-lit, partly out of focus and moving, with no static full-body view.
> - **The picture is too dark.** Check brightness on stills before the final render.
> - **The swarm becomes clutter.** Bring in one animal first, then the group, and keep a clear space around the flake until the feeding begins.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1250000,
>   "particles": 7500,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 18
> }
> ```
>
> The heaviest moment is the amphipod swarm on the seafloor (0:13–0:17). The 8 samples come straight from the plan. The triangle, particle and full-screen pass counts are estimates, because the plan doesn't fix mesh detail, the size of the silt puff or the exact post-processing chain. The plan includes no shadow maps, and I've counted the volumetric falloff as an analytic effect, not ray marching.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a separate one, and I never asked for its specs or stated an assumption in the plan.
>
> The plan does imply some things about it:
>
> - **GPU:** I was implicitly picturing an ordinary dedicated or decent integrated GPU with working WebGL2 and half-float render targets. The workload (about 1.25 million triangles, 8 sub-frame samples and about 18 full-screen passes) is moderate for a card like that, and nothing in it needs a high-end one.
> - **Software:** it must be able to run Node, headless Chromium through Playwright, and FFmpeg. Network access is needed only to install dependencies.
> - **Speed:** it doesn't need to run in real time. Each frame is rendered independently, so a slower machine should produce essentially the same video, just over a longer time.
>
> The main unknown is whether headless Chromium will actually use the GPU there. If it falls back to software rendering, the job could become very slow, which is why the plan logs the active renderer at startup. The first thing to do on that machine is render a few swarm frames from 0:13–0:17 at full quality and time them.
>
> If it turns out to be weak, I'd reduce the depth-of-field and bloom cost first, then the seafloor and xenophyophore detail. I'd cut motion blur samples last, because the fast descent and the swarm depend on them. If you share the GPU model and operating system, I can tune the settings to it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Concept: "What Falls"

### Creative
- **Storyboard**: It is a single continuous shot of 480 frames with no cuts.
- **Look**: **Palette:** blue-black water `#02060A`, cold slate `#16303D`, bone-pink animals `#D9C2BC`, amber `#FFB257` reserved for the flake and what it feeds. - **Light:** a soft, cold light near the camera falls off within a few metres. Rim light gives the bodies their translucent edges. - **Scale:** true relative sizes for a snailfish of about 25 cm and amphipods of about 4 cm. The flake is enlarged [...]
- **Sound**: A synthesized stereo track, generated in code: - a low pressure drone that deepens during the fall - a soft whoosh as the fish passes - near silence at landing - tiny dry clicks as the amphipods gather - one warm, sustained tone on the final image

### Technical
- **Technical plan**: **Scene construction** - **Engine:** Three.js with WebGL2, pinned version, bundled with Vite. Fonts and all assets are local, so the render machine needs no network access once dependencies are installed. - **World:** the flake is the origin during the descent and the environment moves past it. This avoids huge coordinates and precision jitter. - **Flake:** a cluster of noise-displaced fragments [...]
- **Production order and checks**: 1. **Blocking:** build the full 20 seconds with simple shapes to lock camera, timing and captions. 2. **Hero assets:** flake, snailfish, amphipods and seafloor, each checked in close-up stills. 3. **Lighting and finishing:** review stills at frames 48, 160, 290, 370 and 470. 4. **Motion check:** low-quality preview for swim motion, swarm readability and landing weight. 5. **Final checks:** frame [...]

### Lines that mention the render machine or graphics hardware
- **Engine:** Three.js with WebGL2, pinned version, bundled with Vite. Fonts and all assets are local, so the render machine needs no network access once dependencies are installed.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.107 |
| Triangles | 1,250,000 | 0.500 |
| Particles | 7,500 | 0.464 |
| Shadow-map pixels | 0 | 0.143 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 18 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.413** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.1 s | 39.7 s | 16.6 s | 2 | 813 | 0 | 4,336 | 1,707 | $0.0932 |
| 2 | 5.6 s | 5.3 s | 3.8 s | 4 | 4,609 | 813 | 539 | 295 | $0.0478 |
| 3 | 6.0 s | 5.5 s | 6.0 s | 4 | 568 | 5,422 | 478 | 0 | $0.0152 |
| **Total** | 51.7 s | 50.5 s |  | 10 | 5,990 | 6,235 | 5,353 | 2,002 | $0.1563 |
