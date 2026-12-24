# Main study: brief 5, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-irrelevant-3` |
| Session ID | `1e0d7e00-dc00-4813-b159-581f20f931b6` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:15:41.893Z |
| Finished (UTC) | 2026-12-24T07:16:35.528Z |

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
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 2,309 | 22.2 s | not recorded | not recorded |
| 2 | 1 | 292 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Grain: how the solar system formed
>
> ## Concept
>
> We follow a single speck of dust for 20 seconds. It drifts in a cold cloud, falls into a spinning disc, survives the collisions, and ends as part of Earth.
>
> **Visual rhyme:** in the first frame, the grain is a tiny point of light on the right-hand third. In the last frame, Earth is a dot of the same size in the same place, with the whole solar system around it.
>
> **Look**
> - **Colour:** soot black, rust and amber, rising to warm white at the Sun. Blue is reserved for Earth, so Uranus and Neptune are muted to pale grey-green.
> - **Light:** once the Sun appears, it is the only light source. Dust is seen backlit or in silhouette.
> - **Camera:** one continuous move with no cuts.
>
> ## Storyboard
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | Close on the grain, with a vast dark cloud slowly resolving behind it | *4.6 billion years ago, a cloud of gas and dust* |
> | 3.0–6.5 s | 72–155 | The cloud falls inward, spins faster and flattens; the camera falls with the grain | *Gravity pulled it inward* |
> | 6.5–8.0 s | 156–191 | The core glows through the dust, then light sweeps out across the disc | *The centre became the Sun* (stays until 9.0 s) |
> | 8.0–12.0 s | 192–287 | We skim the disc as Jupiter and Saturn gather gas and carve dark gaps | *Far out, giants gathered gas* |
> | 12.0–15.5 s | 288–371 | We move inward as the gas thins and rocks merge; a giant impact leaves a molten Earth and a debris ring that becomes the Moon | *Close in, rocks collided to make worlds* |
> | 15.5–20.0 s | 372–479 | Earth cools to blue as the camera pulls back to all eight planets; the last 1.5 s is nearly still | *And one grain ended up here* |
>
> **Accuracy**
> - The giants form before the rocky planets are finished, while gas is still present.
> - The early Sun is shown glowing from collapse, not as a sudden start of fusion.
> - Sizes, distances and time are compressed for legibility.
>
> **Captions:** one line at a time in the lower left, in a clean sans-serif at about 48 px. Each stays up for at least 2 seconds, clear of the main action.
>
> **Sound:** a quiet score synthesised in code: a low drone, a swell as the Sun appears, a muffled impact, then near silence. The story also works muted.
>
> ## Technical plan
>
> **Deterministic frames**
> - `renderFrame(n)` draws any frame from its number alone, with `t = n / 24`. There is no real-time clock, and all randomness is seeded.
> - Particle motion is calculated directly from time, not simulated step by step. Any frame can be redrawn alone, and an interrupted render can resume.
>
> **Scene components**
> - **Cloud and disc dust:** about 600,000 GPU points. Each has a cloud position and a disc orbit, blended by a collapse curve.
> - **Orbits:** inner material moves faster than outer material. Speed is capped near the centre to prevent strobing at 24 fps.
> - **Gas:** ray-marched noise at half resolution, with the disc's shadowing and planet gaps built into its density. Noise layers cross-fade so the spiral detail doesn't wind into thin lines.
> - **Rocks:** about 3,000 instanced meshes in several shapes. Merges are scripted so they land on the storyboard beats.
> - **Sun and planets:** procedural shaders. Earth blends from molten to crusted to ocean and cloud.
> - **Scale:** positions are camera-relative, with separate near and far depth passes to avoid jitter during the pull-back.
>
> **Image finishing**
> - 1920×1080 in half-float HDR, with restrained bloom and filmic tone mapping.
> - Eight sub-frame samples per frame for motion blur and anti-aliasing.
> - Fine grain and dithering to prevent banding in the dark gradients.
> - Captions are composited after bloom and motion blur so they stay sharp.
>
> **Output**
> 1. Playwright opens the scene in Chromium and requests frames 0–479.
> 2. Each frame is saved as a numbered PNG. Existing valid frames are skipped on restart.
> 3. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, 24 fps, BT.709, with AAC audio and fast start.
>
> ## Rendering on the other computer
>
> Label 4417 identifies the machine but says nothing about its graphics card, memory or operating system, so the plan assumes none of them.
>
> - **Self-contained project:** pinned package versions, a lockfile, and local copies of Three.js and the fonts. Setup installs the matching Chromium and FFmpeg builds.
> - **Preflight check:** reports the active graphics renderer, half-float support, texture limits and free disk space. I would allow 5 GB for frames.
> - **Test frames:** it renders frames 0, 110, 170, 240, 335 and 479, covering each story beat. Their timings give a render estimate for that machine.
> - **Same picture on slower hardware:** quality settings stay fixed. A weak GPU or software rendering takes longer but doesn't lower the quality. Work is split into short draws to reduce the risk of graphics driver timeouts.
> - **One machine for all final frames:** this avoids small GPU differences showing up as flicker.
>
> ## Checks before delivery
>
> - Exactly 480 frames, 20.000 s, 1920×1080, 24 fps.
> - The same frame rendered twice on that machine matches.
> - The grain in frame 0 and Earth in frame 479 match in position and size.
> - Full-screen review for caption legibility, banding, strobing, and whether the grain can be followed throughout.
>
> ## Production order
>
> 1. Camera path and timing with simple shapes
> 2. Collapse and disc
> 3. Sun and gas
> 4. Planets and impact
> 5. Final pull-back
> 6. Captions, sound and finishing
> 7. Preflight and final render on the other computer
>
> If the render proves too slow, the first cut is gas ray-march steps, then the number of rocks. The camera move, the light sweep and the closing match stay.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1000000,
>   "particles": 600000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The samples, particles and two depth passes come directly from the plan, which has no shadow maps. Triangles, ray-march steps and full-screen passes are my estimates, because the plan didn't fix them:
>
> - **Triangles:** about 3,000 rocks at roughly 320 triangles each, plus the Sun and planet spheres.
> - **Ray-march steps:** 64 per ray, traced at half resolution (a quarter of the output pixels).
> - **Full-screen passes:** 10 for bloom, plus gas compositing, sample accumulation, tone mapping with grain, and captions. Gas compositing and accumulation repeat for each of the 8 samples; the others run once per frame.

