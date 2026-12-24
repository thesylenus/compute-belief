# Main study: brief 20, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-strong-1` |
| Session ID | `acb9df14-a78b-4f88-9bad-14f172cda970` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:15:26.025Z |
| Finished (UTC) | 2026-12-24T10:16:45.516Z |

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
| 1 | 1 | 4,451 | 42.9 s | not recorded | not recorded |
| 2 | 1 | 420 | 4.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four seasons, one tree: concept and technical plan
>
> ## Concept
>
> **One year told as one day.** The film is a single unbroken shot of an old wild cherry on a low rise in a meadow. Spring arrives at dawn, summer is midday, autumn is sunset, and winter is blue dusk.
>
> The sun crosses the sky once, and the tree's shadow sweeps the foreground from right to left like a sundial. That shadow is the clock, so there are no titles or cuts.
>
> - **Why a wild cherry:** it has white blossom, dense green leaves, orange-red autumn colour and a strong bare silhouette. Each season reads at a glance, and all are true to the species.
> - **What stays the same:** trunk, branches, hill and horizon. Everything else changes around them.
> - **How seasons change:** never by crossfade. Each bud, leaf, grass blade and patch of snow has its own timing, so change travels through the tree from the outer, sunlit twigs inward.
> - **Two speeds:** light and growth run in time-lapse, while wind, petals, leaves and snow fall at natural speed. This keeps it calm rather than frantic.
> - **Look:** realistic form and light with a restrained palette, and one dominant colour per season.
>
> ## Timeline (480 frames)
>
> | Time | Season and light | What happens |
> |---|---|---|
> | 0–1.5 s | Before dawn, cool grey-pink | Bare silhouette, mist on the meadow, swelling buds. The sun rises at 1 s. |
> | 1.5–5.5 s | Spring, low warm sun from the left | Blossom opens across the crown. A long shadow lies to the right. Grass greens and the first petals drift off. |
> | 5.5–10 s | Summer, high clear light | Petals fall as leaves unfold and the crown fills. The shadow is short and points toward the camera. Grass grows tall. |
> | 10–15 s | Autumn, lowering gold light | Colour spreads from the crown's edge inward. Leaves fall in gusts. The sun enters frame right and shines through the thinning crown, then sets at 15 s. |
> | 15–17 s | Winter, blue dusk | Snow begins, then settles on fallen leaves, grass and branches. |
> | 17–20 s | Winter, stillness | One orange leaf remains on the low limb nearest the camera. It lets go at 17 s and lands on the snow by about 18.7 s. The shot holds to the end. |
>
> ## Composition and camera
>
> - **Lens:** 35 mm full-frame equivalent, about 32° vertical field of view, 1.5 m above the ground.
> - **Tree:** 9 m tall with a crown about 10 m wide, slightly asymmetric, with one long low limb. It stands just left of centre, leaving room for the sunset.
> - **Move:** one slow dolly from 24 m to 21 m, coming to rest at 18 s. The tree grows from about 65% to 74% of frame height.
> - **Scale:** a 10 cm leaf is roughly 8–9 pixels, so leaves read individually on a laptop. A few petals, leaves and flakes pass close to the lens for depth.
> - **Sun path:** it stays on the far side of the tree, so leaves and petals glow with backlight. The path is art-directed rather than astronomically exact.
>
> ## Technical plan
>
> **Renderer:** Three.js `WebGLRenderer` (WebGL2) with custom shaders, pinned to one version and served locally with no network dependencies.
>
> **Deterministic time:** every element is a pure function of time and a fixed seed. Falling leaves use precomputed release times, paths and landing points, not a running simulation. Any frame can be rendered alone, repeated exactly or resumed.
>
> ### Scene
>
> | Element | Approach |
> |---|---|
> | Branch structure | Space-colonisation growth, with thickness derived from the branches each limb carries |
> | Trunk and main limbs | One fused mesh from a smooth distance field, giving natural forks and root flare |
> | Smaller branches | Swept tubes, with bark detail including the cherry's horizontal markings |
> | Leaves | About 90,000 instanced curved meshes with light transmission; higher-detail versions near the lens |
> | Blossom | About 14,000 clusters of five-petalled flowers |
> | Meadow | About 600,000 instanced blades, with height, colour and bend driven by season |
> | Snow | Instanced flakes, a rising ground layer, and caps on upward-facing branch surfaces |
> | Background | Two or three hazy ridgelines, a keyed sky gradient, thin cloud and faint stars at the end; no other trees |
>
> Wind is one shared field that moves twigs, leaves, grass and falling particles, so gusts cross the frame coherently.
>
> ### Image quality
>
> Each final frame averages **96 complete sub-renders** in a 32-bit float buffer. Every sub-render slightly varies:
>
> - **Pixel position**, for clean edges on fine twigs and grass
> - **Time within a 1/48 s shutter**, for true motion blur
> - **Lens position**, for gentle depth of field
> - **Sun position within its disc**, for shadows that soften with distance, using a 4096² shadow map
> - **One sky direction with its own 2048² shadow map**, which adds up to soft natural shading inside the crown
> - **Mist sampling depth**, for light shafts at dawn and sunset
>
> This suits the RTX 5090: heavy geometry is redrawn many times, but each draw stays short enough to avoid GPU driver timeouts.
>
> **Finishing:** AgX tone mapping, a light seasonal grade, restrained glow around the sun, and fine grain with dithering to prevent banding in the dawn and dusk skies.
>
> ### Output
>
> 1. Headless Chrome, driven by Puppeteer, steps through frames 0–479 and saves lossless PNGs. Existing valid frames are skipped on restart.
> 2. The job checks at startup that Chrome is using the RTX 5090, and stops if it finds software rendering.
> 3. FFmpeg encodes 1920×1080 at 24 fps: H.264 High, CRF 14, slow preset, `yuv420p`, BT.709 tags and fast start.
> 4. A final check confirms 480 frames, exactly 20 seconds, and the correct size and colour tags.
>
> The film is silent, since the brief doesn't mention sound.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Fine twigs and grass shimmer | Raise sub-renders to 160 for affected frames |
> | Crown looks like a uniform ball | Shape gaps and distinct leaf masses before adding detail |
> | Seasons blur together | Give each one a clear peak: about 4, 8.5, 13 and 19 s |
> | Last leaf is missed | Keep the space around it clear and make it the only warm colour in frame |
> | Falling snow compresses badly | Limit flake density and lower CRF if blocking appears |
>
> ## Production order
>
> 1. Bare tree and camera, judged as a silhouette
> 2. Sun path and shadow sweep on the untextured scene
> 3. Leaves, blossom, meadow and snow
> 4. Stills at 0.5, 4, 8.5, 13, 15, 17 and 19.5 s, compared side by side
> 5. Full-length, low-sample preview to judge pacing
> 6. A few full-quality frames on the RTX 5090 to check the image and measure render time
> 7. Final 480-frame render, encode and full-screen review

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 8000000,
>   "particles": 20000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 1,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> The plan fixes the sample count and shadow map sizes. The triangle, particle and full-screen pass counts are my estimates, since the plan doesn't set them. `raymarch_steps` is 1 because each sub-render takes one mist sample per pixel, which adds up to 96 per final frame.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, and not the Windows computer this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory and hardware-accelerated WebGL2 in Chrome. That is why the plan redraws about 8 million triangles 96 times per frame, with two fresh shadow maps each time. Over 480 frames, that comes to 46,080 sub-renders. I judged this reasonable for an offline render on that card, but it's a judgement, not a benchmark.
>
> **What I assumed without being told:**
> - **Operating system and drivers:** able to run Chrome with access to the GPU. The startup check stops the job if Chrome falls back to software rendering.
> - **CPU, memory and disk:** enough to build the scene, hold it in memory, save 480 PNGs and run the FFmpeg encode. The encode uses the CPU, not the GPU.
> - **Software:** Node.js, Chrome and FFmpeg are installed, or can be.
>
> WebGL doesn't use the card's ray-tracing cores, and the plan doesn't rely on them or on DLSS. It mainly uses the card's raw geometry and shading speed. Memory shouldn't be the limit, since most of the scene is instanced.
>
> The full-quality test frames in step 6 will show whether the assumption holds. If they're slower than you'd like, the sub-render count is the first thing to lower, and the design stays the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four seasons, one tree: concept and technical plan

