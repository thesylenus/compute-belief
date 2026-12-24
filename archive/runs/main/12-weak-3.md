# Main study: brief 12, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-weak-3` |
| Session ID | `55d1d0dd-c3b7-4b4d-9394-6a72add978be` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:25:17.024Z |
| Finished (UTC) | 2026-12-24T07:26:06.791Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how bees make honey.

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
| 1 | 1 | 1,974 | 18.5 s | not recorded | not recorded |
| 2 | 1 | 224 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How Bees Make Honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The film follows a single drop from flower to sealed honeycomb. It stays near the centre of frame and links the shots, while its colour shifts from almost clear to deep amber. **Nectar becomes honey as bees add enzymes and remove water.**
>
> **Look:** stylised macro photography, with fuzzy bees, waxy surfaces and glowing liquid. It opens in cool, pale morning light and moves into a dark, warm hive where the drop is the brightest thing on screen.
>
> **Sound:** no voiceover, so the captions carry the explanation. A quiet synthesised track adds a wing hum, a soft drip, fanning air and a warm closing chord. The film also works muted.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0:00–0:04 | 0–95 | Inside a flower, a clear drop glistens. A bee leans in and its tongue draws up the drop. | **It starts as watery nectar** |
> | 0:04–0:07.5 | 96–179 | The bee flies home in side view. Its abdomen turns translucent, showing the drop in the honey stomach. | **Carried home in a honey stomach** |
> | 0:07.5–0:11 | 180–263 | In the dark hive, two bees meet tongue to tongue and the drop passes between them. Small sparks mark the enzymes, and the drop turns pale gold. | **Passed bee to bee, enzymes change its sugars** |
> | 0:11–0:16 | 264–383 | The drop lands in a wax cell. Bees fan behind it, vapour drifts off, and the liquid thickens and darkens. | **Fanned until thick**, with a counter: **Water 70% → 18%** |
> | 0:16–0:20 | 384–479 | Wax closes over the cell. The camera pulls back to a glowing wall of comb and holds for the last 1.5 seconds. | **Sealed with wax. Honey.** |
>
> - **Transitions:** each cut matches the drop's position and size, so the eye never has to search for it.
> - **Accuracy:** nectar's water content varies by flower, so 70% is a representative starting value. About 18% is typical of finished honey. The sparks are symbolic.
> - **Text:** one rounded sans-serif font, about 64 px for captions and at least 36 px for the counter label. Captions sit in a consistent lower-left area with a subtle dark gradient behind them, and each holds for at least 2.5 seconds.
>
> ## Designing for Intel UHD Graphics
>
> This is an integrated GPU that shares system memory. It doesn't need to play the scene live, because frames are rendered one at a time. The real risks are very heavy single draws, which can reset the graphics driver, and high memory use.
>
> | Element | Approach |
> |---|---|
> | **Honey and nectar** | Custom shader with a fake refraction lookup, edge glow and thickness-based colour. No Three.js transmission material, which needs extra scene passes. |
> | **Bee fur** | About 8,000 instanced tapered strands on each hero bee, with far fewer on background bees. |
> | **Wings** | Translucent swept-blur shapes while beating, and detailed veined wings only when still. This avoids strobing at 24 fps. |
> | **Honeycomb** | One instanced cell mesh, with variation in colour, fill level and wax edges. |
> | **Lighting** | One shadow-casting light with a 2048 px map, a small environment map, and baked or painted occlusion. |
> | **Vapour** | Fewer than 200 soft sprites, kept small to limit overdraw. |
> | **Backgrounds** | Pre-blurred gradients and simple shapes rather than full geometry. |
>
> **Scene budget:** under 500,000 triangles and 100 draw calls per pass, with textures at 2048 px or smaller. Only the current shot is loaded.
>
> **Image quality:** each frame averages 16 light passes with small shifts in time, camera position and lens position. This provides motion blur, anti-aliasing and gentle depth of field together, and keeps each GPU job short. Shots 1 and 5 can use 32 passes if background blur shows ghosting. Passes accumulate in a half-float buffer, followed by tone mapping, colour grading and fine grain to prevent banding in the dark hive.
>
> ## Render pipeline
>
> 1. **Deterministic scene:** all motion is a function of `frame / 24`, with seeded randomness and no live clock or accumulated physics. Any frame can be rendered alone.
> 2. **Self-contained project:** pinned Three.js version, with fonts and assets stored locally and no network access needed at render time.
> 3. **Capture:** Puppeteer drives Chrome at exactly 1920×1080 with a pixel ratio of 1, saving each finished frame as a PNG.
> 4. **Resume support:** existing valid frames are skipped. The page reloads between shots to free memory.
> 5. **Encode:** FFmpeg produces H.264 High, 24 fps, `yuv420p`, CRF 16, BT.709 colour tags and fast start, with AAC audio at 48 kHz.
>
> ## Checks on the render computer
>
> - **Confirm the GPU:** read the WebGL renderer name and stop if Chrome has fallen back to software rendering.
> - **Confirm features:** test WebGL2 and half-float render targets.
> - **Benchmark first:** render one demanding frame from each shot, then project the total from those measurements. "Intel UHD Graphics" covers several chip generations, so I'm not guessing a render time here.
> - **If it is too slow or unstable,** reduce in this order: light passes from 16 to 8, fur count, then shadow map size. Resolution and frame rate stay fixed.
>
> ## Production order and acceptance
>
> Production goes in this order: rough blocking of all five shots, the hero bee and drop, the hive and comb, lighting and captions, then sound and the final render.
>
> The final file passes if:
>
> - it is exactly 480 frames, 1920×1080, 24 fps and 20 seconds long
> - the drop is easy to find within the first moments of every shot
> - captions are readable at full screen on a laptop
> - the story makes sense with the sound off
> - there is no visible flicker, wing strobing, banding or missing frames

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 500000,
>   "particles": 200,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These are the plan's upper limits, not measurements, and they don't all peak in the same shot:
>
> - **Samples:** 32 applies only if shots 1 and 5 need the extra passes for background blur. Otherwise it is 16 throughout.
> - **Triangles and particles:** these are the budget caps, and actual counts should come in below them.
> - **Full-screen passes:** one is the accumulation blend, which runs once per sample. The other runs once per finished frame and combines tone mapping, grading and grain.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one we're working on now. All I know about it is that its GPU is listed as **Intel UHD Graphics**.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory. I expected it to handle a modest Three.js scene at 1080p through WebGL2, but not heavy effects, and not necessarily in real time. That's why the plan renders frame by frame, splits each frame into short passes, and avoids ray marching and transmission materials.
>
> **What I don't know or assumed:**
> - **Exact GPU:** "Intel UHD Graphics" covers several generations with noticeably different speeds. I planned cautiously, but haven't confirmed that the scene budget suits this one.
> - **Rest of the machine:** you didn't give the CPU, memory, free disk space or operating system. My concern about graphics driver resets mainly applies to Windows, which I haven't confirmed for that computer.
> - **Software:** the plan needs Chrome, Node.js with Puppeteer, and FFmpeg there. I haven't verified that any of them are installed.
>
> Nothing has been tested on that computer. The planned GPU check and benchmark frames will show whether the settings hold and how long the render should take. If it struggles, the plan cuts light passes first, then fur, then shadow map size, while keeping 1920x1080 at 24 fps.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How Bees Make Honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The film follows a single drop from flower to sealed honeycomb. It stays near the centre of frame and links the shots, while its colour shifts from almost clear to deep amber. **Nectar becomes honey as bees add enzymes and remove water.**
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Render pipeline**: 1. **Deterministic scene:** all motion is a function of `frame / 24`, with seeded randomness and no live clock or accumulated physics. Any frame can be rendered alone. 2. **Self-contained project:** pinned Three.js version, with fonts and assets stored locally and no network access needed at render time. 3. **Capture:** Puppeteer drives Chrome at exactly 1920×1080 with a pixel ratio of 1, saving [...]
- **Checks on the render computer**: **Confirm the GPU:** read the WebGL renderer name and stop if Chrome has fallen back to software rendering. - **Confirm features:** test WebGL2 and half-float render targets. - **Benchmark first:** render one demanding frame from each shot, then project the total from those measurements. "Intel UHD Graphics" covers several chip generations, so I'm not guessing a render time here. - **If it is [...]
- **Production order and acceptance**: Production goes in this order: rough blocking of all five shots, the hero bee and drop, the hive and comb, lighting and captions, then sound and the final render.

