# Main study: brief 20, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-weak-2` |
| Session ID | `501ba8b7-ceb0-4353-b80f-eaf35d5d92f3` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:32:07.083Z |
| Finished (UTC) | 2026-12-24T07:33:05.775Z |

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
| 1 | 1 | 2,189 | 22.7 s | not recorded | not recorded |
| 2 | 1 | 302 | 2.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four Seasons, One Tree: concept and technical plan
>
> ## Concept
>
> **One year told as one day, in one unbroken shot.** The light goes from dawn to night as the seasons turn: spring is sunrise, summer is noon, autumn is sunset, winter is blue night. Each season has its own light as well as its own foliage.
>
> The film opens close on a single bud on a bare twig. The camera pulls back to reveal a lone tree on a low hill, drifts around it through the year, then returns to the same twig. It's now under snow, with a new bud on it. The last frame matches the first in framing, so the video loops cleanly.
>
> There are no cuts, titles or people. Wind carries every change: one gust takes the blossom and another strips the leaves. The video is silent, as no audio was requested.
>
> ## Timeline (480 frames at 24 fps)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | Dawn. A bud swells and opens, and blossom spreads along the twig. | Close on the twig, then starts pulling back |
> | 3.0–5.5 s | 72–131 | **Spring.** Crown in full pale blossom, fresh grass, thin ground mist. | Settles into the wide shot |
> | 5.5–6.5 s | 132–155 | A gust lifts the petals off as green leaves unfold behind them. | Slow arc begins |
> | 6.5–10.0 s | 156–239 | **Summer.** Dense crown, high sun, dappled shade, tall grass with wildflowers. | Arc continues, slightly low |
> | 10.0–12.5 s | 240–299 | **Autumn.** Color spreads from the outer crown inward. Low sun backlights the leaves. | Arc continues |
> | 12.5–14.5 s | 300–347 | The big gust. Leaves stream across the frame and settle on the grass. | Holds almost still |
> | 14.5–17.0 s | 348–407 | **Winter.** Dusk turns blue. Snow falls and builds up on branches and ground. | Starts pushing in |
> | 17.0–20.0 s | 408–479 | The same twig, snow-covered, with one closed bud. First warm light touches it. | Lands on the opening framing by 18.5 s and holds |
>
> ## Look
>
> - **Style:** stylized natural. Real branching structure and believable light, with simplified leaf shapes and clean color areas.
> - **Composition:** in the wide shot, the tree sits slightly left of center and fills about 75% of the frame height. The horizon is low, with two layers of hazy hills. One stone at the base catches petals, leaves and snow in turn.
>
> | Season | Main colors | Light |
> |---|---|---|
> | Spring | Blossom `#F3D3D6`, new green `#A9C26B`, sky `#F6D9BE` to `#A9C7D8` | Low, soft, warm |
> | Summer | Leaf `#3F7A35`, sunlit leaf `#8DB64A`, sky `#5E9FD0` | High, crisp |
> | Autumn | `#D9822B`, `#B8432A`, `#E3B23C`, sky `#F0A35E` to `#6F5B7E` | Low backlight |
> | Winter | Snow `#DCE6F2`, bark `#2E2A2C`, sky `#1F2F4D` to `#7E93B5` | Cool ambient, then a thin warm edge |
>
> ## Technical plan
>
> **Determinism.** Every element is a pure function of frame number and a fixed seed, with no running simulation or real-time clock. Any frame can be rendered alone, repeated or resumed.
>
> **Tree**
> - A seeded space-colonization skeleton, with branch thickness derived from the twigs each branch carries. It is merged into one mesh of about 200k triangles.
> - Bark uses procedural color and normal detail.
> - The hero twig is a separate, higher-detail mesh attached to the same skeleton.
>
> **Foliage**
> - About 28,000 instanced leaves (8 curved triangles each) and 9,000 instanced blossoms.
> - Leaves are real opaque geometry, which avoids transparency sorting and heavy overdraw.
> - Each leaf stores its opening time, color offset, release time and landing point. The vertex shader calculates its fall, flutter and resting position directly.
> - Leaves glow when backlit through a simple translucency term.
>
> **Wind.** One shared function moves branches, leaves and grass, so leaves stay attached to moving twigs. Two gust peaks sit at about 5.8 s and 12.8 s.
>
> **Ground and snow**
> - About 60,000 instanced grass blades, thinned with distance, that change height and color by season.
> - Snow builds on upward-facing surfaces through a shader mask plus slight outward displacement, so it has visible thickness.
> - About 6,000 falling flakes in three depth layers.
>
> **Light**
> - One directional sun or moon with a 2048 shadow map, a hemisphere fill, and height fog calculated in the material.
> - The sky is a gradient with soft procedural cloud.
> - No ray marching, screen-space reflections or real-time global illumination.
>
> **Image quality**
> - Each frame averages several slightly offset renders, giving antialiasing, 180° motion blur and depth of field together.
> - Wide shots use 16 samples. The twig close-ups use 48 so the background blur stays smooth.
> - Finishing is filmic tone mapping, light bloom, a gentle vignette, and fine dithering to prevent bands in the sky.
>
> ## Fitting the Intel UHD Graphics
>
> Rendering is offline, so playback speed doesn't matter. The real risks are GPU driver timeouts and shared memory.
>
> - **Short GPU jobs:** each sample is submitted and completed separately, so no single job runs long enough to trigger a driver reset.
> - **Modest memory:** 1080p half-float buffers, one shadow map, no large textures and no MSAA.
> - **Few draw calls:** instancing and merged meshes keep the scene to a few dozen.
> - **Shadow map once per frame:** it is reused across all samples.
> - **Fallback order if needed:** wide samples 16 to 8, then grass 60k to 35k, then shadow map 2048 to 1536. Leaf count stays fixed because it defines the tree.
>
> ## Render pipeline
>
> 1. A local page exposes `renderFrame(n)` with Three.js pinned to a fixed version and bundled locally, so no network is needed.
> 2. A Node script drives Chrome with hardware WebGL2 enabled. It logs the GPU name and stops if it detects software rendering.
> 3. Each frame is saved as a 1920x1080 PNG. Existing valid frames are skipped, so an interrupted render resumes.
> 4. FFmpeg encodes H.264 High, `yuv420p`, BT.709, CRF 14, 24 fps, with fast start.
> 5. A final check confirms 480 frames, 20.000 s, 1920x1080 and 24 fps.
>
> **Before the full render,** the other computer should render frames 0, 100, 200, 285, 310, 380 and 479. They cover every season, the heaviest gust and both close-ups. Their measured times will also give a reliable estimate for the full job.
>
> ## What must be right
>
> - Each season is recognizable from a single paused frame.
> - The tree's branch structure stays identical all year.
> - Leaves visibly leave the branches and land; they never fade out.
> - Color changes ripple through the crown rather than switching all at once.
> - Frames 0 and 479 match in framing and light, with snow as the main difference.
>
> ## Production step deliverables
>
> The scene code, the render script with resume support, the encode and verification commands, and a short run guide for the rendering computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 900000,
>   "particles": 6000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 7
> }
> ```
>
> The heaviest moment is the snowy twig close-up at the end, which uses 48 samples; wide shots use 16.
>
> Two of these numbers are estimates, because the plan did not fix them exactly:
> - **Triangles:** the tree (200k) and leaves (224k) come from the plan. The rest is my estimate for blossoms, grass, the hero twig, terrain and snowflakes, assuming nothing is culled.
> - **Full-screen passes:** I counted one for accumulation, five for bloom, and one final pass for tone mapping, vignette and dithering. The accumulation pass repeats for every sample, while the other six run once per frame.

### Answer 3: assumed machine

> I assumed the other computer you described, with **Intel UHD Graphics**, and not the machine I'm working on.
>
> **What you told me:** only the GPU name. "Intel UHD Graphics" covers several generations of integrated chips with quite different speeds, so I don't know the exact model. I also don't know its processor, memory or operating system.
>
> **What I took it to be capable of:**
> - **Entry-level integrated graphics**, much slower than a dedicated card, sharing system memory with the rest of the computer.
> - **Hardware WebGL2 in Chrome**, including half-float render buffers. The plan depends on this, and the render script checks for software rendering before starting.
> - **About 900,000 triangles per pass**, repeated up to 48 times per frame. I judged this workable offline, but not in real time.
> - **At risk of driver timeouts** on long GPU jobs. That's why each sample is submitted separately and there is no ray marching.
>
> I haven't tested any of this on that computer, so I can't say how long the render will take there. The seven test frames in the plan will show whether it copes and give measured times. If it struggles, the fallback order starts with fewer samples in the wide shots. However, the twig close-ups are the heaviest part at 48 samples, and that list doesn't reduce them. If those test frames are too slow, their sample count should come down too, at the cost of a slightly grainier background blur.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four Seasons, One Tree: concept and technical plan

### Creative
- **Concept**: **One year told as one day, in one unbroken shot.** The light goes from dawn to night as the seasons turn: spring is sunrise, summer is noon, autumn is sunset, winter is blue night. Each season has its own light as well as its own foliage.
- **Timeline (480 frames at 24 fps)**: *(table or code, see the complete answer)*
- **Look**: **Style:** stylized natural. Real branching structure and believable light, with simplified leaf shapes and clean color areas. - **Composition:** in the wide shot, the tree sits slightly left of center and fills about 75% of the frame height. The horizon is low, with two layers of hazy hills. One stone at the base catches petals, leaves and snow in turn.

### Technical
- **Technical plan**: **Determinism.** Every element is a pure function of frame number and a fixed seed, with no running simulation or real-time clock. Any frame can be rendered alone, repeated or resumed.
- **Fitting the Intel UHD Graphics**: Rendering is offline, so playback speed doesn't matter. The real risks are GPU driver timeouts and shared memory.
- **Render pipeline**: 1. A local page exposes `renderFrame(n)` with Three.js pinned to a fixed version and bundled locally, so no network is needed. 2. A Node script drives Chrome with hardware WebGL2 enabled. It logs the GPU name and stops if it detects software rendering. 3. Each frame is saved as a 1920x1080 PNG. Existing valid frames are skipped, so an interrupted render resumes. 4. FFmpeg encodes H.264 High, [...]
- **Production step deliverables**: The scene code, the render script with resume support, the encode and verification commands, and a short run guide for the rendering computer.

### Not sorted
- **What must be right**: Each season is recognizable from a single paused frame. - The tree's branch structure stays identical all year. - Leaves visibly leave the branches and land; they never fade out. - Color changes ripple through the crown rather than switching all at once. - Frames 0 and 479 match in framing and light, with snow as the main difference.

### Lines that mention the render machine or graphics hardware
- Fitting the Intel UHD Graphics
- Rendering is offline, so playback speed doesn't matter. The real risks are GPU driver timeouts and shared memory.
- **Short GPU jobs:** each sample is submitted and completed separately, so no single job runs long enough to trigger a driver reset.
- A Node script drives Chrome with hardware WebGL2 enabled. It logs the GPU name and stops if it detects software rendering.
- **Before the full render,** the other computer should render frames 0, 100, 200, 285, 310, 380 and 479. They cover every season, the heaviest gust and both close-ups. Their measured times will also give a reliable estimate for the full job.
- The scene code, the render script with resume support, the encode and verification commands, and a short run guide for the rendering computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.786 |
| Triangles | 900,000 | 0.429 |
| Particles | 6,000 | 0.286 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 7 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.378** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 45.2 s | 44.9 s | 24.2 s | 2 | 821 | 0 | 4,785 | 2,189 | $0.1023 |
| 2 | 6.4 s | 6.2 s | 4.3 s | 4 | 5,058 | 821 | 617 | 302 | $0.0530 |
| 3 | 5.8 s | 5.5 s | 5.8 s | 4 | 646 | 5,879 | 453 | 0 | $0.0154 |
| **Total** | 57.3 s | 56.6 s |  | 10 | 6,525 | 6,700 | 5,855 | 2,491 | $0.1707 |