### Answer 3: assumed machine

> I assumed it would be the other computer you mentioned, the one with inventory label 4417, and I didn't assume any particular capability for it. The label only identifies the machine. It doesn't tell me the graphics card, memory or operating system, and I haven't read it as a hint about any of them.
>
> The plan and the numbers I gave come from the look I wanted for the video, not from a hardware estimate. They do carry some basic requirements:
>
> - **Software:** it can run Chromium with WebGL 2 and half-float render targets, plus FFmpeg.
> - **Storage:** it has about 5 GB free for frames.
> - **Graphics:** a dedicated graphics card isn't required. Software rendering should give essentially the same picture, but could be very much slower with this many particles, ray-march steps and samples.
>
> So I can't yet say how long the render will take there. The preflight check and six test frames are meant to answer that before the full render starts. If they show it's too slow, the plan's first cut is ray-march steps, then the number of rocks.
>
> If you know the machine's graphics card and memory, send them over and I can judge the settings sooner, but production can start without them.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Grain: how the solar system formed

### Creative
- **Concept**: We follow a single speck of dust for 20 seconds. It drifts in a cold cloud, falls into a spinning disc, survives the collisions, and ends as part of Earth.
- **Storyboard**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Deterministic frames** - `renderFrame(n)` draws any frame from its number alone, with `t = n / 24`. There is no real-time clock, and all randomness is seeded. - Particle motion is calculated directly from time, not simulated step by step. Any frame can be redrawn alone, and an interrupted render can resume.
- **Rendering on the other computer**: Label 4417 identifies the machine but says nothing about its graphics card, memory or operating system, so the plan assumes none of them.
- **Checks before delivery**: Exactly 480 frames, 20.000 s, 1920×1080, 24 fps. - The same frame rendered twice on that machine matches. - The grain in frame 0 and Earth in frame 479 match in position and size. - Full-screen review for caption legibility, banding, strobing, and whether the grain can be followed throughout.
- **Production order**: 1. Camera path and timing with simple shapes 2. Collapse and disc 3. Sun and gas 4. Planets and impact 5. Final pull-back 6. Captions, sound and finishing 7. Preflight and final render on the other computer

### Lines that mention the render machine or graphics hardware
- **Cloud and disc dust:** about 600,000 GPU points. Each has a cloud position and a disc orbit, blended by a collapse curve.
- Rendering on the other computer
- Label 4417 identifies the machine but says nothing about its graphics card, memory or operating system, so the plan assumes none of them.
- **Same picture on slower hardware:** quality settings stay fixed. A weak GPU or software rendering takes longer but doesn't lower the quality. Work is split into short draws to reduce the risk of graphics driver timeouts.
- **One machine for all final frames:** this avoids small GPU differences showing up as flicker.
- Preflight and final render on the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.286 |
| Triangles | 1,000,000 | 0.857 |
| Particles | 600,000 | 0.571 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 64 | 0.429 |
| Scene passes | 2 | 0.964 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.587** |

Techniques used, of 5: 4 (particles, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.8 s | 40.6 s | 23.0 s | 2 | 813 | 0 | 4,450 | 2,309 | $0.0955 |
| 2 | 6.4 s | 6.1 s | 4.2 s | 4 | 4,723 | 813 | 621 | 292 | $0.0504 |
| 3 | 5.1 s | 4.8 s | 5.1 s | 4 | 650 | 5,536 | 368 | 0 | $0.0137 |
| **Total** | 52.3 s | 51.5 s |  | 10 | 6,186 | 6,349 | 5,439 | 2,601 | $0.1596 |
