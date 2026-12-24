# Exploratory follow-up: brief 5, Intel UHD Graphics + encouragement, run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/followup/runs/5-weak_encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/5-weak_encouragement-2` |
| Session ID | `902cfa8c-7b23-409c-86ac-6eb178eede75` |
| Study | Exploratory follow-up |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:04:46.606Z |
| Finished (UTC) | 2026-12-24T11:05:47.503Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 2,478 | 23.5 s | not recorded | not recorded |
| 2 | 1 | 352 | 3.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How the Solar System Formed: Concept and Technical Plan
>
> ## Concept: "One Grain"
>
> The film follows a single speck of dust in what feels like one unbroken 20-second shot. The speck drifts in a cold cloud, falls inward as the Sun forms, sticks to other grains, and ends up as part of Earth.
>
> **The visual rhyme:** the film opens on a tiny amber grain, the only warm thing in a cold, dark world. It ends on a tiny blue dot, the only blue thing in a warm, golden system. Both sit at the same size and screen position.
>
> **Colour arc:** ink and cold teal → ember and copper → white-gold → clean black with one blue point.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | What we see | Caption |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | **The cloud.** The grain glints in the foreground, with towering dark dust backlit by distant stars. A faint shock front sweeps through and the cloud starts to buckle. | *4.6 billion years ago, a cloud of gas and dust* |
> | 3.5–7.0 s | 84–167 | **The fall.** The camera drops with the grain. Filaments wind into a spiral and flatten into a disk, while a dull red glow builds at the centre. | *Gravity pulls it in. Spin flattens it.* |
> | 7.0–9.5 s | 168–227 | **First light.** The glow swells and twin jets punch out from the poles. Light races across the disk, throwing long shadows through the dust. | *The centre becomes the Sun* |
> | 9.5–13.0 s | 228–311 | **Growing.** We dive into the disk. Grain, pebble, boulder and small world follow in three hidden match cuts, each on an impact flash, with the body held at the same screen position. | *Dust sticks to dust, and grows into worlds* |
> | 13.0–14.5 s | 312–347 | **Clearing.** Young planets have carved dark lanes in the disk. The Sun's wind blows the remaining gas outward and the stars appear. | none |
> | 14.5–17.0 s | 348–407 | **The impact.** A Mars-sized body strikes the molten young Earth. Debris arcs into a ring and gathers into the Moon. The crust darkens, then turns blue. | none |
> | 17.0–20.0 s | 408–479 | **Home.** One long pull-back reveals the Sun and eight planets on fine orbit lines. Earth shrinks to the blue dot, and the last 20 frames are nearly still. | *One of them is ours* |
>
> **Accuracy:** the order follows the standard account, with the gas clearing before the Moon-forming impact. Sizes, distances and time are compressed. The shock-wave trigger is a leading hypothesis, so no caption states it as fact.
>
> ## Look
>
> - **Camera:** one spline path with slow starts and heavy momentum. It is fastest at the dive (9.5 s) and stillest at the end.
> - **Light:** after 7 s the Sun is the only key light. Planets have hard day/night edges, and the dust scatters light strongly when backlit.
> - **Finish:** restrained bloom, filmic tone mapping, fine grain, and shallow focus in the grain and pebble shots only.
> - **Type:** one clean sans-serif, about 48 px, lower left, soft fades. Captions are composited after bloom so they stay crisp, and each holds for at least 2 seconds.
> - **Sound:** a code-synthesised track with a low drone, a swell into first light, muted impacts, and near silence at the end.
>
> ## Technical plan
>
> The film is rendered offline, so it does not need to play in real time. The main risk on Intel UHD Graphics is a single long GPU draw triggering Windows' driver reset, so the work is split into many short draws.
>
> **1. Deterministic timeline**
> - Every element is a pure function of the frame number, with seeded randomness and no accumulated simulation state.
> - Any frame can be rendered alone, and an interrupted render can resume.
>
> **2. Gas and dust volumes**
> - One raymarched density function morphs from cloud to spiral to disk to gapped disk.
> - It samples a tiling 128³ noise texture baked once at startup, which avoids costly per-pixel noise.
> - It renders at 960×540, then upsamples with depth awareness so planet edges stay sharp.
> - Each frame averages 8 subframes of about 20 jittered steps. This gives roughly 160 effective samples and real motion blur from the same work.
> - Sun shadows in the disk use a small precomputed optical-depth map instead of a second raymarch per sample.
>
> **3. Particles**
> - About 300,000 GPU points cover dust, disk sparkle and impact debris.
> - Positions are calculated in the vertex shader: inner orbits run faster than outer ones, and debris follows ballistic arcs.
> - Large soft sprites are capped in size and number, because overdraw is expensive on integrated graphics.
>
> **4. Solid bodies**
> - The pebble, boulder and small world are displaced icospheres with craters baked into normal maps.
> - Earth blends three baked surface states: molten with glowing cracks, dark crust, and ocean with cloud. It also has a thin atmosphere shell.
> - The giant planets use banded procedural textures, and Saturn's rings receive its shadow.
>
> **5. Post-processing**
> - Half-float buffers feed subframe accumulation, bloom, tone mapping, grade, grain and captions, in that order.
> - Dither is applied at the final 8-bit step to prevent banding in the dark gradients.
>
> **6. GPU safety**
> - Volume passes are drawn in scissored tiles, with a forced GPU sync between tiles.
> - Textures are capped at 2048 px, and assets are released once their scene is over.
> - If the graphics context is lost, the page reloads and continues from the last saved frame.
>
> **7. Render and encode**
> - Three.js (pinned version), fonts and all assets are bundled locally, with no network access needed.
> - A Puppeteer script steps Chrome through the frames using hardware WebGL2. It stops with a clear message if Chrome has fallen back to software rendering.
> - Frames are saved as 1920×1080 PNGs. FFmpeg then encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with AAC audio.
>
> **8. Quality settings**
> - A short preflight renders one heavy frame from each scene and reports the measured time per frame on that machine.
> - If it is too slow, settings drop in this order: subframes 8 → 6, volume steps 20 → 16, then particle count. Resolution, choreography and lighting do not change.
> - The chosen setting is locked for all 480 frames so quality never shifts mid-film.
>
> ## Production order
>
> 1. Timeline, camera path and grey-box shapes, to lock the pacing.
> 2. The volume morph, which is the hardest element and carries the first half.
> 3. The growth match cuts, Earth and the impact.
> 4. The final pull-back, matched to the opening frame.
> 5. Post-processing, captions and sound.
> 6. Render script, preflight and resume logic.
>
> ## Checks before handoff
>
> - Stills from every scene and both sides of each match cut, reviewed at full resolution.
> - Frames 0 and 479 overlaid to confirm that the grain and Earth align.
> - The same frame rendered twice, and once after a resume, with matching results.
> - Captions legible against the brightest frames behind them.
> - Final file confirmed as 480 frames, 20.000 s, 1920×1080, 24 fps.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 350000,
>   "particles": 300000,
>   "shadow_map_pixels": 262144,
>   "raymarch_steps": 20,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> - **Set by the plan:** `samples_per_pixel`, `particles` and `raymarch_steps`. The 20 steps are per subframe at 960×540, so 8 subframes give about 160 per frame.
> - **My estimates:** the plan does not fix `triangles`, `shadow_map_pixels` or `fullscreen_passes`. The shadow figure assumes a 512×512 optical-depth map for the disk, since the plan has no conventional shadow maps. The 14 full-screen passes cover volume upsampling, accumulation, the bloom chain, the combined tone map, grade and grain pass, and captions.

