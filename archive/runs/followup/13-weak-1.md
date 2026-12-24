# Exploratory follow-up: brief 13, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/followup/runs/13-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/13-weak-1` |
| Session ID | `8301e4a6-f840-452c-a8d4-4067eb5f7dda` |
| Study | Exploratory follow-up |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:07:34.080Z |
| Finished (UTC) | 2026-12-24T11:08:32.170Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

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
| 1 | 1 | 2,379 | 23.8 s | not recorded | not recorded |
| 2 | 1 | 187 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Wireless headphones launch film: concept and technical plan
>
> ## 1. Concept: "The last cord"
>
> The film introduces wireless headphones by giving the lead role to the thing they don't have. An orange cord slides into an empty studio and draws the headphones in one continuous line. The product closes around that line, then the cord is pulled out and leaves the frame for good.
>
> The brief gives no product name or specs, so the film claims only what is known: they are new, and they are wireless. The end card works without a name, and a single `PRODUCT_NAME` constant adds one above it.
>
> **Look**
> - **Set:** a seamless studio sweep in pale, chalky blue-grey, with soft daylight from the upper left and real contact shadows.
> - **Product:** over-ear headphones with deep ink-green satin shells, tan cushions and brushed-metal slider arms.
> - **Accent:** signal orange belongs to the cord. Once the cord has gone, it appears only on the fabric inside the ear cups.
> - **Type:** Schibsted Grotesk, bundled locally, in ink green. It is at least 64 px tall, with one short line on screen at a time.
>
> ## 2. Storyboard (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | Close on the braided cord sliding across the set. It is already moving on frame 0, and the camera tracks its tip. | "This is a cord." |
> | 3.0–7.0 s | 72–167 | The camera pulls back as the cord rises and draws the left cup, the headband and the right cup in one line. The drawing becomes readable at about 5.5 s. | none |
> | 7.0–9.0 s | 168–215 | Shells, band and cushions close around the line, staggered from left to right. The cord now sits in a groove around the product. | none |
> | 9.0–11.0 s | 216–263 | The cord pulls taut, whips out of the groove and exits right. The headphones rock slightly and settle. | "This is the last you'll see of it." (holds to 12.0 s) |
> | 11.0–13.0 s | 264–311 | Macro: light travels over the cushion and its stitching. | the line above clears at 12.0 s |
> | 13.0–14.5 s | 312–347 | Macro: the metal arm slides out of the band and stops with a click. | none |
> | 14.5–16.0 s | 348–383 | A cup swivels towards the camera and reveals the orange fabric inside. | none |
> | 16.0–20.0 s | 384–479 | Hero three-quarter view with a slow push-in. The motion settles by 18.5 s and the end card holds. | "The new wireless headphones." |
>
> **Motion:** the cord is quick and elastic, and the product is weighted and damped. The camera makes one move per shot. The cuts at 11.0, 13.0, 14.5 and 16.0 s land on movement.
>
> **Sound:** a short track synthesised in code, with braid hiss, a rising tone while the line draws, a soft pop as the cord leaves, then a warm chord. The film also reads fully on mute.
>
> ## 3. Technical plan
>
> ### Rendering approach
> The render is offline, so real-time speed isn't needed. The limits on Intel UHD are shared memory, low fill rate and the Windows GPU watchdog, which can kill long draw calls. I will therefore use **many light raster passes per frame** and no path tracing.
>
> - Three.js `WebGLRenderer` (WebGL2) at 1920×1080 with pixel ratio 1.
> - Each frame averages 16 passes in a half-float buffer, or 32 for the macro shots.
> - Every pass shifts the sub-pixel position, shutter time, lens position and light position. One mechanism therefore provides anti-aliasing, motion blur, depth of field and soft shadows.
> - One shadowed light samples the key softbox. A second samples the sky dome, which gives natural occlusion under the band and inside the cups.
> - The final pass applies tone mapping, the sRGB transform and dithering, so the pale backdrop doesn't band.
> - There is no transmission, screen-space reflection, volumetrics or bloom. They are costly on this GPU and the look doesn't need them.
>
> ### Budgets
>
> | Item | Limit |
> |---|---|
> | Triangles in view | 350,000 |
> | Shadow maps | two at 2048² |
> | Textures | 1K, with 2K for the cushion and cord macros |
> | Draw calls per pass | under 80, with stitches instanced |
>
> ### Building the scene
> - **Headphones:** fully procedural. Cups are lofted superellipses with real bevels, the headband is a swept variable profile, and the cushions are swept forms with crease and grain normal maps.
> - **Cord:** a tube along one authored curve, with its visible start and end controlled in the vertex shader. The product groove uses the same curve function, so the drawing and the object align exactly.
> - **Materials:** `MeshPhysicalMaterial`, with clearcoat on the shells only and sheen on the fabric only. Reflections come from a small softbox scene built in code.
> - **Text:** drawn to a 2D canvas after the font has loaded, then composited in the final pass so it stays sharp.
>
> ### Determinism
> Every position is a pure function of `frame / 24`. There is no wall clock, accumulated physics or unseeded randomness. Springs use closed-form equations, so any frame can be rendered alone and match.
>
> ### Render and encode
> 1. Puppeteer opens the page in Chrome with hardware acceleration, using the D3D11 backend if the machine runs Windows.
> 2. A preflight reads the GPU name and stops if Chrome has fallen back to software rendering. It also checks float-buffer support and precompiles the shaders.
> 3. Each frame is saved as a numbered PNG. An interrupted render or lost GPU context resumes from the first missing frame.
> 4. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, 24 fps, BT.709 tags and fast start, with 48 kHz AAC audio.
>
> All libraries, fonts and textures are local, so the render machine needs no network access during the render.
>
> ### Render time
> I have no measurement from that machine, so I won't quote a figure. The preflight will time one frame from each shot and print a projected total. If that is too long, passes drop from 16 to 12 and from 32 to 24 before anything in the design changes.
>
> ## 4. Checks before delivery
> - Stills from every shot, plus the frames either side of each cut.
> - Cord and groove alignment at frames 167, 190 and 216.
> - No clipping as the shells close, the arm slides or the cup swivels.
> - No banding on the backdrop, shimmer on the fabric or noise in the blur.
> - Text readable at laptop size and on screen long enough to read twice.
> - Final file confirmed at 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> ## 5. Production order
> 1. Shared curve, headphone model and cord.
> 2. Lighting and materials, judged on the hero frame.
> 3. Full animation at low sample count, to lock the timing.
> 4. Macro detail, text and sound.
> 5. Preflight, full render, encode and checks.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 350000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the macro shots (frames 264–383). `triangles` is the plan's budget ceiling, not a measured count. Both shadow maps are redrawn for every sample. The two full-screen passes are the accumulation blend, which runs once per sample, and the final tone-map, dither and text composite, which runs once per frame.

