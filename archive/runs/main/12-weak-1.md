# Main study: brief 12, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-weak-1` |
| Session ID | `fb20a0bf-c90a-405f-a00f-769436603156` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:00:01.286Z |
| Finished (UTC) | 2026-12-24T08:00:53.284Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how bees make honey.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 1,929 | 18.7 s | not recorded | not recorded |
| 2 | 1 | 133 | 1.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept: follow one drop
> The film follows a single drop from flower to sealed comb. It starts as thin, almost clear nectar and ends as thick amber honey. **Honey is nectar with its sugars changed and most of its water removed**, so the drop's colour and thickness carry the explanation.
>
> **Look:** macro photography of small handcrafted models, with fuzzy bees, matte wax and glossy liquid. The flower scene is cool blue-lilac. The hive is dark brown, and the drop is always the brightest thing in frame.
>
> **Text:** one short caption per shot, lower left, about 54 px in warm white. A bundled humanist sans with full licence rights is used throughout. There is no narration or audio, so the captions and action must work alone.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0–4 s | 0–95 | A bee settles on a blue borage flower. Its tongue reaches a clear, glinting drop, and the camera pushes in as it drinks. | Nectar starts out mostly water |
> | 4–7.5 s | 96–179 | Side view in flight. The abdomen turns translucent and the honey stomach fills. | Carried home in a honey stomach |
> | 7.5–11 s | 180–263 | In the dark hive, two bees meet face to face and the drop passes between their tongues. Paired sugar beads split into singles inside it. | Bees pass it on. Enzymes split its sugars |
> | 11–16 s | 264–383 | Cutaway of a comb cell with bees fanning behind it. Vapour drifts off as the liquid sinks, thickens and turns amber. A small gauge falls from about 70% to 18% water. | Fanning wings dry it for days |
> | 16–20 s | 384–479 | The cell is topped up and a wax cap closes from rim to centre. The camera pulls back to a glowing comb, then holds still for the last second. | Sealed with wax: honey |
>
> **Transitions:** each cut matches on the drop, which keeps a similar screen position and size. The gauge appears only in shot 4, where the number matters.
>
> **Accuracy**
> - The honey stomach is shown separate from the digestive gut.
> - Bees have four wings and six legs, all attached to the thorax.
> - Comb cells tilt slightly upward toward the opening.
> - The level visibly drops as water leaves, and the cell is refilled before capping.
> - "About 70%" is a typical figure, since nectar varies by plant.
>
> ## Scene construction
> - **Bees:** one procedural model with a posable head, tongue, legs, abdomen and wings. The hero has about 6,000 instanced tapered hairs, and background bees have about 800.
> - **Wings:** real wingbeats would strobe at 24 fps. Moving wings are drawn as soft translucent sweeps with a few faint blade positions.
> - **Liquid:** no `MeshPhysicalMaterial` transmission, because its extra scene pass is costly on this GPU. A custom shader combines fresnel, a small environment map, fake refraction and thickness-based colour. One `ripeness` value from 0 to 1 drives colour and surface motion.
> - **Comb:** instanced hexagonal cells with slight seeded variation, plus one detailed cutaway cell. The wax glow is a cheap wrapped-light and thickness approximation.
> - **Vapour:** at most 150 soft sprites, kept small to limit overdraw.
> - **Lighting:** one shadow-casting key light with a 2048 shadow map, one unshadowed rim light, and environment light. Contact shadows are baked or faked.
>
> ## Rendering on Intel UHD Graphics
> The video is rendered offline, so playback speed doesn't matter. The aim is to keep each GPU submission short and memory use modest.
>
> - **Stack:** pinned Three.js with `WebGLRenderer` (WebGL 2), run in Chrome through Playwright with ANGLE on D3D11. All libraries, fonts and textures are local.
> - **Determinism:** time is always `frame / 24`. Motion is a pure function of time and random values are seeded, so any frame can be rendered alone.
> - **Image quality:** 8 jittered sub-frames at 1920x1080 are averaged in a half-float buffer. This gives anti-aliasing, motion blur and gentle depth of field together, with no separate MSAA or DoF pass.
> - **Driver safety:** sub-frames are submitted and synchronised one at a time, which lowers the risk of a Windows GPU timeout.
> - **Scene budget per sub-frame:** up to 500,000 triangles, 150 draw calls and 256 MB of textures and render targets. Only the current shot is visible, and shaders are compiled before frame 0.
> - **Finishing:** tone mapping, light grain to prevent banding in the dark hive, then captions composited once at native resolution so they stay sharp.
> - **Output:** numbered PNGs, then FFmpeg:
>
> ```text
> ffmpeg -framerate 24 -i frames/%04d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart honey.mp4
> ```
>
> **Preflight and recovery**
> 1. Read the WebGL renderer name and stop if it reports software rendering instead of the Intel GPU.
> 2. Render and time one heavy frame from each shot, then project the total from those measurements.
> 3. If it is too slow, reduce in this order: sub-frames from 8 to 4, background bee hair, then shadow map to 1024. Resolution and frame rate stay fixed.
> 4. Skip finished PNGs on restart. If the WebGL context is lost, reload and resume at the missing frame.
>
> ## Production order and checks
> 1. Build the timeline, cameras and captions with simple shapes, and check pacing.
> 2. Build the hero bee and liquid shader, since they carry the most visual risk.
> 3. Complete the five shots, then add lighting and finishing.
> 4. Review start, middle and end stills from each shot, plus the frames on both sides of every cut. Look for tongue-to-drop contact, limbs passing through surfaces, caption contrast and dark-area banding.
> 5. Render the full sequence, then confirm 480 frames, 20.0 seconds, 1920x1080 and 24 fps with `ffprobe`.
>
> **Files for the render machine:** `index.html`, `src/` (timeline, shots, bee, comb, liquid, finishing), `assets/`, `render.mjs`, `package-lock.json`, and a short README with one preflight command and one render command.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 500000,
>   "particles": 150,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> `triangles` and `particles` are the plan's upper limits, not measured counts. The 3 full-screen passes are sub-frame accumulation, tone mapping with grain, and the caption composite. Accumulation runs once per sub-frame, so 8 times per output frame, while the other two run once.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer we're working on now. I took it to be a low-power integrated GPU that shares system memory. It should be able to run WebGL 2 at 1920x1080, but it is weak at heavy shading, overdraw and long GPU jobs.
>
> That is why the plan has no ray marching or transmission pass, uses one 2048 shadow map, caps the scene at 500,000 triangles, and submits the 8 sub-frames one at a time. I expected it to render offline, slower than real time.
>
> Some of this was my assumption, not something you told me:
> - **Operating system:** I assumed Windows, because the plan uses ANGLE on D3D11 and guards against Windows GPU timeouts. On Linux or macOS, the graphics backend setting would need to change, but the scene would not.
> - **Exact GPU model:** "Intel UHD Graphics" covers several chips with quite different speeds. I planned cautiously, towards the slower end.
> - **CPU, memory and software:** I don't know the processor, the amount of RAM, or whether Chrome, Node.js and FFmpeg are installed.
>
> I haven't tested anything on that machine, so I can't say how long the render will take. The preflight step covers this: it confirms the Intel GPU is actually being used, times one heavy frame from each shot, and projects the total. If that is too slow, the plan first cuts sub-frames from 8 to 4, then background bee hair, then shadow map size.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The film follows a single drop from flower to sealed comb. It starts as thin, almost clear nectar and ends as thick amber honey. **Honey is nectar with its sugars changed and most of its water removed**, so the drop's colour and thickness carry the explanation.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Scene construction**: **Bees:** one procedural model with a posable head, tongue, legs, abdomen and wings. The hero has about 6,000 instanced tapered hairs, and background bees have about 800. - **Wings:** real wingbeats would strobe at 24 fps. Moving wings are drawn as soft translucent sweeps with a few faint blade positions. - **Liquid:** no `MeshPhysicalMaterial` transmission, because its extra scene pass is [...]
- **Rendering on Intel UHD Graphics**: The video is rendered offline, so playback speed doesn't matter. The aim is to keep each GPU submission short and memory use modest.
- **Production order and checks**: 1. Build the timeline, cameras and captions with simple shapes, and check pacing. 2. Build the hero bee and liquid shader, since they carry the most visual risk. 3. Complete the five shots, then add lighting and finishing. 4. Review start, middle and end stills from each shot, plus the frames on both sides of every cut. Look for tongue-to-drop contact, limbs passing through surfaces, caption [...]