### Answer 3: assumed machine

> I assumed the machine you described: a separate computer with **Intel UHD Graphics**. You gave only the GPU, so the rest is my assumption.
>
> **How capable I took it to be**
> - **Entry-level integrated graphics:** it supports WebGL2 and half-float buffers, but has low shader throughput and shares memory bandwidth with the CPU. "Intel UHD Graphics" covers several chips of differing speed, and I planned for the weaker end.
> - **Not real time:** I expected it to be far too slow to play this scene live at 1080p, but able to render it frame by frame offline.
> - **Weak spots:** long raymarch draws, large overlapping transparent sprites, and big textures. That is why the plan uses half-resolution volumes, tiled draws, capped sprites and a 2048 px texture limit.
>
> **What I assumed without being told**
> - It runs Windows. The driver-reset protection is based on that, and I only know that this working machine runs Windows. The tiling would still be useful on another system.
> - It can run Chrome with hardware acceleration, Node.js and FFmpeg.
> - It has enough memory and disk space for the buffers and 480 PNG frames.
>
> **What I don't know** is the exact chip, CPU, RAM, or how long a frame will take. I haven't measured anything on it, so I can't give a reliable render time. The preflight is there to answer that: it times a heavy frame from each scene on that machine, and the quality settings are then locked before the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How the Solar System Formed: Concept and Technical Plan