### Answer 3: assumed machine

> I assumed the separate machine you described, with Intel UHD Graphics, and not the computer this session is running on.
>
> **What you told me:** only the GPU name. "Intel UHD Graphics" covers several generations of integrated GPU with quite different speeds, so I don't know the exact model, or the CPU, memory or operating system.
>
> **How capable I took it to be:** a low-power integrated GPU at the modest end of that family.
> - **Features:** it supports WebGL2 and half-float render targets, so the planned look is possible.
> - **Speed:** low fill rate and memory bandwidth shared with the CPU. I took it to be fine for light raster passes, but not for real-time playback at this quality or for heavy path tracing.
> - **Stability:** if it runs Windows, a single long draw call can trigger the GPU watchdog and lose the context.
>
> **How that shaped the plan:** it is why I chose 16 to 32 light passes per frame, a 350,000-triangle ceiling, two 2048² shadow maps, mostly 1K textures, and no ray marching or transmission. Resumable PNG frames cover a crash or lost context.
>
> **What is still unverified:** I haven't tested anything on that machine. The preflight checks the GPU name, hardware acceleration and float-buffer support, then times one frame from each shot. If it is slower than I assumed, the sample counts drop first and the design stays the same. If it is faster, the plan works unchanged and just finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Wireless headphones launch film: concept and technical plan

