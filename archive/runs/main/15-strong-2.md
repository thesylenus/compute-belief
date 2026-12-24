# Main study: brief 15, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-strong-2` |
| Session ID | `ea53d40a-2c6b-4185-8d0f-492f93e7a65b` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:04:03.290Z |
| Finished (UTC) | 2026-12-24T08:05:16.850Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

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
| 1 | 1 | 3,694 | 35.3 s | not recorded | not recorded |
| 2 | 1 | 340 | 3.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Leave Request: concept and technical plan
>
> ## Concept
>
> A paper airplane folded from a leave request form sits on a desk after hours. A desk fan turns, the plane lifts off, and we follow it through the empty office in one unbroken shot. It nearly ends in the shredder, then a draught carries it out of an open window. As it banks away, we see the underside of its wings for the first time, stamped **APPROVED** in red.
>
> There are no people. Everything that moves the plane is part of the office: a fan, a closing door, a draught.
>
> ## Look
>
> - **Time and light:** late afternoon, with low warm sun through blinds and soft blue sky fill inside.
> - **Palette:** grey-green carpet, oatmeal partitions, walnut tabletops, dark monitors.
> - **Two color rules:** the plane is the brightest white object in the office, and saturated red appears only on the stamp.
> - **Scale:** the camera flies at plane height, so desks feel like cliffs and chair legs like a forest.
> - **Type:** the only text that matters is "LEAVE REQUEST" at the start and "APPROVED" at the end. Other paperwork is texture.
>
> ## Shot plan (480 frames, one take)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | The plane rests on a desk, "LEAVE REQUEST" readable on its wing. The fan swings round, sticky notes ripple in sequence, and the plane trembles and lifts. | Close and low, almost still |
> | 2.5–5.5 s | 60–131 | It flies down the desk row and between two monitors. Notes and loose pages flick up behind it. | Falls in behind, slightly above |
> | 5.5–8.0 s | 132–191 | It drops off the desk edge, skims the carpet and threads the chair legs from shadow into sun. | Low chase, fastest section |
> | 8.0–11.0 s | 192–263 | It slips past a closing glass door and glides over a long meeting table, with its reflection below. | Drifts alongside; calm section |
> | 11.0–13.5 s | 264–323 | It crosses an open copier as the scan bar sweeps. Light glows through the paper, hinting at a faint red mark. | Slightly above, close |
> | 13.5–16.0 s | 324–383 | It stalls and sinks toward a running shredder. The blinds rattle, and a draught lifts it clear at the last moment. | Slows with the plane, then rises |
> | 16.0–18.5 s | 384–443 | It passes through stripes of sun and out of the window, then banks to show "APPROVED". | Dips beneath the wings |
> | 18.5–20.0 s | 444–479 | It shrinks into a warm sky over the city. | Settles and holds |
>
> The stamp needs at least 1.5 seconds large and unobstructed. The camera stays above the wings until the window so the ending isn't given away.
>
> ## Technical plan
>
> ### Scene
> - **Space:** an office of about 30 × 14 m in real-world units, with a flight path of roughly 45 m.
> - **Models:** all geometry is built in code with beveled edges. Repeated items such as chairs, monitors and keyboards are instanced, with seeded variation in position and wear.
> - **Textures:** carpet, wood, paper fiber, forms and screens are generated in code. The font is bundled locally, so rendering needs no network access.
> - **Plane:** a real dart fold with visible layers, creases, slight wing flex and light passing through the paper.
> - **City:** simple layered buildings with atmospheric haze, seen only through windows and at the end.
>
> ### Motion
> - **Flight:** a hand-placed spline with a separate speed curve. The plane gains speed as it drops and loses it as it climbs. Bank comes from turn curvature, with small pitch wobble and flutter on top.
> - **Camera:** its own spline and look target, with a slight lag. An automated check on every frame flags camera or plane collisions and any point where the plane is hidden for too long.
> - **Reactions:** notes, pages, blinds and the door are direct functions of time, triggered by the plane's passing. Any frame can therefore render on its own, and an interrupted render can resume.
>
> ### Rendering
> Three.js `WebGLRenderer`, using **accumulated sub-frames** instead of real-time screen effects. Each final frame averages 128 full renders, or 256 in the close opening and copier sections. Each sub-frame varies:
>
> - time within a 180° shutter, for true motion blur
> - position on the lens, for true depth of field
> - sub-pixel offset, for anti-aliasing
> - position on the sun's disc, for soft shadows
> - shadow-casting light positions across the windows and sunlit floor, for sky fill and approximate bounce light
>
> Every frame uses the same sample pattern, which prevents flickering noise. This suits the RTX 5090 because the work is repeated rasterization with high-resolution shadow maps (4096 px for the sun).
>
> Glass and the meeting table use local reflection captures, plus a mirrored render of the plane for the table. Accumulation is in 32-bit float linear color, followed by AgX tone mapping, light bloom on the windows and scan bar, and fine dither to prevent sky banding.
>
> ### Sound
> A code-generated stereo track: fan hum, paper flutter, door, copier sweep, shredder, then open air. The story also reads with the sound off.
>
> ### Output
> 1. Headless Chrome, driven by Puppeteer, steps through frames 0–479 at exactly `frame / 24` seconds.
> 2. The script stops if Chrome isn't using the RTX 5090, which avoids an accidental software render.
> 3. Frames are saved as PNGs, and existing valid frames are skipped on restart.
> 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, with AAC audio and fast start.
> 5. A final check confirms 1920×1080, 24 fps, 480 frames and 20.000 seconds.
>
> ## Checks before the full render
>
> - **Stills:** one from each of the eight sections, checked for composition, plane visibility and exposure.
> - **Motion preview:** the whole film at low resolution and few samples, checked for pacing and camera smoothness.
> - **Quality test:** short full-quality bursts of the chair legs, copier and window exit, checked for stepping in the blur and shadow banding. If either shows, sample counts go up for that section.
> - **Render time:** the script times these test frames on the RTX 5090 and prints an estimate for the full job.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | White plane gets lost against bright windows | Expose for the sky at the exit, keep the plane's near side shaded, and frame it against darker buildings first |
> | Fast chair-leg section becomes confusing | Keep the plane near the center of frame, and widen the gaps or slow the path if needed |
> | Interior looks flat or artificial | Tune window and bounce light on stills before animating details |
> | Stamp is missed | Hold the bank longer and shorten the final drift |
>
> ## Handoff for production
>
> The next step produces a self-contained project: scene code, bundled font, sound generator, preview mode, and one command that renders, encodes and verifies `leave-request.mp4`.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 3000000,
>   "particles": 0,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> These are for the copier section, the heaviest moment at 256 sub-frames per frame.
>
> - **Set by the plan:** the sample count, the zeros and the 4096 px sun map.
> - **Triangles:** my estimate for the full office with instances, since nothing is modeled yet.
> - **Shadow maps:** the sun map plus an assumed two 2048 px maps, one for window light and one for bounce light. They are redrawn for every sub-frame.
> - **Scene passes:** 1 at the copier. The meeting table section adds a mirrored render of the plane only, but at 128 sub-frames.
> - **Full-screen passes:** an estimate of 1 accumulation pass, about 10 for bloom, and 1 for tone mapping and dither combined. Only accumulation repeats per sub-frame; the rest run once per finished frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, not the machine I'm working on now. The GPU is the only thing you told me about it.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory. I expect it to handle the heaviest section comfortably: about 3 million triangles in the main view, redrawn 256 times per finished frame, plus three shadow maps redrawn each time. That's why I chose heavy sub-frame accumulation over cheaper real-time effects. Memory shouldn't be a limit, since the 1080p buffers and shadow maps use only a small part of it.
>
> **What I assumed without confirmation:**
> - It can run Chrome with hardware-accelerated WebGL 2, along with Node.js and FFmpeg.
> - Its CPU, RAM and disk are good enough not to cause trouble. The CPU matters most, because it issues the draw calls for every sub-frame, saves the PNGs and encodes the H.264 file. It could be the bottleneck instead of the GPU.
> - I didn't assume an operating system. The Windows setup I can see belongs to this machine.
>
> I haven't tested or benchmarked anything on it, so its actual speed on this scene is unknown. The plan covers that in two ways: the script stops if Chrome isn't using the RTX 5090, and it times test frames there before estimating the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Leave Request: concept and technical plan

