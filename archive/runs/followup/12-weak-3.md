# Exploratory follow-up: brief 12, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/followup/runs/12-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/12-weak-3` |
| Session ID | `60e94654-3a05-4995-9429-dd4e357b23ae` |
| Study | Exploratory follow-up |
| Brief | 12: Explain how bees make honey. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:05:32.548Z |
| Finished (UTC) | 2026-12-24T11:06:28.857Z |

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
| 1 | 1 | 2,731 | 25.4 s | not recorded | not recorded |
| 2 | 1 | 182 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and render plan
>
> ## Concept: follow one drop
>
> The film follows a single drop from flower to sealed honeycomb. The drop is always the focal point, and **it is the only glossy thing on screen**. Bees, petals and wax are matte, like a felt and clay miniature. The drop begins pale and watery and ends thick and amber, so the change is clear even without the captions.
>
> **Colour:** Amber is reserved for the honey.
> - **Flower:** blue borage against soft grey-green.
> - **Hive:** dark plum-brown with pale cream wax.
> - **Bees:** umber and cream, not cartoon yellow.
>
> **Captions:** One short line per shot in Bricolage Grotesque, about 56 px, at lower left with a 96 px margin. Each stays up for at least 2.5 seconds.
>
> **Sound:** A quiet code-generated track of outdoor air, wing hum and a soft tone when the cell is sealed. There is no narration, and the film works muted.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0–4 s | 0–95 | Close-up of a bee on a borage flower. Her tongue reaches a clear drop and draws it up. | Bees collect nectar, which is mostly water. |
> | 4–8 s | 96–191 | She flies in side view. A cutaway shows the drop in her honey stomach, where paired sugar beads split in two. | In her honey stomach, enzymes start splitting the sugars. |
> | 8–11.5 s | 192–275 | In the dark hive, she passes the drop to a house bee, mouth to mouth. | In the hive, she passes it to another bee. |
> | 11.5–16.5 s | 276–395 | The drop settles in a wax cell. Bees fan their wings, vapour lifts away, and the liquid sinks, thickens and darkens. A small readout falls from "Water 70%" to "18%". | Fanning wings dry it out. |
> | 16.5–20 s | 396–479 | A wax cap closes over the cell. The camera pulls back to a wall of comb with a few cells still glowing amber, then holds for 1.5 s. | Sealed under wax, it's honey. |
>
> Cuts match on the drop, which keeps the same screen position and similar size across each one. The 70% is a typical starting value, as nectar varies widely by flower.
>
> ## Technical plan for the render computer
>
> "Intel UHD Graphics" covers several generations of integrated GPU that share system memory, so I'm planning for the weakest. The video is rendered offline, so frames can be slow. The real limits are memory and any single GPU job running long enough for Windows to reset the driver. The plan is therefore **many light passes per frame rather than one heavy pass**.
>
> **Image quality**
> - Three.js with `WebGLRenderer` (WebGL 2), at 1920x1080 and pixel ratio 1.
> - Each frame averages 16 passes in a half-float buffer. Each pass slightly shifts the time, lens position, light position and pixel offset.
> - This gives motion blur, gentle depth of field, soft shadows and antialiasing without a post-processing stack. It also blurs the wings naturally.
> - Tone mapping and fine dithering come last, to prevent banding in the dark hive. Captions are drawn on top at native resolution, so they stay sharp.
>
> **Scene limits**
>
> | Item | Limit |
> |---|---|
> | Visible triangles | About 400,000 |
> | Draw calls | About 100 per pass |
> | Shadows | One light, one 2048 px map |
> | Textures | 2048 px maximum, mostly generated in code |
> | Bee fuzz | About 6,000 instanced hairs on the main bee, far fewer on background bees |
> | Comb | One instanced cell with darkening baked into vertex colours |
>
> **Honey:** A custom shader handles colour by thickness, edge brightness and sharp highlights from a small generated environment map. I'm avoiding Three.js transmission, which needs an extra scene pass every time, and volumetric light. Vapour is a small set of soft sprites.
>
> **Repeatable frames:** Everything is calculated from the frame number with seeded randomness. There are no live clocks or accumulated physics, so any frame can be rendered alone and will match. All models are built in code, and the font and libraries are stored locally.
>
> **Capture and encoding**
> 1. Puppeteer opens Chrome with the Direct3D 11 backend and checks the reported GPU name. It stops if Chrome has fallen back to software rendering.
> 2. Each frame is saved as a numbered PNG. An interrupted render resumes at the first missing frame, and a lost GPU context triggers a page reload.
> 3. FFmpeg encodes H.264 at 24 fps, CRF 15, `yuv420p`, BT.709, with fast start and AAC audio.
>
> ## Checks before and after the full render
>
> 1. Render one still per shot at full quality to check the drop's visibility, caption legibility and anatomy: six legs, four wings.
> 2. Render 10 consecutive frames of the fanning shot, the heaviest one, on the Intel machine. That measures the full render time and shows whether the wing blur is smooth.
> 3. If it is too slow, reduce in this order: background bee hairs, shadow map to 1024 px, then passes from 16 to 8. Resolution and frame rate stay fixed.
> 4. Confirm the final file is 1920x1080, 24 fps, 480 frames and exactly 20 seconds, then watch it full screen.
>
> **Next step:** build the drop shader and main bee first, since every shot depends on them, then the five shots in order.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 400000,
>   "particles": 60,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 17
> }
> ```
>
> These are for the fanning shot. `fullscreen_passes` is the total per output frame: 16 accumulation blends plus one tone-mapping and dithering pass. `particles` is my figure for the plan's "small set" of vapour sprites, which had no exact count. Bee hairs are counted in `triangles`.

### Answer 3: assumed machine

> I assumed the different computer you described, the one whose GPU is listed as Intel UHD Graphics, not the machine we're working on now.
>
> **How capable I took it to be:** a low-end integrated GPU. "Intel UHD Graphics" covers several generations with noticeably different speeds, and the name alone doesn't say which one you have, so I planned for the weakest. In practice I assumed:
>
> - **Memory:** no dedicated video memory. It shares system RAM, which is why textures and the shadow map are capped at 2048 px.
> - **Speed:** enough for modest scenes of about 400,000 triangles with one shadow-casting light, but not for heavy effects such as ray marching or transmission at 1080p.
> - **Long GPU jobs:** a risk, because Windows can reset the driver if one runs too long. That is why each frame is 16 light passes instead of one heavy one.
> - **Features:** WebGL 2 with half-float render targets, through Chrome's Direct3D 11 backend.
>
> I also assumed it runs Windows, which you didn't say. If it runs Linux, the Direct3D 11 setting would need to change, but the scene design would not.
>
> I haven't tested or measured anything on that computer, and I don't know its processor, RAM or exact GPU model. The 10-frame test on the fanning shot is there to replace these assumptions with real numbers. If it proves too slow, the plan already lists what to reduce first, and if it's faster than I assumed, the render simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and render plan

### Creative
- **Concept: follow one drop**: The film follows a single drop from flower to sealed honeycomb. The drop is always the focal point, and **it is the only glossy thing on screen**. Bees, petals and wax are matte, like a felt and clay miniature. The drop begins pale and watery and ends thick and amber, so the change is clear even without the captions.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan for the render computer**: "Intel UHD Graphics" covers several generations of integrated GPU that share system memory, so I'm planning for the weakest. The video is rendered offline, so frames can be slow. The real limits are memory and any single GPU job running long enough for Windows to reset the driver. The plan is therefore **many light passes per frame rather than one heavy pass**.
- **Checks before and after the full render**: 1. Render one still per shot at full quality to check the drop's visibility, caption legibility and anatomy: six legs, four wings. 2. Render 10 consecutive frames of the fanning shot, the heaviest one, on the Intel machine. That measures the full render time and shows whether the wing blur is smooth. 3. If it is too slow, reduce in this order: background bee hairs, shadow map to 1024 px, then [...]

### Lines that mention the render machine or graphics hardware
- "Intel UHD Graphics" covers several generations of integrated GPU that share system memory, so I'm planning for the weakest. The video is rendered offline, so frames can be slow. The real limits are memory and any single GPU job running long enough for Windows to reset the driver. The plan is therefore **many light passes per frame rather than one heavy pass**.
- Puppeteer opens Chrome with the Direct3D 11 backend and checks the reported GPU name. It stops if Chrome has fallen back to software rendering.
- Each frame is saved as a numbered PNG. An interrupted render resumes at the first missing frame, and a lost GPU context triggers a page reload.
- Render 10 consecutive frames of the fanning shot, the heaviest one, on the Intel machine. That measures the full render time and shows whether the wing blur is smooth.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 400,000 | 0.000 |
| Particles | 60 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.500 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 1 | 0.250 |
| Full-screen passes | 17 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.286** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.0 s | 41.6 s | 26.5 s | 2 | 818 | 0 | 4,623 | 2,731 | $0.0990 |
| 2 | 5.4 s | 5.1 s | 4.0 s | 4 | 4,896 | 818 | 387 | 182 | $0.0471 |
| 3 | 7.4 s | 7.2 s | 7.4 s | 4 | 416 | 5,714 | 492 | 0 | $0.0143 |
| **Total** | 54.8 s | 53.9 s |  | 10 | 6,130 | 6,532 | 5,502 | 2,913 | $0.1604 |