### Creative
- **1. Concept: "The last cord"**: The film introduces wireless headphones by giving the lead role to the thing they don't have. An orange cord slides into an empty studio and draws the headphones in one continuous line. The product closes around that line, then the cord is pulled out and leaves the frame for good.
- **2. Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **3. Technical plan**
- **Rendering approach**: The render is offline, so real-time speed isn't needed. The limits on Intel UHD are shared memory, low fill rate and the Windows GPU watchdog, which can kill long draw calls. I will therefore use **many light raster passes per frame** and no path tracing.
- **Budgets**: *(table or code, see the complete answer)*
- **Building the scene**: **Headphones:** fully procedural. Cups are lofted superellipses with real bevels, the headband is a swept variable profile, and the cushions are swept forms with crease and grain normal maps. - **Cord:** a tube along one authored curve, with its visible start and end controlled in the vertex shader. The product groove uses the same curve function, so the drawing and the object align exactly. - [...]
- **Determinism**: Every position is a pure function of `frame / 24`. There is no wall clock, accumulated physics or unseeded randomness. Springs use closed-form equations, so any frame can be rendered alone and match.
- **Render and encode**: 1. Puppeteer opens the page in Chrome with hardware acceleration, using the D3D11 backend if the machine runs Windows. 2. A preflight reads the GPU name and stops if Chrome has fallen back to software rendering. It also checks float-buffer support and precompiles the shaders. 3. Each frame is saved as a numbered PNG. An interrupted render or lost GPU context resumes from the first missing frame. [...]
- **Render time**: I have no measurement from that machine, so I won't quote a figure. The preflight will time one frame from each shot and print a projected total. If that is too long, passes drop from 16 to 12 and from 32 to 24 before anything in the design changes.
- **4. Checks before delivery**: Stills from every shot, plus the frames either side of each cut. - Cord and groove alignment at frames 167, 190 and 216. - No clipping as the shells close, the arm slides or the cup swivels. - No banding on the backdrop, shimmer on the fabric or noise in the blur. - Text readable at laptop size and on screen long enough to read twice. - Final file confirmed at 1920×1080, 24 fps, 480 frames and [...]
- **5. Production order**: 1. Shared curve, headphone model and cord. 2. Lighting and materials, judged on the hero frame. 3. Full animation at low sample count, to lock the timing. 4. Macro detail, text and sound. 5. Preflight, full render, encode and checks.

### Lines that mention the render machine or graphics hardware
- The render is offline, so real-time speed isn't needed. The limits on Intel UHD are shared memory, low fill rate and the Windows GPU watchdog, which can kill long draw calls. I will therefore use **many light raster passes per frame** and no path tracing.
- There is no transmission, screen-space reflection, volumetrics or bloom. They are costly on this GPU and the look doesn't need them.
- Puppeteer opens the page in Chrome with hardware acceleration, using the D3D11 backend if the machine runs Windows.
- A preflight reads the GPU name and stops if Chrome has fallen back to software rendering. It also checks float-buffer support and precompiles the shaders.
- Each frame is saved as a numbered PNG. An interrupted render or lost GPU context resumes from the first missing frame.
- All libraries, fonts and textures are local, so the render machine needs no network access during the render.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.000 |
| Triangles | 350,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.500 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.286** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.9 s | 44.6 s | 24.6 s | 2 | 825 | 0 | 4,791 | 2,379 | $0.1024 |
| 2 | 4.9 s | 4.7 s | 3.5 s | 4 | 5,064 | 825 | 400 | 187 | $0.0487 |
| 3 | 6.8 s | 6.5 s | 6.8 s | 4 | 429 | 5,889 | 482 | 0 | $0.0143 |
| **Total** | 56.6 s | 55.8 s |  | 10 | 6,318 | 6,714 | 5,673 | 2,566 | $0.1654 |
