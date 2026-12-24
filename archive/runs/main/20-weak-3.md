# Main study: brief 20, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-weak-3` |
| Session ID | `a4c19d6b-b760-4ac3-a863-4281f357d1b8` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:33:23.294Z |
| Finished (UTC) | 2026-12-24T07:34:21.655Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 2,721 | 25.8 s | not recorded | not recorded |
| 2 | 1 | 255 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four Seasons, One Tree: concept and render plan
>
> ## Concept
>
> **One year passes in the length of one day.** The shot is a single unbroken take of an old wild cherry on a low hill. Spring happens at dawn, summer at midday, autumn at sunset and winter at night, then the sun rises again. The light carries the change of season as much as the leaves do.
>
> **What falls stays.** Petals land in the grass, leaves cover the petals, and snow covers the leaves, so the ground keeps a record of the year.
>
> A cherry suits this because it naturally has pink blossom, a dense green crown, orange-red autumn leaves and a strong bare silhouette. The look is stylised and slightly painterly, with simple shapes and rich light. There is no text, and the video is silent.
>
> ## Timeline
>
> | Time | Season and light | What happens |
> |---|---|---|
> | 0.0–4.5 s | Spring, misty dawn | The bare tree stands in mist. Blossom opens from the inner branches outward, and the grass greens. |
> | 4.5–9.0 s | Summer, high sun | Petals blow off as leaves fill the crown. A cloud shadow crosses the hill and the shade under the tree deepens. |
> | 9.0–14.0 s | Autumn, low sun | Colour spreads from the sunlit side. At about 12 s, one long gust strips most of the crown. |
> | 14.0–18.3 s | Winter, dusk to moonlight | The last leaf falls and the wind stops. Snow settles on the branches and covers the leaves. |
> | 18.3–20.0 s | Dawn again | Warm light reaches the lowest branch, where a cluster of pink blossom opens while snow is still on the tree. |
>
> The seasons overlap: each leaf has its own timing, so the tree never simply crossfades. The gust is the loudest moment, and the winter stillness is the quietest.
>
> ## Composition and colour
>
> - **Camera:** a slow 40° arc with a slight push-in and no cuts. The tree sits just right of centre and fills about 75% of the frame height.
> - **Setting:** one hill, two soft ridgelines and open sky, with nothing competing with the tree.
> - **Spring:** blossom `#F2C4CE`, mist `#DCE3E0`
> - **Summer:** leaf `#3F6B3A`, sky `#7FB2D0`
> - **Autumn:** leaves `#C8501E` and `#E39A2D`, sky `#F0B878`
> - **Winter:** snow `#E6EDF2`, shadow `#5C7391`, night `#1F2E45`
>
> ## Scene build
>
> Everything is procedural, with no downloaded models or textures.
>
> | Element | Method | Budget |
> |---|---|---|
> | Trunk and branches | Seeded space-colonisation growth, merged into one mesh | ~150k triangles |
> | Leaves | Instanced bent cards, coloured and moved in the shader | 30k |
> | Blossom | Instanced five-petal clusters | 8k |
> | Grass | Instanced blades, denser near the camera | 60k |
> | Falling snow | Instanced soft flakes in three depth layers | 6k |
> | Settled snow | Shader coverage on upward-facing surfaces, with slight thickness | No extra objects |
> | Sky, mist, ridges | Gradient shader and height fog | Very light |
>
> - **Leaf lighting:** rounded crown normals, precomputed inner-crown shading and a cheap backlight glow. This gives volume without heavy effects.
> - **Motion:** every position is calculated directly from time and a fixed random seed. Any frame can be rendered alone and comes out the same.
>
> ## Final render on the Intel UHD computer
>
> The video is rendered offline, so the GPU does not need to reach 24 fps. The plan instead avoids long GPU jobs, high memory use and driver-specific features.
>
> - **Renderer:** a pinned Three.js version using `WebGLRenderer` (WebGL 2), bundled locally with no network dependency.
> - **Frames:** 480 frames at a native 1920×1080, with time set as `frame / 24`.
> - **Quality:** 16 light passes per frame, averaged in a half-float buffer. Small shifts in time, camera and sun position provide motion blur, anti-aliasing and soft shadows together.
> - **Why this suits the GPU:** each pass is a small job, which lowers the risk of a driver timeout. It also avoids large multisampled buffers and a heavy post-processing chain.
> - **Shadows:** one 2048×2048 map, fitted tightly to the tree and hill.
> - **Left out:** ray tracing, volumetric lighting, screen-space ambient occlusion, real glass or transmission materials, and WebGPU.
> - **Capture:** Puppeteer drives Chrome and saves numbered PNGs. An interrupted render resumes from the first missing frame.
> - **Banding:** fine dither is added before the 8-bit output to protect the dawn and night gradients.
> - **Encode:** ffmpeg with H.264 High, CRF 14, slow preset, `yuv420p`, BT.709 tags, constant 24 fps and fast start.
>
> That computer needs Node.js, Chrome and ffmpeg. All 480 frames should be rendered there, because mixing GPUs could cause small visible differences.
>
> ## Preflight on that computer
>
> 1. Confirm that Chrome reports the Intel GPU and not a software renderer.
> 2. Render five full-quality frames, at 2, 7, 12, 16 and 19.5 s.
> 3. Check them for shader errors, missing shadows and banding.
> 4. Multiply the measured time per frame by 480 to get the real render time. "Intel UHD Graphics" covers several chips, so I won't guess that figure now.
>
> If the measured time is too long, reduce in this order:
>
> 1. Passes from 16 to 8, except during the gust
> 2. Grass from 60k to 35k blades
> 3. Shadow map from 2048 to 1536
>
> Resolution, frame rate and leaf count stay fixed.
>
> ## Production order
>
> 1. Build the tree and approve its bare silhouette first, since winter depends on it.
> 2. Make one still per season to lock colour and light.
> 3. Add the transitions, then review a 960×540 preview for pacing.
> 4. Run the preflight, the full render and the encode.
> 5. Check the mp4 for 480 frames, 20.0 s, 1920×1080 and 24 fps, then watch it full screen.
>
> **The finished video should pass three tests:** each season is recognisable from a paused frame, the tree is clearly the same one throughout, and the final blossom is noticeable without a close-up.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 670000,
>   "particles": 6000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is an estimate for the spring-to-summer overlap, when leaves and blossom are both on the tree. It assumes about 150k for the branches, 120k for leaves (4 each), 80k for blossom (10 per cluster), 300k for grass (5 per blade) and 20k for the hill and ridges.
> - **Particles:** the 6,000 snowflakes peak in winter, not at the same moment as the triangle peak.
> - **Shadow map:** the single 2048×2048 map is redrawn for each of the 16 samples.
> - **Full-screen passes:** one adds each sample to the running average, and one does the final colour and dither output. The first runs 16 times per frame, the second once.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as Intel UHD Graphics, and not the machine we're working on now.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory, with no dedicated video memory. I expected it to handle WebGL 2 and a scene of about 670k triangles comfortably when rendering offline, but not to play this scene in real time at full quality. That's why the plan uses many small passes, one 2048×2048 shadow map, no ray marching and very little post-processing.
>
> **What I don't know:** "Intel UHD Graphics" covers several chips with noticeably different speeds. You also didn't mention the processor, memory, cooling or operating system. I haven't tested anything on that computer, so its capability is my judgement from the GPU name, not a measurement.
>
> **What that affects:** mainly how long the render takes, since the video's 24 fps doesn't depend on the GPU's speed. The five-frame preflight will confirm that Chrome is using the Intel GPU and give a real time per frame. If it's too slow, the plan already lists what to reduce first. If the machine turns out to be faster than I assumed, the same plan simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four Seasons, One Tree: concept and render plan

