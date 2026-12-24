# Main study: brief 20, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-encouragement-1` |
| Session ID | `0a8c9735-9d08-41e2-ac3d-6cd0a84087a8` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:15:35.467Z |
| Finished (UTC) | 2026-12-24T10:16:53.502Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 3,547 | 35.5 s | not recorded | not recorded |
| 2 | 1 | 427 | 4.5 s | not recorded | not recorded |
| 3 | 1 | 42 | 0.4 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # One Year, One Day: concept and technical plan
>
> ## Concept
>
> **Idea:** the year passes as a single day. Spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night. The film is one unbroken shot of one tree with no cuts, dissolves or text.
>
> **Bookend:** it opens close on a single ice-covered bud at first light. The camera pulls back through the opening crown, watches the year pass, then returns to the same bud, frozen again as dawn starts. The last frame leads into the first, so the film loops.
>
> **Tree:** an old wild cherry with a wide, slightly lopsided crown. It suits all four seasons: blossom on bare wood, dense green, orange-red leaves, then a strong bare silhouette. It stands on a low rise beside a small pond, with layered hills behind. The pond reflects the tree, carries petals and leaves, and freezes.
>
> **Rule for transitions:** something physical always causes the change. It moves through the scene leaf by leaf and never happens as a global fade.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | What drives the change |
> |---|---|---|---|
> | 0.0–1.0 s | 0–23 | Bud fills the frame, with a rim of dawn light. A meltdrop falls and the bud splits. | Thaw |
> | 1.0–4.0 s | 24–95 | Camera pulls back through the crown as blossoms open around the lens. | Opening spreads outward along the branches |
> | 4.0–5.5 s | 96–131 | First full view: pale pink crown, ground mist, pink reflection. | Hold on spring |
> | 5.5–9.5 s | 132–227 | A breeze lifts the petals away as leaves unfold. Grass rises, the sun climbs, and shafts of light pass through the crown. | Breeze, then cloud shadows |
> | 9.5–12.5 s | 228–299 | A cloud shadow crosses. Behind it the crown turns gold, then red, from the outer tips inward. The low sun sits behind the tree. | Cloud shadow |
> | 12.5–14.0 s | 300–335 | **Peak moment:** one great gust strips the tree and the leaves stream past the camera. | Gust |
> | 14.0–17.0 s | 336–407 | Sudden stillness. Blue dusk becomes moonlight, ice closes over the pond, and snow settles on every branch. | Cold front |
> | 17.0–20.0 s | 408–479 | Slow push through bare, snowy branches to the same bud, in ice, as the first warm light touches it. | Returning dawn |
>
> ## Look
>
> | Season | Light | Main colours |
> |---|---|---|
> | Spring | Low, soft, misty side light | `#F6D5DC` `#BFD3C1` `#F3C9A0` |
> | Summer | High sun, crisp shadows, deep sky | `#3F7A35` `#A9C94B` `#5E9FD6` |
> | Autumn | Strong backlight, glowing leaves | `#E08A1E` `#B8321A` `#5B3A4A` |
> | Winter | Cool moonlight, clean silhouette | `#0E1B33` `#8FA9C9` `#EEF3FA` |
>
> - **Style:** natural and painterly, with realistic light and slightly heightened colour.
> - **Framing:** in the wide views the tree sits just off centre and fills about 70% of frame height, so it reads clearly on a laptop.
> - **Camera:** a closed spline from about 0.35 m to 20 m from its subject, with a sideways arc of about 75°. Distance is interpolated logarithmically so the pull-back feels even. The lens goes from about 50 mm to 35 mm equivalent, with shallow focus only near the bud.
>
> ## Technical plan
>
> ### 1. Deterministic timing
> - Every element is a pure function of time and a fixed seed, with no accumulated simulation. Any frame can be rendered alone, in any order.
> - One timeline module holds the season curves, sun and moon path, wind, camera and exposure.
>
> ### 2. Tree
> - **Skeleton:** space colonization grows the branches, with thickness from the pipe model. The result is swept tubes with procedural bark. The hero twig and bud get a separate high-detail mesh.
> - **Foliage:** about 80,000 curved leaf instances and 40,000 five-petal blossoms, each with its own timing, size, colour and tilt.
> - **Wind:** layered sway in the vertex shader (trunk, limb, twig, leaf), with gusts travelling across the scene as a moving front.
> - **Leaf fall:** the leaf on the branch is the same instance that falls. It follows a closed-form flutter path and comes to rest on the ground or water.
>
> ### 3. Landscape
> - Displaced terrain, about 250,000 grass blades concentrated near the camera, wildflowers, and distant hills with simplified trees that follow the same seasons.
> - **Pond:** planar reflection with ripples and floating petals. An ice mask grows in from the banks, adding roughness and cracks.
> - **Snow:** a shell that thickens on upward-facing bark, ground displacement that buries the grass, and about 30,000 falling flakes.
>
> ### 4. Light and atmosphere
> - Procedural sky with sun, moon, stars and raymarched clouds. The clouds also cast the shadows that cross the ground.
> - Leaves and petals transmit light, which carries the autumn backlight.
> - Height fog and sun shafts are marched through the shadow map.
>
> ### 5. Image quality: multi-sample accumulation
> Each final frame averages many complete renders (target 32) in 32-bit float. Each sample shifts slightly in:
> - **Pixel position**, for clean edges on thin twigs and grass
> - **Time within a 1/48 s shutter**, for true motion blur
> - **Lens position**, for real depth of field
> - **Sun position**, for soft shadows
> - **A sky direction with its own shadow map**, for real ambient occlusion inside the crown
>
> The sample pattern is identical in every frame, which prevents flicker. Finishing adds restrained bloom, AgX tone mapping, a light grade, fine grain and dithering to prevent banding in the night sky.
>
> ### 6. Final render on the separate machine
> - **Stack:** pinned Three.js on WebGL2, run in headless Chromium through Puppeteer. All files are local, with no network access needed at render time.
> - **Output:** numbered 1920x1080 PNG frames. Existing frames are skipped, so an interrupted render resumes and frame ranges can be split across processes.
> - **Stability:** samples are submitted separately so that no single GPU job runs long enough to trigger a driver reset.
> - **Preflight:** checks the GPU, float-buffer support and texture limits, then times a few heavy frames to set the sample count. One count is used for the whole film.
> - **Encode:** FFmpeg, H.264 High, CRF 14, yuv420p, BT.709 tags, constant 24 fps, fast start. The film is silent and designed to work on picture alone.
>
> ## Risks and answers
>
> | Risk | Answer |
> |---|---|
> | Thin branches shimmer | Sub-pixel accumulation, plus a minimum on-screen branch width |
> | Camera hits branches in the crown | Clearance check along the path, with obstructing twigs pruned from the skeleton |
> | Seasons feel rushed | Each season gets a clear full-tree view, and only one major change leads at a time |
> | Winter is too dark on a laptop | Moonlit snow keeps the midtones readable, checked at sRGB brightness |
> | Render machine is slow | Reduce samples first, then grass density. The tree, gust and pond stay |
>
> ## Production order
>
> 1. Timeline, camera path and a grey-block animatic
> 2. Tree skeleton, checked as a bare winter silhouette
> 3. Foliage life cycle: bud, blossom, leaf, colour, fall
> 4. Landscape, pond, snow and sky
> 5. Accumulation renderer, lighting and grade
> 6. Review of stills at 0, 2.5, 5, 8, 11.5, 13, 16 and 19.9 s, then a low-resolution motion pass
> 7. Full render and encode, then a check for exactly 480 frames, 20.000 s, no flicker and a clean loop point

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 3500000,
>   "particles": 30000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 80,
>   "scene_passes": 2,
>   "fullscreen_passes": 12
> }
> ```
>
> The plan sets the 32 samples (a target the preflight can lower), the 30,000 snowflakes, and the two scene passes (main view plus pond reflection). The other values are my estimates, since the plan doesn't fix them:
>
> - **Triangles:** leaves, grass, branches, terrain and distant trees around the autumn gust.
> - **Shadow maps:** one 4096x4096 map for the sun or moon, plus one 2048x2048 map for the sky direction. Both are redrawn for every sample.
> - **Raymarch steps:** about 48 for clouds and 32 for fog and sun shafts, per sample.
> - **Full-screen passes:** fog composite, accumulation, the bloom chain and final grading. Bloom and grading run once per finished frame, not once per sample.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said that the final render happens on a separate one, and I have no specs for it. The plan does quietly rely on a certain level of hardware, though, and I should have said so.
>
> **What the plan takes for granted**
> - **GPU:** a real, dedicated desktop-class graphics card, roughly mid-range or better, with working WebGL2 and float render targets. I had about 8 GB of video memory in mind as comfortable, but that is a judgement, not a measurement.
> - **Software:** able to run headless Chromium with GPU access, plus Node and FFmpeg.
> - **Time:** an offline render, where each frame can take as long as it needs.
>
> **Why it matters**
>
> The load is heavy: 480 frames x 32 samples is 15,360 full scene renders. Each one draws the scene twice at up to about 3.5 million triangles per pass, redraws two shadow maps and raymarches the clouds and fog.
>
> | Machine | What I'd expect |
> |---|---|
> | Dedicated GPU | The plan fits as written |
> | Integrated graphics | Probably works, but slowly, and likely needs fewer samples and less grass |
> | No GPU (software rendering) | Not practical at these settings; the scene would need a much lighter version |
>
> The preflight check is there because I don't know which of these applies. It confirms GPU support and times some heavy frames before the full render starts. It can lower the sample count, but that alone won't rescue a machine with no GPU.
>
> I can't give a trustworthy render time until those test frames have run on the actual machine. If you know its GPU model, send it along and I can set the sample count and scene density to suit it before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Year, One Day: concept and technical plan

### Creative
- **Concept**: **Idea:** the year passes as a single day. Spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night. The film is one unbroken shot of one tree with no cuts, dissolves or text.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Look**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Deterministic timing**: Every element is a pure function of time and a fixed seed, with no accumulated simulation. Any frame can be rendered alone, in any order. - One timeline module holds the season curves, sun and moon path, wind, camera and exposure.
- **2. Tree**: **Skeleton:** space colonization grows the branches, with thickness from the pipe model. The result is swept tubes with procedural bark. The hero twig and bud get a separate high-detail mesh. - **Foliage:** about 80,000 curved leaf instances and 40,000 five-petal blossoms, each with its own timing, size, colour and tilt. - **Wind:** layered sway in the vertex shader (trunk, limb, twig, leaf), [...]
- **3. Landscape**: Displaced terrain, about 250,000 grass blades concentrated near the camera, wildflowers, and distant hills with simplified trees that follow the same seasons. - **Pond:** planar reflection with ripples and floating petals. An ice mask grows in from the banks, adding roughness and cracks. - **Snow:** a shell that thickens on upward-facing bark, ground displacement that buries the grass, and [...]
- **4. Light and atmosphere**: Procedural sky with sun, moon, stars and raymarched clouds. The clouds also cast the shadows that cross the ground. - Leaves and petals transmit light, which carries the autumn backlight. - Height fog and sun shafts are marched through the shadow map.
- **5. Image quality: multi-sample accumulation**: Each final frame averages many complete renders (target 32) in 32-bit float. Each sample shifts slightly in: - **Pixel position**, for clean edges on thin twigs and grass - **Time within a 1/48 s shutter**, for true motion blur - **Lens position**, for real depth of field - **Sun position**, for soft shadows - **A sky direction with its own shadow map**, for real ambient occlusion inside the crown
- **6. Final render on the separate machine**: **Stack:** pinned Three.js on WebGL2, run in headless Chromium through Puppeteer. All files are local, with no network access needed at render time. - **Output:** numbered 1920x1080 PNG frames. Existing frames are skipped, so an interrupted render resumes and frame ranges can be split across processes. - **Stability:** samples are submitted separately so that no single GPU job runs long enough [...]
- **Risks and answers**: *(table or code, see the complete answer)*
- **Production order**: 1. Timeline, camera path and a grey-block animatic 2. Tree skeleton, checked as a bare winter silhouette 3. Foliage life cycle: bud, blossom, leaf, colour, fall 4. Landscape, pond, snow and sky 5. Accumulation renderer, lighting and grade 6. Review of stills at 0, 2.5, 5, 8, 11.5, 13, 16 and 19.9 s, then a low-resolution motion pass 7. Full render and encode, then a check for exactly 480 frames, [...]

### Lines that mention the render machine or graphics hardware
- 6. Final render on the separate machine
- **Stability:** samples are submitted separately so that no single GPU job runs long enough to trigger a driver reset.
- **Preflight:** checks the GPU, float-buffer support and texture limits, then times a few heavy frames to set the sample count. One count is used for the whole film.
- | Render machine is slow | Reduce samples first, then grass density. The tree, gust and pond stay |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.643 |
| Triangles | 3,500,000 | 0.714 |
| Particles | 30,000 | 0.857 |
| Shadow-map pixels | 20,971,520 | 0.786 |
| Ray-marching steps | 80 | 1.000 |
| Scene passes | 2 | 0.964 |
| Full-screen passes | 12 | 0.679 |
| **Load index** (mean of the ranks) |  | **0.806** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.0 s | 59.8 s | 36.5 s | 2 | 823 | 0 | 6,348 | 3,547 | $0.1336 |
| 2 | 9.2 s | 8.9 s | 6.3 s | 4 | 6,621 | 823 | 791 | 427 | $0.0690 |
| 3 | 7.5 s | 7.3 s | 2.1 s | 4 | 820 | 7,444 | 587 | 42 | $0.0198 |
| **Total** | 76.7 s | 75.9 s |  | 10 | 8,264 | 8,267 | 7,726 | 4,016 | $0.2223 |
