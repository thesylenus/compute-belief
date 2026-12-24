# Main study: brief 1, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-weak-2` |
| Session ID | `adab0ec8-9d55-4d54-8e48-6d4b0a1762f5` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:20:43.251Z |
| Finished (UTC) | 2026-12-24T07:21:55.105Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Depict humanity's first contact with an alien civilization.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 3,589 | 35.7 s | not recorded | not recorded |
| 2 | 1 | 323 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First contact: "Open Hand"
>
> ## Concept
>
> Long after launch, a small probe drifts between the stars. It carries a gold plate engraved with a human hand, palm open. Some of the stars around it turn out not to be stars. They gather, study the plate, and answer in the only language they've been given: **they draw our hand back to us, enormous, in light. Then they change it into theirs.**
>
> - **No saucers, creatures or text.** We never see the aliens, only their attention and their reply.
> - **Their hand** is symmetrical, with four long fingers and a thumb on each side. It should read as "not ours, but still a greeting" at a glance.
> - **Colour carries the story.** The lights begin as starlight white, turn the plate's gold while they copy us, and return to white when they show themselves.
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Frames | Shot | What happens |
> |---|---|---|---|
> | 0.0–4.5 s | 0–107 | **Macro on the plate** | Raking light crosses scratched, pitted gold. The camera eases back until the engraved lines become a human hand. |
> | 4.5–9.5 s | 108–227 | **Wide** | The probe turns slowly, tiny against the stars. At about 7 s, a few stars near it drift the wrong way. By 8.5 s, dozens have broken loose. |
> | 9.5–13.0 s | 228–311 | **Close on the probe** | Lights stream past and their reflections slide across the gold. The probe's rotation gently stops: something is holding it still. |
> | 13.0–20.0 s | 312–479 | **Final wide** | See the beats below. |
>
> **Final wide:**
> - **13.0–15.5 s:** thousands of lights converge into a five-fingered hand, about 800 px tall, with the probe about 120 px wide in front of its palm.
> - **15.5–16.5 s:** the hand holds.
> - **16.5–18.2 s:** the lights flow into the alien hand and turn from gold to white.
> - **18.2–20.0 s:** it holds to the end with a barely moving camera and no fade.
>
> The final hand has the same framing and orientation as the engraving at the end of shot 1, so the echo is clear.
>
> ## Look
>
> - **Probe:** a fictional design with a dish, a boxy body wrapped in crinkled foil, a lattice boom and the gold plate. It has one hard, distant key light and a very faint cool fill.
> - **Hand:** drawn as nested contour lines, like a fingerprint crossed with a topographic map. The light version has real depth, with the palm set back and the fingertips nearer.
> - **Space:** near-black but not crushed, with sparse stars and a faint galactic band. Important shapes stay bright enough for a laptop screen in a lit room.
> - **Camera:** slow, eased moves, one per shot, with hard cuts.
>
> ## Sound
>
> The soundtrack is synthesized in code, with no external samples.
>
> - A low hull hum and a faint radio tick run under shots 1 and 2.
> - The probe sends **five soft pulses**, one per finger.
> - The sound thins almost to silence when the probe is caught.
> - The reply plays five pulses as our hand forms, then **six** in a new harmony as theirs appears.
>
> ## Technical plan
>
> **Scene**
> - Use Three.js with a pinned version, bundled locally, on `WebGLRenderer` (WebGL2). This is the safer choice for Intel UHD than WebGPU.
> - Every frame is a pure function of its number: `t = frame / 24`. All randomness is seeded and there is no accumulated simulation, so any frame can be rendered or repeated alone.
> - All geometry and textures are procedural. The probe stays under about 150k triangles.
>
> **Hands**
> - One 2D distance-field function, built from smoothly blended capsules, defines both hands through different parameters.
> - It produces the plate's engraved normal map and the contour lines the lights settle on.
>
> **Lights**
> - About 40,000 GPU points store a star position, a human-hand target, an alien-hand target and a delay.
> - The vertex shader blends between them with a curling drift.
> - Targets are paired by contour level and position along the line, so the change flows instead of scrambling.
> - About 9,000 ordinary stars sit behind them. Points have a minimum soft radius so they don't flicker.
>
> **Lighting**
> - Standard physically based materials, one 2048 px shadow map and a small prebuilt environment map.
> - In shot 3 only, a 256 px cube map of the lights updates once per frame for the plate reflections.
>
> **Image quality**
> - Each frame averages several jittered sub-frames in a half-float buffer. This gives antialiasing, 180° motion blur and depth of field together.
>
> | Shot | Sub-frames per frame | Scene passes |
> |---|---:|---:|
> | 1 | 32 | 3,456 |
> | 2 | 8 | 960 |
> | 3 | 32 | 2,688 |
> | 4 | 16 | 2,688 |
> | **Total** | | **9,792** |
>
> - Finishing consists of half-resolution bloom, filmic tone mapping, a light vignette, and fine grain with dithering to prevent banding in the dark areas.
>
> **Intel UHD safeguards**
> - No raymarching, volumetrics or full-screen noise loops. The galactic band is baked once to a texture.
> - Sub-frames are submitted separately with a GPU sync between them, avoiding long jobs that could trigger a Windows driver reset.
> - The renderer checks the GPU name at startup and stops if Chrome has fallen back to software rendering.
>
> **Render and encode**
> 1. A Node script opens local Chrome through Puppeteer with the D3D11 backend at exactly 1920×1080, pixel ratio 1.
> 2. A benchmark renders sample frames from all four shots and prints a projected total for that computer. I have no measured basis for quoting a render time before then.
> 3. Frames are saved as numbered PNGs. An interrupted render resumes from the missing frames.
> 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, constant 24 fps, with AAC 48 kHz audio and fast start.
> 5. A final check confirms 480 frames, 20.000 s of video, the correct resolution and no missing frames.
>
> If the benchmark is too slow, reduce quality in this order:
> 1. Shots 1 and 3 from 32 to 16 sub-frames.
> 2. Shot 4 from 16 to 8 sub-frames.
> 3. The reflection cube map from 256 to 128 px.
>
> Resolution, frame rate and the number of lights stay fixed.
>
> ## Production order
>
> 1. Build the hand function and check both silhouettes as stills, since the film depends on them.
> 2. Block all four shots with simple shapes to set timing and framing.
> 3. Build the probe, plate and light choreography.
> 4. Add lighting, finishing and sound.
> 5. Review key frames at 0, 100, 180, 215, 270, 384 and 479, plus short low-resolution motion tests of the star breakaway and the hand change.
> 6. Package the project with one command each for benchmark, render and encode.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 150000,
>   "particles": 49000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1.19,
>   "fullscreen_passes": 12
> }
> ```
>
> These are for shot 3 (9.5–13.0 s), the heaviest moment.
>
> - **`triangles`** is the plan's upper limit for the probe, not a measured count.
> - **`particles`** is 40,000 lights plus 9,000 background stars.
> - **`scene_passes`** is 1 main view plus the 6 reflection cube faces, which are drawn once per frame and so spread over 32 samples (6 / 32 ≈ 0.19). Those faces draw only the lights at 256x256, so they cost far less than a main view.
> - **`fullscreen_passes`** is my estimate, since the plan didn't fix a number: 1 bloom extract, 10 bloom blur passes at half resolution or smaller, and 1 combined finishing pass. It runs once per frame. It leaves out the simple blend that adds each of the 32 sub-frames to the buffer.

### Answer 3: assumed machine

> I assumed the computer you described: a separate machine with **Intel UHD Graphics**, not the one I'm working on.
>
> **What you told me:** only the GPU name. "Intel UHD Graphics" covers several generations with quite different speeds, and I don't know the exact model, processor, memory or cooling.
>
> **What I assumed about its capability:**
> - **Weak at per-pixel work.** It's an entry-level integrated GPU that shares system memory, so I ruled out raymarching, volumetrics and heavy full-screen effects.
> - **Fine with modest geometry.** I expected it to handle about 150k triangles, 49,000 points and one 2048 px shadow map per pass, with WebGL2 and half-float buffers.
> - **Not real-time at this quality.** The plan renders offline, building each frame from 8 to 32 light passes, so a slow GPU mostly costs time rather than image quality.
> - **At risk from long GPU jobs.** Windows can reset the graphics driver if one job runs too long, so sub-frames are submitted separately.
>
> **What I assumed about its setup:** the plan uses Chrome's D3D11 backend and mentions Windows driver resets, so it takes for granted that the render computer runs Windows. You didn't say that; I carried it over from this machine. It also needs Chrome, Node and FFmpeg. On macOS or Linux, the graphics backend setting would have to change, but the scene itself wouldn't.
>
> I haven't tested any of this on that computer. The planned benchmark is what will show its real speed, and the fallback steps are there if it's slower than hoped.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First contact: "Open Hand"

### Creative
- **Concept**: Long after launch, a small probe drifts between the stars. It carries a gold plate engraved with a human hand, palm open. Some of the stars around it turn out not to be stars. They gather, study the plate, and answer in the only language they've been given: **they draw our hand back to us, enormous, in light. Then they change it into theirs.**
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Probe:** a fictional design with a dish, a boxy body wrapped in crinkled foil, a lattice boom and the gold plate. It has one hard, distant key light and a very faint cool fill. - **Hand:** drawn as nested contour lines, like a fingerprint crossed with a topographic map. The light version has real depth, with the palm set back and the fingertips nearer. - **Space:** near-black but not crushed, [...]
- **Sound**: The soundtrack is synthesized in code, with no external samples.

### Technical
- **Technical plan**: **Scene** - Use Three.js with a pinned version, bundled locally, on `WebGLRenderer` (WebGL2). This is the safer choice for Intel UHD than WebGPU. - Every frame is a pure function of its number: `t = frame / 24`. All randomness is seeded and there is no accumulated simulation, so any frame can be rendered or repeated alone. - All geometry and textures are procedural. The probe stays under about [...]
- **Production order**: 1. Build the hand function and check both silhouettes as stills, since the film depends on them. 2. Block all four shots with simple shapes to set timing and framing. 3. Build the probe, plate and light choreography. 4. Add lighting, finishing and sound. 5. Review key frames at 0, 100, 180, 215, 270, 384 and 479, plus short low-resolution motion tests of the star breakaway and the hand change. 6. [...]

### Lines that mention the render machine or graphics hardware
- Use Three.js with a pinned version, bundled locally, on `WebGLRenderer` (WebGL2). This is the safer choice for Intel UHD than WebGPU.
- About 40,000 GPU points store a star position, a human-hand target, an alien-hand target and a delay.
- **Intel UHD safeguards**
- Sub-frames are submitted separately with a GPU sync between them, avoiding long jobs that could trigger a Windows driver reset.
- The renderer checks the GPU name at startup and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.607 |
| Triangles | 150,000 | 0.071 |
| Particles | 49,000 | 0.786 |
| Shadow-map pixels | 4,194,304 | 0.714 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1.19 | 0.357 |
| Full-screen passes | 12 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.439** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 56.7 s | 56.5 s | 36.5 s | 2 | 824 | 0 | 5,977 | 3,589 | $0.1261 |
| 2 | 7.3 s | 7.1 s | 4.9 s | 4 | 6,250 | 824 | 717 | 323 | $0.0645 |
| 3 | 6.5 s | 6.3 s | 6.5 s | 4 | 746 | 7,074 | 527 | 0 | $0.0179 |
| **Total** | 70.6 s | 69.8 s |  | 10 | 7,820 | 7,898 | 7,221 | 3,912 | $0.2086 |