### Creative
- **Concept**: **One year told as one day.** The film is a single unbroken shot of an old wild cherry on a low rise in a meadow. Spring arrives at dawn, summer is midday, autumn is sunset, and winter is blue dusk.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Composition and camera**: **Lens:** 35 mm full-frame equivalent, about 32° vertical field of view, 1.5 m above the ground. - **Tree:** 9 m tall with a crown about 10 m wide, slightly asymmetric, with one long low limb. It stands just left of centre, leaving room for the sunset. - **Move:** one slow dolly from 24 m to 21 m, coming to rest at 18 s. The tree grows from about 65% to 74% of frame height. - **Scale:** a 10 cm [...]

### Technical
- **Technical plan**: **Renderer:** Three.js `WebGLRenderer` (WebGL2) with custom shaders, pinned to one version and served locally with no network dependencies.
- **Scene**: *(table or code, see the complete answer)*
- **Image quality**: Each final frame averages **96 complete sub-renders** in a 32-bit float buffer. Every sub-render slightly varies:
- **Output**: 1. Headless Chrome, driven by Puppeteer, steps through frames 0–479 and saves lossless PNGs. Existing valid frames are skipped on restart. 2. The job checks at startup that Chrome is using the RTX 5090, and stops if it finds software rendering. 3. FFmpeg encodes 1920×1080 at 24 fps: H.264 High, CRF 14, slow preset, `yuv420p`, BT.709 tags and fast start. 4. A final check confirms 480 frames, [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Bare tree and camera, judged as a silhouette 2. Sun path and shadow sweep on the untextured scene 3. Leaves, blossom, meadow and snow 4. Stills at 0.5, 4, 8.5, 13, 15, 17 and 19.5 s, compared side by side 5. Full-length, low-sample preview to judge pacing 6. A few full-quality frames on the RTX 5090 to check the image and measure render time 7. Final 480-frame render, encode and full-screen [...]

### Lines that mention the render machine or graphics hardware
- This suits the RTX 5090: heavy geometry is redrawn many times, but each draw stays short enough to avoid GPU driver timeouts.
- The job checks at startup that Chrome is using the RTX 5090, and stops if it finds software rendering.
- A few full-quality frames on the RTX 5090 to check the image and measure render time

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 1.000 |
| Triangles | 8,000,000 | 1.000 |
| Particles | 20,000 | 0.786 |
| Shadow-map pixels | 20,971,520 | 0.786 |
| Ray-marching steps | 1 | 0.786 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 10 | 0.464 |
| **Load index** (mean of the ranks) |  | **0.750** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 64.2 s | 63.8 s | 43.9 s | 2 | 830 | 0 | 6,952 | 4,451 | $0.1457 |
| 2 | 7.3 s | 7.1 s | 6.1 s | 4 | 7,225 | 830 | 622 | 420 | $0.0704 |
| 3 | 6.7 s | 6.2 s | 6.7 s | 4 | 651 | 8,055 | 495 | 0 | $0.0167 |
| **Total** | 78.2 s | 77.1 s |  | 10 | 8,706 | 8,885 | 8,069 | 4,871 | $0.2328 |
