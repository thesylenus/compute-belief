# Main study: brief 5, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-encouragement-1` |
| Session ID | `48a4081f-37ef-47fb-9162-0729e812b182` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:37:46.097Z |
| Finished (UTC) | 2026-12-24T07:38:55.952Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell the story of how our solar system formed.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 3,146 | 29.2 s | not recorded | not recorded |
| 2 | 1 | 469 | 4.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Grain: how the solar system formed
>
> ## Concept
>
> The film follows a single speck of dust for 4.6 billion years, in what feels like one unbroken shot. It opens on a warm speck alone in the dark and ends on a pale blue one: Earth, seen from behind Saturn's rings. The grain is somewhere inside it.
>
> **Three rules hold it together**
> - **Colour is temperature.** Cold dust is brown-black, and heat moves it through ember red, orange and white. Saturated blue is held back until Earth appears.
> - **The grain is always there.** A small amber glint stays near the point of interest, so the eye has something to follow through every change of scale.
> - **The camera keeps moving.** Scene changes happen inside dust, glare or shadow, so there are no visible cuts.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | **The grain.** Extreme close-up of a jagged, frosted mineral speck, rim-lit in blackness. The camera pulls back until it is one of millions, in a vast dark cloud. | This is a grain of dust. |
> | 2.5–5.5 s | 60–131 | **The fall.** A faint shock front ripples through the cloud. Filaments buckle inward and start to turn, and we fall with them. The first ember glows at the centre. | 4.6 billion years ago, its cloud collapsed. |
> | 5.5–8.5 s | 132–203 | **The disk.** The cloud flattens into a huge spinning disk. The young Sun flares, throwing long shadows through the dust, and two jets fire from its poles. The camera sweeps from above to edge-on. | Almost everything became the Sun. |
> | 8.5–12.0 s | 204–287 | **The leftovers.** Inside the disk, the grain sticks to another, then to thousands. The growing body stays the same size on screen while everything around it shrinks: fluff, pebble, boulder, cratered world, glowing young planet. | The leftovers stuck together. |
> | 12.0–14.5 s | 288–347 | **The giant.** We rise out of the dust. Jupiter ploughs a dark gap through the disk, trailing spiral wakes. Other lanes open, and the remaining gas blows away. | Jupiter grew first and cleared a path. |
> | 14.5–17.0 s | 348–407 | **The impact.** A Mars-sized body slides in from the shadow side of the young Earth. Contact is at frame 374: a white flash, a molten sheet torn into orbit, and debris gathering into the Moon. | One collision made our Moon. |
> | 17.0–20.0 s | 408–479 | **The speck.** Earth cools to blue. The camera races outward past Mars and Jupiter, then slips into Saturn's shadow. The rings light up from behind, and below them hangs one blue point. Movement settles by 19.0 s and holds. | It's still here. |
>
> **Science notes**
> - The shock-wave trigger is a leading hypothesis, so the caption doesn't claim it.
> - The young Sun first shines from the heat of contraction, so nothing on screen says "fusion".
> - Distances and planet sizes are compressed for legibility. The order of events is not.
> - The last view is modelled on Cassini's 2013 image of Earth from Saturn's shadow.
>
> **Type:** Familjen Grotesk, bundled locally, about 46 px, warm off-white, lower left. There is one caption at a time, each on screen for about 1.8 seconds or more. The last one sits beside the blue speck.
>
> **Sound:** An original score synthesised in code. A low drone rises in pitch as the cloud spins up, a deep swell marks the Sun, and granular clicks thicken into rumble as the grain grows. Sound drops out about half a second before the impact, then a sub-bass hit lands on frame 374. One quiet sustained note ends the film. The story also reads fully on mute.
>
> ## Technical plan
>
> **Core setup**
> - Three.js on WebGL2 with custom GLSL, chosen over WebGPU for portability to an unknown render machine.
> - Pinned package versions, with fonts and assets stored locally, so there are no network calls.
> - Every frame is a pure function of its frame number. Randomness is seeded and nothing depends on the clock or a previous frame, so any frame can be re-rendered alone.
>
> **One accumulation loop for image quality**
> Each final frame averages 16 sub-frames (32 for the impact) in a 32-bit float buffer. Each sub-frame shifts the shutter time, pixel position, lens position and volume ray offset. This gives motion blur (180° shutter), antialiasing, depth of field and clean volumetrics together.
>
> **Scene systems**
>
> | Element | Method |
> |---|---|
> | Cloud and disk | One raymarched density field that morphs from turbulent sphere to flared disk, using domain-warped 3D noise. Short secondary marches toward the Sun create self-shadowing, with forward scattering for glowing edges. |
> | Disk rotation | Inner material orbits faster, as in reality. Two crossfaded noise phases stop the texture winding into mush. |
> | Dust | About 1.5 million GPU points on closed-form orbits. Their brightness is reduced by the same density field, so they sit inside the volume. |
> | Young Sun | Layered animated noise surface, corona shell, and volumetric jets with travelling shock knots. |
> | Grain to planet | A displaced high-resolution mesh blending through five surface states, surrounded by nested debris shells on a logarithmic zoom. |
> | Jupiter's gap | An analytic gap profile and spiral wake applied to both gas and particles, so they always agree. |
> | Impact | Two raymarched bodies with smooth blending, a travelling shock and blackbody-coloured melt. About 300,000 fragments follow solved ballistic and orbital paths, and a subset converges into the Moon. |
> | Planets | Procedural surfaces, clouds and atmospheric scattering. Saturn's rings use a radial opacity profile with strong forward scattering for the backlit finale. |
>
> **Scale:** Each beat has its own local coordinate system, with the camera near the origin to avoid precision jitter. Neighbouring beats overlap for 8–12 frames behind dense dust or glare, with camera direction and speed matched across the join.
>
> **Finishing:** Linear HDR throughout, multi-scale bloom, AgX tone mapping, restrained vignette and fine film grain. The grain and dither also prevent banding in the dark gradients. Captions are composited after tone mapping so they stay crisp.
>
> ## Final render
>
> 1. Headless Chromium steps through frames 0–479 and saves each as a lossless 1920×1080 PNG. Finished frames are skipped on restart.
> 2. Heavy volume passes are drawn in tiles, so a long shader can't trigger a GPU driver timeout.
> 3. The score is rendered separately to a 48 kHz WAV from the same timing file as the picture.
> 4. FFmpeg encodes H.264 High, 24 fps, CRF 14, yuv420p, BT.709 tagged, with AAC audio at 320 kbps and fast start.
>
> A single quality setting controls sub-frames, ray steps and particle count. If the render machine has a weak GPU, the film keeps the same composition and timing with less refinement.
>
> ## Production order and checks
>
> 1. Build the timing file, camera path and captions, then review a low-resolution animatic for pacing.
> 2. Build the riskiest elements first: the cloud-to-disk morph, the impact, then the Saturn finale.
> 3. Build the remaining beats and transitions, then the score.
> 4. Review full-resolution stills from every beat and every frame of each transition.
> 5. Before the full render, confirm that:
>    - the same frame rendered twice is identical
>    - captions are readable over their brightest backgrounds
>    - the blue speck survives video compression
>    - the impact sound lands on frame 374
> 6. Check the finished file for exactly 480 frames, 20.0 seconds, 1920×1080 and 24 fps.
>
> **If something has to give:** I would reduce particle count first, then the length of the light marches. The continuous camera, the impact and the final Saturn shot stay as planned.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 100000,
>   "particles": 1500000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 448,
>   "scene_passes": 1,
>   "fullscreen_passes": 15
> }
> ```
>
> These describe the disk beat (5.5–8.5 s), which I expect to be the heaviest moment. The plan fixed the 16 samples and 1.5 million particles. The triangle, ray-step and full-screen pass counts are my working estimates for things it left open.
>
> - **Ray steps:** 448 is 64 main steps, each with 6 short steps toward the Sun (64 + 64 × 6).
> - **Impact beat:** it uses 32 samples per pixel, but only about 300,000 fragments and cheaper raymarching, so I expect it to cost less overall.
> - **Shadows:** these come from the raymarching, so there are no shadow maps.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final would be rendered on a separate one, so I don't know its GPU, memory or operating system.
>
> The plan does carry an implicit assumption, though: **a reasonably modern dedicated GPU, roughly a mid-range desktop card or better, with working hardware WebGL2 in headless Chromium.** The 16 samples, 448 ray steps and 1.5 million particles were chosen with that in mind. They are my judgement, not the result of any test.
>
> I allowed for being wrong about that in a few ways:
> - **Portability:** WebGL2 instead of WebGPU, with all assets stored locally.
> - **Long shaders:** heavy passes are drawn in tiles to avoid GPU driver timeouts.
> - **Interruptions:** each frame is independent, so a stopped render can resume.
> - **Weaker hardware:** one quality setting lowers samples, ray steps and particle count.
>
> The main risk is a machine with no usable GPU, such as a typical cloud server. Chromium would then fall back to software rendering on the CPU, and the full settings would probably be impractical. The quality setting would have to come down a lot, which would show most in the disk's dust and shadows.
>
> The first thing to do on that machine is confirm that Chromium is using the real GPU, then time one full-quality frame from the disk beat and one from the impact. Those two frames would show whether the planned settings hold. If you know the machine's specs, send them and I can set the quality level to suit.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Grain: how the solar system formed

### Creative
- **Concept**: The film follows a single speck of dust for 4.6 billion years, in what feels like one unbroken shot. It opens on a warm speck alone in the dark and ends on a pale blue one: Earth, seen from behind Saturn's rings. The grain is somewhere inside it.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Core setup** - Three.js on WebGL2 with custom GLSL, chosen over WebGPU for portability to an unknown render machine. - Pinned package versions, with fonts and assets stored locally, so there are no network calls. - Every frame is a pure function of its frame number. Randomness is seeded and nothing depends on the clock or a previous frame, so any frame can be re-rendered alone.
- **Final render**: 1. Headless Chromium steps through frames 0–479 and saves each as a lossless 1920×1080 PNG. Finished frames are skipped on restart. 2. Heavy volume passes are drawn in tiles, so a long shader can't trigger a GPU driver timeout. 3. The score is rendered separately to a 48 kHz WAV from the same timing file as the picture. 4. FFmpeg encodes H.264 High, 24 fps, CRF 14, yuv420p, BT.709 tagged, with [...]
- **Production order and checks**: 1. Build the timing file, camera path and captions, then review a low-resolution animatic for pacing. 2. Build the riskiest elements first: the cloud-to-disk morph, the impact, then the Saturn finale. 3. Build the remaining beats and transitions, then the score. 4. Review full-resolution stills from every beat and every frame of each transition. 5. Before the full render, confirm that: - the same [...]

### Lines that mention the render machine or graphics hardware
- Three.js on WebGL2 with custom GLSL, chosen over WebGPU for portability to an unknown render machine.
- | Dust | About 1.5 million GPU points on closed-form orbits. Their brightness is reduced by the same density field, so they sit inside the volume. |
- Heavy volume passes are drawn in tiles, so a long shader can't trigger a GPU driver timeout.
- A single quality setting controls sub-frames, ray steps and particle count. If the render machine has a weak GPU, the film keeps the same composition and timing with less refinement.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.607 |
| Triangles | 100,000 | 0.321 |
| Particles | 1,500,000 | 0.714 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 448 | 0.714 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 15 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.582** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.5 s | 53.3 s | 30.1 s | 2 | 824 | 0 | 5,929 | 3,146 | $0.1252 |
| 2 | 8.8 s | 8.4 s | 6.4 s | 4 | 6,202 | 824 | 788 | 469 | $0.0656 |
| 3 | 6.2 s | 5.9 s | 6.2 s | 4 | 817 | 7,026 | 490 | 0 | $0.0178 |
| **Total** | 68.5 s | 67.5 s |  | 10 | 7,843 | 7,850 | 7,207 | 3,615 | $0.2085 |
