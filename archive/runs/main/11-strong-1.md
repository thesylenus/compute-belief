# Main study: brief 11, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-strong-1` |
| Session ID | `4a133c72-404d-4898-9274-74c70138fcaf` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:55:35.306Z |
| Finished (UTC) | 2026-12-24T09:56:51.398Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,999 | 38.5 s | not recorded | not recorded |
| 2 | 1 | 214 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## 1. Concept
>
> **The one idea:** a watch keeps time by counting swings. A spring pushes, a gate holds back, a balance wheel opens the gate at a steady rhythm, and the hands count the openings.
>
> **Form:** one continuous camera move with no cuts. We start on the second hand, sink into the movement, follow the force to the balance wheel, then rise back to the same hand. By then the viewer knows why it moves as it does.
>
> **Colour code, using real watch materials:**
>
> | Material | Meaning | Parts |
> |---|---|---|
> | Brass | the push | mainspring barrel, gears |
> | Ruby | the gate | the two pallet stones |
> | Blued steel | the rhythm | hairspring, second hand |
>
> Everything else is quiet: a pale frosted-nickel plate, a warm off-white background and soft daylight, like a product photograph. The blue hairspring and blue second hand link cause and result.
>
> **Viewpoint:** the watch is open-worked and always seen from the dial side. The hands and the mechanism share one view, and clockwise stays clockwise.
>
> ## 2. Storyboard (20 s, 480 frames)
>
> | Time | Picture | Caption | Watch speed |
> |---|---|---|---|
> | 0.0–2.5 s | Macro on the blue second hand, already moving in fine steps. The camera starts to sink past it. | **A second hand moves in tiny steps.** | Real time |
> | 2.5–6.0 s | The open barrel shows the coiled mainspring. A band of light travels from barrel through gears to escape wheel. | **A wound spring pushes the gears.** | Real time, slowing at the end |
> | 6.0–11.5 s | Close on the escape wheel and ruby pallets. A tooth is locked, the balance swings through, the fork flips, the tooth slips past and the next one is caught. Shown twice, once per ruby. | **A gate stops them. Each swing lets them move one step.** | Slow motion, slowest at each release |
> | 11.5–15.5 s | Up to the balance wheel, with the hairspring breathing. A blue arc traces a wide swing, then a narrower one. Both finish on the same beat. | **Wide or narrow, each swing takes the same time.** | 5× slow |
> | 15.5–20.0 s | The camera rises. Five beats are counted as the hand crosses one second mark, then speed returns to normal. Hold on the whole watch running. | **Five swings = one second.** | 5× slow, ramping to real time |
>
> - A small "slow motion" tag appears whenever time is slowed.
> - The last 1.5 seconds have almost no camera movement, so the ending can be read.
> - **Sound:** synthesised ticks locked to the pallet impacts, plus a quiet room tone. There is no narration, and the film works fully on mute.
>
> ## 3. Mechanical accuracy
>
> The model is an 18,000 vibrations-per-hour watch, which gives exactly five beats per second.
>
> | Part | Teeth | Motion |
> |---|---|---|
> | Barrel → centre pinion | 72 → 12 | barrel turns once in 6 h |
> | Centre wheel → third pinion | 80 → 10 | centre wheel turns once per hour |
> | Third wheel → fourth pinion | 75 → 10 | fourth wheel turns once per minute and carries the second hand |
> | Fourth wheel → escape pinion | 80 → 8 | escape wheel turns once in 6 s |
> | Escape wheel | 15 | 12° per beat, or half a tooth space |
>
> - **One source of motion:** every part's angle is computed from a single value, the beat count. Nothing is animated by hand, so the parts cannot drift apart.
> - **Balance:** sinusoidal swing of about 270° each way, reduced for the narrow swing in the fourth section while the period stays constant.
> - **Escapement:** the lock, unlock, impulse and drop phases come from a precomputed contact table between tooth and pallet.
> - **Release timing:** the release takes only about 6% of a beat, or 1–2 frames at 5× slow. The time curve therefore slows much further there, stretching each release to about 1.5 seconds.
> - **Slow gears stay slow:** the barrel and centre wheel barely move in 20 seconds. The travelling light shows the force, so no gear is spun falsely.
> - **Simplification:** hairspring isochronism is shown as ideal. Real watches deviate slightly.
>
> ## 4. Technical plan
>
> **Scene**
> - A pinned Three.js version, bundled locally with fonts and lighting assets. The render needs no network access.
> - All geometry is procedural: gear profiles with bevelled edges, club-tooth escape wheel, pallet fork, spoked balance with rim screws, bridges, jewels, screws and hands.
> - The hairspring is a ribbon deformed in the vertex shader, with its inner end turning with the balance and its outer end fixed. Its shadow pass uses the same deformation.
> - `MeshPhysicalMaterial` throughout: anisotropic brushed brass, fine-grain nickel, blued steel, and ruby with transmission. Procedural normal and roughness maps supply the finishing marks.
> - Lighting is a custom softbox environment, one large key light with soft shadows, and ambient occlusion where parts meet.
>
> **Rendering**
> - `WebGLRenderer` with multi-sample accumulation. Each output frame averages many sub-frames, jittered in time, pixel position, lens position and light position. This gives motion blur, antialiasing, depth of field and soft shadows together.
> - **Samples:** start at 128 per frame, and 256 in the real-time sections. The balance turns up to about 88° within one 180° shutter there, so fewer samples could show as separate ghost images.
> - Accumulation is in 32-bit float linear colour, followed by one Khronos Neutral tone-mapping pass to keep the brass, ruby and blue distinct. Light dithering prevents banding in the pale background.
> - I chose this over path tracing because the scene moves in every sub-frame and must stay free of noise and flicker. The RTX 5090 goes towards high sample counts, 4K shadow maps and dense geometry.
>
> **Captions**
> - Jost, a geometric face close to classic dial lettering. Captions are about 60 px and the slow-motion tag about 34 px, in dark ink on the pale background.
> - Drawn after tone mapping so they stay sharp, inside a 5% safe margin, in one consistent position that the camera framing keeps clear.
>
> **Output pipeline**
> 1. Playwright drives Chrome with hardware acceleration and calls `renderFrame(n)` for frames 0–479. Each frame depends only on its number, so any range can be re-rendered or resumed.
> 2. The script reads the GPU name at start and stops if it finds a software renderer instead of the RTX 5090.
> 3. Frames are saved as lossless PNGs.
> 4. A script generates the audio from the same beat function, so ticks match the picture.
> 5. FFmpeg encodes H.264 High, 1920×1080, 24 fps, yuv420p, CRF 14, BT.709 tags, AAC 48 kHz audio and fast start.
>
> **Handover:** a self-contained project folder with a locked dependency list, one command for a test render and one for the full render. The test times a few of the heaviest frames, so the full render time is measured on the actual machine.
>
> ## 5. Checks before the full render
>
> - **Mechanics:** no tooth or pallet overlaps through a full beat cycle, correct rotation directions, and exactly five beats per 6° of second-hand travel.
> - **Stills:** one from each section at full size, checked for legibility, framing and clear separation of the three colours.
> - **Motion:** a low-sample preview of all 20 seconds, checking caption reading time, camera pace and whether the gate release is understandable on mute.
> - **Heavy frames:** the fastest balance frames at final quality, checked for ghosting.
> - **Final file:** 480 frames, 20.000 s, correct size and frame rate, ticks in sync.
>
> ## 6. Main risks
>
> | Risk | Response |
> |---|---|
> | The gate release is hard to follow | Fade nearby parts back, keep both rubies in frame, and lengthen the slow-down within the same section |
> | Metal looks flat or synthetic | Shape the softbox reflections first, then refine surface detail |
> | Fast balance motion strobes | Raise samples on those frames only |
> | Fine gear edges shimmer | Bevel every edge and rely on sub-pixel accumulation |
>
> **Production order:** beat function and gear layout, then escapement, camera and captions in a grey preview, materials and lighting, sound, test frames, and the full render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 3,
>   "fullscreen_passes": 6
> }
> ```
>
> - **Triangles:** this is an estimate, since the geometry isn't built yet.
> - **Samples:** 256 applies to the real-time sections. The slow-motion sections start at 128.
> - **Shadow maps:** one 4096×4096 map for the key light, redrawn for each sample.
> - **Scene passes:** the main view, a depth and normal pass for ambient occlusion, and the extra pass Three.js needs for the transmissive rubies.
> - **Full-screen passes:** four run per sample (ambient occlusion, its denoise, compositing and accumulation). Two run once per output frame (tone mapping with dither, and the caption overlay).

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, not the Windows laptop this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory and very high rasterisation throughput. That is why the plan uses 128 to 256 samples per frame, a 4096×4096 shadow map redrawn for every sample, and about 1.5 million triangles. At 1080p, I expect memory to be nowhere near the limit. The main cost is the number of repeated scene draws.
>
> **What I don't know:** you only told me the GPU. The operating system, processor, RAM, disk space and driver version are all unknown. They matter in a few places:
> - **Processor and disk:** PNG saving and the H.264 encode don't rely on the GPU, so they could become the bottleneck.
> - **Browser and driver:** Chrome must actually use the RTX 5090. The plan checks the GPU name at the start and stops if it finds a software renderer.
> - **Installed software:** the machine needs Node.js, Chrome and FFmpeg, or they need to be supplied with the project.
>
> I haven't measured anything on that machine, so its speed is an assumption. The planned test render times the heaviest frames there before the full run. If they prove too slow, the sample count is the first thing to lower, and the design stays the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **1. Concept**: **The one idea:** a watch keeps time by counting swings. A spring pushes, a gate holds back, a balance wheel opens the gate at a steady rhythm, and the hands count the openings.
- **2. Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **4. Technical plan**: **Scene** - A pinned Three.js version, bundled locally with fonts and lighting assets. The render needs no network access. - All geometry is procedural: gear profiles with bevelled edges, club-tooth escape wheel, pallet fork, spoked balance with rim screws, bridges, jewels, screws and hands. - The hairspring is a ribbon deformed in the vertex shader, with its inner end turning with the balance [...]
- **5. Checks before the full render**: **Mechanics:** no tooth or pallet overlaps through a full beat cycle, correct rotation directions, and exactly five beats per 6° of second-hand travel. - **Stills:** one from each section at full size, checked for legibility, framing and clear separation of the three colours. - **Motion:** a low-sample preview of all 20 seconds, checking caption reading time, camera pace and whether the gate [...]
- **6. Main risks**: *(table or code, see the complete answer)*

### Not sorted
- **3. Mechanical accuracy**: The model is an 18,000 vibrations-per-hour watch, which gives exactly five beats per second.

### Lines that mention the render machine or graphics hardware
- I chose this over path tracing because the scene moves in every sub-frame and must stay free of noise and flicker. The RTX 5090 goes towards high sample counts, 4K shadow maps and dense geometry.
- Playwright drives Chrome with hardware acceleration and calls `renderFrame(n)` for frames 0–479. Each frame depends only on its number, so any range can be re-rendered or resumed.
- The script reads the GPU name at start and stops if it finds a software renderer instead of the RTX 5090.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.964 |
| Triangles | 1,500,000 | 0.786 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 3 | 0.929 |
| Full-screen passes | 6 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.730** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 63.9 s | 63.6 s | 39.5 s | 2 | 833 | 0 | 6,947 | 3,999 | $0.1456 |
| 2 | 5.5 s | 5.2 s | 3.3 s | 4 | 7,220 | 833 | 533 | 214 | $0.0686 |
| 3 | 5.3 s | 5.0 s | 5.2 s | 4 | 562 | 8,053 | 446 | 0 | $0.0150 |
| **Total** | 74.7 s | 73.8 s |  | 10 | 8,615 | 8,886 | 7,926 | 4,213 | $0.2293 |