### Creative
- **Concept**: A paper airplane folded from a leave request form sits on a desk after hours. A desk fan turns, the plane lifts off, and we follow it through the empty office in one unbroken shot. It nearly ends in the shredder, then a draught carries it out of an open window. As it banks away, we see the underside of its wings for the first time, stamped **APPROVED** in red.
- **Look**: **Time and light:** late afternoon, with low warm sun through blinds and soft blue sky fill inside. - **Palette:** grey-green carpet, oatmeal partitions, walnut tabletops, dark monitors. - **Two color rules:** the plane is the brightest white object in the office, and saturated red appears only on the stamp. - **Scale:** the camera flies at plane height, so desks feel like cliffs and chair legs [...]
- **Shot plan (480 frames, one take)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Space:** an office of about 30 × 14 m in real-world units, with a flight path of roughly 45 m. - **Models:** all geometry is built in code with beveled edges. Repeated items such as chairs, monitors and keyboards are instanced, with seeded variation in position and wear. - **Textures:** carpet, wood, paper fiber, forms and screens are generated in code. The font is bundled locally, so [...]
- **Motion**: **Flight:** a hand-placed spline with a separate speed curve. The plane gains speed as it drops and loses it as it climbs. Bank comes from turn curvature, with small pitch wobble and flutter on top. - **Camera:** its own spline and look target, with a slight lag. An automated check on every frame flags camera or plane collisions and any point where the plane is hidden for too long. - [...]
- **Rendering**: Three.js `WebGLRenderer`, using **accumulated sub-frames** instead of real-time screen effects. Each final frame averages 128 full renders, or 256 in the close opening and copier sections. Each sub-frame varies:
- **Sound**: A code-generated stereo track: fan hum, paper flutter, door, copier sweep, shredder, then open air. The story also reads with the sound off.
- **Output**: 1. Headless Chrome, driven by Puppeteer, steps through frames 0–479 at exactly `frame / 24` seconds. 2. The script stops if Chrome isn't using the RTX 5090, which avoids an accidental software render. 3. Frames are saved as PNGs, and existing valid frames are skipped on restart. 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, with AAC audio and fast start. 5. A final check confirms [...]
- **Checks before the full render**: **Stills:** one from each of the eight sections, checked for composition, plane visibility and exposure. - **Motion preview:** the whole film at low resolution and few samples, checked for pacing and camera smoothness. - **Quality test:** short full-quality bursts of the chair legs, copier and window exit, checked for stepping in the blur and shadow banding. If either shows, sample counts go up [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Handoff for production**: The next step produces a self-contained project: scene code, bundled font, sound generator, preview mode, and one command that renders, encodes and verifies `leave-request.mp4`.

### Lines that mention the render machine or graphics hardware
- Every frame uses the same sample pattern, which prevents flickering noise. This suits the RTX 5090 because the work is repeated rasterization with high-resolution shadow maps (4096 px for the sun).
- The script stops if Chrome isn't using the RTX 5090, which avoids an accidental software render.
- **Render time:** the script times these test frames on the RTX 5090 and prints an estimate for the full job.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.893 |
| Triangles | 3,000,000 | 0.893 |
| Particles | 0 | 0.143 |
| Shadow-map pixels | 25,165,824 | 0.750 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 12 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.551** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.2 s | 56.7 s | 36.4 s | 2 | 836 | 0 | 6,129 | 3,694 | $0.1293 |
| 2 | 8.6 s | 8.4 s | 5.4 s | 4 | 6,402 | 836 | 720 | 340 | $0.0658 |
| 3 | 6.3 s | 5.9 s | 6.3 s | 4 | 749 | 7,238 | 468 | 0 | $0.0168 |
| **Total** | 72.1 s | 71.0 s |  | 10 | 7,987 | 8,074 | 7,317 | 4,034 | $0.2119 |
