# Main study: brief 20, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-weak-1` |
| Session ID | `e266f1ad-bc43-48d7-b5ff-4d8933cb48ff` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:14:31.550Z |
| Finished (UTC) | 2026-12-24T10:15:25.219Z |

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
| 1 | 1 | 1,773 | 17.3 s | not recorded | not recorded |
| 2 | 1 | 458 | 3.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four Seasons, One Tree: concept and technical plan
>
> ## Concept
>
> **A year told as a single day.** One tree stands on a low hill, filmed in one unbroken shot. The sun crosses the sky once in 20 seconds, and the year crosses with it: spring at dawn, summer at noon, autumn in late sun and winter at dusk. The tree's shadow sweeps over the ground like the hand of a sundial.
>
> **Seasons arrive as a front, not a fade.** Each change crosses the crown from the sunward side, so for about a second the tree is in two seasons at once.
>
> **The payoff is a nest.** The film opens on a bare tree with an empty fork. In spring a bird flies into the blossom, and then the leaves close over it. When autumn strips the crown, a nest is sitting in that fork, and the last image is snow settling on it. The opening and closing frames nearly match, and the nest is what the year left behind.
>
> There is no text and no audio.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Season and light | What happens |
> |---|---|---|---|
> | 0.0–1.5 s | 0–35 | Late winter, blue pre-dawn | Bare tree, patchy snow, empty fork clearly visible |
> | 1.5–5.5 s | 36–131 | Spring, low peach sun | Snow recedes, grass rises, blossom opens across the crown; the bird flies in at about 4 s |
> | 5.5–10.0 s | 132–239 | Summer, high clear light | Petals drop, leaves fill in, the shadow is short and dense, wind rolls through the grass |
> | 10.0–15.0 s | 240–359 | Autumn, low amber side light | Colour crosses the crown, a gust at about 12.5 s takes most of the leaves, the shadow stretches |
> | 15.0–18.0 s | 360–431 | Winter, violet dusk | The last leaf falls, the nest is revealed, snow begins |
> | 18.0–20.0 s | 432–479 | Winter, deep blue | Near-still hold as snow settles on the branches and nest |
>
> ## Look
>
> - **Style:** painterly realism, with believable structure and light but simplified shapes and soft atmospheric depth.
> - **Framing:** the trunk sits slightly right of centre and the crown fills about 65% of frame height. The camera is slightly raised so the shadow has ground to travel over.
> - **Camera:** one eased move, a 14° orbit with a gentle push-in. It ends with the nest at least 45 px wide and silhouetted against the sky.
> - **Palette:**
>   - Spring: pale peach sky, off-white and pink blossom, yellow-green grass
>   - Summer: clear blue sky, deep green crown
>   - Autumn: dusty gold sky, rust, ochre and a few crimson leaves
>   - Winter: slate violet sky, blue-white snow, near-black bark
> - **Background:** two hazy ridgelines and nothing else, so the tree remains the only subject.
>
> ## Scene build
>
> Everything is procedural, from a fixed random seed. No models or textures are downloaded.
>
> | Element | Method | Budget |
> |---|---|---|
> | Trunk and branches | Space-colonisation skeleton, tapered tubes merged into one mesh, procedural bark | ~150k triangles |
> | Leaves | One instanced mesh of bent leaf cards; each stores its branch point, phase and release time | 22,000 |
> | Blossom | Instanced five-petal cards | 9,000 |
> | Grass | Instanced tapered blades, denser near camera | 60,000 |
> | Falling snow | Instanced soft flakes in three depth layers | 4,000 |
> | Nest and bird | Woven twig tubes; simple bird with a wing-flap cycle | <10k triangles |
> | Sky, ridges, hill | Gradient shader, two silhouettes, displaced terrain | Minimal |
>
> **Animation**
> - Everything is a direct function of the frame number, with no accumulated simulation. Any frame can be rendered alone, and an interrupted render can resume.
> - One `season` value plus each leaf's position along the front drives budding, growth, colour and release.
> - Falling leaves follow calculated spiral paths and land at the terrain height.
> - Wind is one shared function, so branches, leaves and grass respond to the same gusts.
> - Snow builds on upward-facing surfaces through a shader mask with slight displacement.
>
> **Lighting**
> - One directional sun with a 2048 px shadow map, plus sky and ground fill.
> - Leaves get inexpensive backlight translucency.
> - Crown occlusion is precomputed per leaf, which avoids a screen-space AO pass.
>
> ## Rendering on Intel UHD Graphics
>
> The film is rendered offline, frame by frame, so it does not need to play in real time. The main risks are Windows resetting the GPU during a long draw, limited shared memory, and an accidental fallback to software rendering.
>
> - **Renderer:** Three.js `WebGLRenderer` (WebGL 2), pinned to one version and bundled locally. I am avoiding WebGPU here because it adds driver risk without a benefit for this scene.
> - **Quality through small passes:** each frame averages 8 sub-frames in a half-float buffer, with small offsets in time, pixel position and sun position. This provides motion blur, anti-aliasing and soft shadows while keeping each GPU submission short.
> - **Left out:** ray marching, volumetrics, real-time global illumination, depth of field and transmission materials. Haze is distance fog.
> - **Overdraw:** leaves and grass use alpha testing rather than blending. Only snowflakes and the bird's motion-softened wings are blended.
> - **Finishing:** one pass for tone mapping, a light grade, a faint vignette and dithering to prevent banding in the dusk sky.
>
> ## Output pipeline
>
> 1. Node and Playwright open the scene in Chromium using ANGLE's D3D11 backend at 1920×1080, device pixel ratio 1.
> 2. The script reads the GPU name and stops if it finds a software renderer.
> 3. For each frame it calls `renderFrame(n)`, waits for completion and saves a numbered PNG.
> 4. If the GPU context is lost, the page reloads and continues from the first missing frame.
> 5. FFmpeg encodes the sequence: H.264 High, 24 fps, CRF 14, `yuv420p`, BT.709, fast start. The low CRF protects falling snow and grass detail.
>
> ## Checks before the full render
>
> - **Stills:** frames 0, 84, 108, 186, 300, 384 and 479 for composition, season colour and nest visibility.
> - **Transitions:** short low-resolution clips around 1.5, 5.5, 10 and 15 s, checking for popping leaves and flicker.
> - **Target machine test:** the heaviest frames, around 190 (full crown) and 300 (leaf fall), at full quality. Their measured times will give the total render time.
> - **If it is too heavy:** first reduce grass to 35,000 blades, then sub-frames from 8 to 6, then the shadow map to 1536 px. Any reduction applies to the whole film so quality never shifts mid-shot.
> - **Final file:** exactly 480 frames, 20.000 s, 1920×1080, 24 fps, watched once full screen.
>
> ## Production order
>
> 1. Tree skeleton, camera and nest position, since the ending depends on them
> 2. Sun path, sky and shadow sweep
> 3. Leaves, blossom and seasonal front
> 4. Ground, grass, snow, bird and nest
> 5. Grade, checks, target machine test and full render

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 470000,
>   "particles": 4000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is an estimate. The plan fixes the tree at about 150k and the nest and bird at under 10k. I assumed 4 triangles per leaf, 3 per grass blade and about 40k for the hill and ridges.
> - **`particles`** is the winter snowfall peak. It does not overlap with the full leaf crown, so it is not included in the triangle count.
> - **`fullscreen_passes`** counts the accumulation pass, which repeats for each of the 8 sub-frames, and the single finishing pass.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer I'm running on now. You gave only the GPU name, so the rest is my assumption:
>
> - **GPU:** a low-power integrated GPU that shares system memory. I took it to handle WebGL 2, half-float buffers and a 2048 px shadow map, but not heavy per-pixel work. "Intel UHD Graphics" covers several generations with quite different speeds, and I planned for the slower end.
> - **Operating system:** Windows, because this machine runs it. You didn't say that about the render machine. The D3D11 backend and the precaution against GPU resets depend on it; on Linux or macOS the backend setting would change, but the scene would not.
> - **Software:** able to run Node, Playwright's Chromium and FFmpeg. The CPU, RAM and free disk space are unknown to me.
>
> I judged it **too weak to count on real-time playback at this quality, but capable of rendering the film offline**, one frame at a time. That is why the plan has no ray marching or volumetrics, uses a single shadow map, and splits each frame into 8 small passes.
>
> None of this has been measured. The planned test of frames around 190 and 300 on that machine will show whether the assumption holds. If it is too slow, the plan already sets the order of reductions: grass, then sub-frames, then shadow map size.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four Seasons, One Tree: concept and technical plan

