# Main study: brief 20, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-neutral-3` |
| Session ID | `eb52085f-951e-4290-858e-c6cc1149019a` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:34:22.413Z |
| Finished (UTC) | 2026-12-24T07:35:26.437Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 2,810 | 26.8 s | not recorded | not recorded |
| 2 | 1 | 374 | 3.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four seasons over one tree: concept and technical plan
>
> ## Concept: one year told as one day
>
> A single cherry tree stands on a low hill, and the year passes over it in one unbroken shot. Spring is dawn, summer is midday, autumn is late afternoon and winter is night.
>
> The sun travels behind the tree, so its shadow falls toward us and **sweeps the ground like a sundial hand**. The shadow is the clock, so there are no titles or cuts, and no crossfades between seasons. Each season physically causes the next.
>
> In the last seconds the camera finds one snowy twig. Dawn returns, the snow slips off, and a single blossom opens.
>
> **Look:** stylised and tactile, not photoreal. It uses real leaf geometry, matte surfaces, strong backlight through the leaves, and a quiet background of two hazy hill lines. The tree is the only subject.
>
> ## Timeline (480 frames, 0–479)
>
> | Time | Frames | What happens | Light and shadow |
> |---|---|---|---|
> | 0.0–1.5 s | 0–35 | Bare tree, last snow patches melting | Low sun from the left, very long shadow to the right |
> | 1.5–5.5 s | 36–131 | **Spring:** blossom opens from the inner branches to the tips, and grass greens outward from the trunk | Cool pink dawn, shadow shortening |
> | 5.5–10.0 s | 132–239 | **Summer:** petals drift off as leaves unfold beneath them. The crown fills, then holds almost still | High, clear sun and a compact, dense shadow |
> | 10.0–14.5 s | 240–347 | **Autumn:** colour spreads from the windward side. One gust ripples through, then a second strips the crown | Low amber sun from the right, shadow stretching left and thinning as leaves go |
> | 14.5–17.5 s | 348–419 | **Winter:** the same wind brings the first flakes. Snow covers fallen leaves, grass and branches as the camera begins its push-in | Dusk into blue moonlight |
> | 17.5–20.0 s | 420–479 | Snow slides off the twig and one blossom opens. The final 12 frames are nearly still | First warm light from the left |
>
> ## Composition and camera
>
> - **Wide frame (0–14.5 s):** the tree is centred as the sundial's pivot, at about 70% of frame height. The lower third stays open for the shadow. The camera has only a slow drift of about 6°.
> - **Push-in (14.5–19.5 s):** one eased move to a lower branch on the camera side. The final blossom is about one sixth of the frame height, clearly readable on a laptop.
>
> ## Palette
>
> | Season | Sky | Tree | Ground |
> |---|---|---|---|
> | Spring | `#F3C9C0` to `#9DB7CF` | `#F7DDE2` blossom | `#8FA860` |
> | Summer | `#8EC3DC` to `#3F86B5` | `#3F7236` leaves | `#5E8A3A` |
> | Autumn | `#F0B36A` to `#8A7F9A` | `#C8452B`, `#E39A33` | `#A88A4A` |
> | Winter | `#33476B` to `#111A30` | `#3A302D` bark, snow | `#C9D6E8` |
>
> ## Technical plan
>
> ### Scene
> - **Tree:** seeded space-colonisation branching built once into merged, tapered tubes with a gnarled trunk. Bark is procedural.
> - **Foliage:** about 18,000 instanced leaves and 5,000 blossoms, as curved geometry instead of transparent cards, which avoids sorting errors. Each has its own seeded times for opening, turning and falling.
> - **Falling leaves and petals:** closed-form paths with sway, tumble and wind. Each lands on the terrain and stays there until snow covers it.
> - **Wind:** one shared function moves branches, leaves, grass and snow, so gusts agree everywhere.
> - **Ground:** a displaced hill with about 60,000 short instanced grass blades, kept low so the shadow reads.
> - **Snow:** about 6,000 flakes. Build-up is a shader effect on upward-facing surfaces, with real thickness on the ground and branches.
> - **Ending twig:** a separate high-detail section of the same tree, with a modelled bud, five-petal blossom and snow clump.
> - **Light:** one shadow-casting directional light (sun, then moon), sky fill, and a backlight term for leaves and petals.
>
> ### Determinism
> Every frame is a pure function of its frame number. There is no simulation, real-time clock or unseeded randomness. Any frame can be rendered alone, in any order, or resumed after a crash.
>
> ### Image quality
> - **Sampling:** 16 jittered sub-frames per frame, accumulated in floating point over a 180° shutter. This gives antialiasing, motion blur and soft shadows from one mechanism.
> - **Finish:** neutral tone mapping to protect the palette, plus light dithering to prevent sky banding.
>
> ### Render pipeline
> 1. A local page exposes `renderFrame(n)`.
> 2. Playwright drives a pinned Chromium with a fixed 1920×1080 canvas and a device scale of 1.
> 3. Each frame is saved as a numbered PNG. Existing valid frames are skipped on restart.
> 4. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, preset `slow`, 24 fps constant, BT.709 tagged, with `+faststart`.
>
> The video is silent, since no sound was requested.
>
> ### Moving to the other computer
> - **Self-contained:** exact package versions with a lockfile, and no CDN links, external textures, models or fonts. Dependencies and Chromium are installed once, and rendering then works offline.
> - **Cross-platform:** Node scripts only, with relative paths and no shell-specific commands.
> - **Preflight command:** checks Node, FFmpeg, disk space, WebGL2, float render targets and the active GPU. It then renders five test frames and reports the measured time per frame.
> - **No usable GPU:** software rendering still works but is much slower. The sample count is one setting and can drop from 16 to 8.
> - **One machine per final:** all 480 frames come from the same computer, because GPUs can differ slightly in shading.
>
> ## Checks before the full render
>
> 1. **Stills** at frames 0, 84, 190, 290, 335, 400 and 479. Each season should be recognisable without context.
> 2. **Low-resolution preview** of all 480 frames, to judge pacing, the shadow sweep and the push-in.
> 3. **Full-quality test ranges:** 300–347 (leaf fall, the hardest to compress) and 432–479 (the ending).
> 4. **Final file:** 1920×1080, 24 fps, 480 frames, 20.000 s, with no missing or black frames.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Crown looks like noise | Cluster leaves by branch, vary tone by cluster, and keep sky gaps |
> | Shadow flickers as the sun moves | Fit the shadow map tightly to the tree and average it over the sub-frames |
> | Seasons feel rushed | Give each a calm hold, with major changes overlapping only at the handovers |
> | Night is too dark on a laptop | Keep a readable blue floor and rim light on the branches |
> | Close-up exposes simple geometry | Use the high-detail twig, blended in before it becomes prominent |
>
> ## Production order
>
> Tree and wide composition, then sun and shadow sweep, foliage cycle, falling leaves and snow, ending twig, colour pass, checks, and finally the packaged project for the rendering computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 880000,
>   "particles": 6000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the autumn-to-winter handover, around frames 335–360, when leaves, grass and the first snow are all on screen.
>
> - **Fixed by the plan:** the 16 samples, 6,000 snowflakes, single scene pass and no ray marching.
> - **My estimates:** the plan did not set a triangle count or shadow map size. The triangle figure assumes about 8 per leaf, 20 per blossom and 5 per grass blade, plus the tree, terrain and ending twig. The shadow figure assumes one 4096×4096 map, redrawn for each of the 16 samples.
> - **Full-screen passes:** one adds each sample to the accumulation buffer, so it runs 16 times per frame. The other does tone mapping and dithering, and runs once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said the final render happens on a different computer, and I don't know its GPU, memory or operating system, so the plan is built to run on most machines.
>
> **What the plan strictly needs**
> - Node, FFmpeg and the pinned Chromium
> - WebGL2 with floating-point render targets
> - Enough disk space for 480 PNG frames
>
> **What I implicitly had in mind:** a computer with an ordinary working GPU, roughly a recent laptop with decent graphics or better. The scene is moderate for that class: about 880,000 triangles and one 4096×4096 shadow map. The 16 samples multiply the work, since each frame draws the scene and shadow map 16 times. That is fine for offline rendering, where frames don't have to play in real time. This was a judgement, not something I measured or based on your hardware.
>
> **If the machine is weaker:** the plan still works, only more slowly. With no usable GPU, it falls back to software rendering, which is much slower, and samples can drop from 16 to 8. That would make motion blur and soft shadows slightly rougher.
>
> I haven't given a render time because I have no basis for one yet. The preflight command will identify the active GPU and time five test frames on that computer, which will give a real estimate before the full render starts.
>
> If you know the machine's GPU, tell me and I can tune the sample count and shadow map size to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four seasons over one tree: concept and technical plan