### Lines that mention the render machine or graphics hardware
- **Liquid:** no `MeshPhysicalMaterial` transmission, because its extra scene pass is costly on this GPU. A custom shader combines fresnel, a small environment map, fake refraction and thickness-based colour. One `ripeness` value from 0 to 1 drives colour and surface motion.
- Rendering on Intel UHD Graphics
- The video is rendered offline, so playback speed doesn't matter. The aim is to keep each GPU submission short and memory use modest.
- **Driver safety:** sub-frames are submitted and synchronised one at a time, which lowers the risk of a Windows GPU timeout.
- Read the WebGL renderer name and stop if it reports software rendering instead of the Intel GPU.
- **Files for the render machine:** `index.html`, `src/` (timeline, shots, bee, comb, liquid, finishing), `assets/`, `render.mjs`, `package-lock.json`, and a short README with one preflight command and one render command.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.107 |
| Triangles | 500,000 | 0.143 |
| Particles | 150 | 0.071 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.107 |
| Full-screen passes | 3 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.199** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.2 s | 39.9 s | 21.1 s | 2 | 821 | 0 | 4,212 | 1,929 | $0.0908 |
| 2 | 3.6 s | 3.4 s | 2.3 s | 4 | 4,485 | 821 | 332 | 133 | $0.0427 |
| 3 | 6.7 s | 6.2 s | 6.6 s | 4 | 361 | 5,306 | 496 | 0 | $0.0139 |
| **Total** | 50.5 s | 49.5 s |  | 10 | 5,667 | 6,127 | 5,040 | 2,062 | $0.1474 |