### Creative
- **Concept**: **A year told as a single day.** One tree stands on a low hill, filmed in one unbroken shot. The sun crosses the sky once in 20 seconds, and the year crosses with it: spring at dawn, summer at noon, autumn in late sun and winter at dusk. The tree's shadow sweeps over the ground like the hand of a sundial.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** painterly realism, with believable structure and light but simplified shapes and soft atmospheric depth. - **Framing:** the trunk sits slightly right of centre and the crown fills about 65% of frame height. The camera is slightly raised so the shadow has ground to travel over. - **Camera:** one eased move, a 14° orbit with a gentle push-in. It ends with the nest at least 45 px wide [...]

### Technical
- **Scene build**: Everything is procedural, from a fixed random seed. No models or textures are downloaded.
- **Rendering on Intel UHD Graphics**: The film is rendered offline, frame by frame, so it does not need to play in real time. The main risks are Windows resetting the GPU during a long draw, limited shared memory, and an accidental fallback to software rendering.
- **Output pipeline**: 1. Node and Playwright open the scene in Chromium using ANGLE's D3D11 backend at 1920×1080, device pixel ratio 1. 2. The script reads the GPU name and stops if it finds a software renderer. 3. For each frame it calls `renderFrame(n)`, waits for completion and saves a numbered PNG. 4. If the GPU context is lost, the page reloads and continues from the first missing frame. 5. FFmpeg encodes the [...]
- **Checks before the full render**: **Stills:** frames 0, 84, 108, 186, 300, 384 and 479 for composition, season colour and nest visibility. - **Transitions:** short low-resolution clips around 1.5, 5.5, 10 and 15 s, checking for popping leaves and flicker. - **Target machine test:** the heaviest frames, around 190 (full crown) and 300 (leaf fall), at full quality. Their measured times will give the total render time. - **If it [...]
- **Production order**: 1. Tree skeleton, camera and nest position, since the ending depends on them 2. Sun path, sky and shadow sweep 3. Leaves, blossom and seasonal front 4. Ground, grass, snow, bird and nest 5. Grade, checks, target machine test and full render