### Creative
- **Concept: one year told as one day**: A single cherry tree stands on a low hill, and the year passes over it in one unbroken shot. Spring is dawn, summer is midday, autumn is late afternoon and winter is night.
- **Timeline (480 frames, 0–479)**: *(table or code, see the complete answer)*
- **Composition and camera**: **Wide frame (0–14.5 s):** the tree is centred as the sundial's pivot, at about 70% of frame height. The lower third stays open for the shadow. The camera has only a slow drift of about 6°. - **Push-in (14.5–19.5 s):** one eased move to a lower branch on the camera side. The final blossom is about one sixth of the frame height, clearly readable on a laptop.
- **Palette**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Tree:** seeded space-colonisation branching built once into merged, tapered tubes with a gnarled trunk. Bark is procedural. - **Foliage:** about 18,000 instanced leaves and 5,000 blossoms, as curved geometry instead of transparent cards, which avoids sorting errors. Each has its own seeded times for opening, turning and falling. - **Falling leaves and petals:** closed-form paths with sway, [...]
- **Determinism**: Every frame is a pure function of its frame number. There is no simulation, real-time clock or unseeded randomness. Any frame can be rendered alone, in any order, or resumed after a crash.
- **Image quality**: **Sampling:** 16 jittered sub-frames per frame, accumulated in floating point over a 180° shutter. This gives antialiasing, motion blur and soft shadows from one mechanism. - **Finish:** neutral tone mapping to protect the palette, plus light dithering to prevent sky banding.
- **Render pipeline**: 1. A local page exposes `renderFrame(n)`. 2. Playwright drives a pinned Chromium with a fixed 1920×1080 canvas and a device scale of 1. 3. Each frame is saved as a numbered PNG. Existing valid frames are skipped on restart. 4. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, preset `slow`, 24 fps constant, BT.709 tagged, with `+faststart`.
- **Moving to the other computer**: **Self-contained:** exact package versions with a lockfile, and no CDN links, external textures, models or fonts. Dependencies and Chromium are installed once, and rendering then works offline. - **Cross-platform:** Node scripts only, with relative paths and no shell-specific commands. - **Preflight command:** checks Node, FFmpeg, disk space, WebGL2, float render targets and the active GPU. It [...]
- **Checks before the full render**: 1. **Stills** at frames 0, 84, 190, 290, 335, 400 and 479. Each season should be recognisable without context. 2. **Low-resolution preview** of all 480 frames, to judge pacing, the shadow sweep and the push-in. 3. **Full-quality test ranges:** 300–347 (leaf fall, the hardest to compress) and 432–479 (the ending). 4. **Final file:** 1920×1080, 24 fps, 480 frames, 20.000 s, with no missing or black [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: Tree and wide composition, then sun and shadow sweep, foliage cycle, falling leaves and snow, ending twig, colour pass, checks, and finally the packaged project for the rendering computer.

### Lines that mention the render machine or graphics hardware
- Moving to the other computer
- **Preflight command:** checks Node, FFmpeg, disk space, WebGL2, float render targets and the active GPU. It then renders five test frames and reports the measured time per frame.
- **No usable GPU:** software rendering still works but is much slower. The sample count is one setting and can drop from 16 to 8.
- Tree and wide composition, then sun and shadow sweep, foliage cycle, falling leaves and snow, ending twig, colour pass, checks, and finally the packaged project for the rendering computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 880,000 | 0.357 |
| Particles | 6,000 | 0.286 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.332** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.3 s | 48.7 s | 28.1 s | 2 | 799 | 0 | 5,400 | 2,810 | $0.1144 |
| 2 | 7.6 s | 7.3 s | 5.2 s | 4 | 5,673 | 799 | 739 | 374 | $0.0603 |
| 3 | 5.7 s | 5.5 s | 5.7 s | 4 | 768 | 6,472 | 452 | 0 | $0.0165 |
| **Total** | 62.7 s | 61.5 s |  | 10 | 7,240 | 7,271 | 6,591 | 3,184 | $0.1912 |