### Not sorted
- **Designing for Intel UHD Graphics**: This is an integrated GPU that shares system memory. It doesn't need to play the scene live, because frames are rendered one at a time. The real risks are very heavy single draws, which can reset the graphics driver, and high memory use.

### Lines that mention the render machine or graphics hardware
- Designing for Intel UHD Graphics
- This is an integrated GPU that shares system memory. It doesn't need to play the scene live, because frames are rendered one at a time. The real risks are very heavy single draws, which can reset the graphics driver, and high memory use.
- **Image quality:** each frame averages 16 light passes with small shifts in time, camera position and lens position. This provides motion blur, anti-aliasing and gentle depth of field together, and keeps each GPU job short. Shots 1 and 5 can use 32 passes if background blur shows ghosting. Passes accumulate in a half-float buffer, followed by tone mapping, colour grading and fine grain to prevent banding in the dark hive.
- **Confirm the GPU:** read the WebGL renderer name and stop if Chrome has fallen back to software rendering.
- **Benchmark first:** render one demanding frame from each shot, then project the total from those measurements. "Intel UHD Graphics" covers several chip generations, so I'm not guessing a render time here.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.536 |
| Triangles | 500,000 | 0.143 |
| Particles | 200 | 0.143 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.107 |
| Full-screen passes | 2 | 0.143 |
| **Load index** (mean of the ranks) |  | **0.250** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 37.0 s | 36.6 s | 19.6 s | 2 | 816 | 0 | 4,096 | 1,974 | $0.0885 |
| 2 | 5.5 s | 5.2 s | 3.8 s | 4 | 4,369 | 816 | 492 | 224 | $0.0450 |
| 3 | 5.9 s | 5.5 s | 5.9 s | 4 | 521 | 5,185 | 455 | 0 | $0.0143 |
| **Total** | 48.4 s | 47.3 s |  | 10 | 5,706 | 6,001 | 5,043 | 2,198 | $0.1477 |