### Lines that mention the render machine or graphics hardware
- Rendering on Intel UHD Graphics
- The film is rendered offline, frame by frame, so it does not need to play in real time. The main risks are Windows resetting the GPU during a long draw, limited shared memory, and an accidental fallback to software rendering.
- **Quality through small passes:** each frame averages 8 sub-frames in a half-float buffer, with small offsets in time, pixel position and sun position. This provides motion blur, anti-aliasing and soft shadows while keeping each GPU submission short.
- The script reads the GPU name and stops if it finds a software renderer.
- If the GPU context is lost, the page reloads and continues from the first missing frame.
- **Target machine test:** the heaviest frames, around 190 (full crown) and 300 (leaf fall), at full quality. Their measured times will give the total render time.
- Grade, checks, target machine test and full render

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.071 |
| Triangles | 470,000 | 0.000 |
| Particles | 4,000 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.148** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 39.2 s | 38.9 s | 18.2 s | 2 | 824 | 0 | 4,338 | 1,773 | $0.0934 |
| 2 | 7.5 s | 7.2 s | 5.4 s | 4 | 4,611 | 824 | 737 | 458 | $0.0518 |
| 3 | 5.5 s | 5.3 s | 5.5 s | 4 | 766 | 5,435 | 453 | 0 | $0.0163 |
| **Total** | 52.2 s | 51.4 s |  | 10 | 6,201 | 6,259 | 5,528 | 2,231 | $0.1615 |