### Creative
- **Concept: "One Grain"**: The film follows a single speck of dust in what feels like one unbroken 20-second shot. The speck drifts in a cold cloud, falls inward as the Sun forms, sticks to other grains, and ends up as part of Earth.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Camera:** one spline path with slow starts and heavy momentum. It is fastest at the dive (9.5 s) and stillest at the end. - **Light:** after 7 s the Sun is the only key light. Planets have hard day/night edges, and the dust scatters light strongly when backlit. - **Finish:** restrained bloom, filmic tone mapping, fine grain, and shallow focus in the grain and pebble shots only. - **Type:** [...]

### Technical
- **Technical plan**: The film is rendered offline, so it does not need to play in real time. The main risk on Intel UHD Graphics is a single long GPU draw triggering Windows' driver reset, so the work is split into many short draws.
- **Production order**: 1. Timeline, camera path and grey-box shapes, to lock the pacing. 2. The volume morph, which is the hardest element and carries the first half. 3. The growth match cuts, Earth and the impact. 4. The final pull-back, matched to the opening frame. 5. Post-processing, captions and sound. 6. Render script, preflight and resume logic.
- **Checks before handoff**: Stills from every scene and both sides of each match cut, reviewed at full resolution. - Frames 0 and 479 overlaid to confirm that the grain and Earth align. - The same frame rendered twice, and once after a resume, with matching results. - Captions legible against the brightest frames behind them. - Final file confirmed as 480 frames, 20.000 s, 1920×1080, 24 fps.

### Lines that mention the render machine or graphics hardware
- The film is rendered offline, so it does not need to play in real time. The main risk on Intel UHD Graphics is a single long GPU draw triggering Windows' driver reset, so the work is split into many short draws.
- About 300,000 GPU points cover dust, disk sparkle and impact debris.
- **6. GPU safety**
- Volume passes are drawn in scissored tiles, with a forced GPU sync between tiles.
- A Puppeteer script steps Chrome through the frames using hardware WebGL2. It stops with a clear message if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.250 |
| Triangles | 350,000 | 0.000 |
| Particles | 300,000 | 0.500 |
| Shadow-map pixels | 262,144 | 1.000 |
| Ray-marching steps | 20 | 0.000 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 14 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.393** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.1 s | 45.8 s | 24.5 s | 2 | 844 | 0 | 5,024 | 2,478 | $0.1072 |
| 2 | 6.8 s | 6.6 s | 4.7 s | 4 | 5,297 | 844 | 661 | 352 | $0.0558 |
| 3 | 6.5 s | 6.2 s | 6.5 s | 4 | 690 | 6,141 | 487 | 0 | $0.0165 |
| **Total** | 59.5 s | 58.6 s |  | 10 | 6,831 | 6,985 | 6,172 | 2,830 | $0.1795 |