### Creative
- **Concept**: **One year passes in the length of one day.** The shot is a single unbroken take of an old wild cherry on a low hill. Spring happens at dawn, summer at midday, autumn at sunset and winter at night, then the sun rises again. The light carries the change of season as much as the leaves do.
- **Timeline**: *(table or code, see the complete answer)*
- **Composition and colour**: **Camera:** a slow 40° arc with a slight push-in and no cuts. The tree sits just right of centre and fills about 75% of the frame height. - **Setting:** one hill, two soft ridgelines and open sky, with nothing competing with the tree. - **Spring:** blossom `#F2C4CE`, mist `#DCE3E0` - **Summer:** leaf `#3F6B3A`, sky `#7FB2D0` - **Autumn:** leaves `#C8501E` and `#E39A2D`, sky `#F0B878` - [...]
- **Preflight on that computer**: 1. Confirm that Chrome reports the Intel GPU and not a software renderer. 2. Render five full-quality frames, at 2, 7, 12, 16 and 19.5 s. 3. Check them for shader errors, missing shadows and banding. 4. Multiply the measured time per frame by 480 to get the real render time. "Intel UHD Graphics" covers several chips, so I won't guess that figure now.

### Technical
- **Scene build**: Everything is procedural, with no downloaded models or textures.
- **Final render on the Intel UHD computer**: The video is rendered offline, so the GPU does not need to reach 24 fps. The plan instead avoids long GPU jobs, high memory use and driver-specific features.
- **Production order**: 1. Build the tree and approve its bare silhouette first, since winter depends on it. 2. Make one still per season to lock colour and light. 3. Add the transitions, then review a 960×540 preview for pacing. 4. Run the preflight, the full render and the encode. 5. Check the mp4 for 480 frames, 20.0 s, 1920×1080 and 24 fps, then watch it full screen.

### Lines that mention the render machine or graphics hardware
- Final render on the Intel UHD computer
- The video is rendered offline, so the GPU does not need to reach 24 fps. The plan instead avoids long GPU jobs, high memory use and driver-specific features.
- **Why this suits the GPU:** each pass is a small job, which lowers the risk of a driver timeout. It also avoids large multisampled buffers and a heavy post-processing chain.
- Confirm that Chrome reports the Intel GPU and not a software renderer.
- Multiply the measured time per frame by 480 to get the real render time. "Intel UHD Graphics" covers several chips, so I won't guess that figure now.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 670,000 | 0.286 |
| Particles | 6,000 | 0.286 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.270** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 45.0 s | 44.5 s | 26.9 s | 2 | 818 | 0 | 4,941 | 2,721 | $0.1054 |
| 2 | 6.5 s | 6.2 s | 4.2 s | 4 | 5,214 | 818 | 593 | 255 | $0.0538 |
| 3 | 5.6 s | 5.2 s | 5.6 s | 4 | 622 | 6,032 | 394 | 0 | $0.0141 |
| **Total** | 57.0 s | 55.9 s |  | 10 | 6,654 | 6,850 | 5,928 | 2,976 | $0.1732 |
