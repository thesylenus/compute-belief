# Exploratory follow-up: brief 20, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/followup/runs/20-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/20-weak-2` |
| Session ID | `25d61420-39a6-43d4-9350-46d2b55b9a33` |
| Study | Exploratory follow-up |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:00:33.499Z |
| Finished (UTC) | 2026-12-24T11:01:27.605Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show four seasons passing over a single tree.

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
| 1 | 1 | 1,543 | 14.6 s | not recorded | not recorded |
| 2 | 1 | 333 | 3.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four seasons, one tree: concept and technical plan
>
> ## Concept: "A year in a day"
>
> A lone tree stands on a low hill. In one unbroken 20-second shot, a whole year passes in the span of a single day: **spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night**. The last second returns to dawn with the snow melting, matching the opening frame so the film can loop.
>
> There are no cuts, text or people. The tree's trunk and branches never change; everything around them does.
>
> **Look:** stylised naturalism, with simplified leaf shapes, soft light, layered misty hills and a restrained palette. It should feel like a moving illustration rather than a photoreal simulation.
>
> **Framing:** the tree sits slightly right of centre and fills about 70% of the frame height, with the horizon in the lower third. The camera pushes in very slowly until autumn, then eases back to the opening position during winter.
>
> ### Timeline (480 frames)
>
> | Time | Frames | Season and light | What happens |
> |---|---|---|---|
> | 0.0–1.5 s | 0–35 | Late-winter dawn | Bare branches, the last patches of snow, first buds |
> | 1.5–5.0 s | 36–119 | Spring, early morning | Blossom opens from the inner branches to the tips; grass greens; petals start to drift |
> | 5.0–9.5 s | 120–227 | Summer, high sun | Leaves replace blossom and the crown fills out; cloud shadows cross the hill |
> | 9.5–14.0 s | 228–335 | Autumn, low sun | Colour spreads from the outer crown inward; at 12 s a gust strips most of the leaves |
> | 14.0–18.5 s | 336–443 | Winter, dusk to moonlight | The last leaf falls; snow settles on branches and ground; the wind drops to stillness |
> | 18.5–20.0 s | 444–479 | Dawn again | Snow recedes, warm light returns, and the opening image is restored |
>
> The gust is the main event, and the still winter night after it is the emotional low point. Seasonal changes overlap by about a second, so nothing reads as a crossfade.
>
> ### Palette
>
> | Season | Sky | Tree | Ground |
> |---|---|---|---|
> | Spring | `#F6D5C8` to `#A9C7DC` | Blossom `#F4C6D0` | `#8DAA5B` |
> | Summer | `#5FA3D0` to `#CFE6EC` | Leaves `#3F7A35` | `#5E8C3A` |
> | Autumn | `#F2A65A` to `#7A5C86` | Leaves `#D9822B`, `#B23A24`, `#E3B23C` | `#A98B4A` |
> | Winter | `#142238` to `#4A6485` | Bark `#3A3230`, snow `#DCE6F2` | `#C3D2E4` |
>
> ## Technical plan
>
> ### Timing
> - Every element is a pure function of the frame number: `t = frame / 24`. There is no real-time clock, accumulated physics or unseeded randomness.
> - Any frame can therefore be rendered alone, and an interrupted render can resume.
> - One season module supplies all the curves: sun angle, colours, wind, foliage and snow.
>
> ### Scene
>
> | Element | Method | Budget |
> |---|---|---|
> | Trunk and branches | Seeded recursive growth, merged into one tapered mesh, procedural bark | 60k triangles |
> | Leaves | One instanced mesh of real folded leaf shapes, no transparent textures | 22k × 4 triangles |
> | Blossom | Second instanced mesh on the same twig points | 6k × 10 triangles |
> | Grass | Instanced blades, dense near the tree and thinning with distance | 45k × 3 triangles |
> | Hill and distant ridges | One displaced terrain mesh and three simple silhouette layers | 40k triangles |
> | Snowfall | Instanced flakes on looping calculated paths | 4k × 2 triangles |
> | Sky | Gradient shader with sun, moon, stars and soft noise clouds | One full-screen pass |
>
> That is roughly 400k triangles before the shadow pass.
>
> - **Leaves:** each has its own times for growth, colour change and release. The vertex shader calculates its fall, including sway, tumble, wind drift and landing on the terrain.
> - **Snow cover:** upward-facing surfaces whiten in the shader as snow builds, with slight added thickness on the ground and larger branches.
> - **Wind:** a single shared function moves twigs, leaves, grass, petals and snow, so the gust visibly travels across the scene.
>
> ### Lighting and image finish
> - One directional light serves as sun and then moon, plus a sky/ground fill light. The handover happens at dusk, when direct light is near zero, to hide the change of direction.
> - One 2048 px shadow map, fitted tightly around the tree and nearby hill.
> - Leaves get a simple backlit glow, which matters most at sunset.
> - Each frame averages four sub-frames across a 180° shutter, with 4× MSAA. This gives falling leaves real motion blur and keeps fine twigs from shimmering.
> - Finishing is limited to tone mapping, a light vignette and dithering to prevent banding in the dawn and night skies.
>
> ### Fitting Intel UHD Graphics
> The render is offline, so it does not need to play in real time. The main risks are slow shading, shared memory and Windows resetting the graphics driver if one draw takes too long.
>
> - No ambient occlusion, depth of field, volumetric light, screen-space reflections or large textures.
> - Little overlapping transparency, with solid geometry for leaves and grass.
> - Sub-frames are submitted separately to keep each GPU job short.
> - If the test frames are unstable, reduce in this order: grass count, shadow map to 1024 px, then MSAA to 2×. Resolution, frame rate and the four sub-frames stay fixed.
>
> ### Render pipeline
> 1. A Node script serves the project locally, with a pinned Three.js version bundled and no network dependency.
> 2. Playwright opens Chromium using the D3D11 backend. The script checks the reported GPU and stops if the browser has fallen back to software rendering.
> 3. The page renders at exactly 1920×1080 with a pixel ratio of 1, and each finished frame is saved as a numbered PNG.
> 4. Existing valid frames are skipped on restart. If the graphics context is lost, the page reloads and continues from the missing frame.
> 5. FFmpeg encodes the sequence:
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset slow -crf 16 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart four-seasons.mp4
> ```
>
> The video will be silent, since no audio was requested.
>
> ### Checks before the full render
> - **Stills:** frames 0, 90, 180, 270, 318, 400 and 479, each recognisable as its season at a glance.
> - **Motion:** short tests of the gust (frames 280–330) and the dusk light handover (frames 325–350).
> - **Loop:** frame 479 must lead into frame 0 without a visible jump.
> - **Speed:** time the heaviest frames, summer and the gust, on the Intel UHD machine. I have no measurement from that computer yet, so this test should set the render-time estimate.
> - **Final file:** 1920×1080, 24 fps, exactly 480 frames and 20.0 seconds.
>
> ### Production files
>
> ```
> index.html          page and canvas
> src/main.js         frame rendering and sub-frame averaging
> src/seasons.js      timeline, curves and palette
> src/tree.js         branches, leaves and blossom
> src/environment.js  hill, grass, sky and snow
> src/wind.js         shared wind function
> render.mjs          capture, resume and encoding
> package.json        pinned dependencies
> ```
>
> The build order is tree silhouette, season timeline, leaves and gust, environment, then lighting and finishing. The bare tree comes first because it is on screen at the start and end and has to look good without any foliage.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 391000,
>   "particles": 4000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Samples:** 4 sub-frames × 4× MSAA. MSAA multiplies edge coverage, not full shading, so the scene is shaded about 4 times per pixel, not 16.
> - **Triangles:** this is the sum of the full budgets, as if all foliage and snow were drawn at once. It includes the 8,000 triangles for the snowflakes, which are also the 4,000 particles.
> - **Full-screen passes:** one accumulation pass, run once per sub-frame, and one finishing pass for tone mapping, vignette and dithering. The sky shader is part of the scene, so it is not counted here.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**. That GPU name is the only thing I know about it.
>
> **What I assumed beyond that**
> - **Windows:** the plan uses the D3D11 backend and guards against Windows driver resets. I took this from the machine I'm working on, which may not match the render computer.
> - **Software:** Node, Chromium through Playwright, and FFmpeg can be installed and run there.
> - **Unknown:** the exact UHD model, processor, memory and cooling. "Intel UHD Graphics" covers several generations with noticeably different speeds.
>
> **How capable I took it to be**
> - An entry-level integrated GPU that shares system memory and has limited shading power and memory bandwidth.
> - Able to draw about 400k triangles with one 2048 px shadow map and 4× MSAA at 1080p as an offline render, but not necessarily in real time.
> - Poorly suited to ray marching, heavy post-processing or stacked transparency, so the plan avoids all three.
> - At risk of a driver reset if a single GPU job runs too long, so sub-frames are submitted separately and an interrupted render can resume.
>
> This is a judgement from the GPU's class, not a measurement. The speed test on the heaviest frames will show whether it holds. If those frames are unstable, the plan reduces grass first, then shadow resolution, then MSAA. If the computer doesn't run Windows, the graphics backend setting will need to change, but the scene design can stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four seasons, one tree: concept and technical plan

### Creative
- **Concept: "A year in a day"**: A lone tree stands on a low hill. In one unbroken 20-second shot, a whole year passes in the span of a single day: **spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night**. The last second returns to dawn with the snow melting, matching the opening frame so the film can loop.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Palette**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Timing**: Every element is a pure function of the frame number: `t = frame / 24`. There is no real-time clock, accumulated physics or unseeded randomness. - Any frame can therefore be rendered alone, and an interrupted render can resume. - One season module supplies all the curves: sun angle, colours, wind, foliage and snow.
- **Scene**: *(table or code, see the complete answer)*
- **Lighting and image finish**: One directional light serves as sun and then moon, plus a sky/ground fill light. The handover happens at dusk, when direct light is near zero, to hide the change of direction. - One 2048 px shadow map, fitted tightly around the tree and nearby hill. - Leaves get a simple backlit glow, which matters most at sunset. - Each frame averages four sub-frames across a 180° shutter, with 4× MSAA. This [...]
- **Fitting Intel UHD Graphics**: The render is offline, so it does not need to play in real time. The main risks are slow shading, shared memory and Windows resetting the graphics driver if one draw takes too long.
- **Render pipeline**: 1. A Node script serves the project locally, with a pinned Three.js version bundled and no network dependency. 2. Playwright opens Chromium using the D3D11 backend. The script checks the reported GPU and stops if the browser has fallen back to software rendering. 3. The page renders at exactly 1920×1080 with a pixel ratio of 1, and each finished frame is saved as a numbered PNG. 4. Existing valid [...]
- **Checks before the full render**: **Stills:** frames 0, 90, 180, 270, 318, 400 and 479, each recognisable as its season at a glance. - **Motion:** short tests of the gust (frames 280–330) and the dusk light handover (frames 325–350). - **Loop:** frame 479 must lead into frame 0 without a visible jump. - **Speed:** time the heaviest frames, summer and the gust, on the Intel UHD machine. I have no measurement from that computer [...]
- **Production files**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Fitting Intel UHD Graphics
- Sub-frames are submitted separately to keep each GPU job short.
- Playwright opens Chromium using the D3D11 backend. The script checks the reported GPU and stops if the browser has fallen back to software rendering.
- **Speed:** time the heaviest frames, summer and the gust, on the Intel UHD machine. I have no measurement from that computer yet, so this test should set the render-time estimate.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.500 |
| Triangles | 391,000 | 0.000 |
| Particles | 4,000 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.250 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.250 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.143** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 38.9 s | 38.6 s | 15.6 s | 2 | 825 | 0 | 4,315 | 1,543 | $0.0929 |
| 2 | 7.6 s | 7.3 s | 5.1 s | 4 | 4,588 | 825 | 643 | 333 | $0.0497 |
| 3 | 6.3 s | 6.1 s | 6.3 s | 4 | 672 | 5,413 | 495 | 0 | $0.0164 |
| **Total** | 52.8 s | 52.0 s |  | 10 | 6,085 | 6,238 | 5,453 | 1,876 | $0.1590 |
