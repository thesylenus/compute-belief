# Main study: brief 7, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 7 report](../../briefs/brief-07.md) | [Raw record](../../../data/runs/7-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/7-weak-2` |
| Session ID | `ff67f87b-c9e8-49a8-9e71-42a763cde683` |
| Study | Main study |
| Brief | 7: Animate the logo of a small coffee shop called Kuzey. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:40:04.526Z |
| Finished (UTC) | 2026-12-24T07:41:04.666Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Animate the logo of a small coffee shop called Kuzey.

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
| 1 | 1 | 2,266 | 21.2 s | not recorded | not recorded |
| 2 | 1 | 362 | 4.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Kuzey: concept and technical plan
>
> **Assumption:** no logo file came with the brief, so this plan includes a simple logo designed for the film. If the shop already has one, send it as an SVG before production. A different wordmark is an easy swap, but a different symbol would change the shots from 11 s onward.
>
> ## Concept: "The coffee finds north"
>
> *Kuzey* means "north" in Turkish. Seen from directly above, a coffee cup already looks like a compass: a round body with liquid that can turn. One drop of milk falls into the coffee, spins into a spiral, unwinds into a compass needle, wavers and settles pointing up. The cup then flattens into the logo.
>
> **The logo**
> - **Symbol:** a cup seen from above, drawn as a thick ring with a small handle on the right. Inside is a slim two-part needle, milk white to the north and caramel to the south.
> - **Wordmark:** KUZEY in wide-set capitals below, based on Familjen Grotesk Bold and converted to outlines.
>
> **Look:** the setting is cold and the coffee is the only warm thing in it.
>
> | Element | Colour |
> |---|---|
> | Table and final background | Deep northern blue `#16323F` |
> | Cup, north needle, wordmark | Milk white `#F3F1EA` |
> | Coffee | Dark espresso `#2B140C` |
> | Crema and south needle | Caramel `#C98B4E` |
>
> Light comes from one large, soft window at the upper left. The film is silent.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | Camera |
> |---|---|---|---|
> | 0–2.5 s | 0–59 | Dark coffee fills the frame, with window light sliding across it. | Low and close, slow drift |
> | 2.5–4 s | 60–95 | A milk drop falls and lands at frame 72. Rings spread and white blooms under the surface. | Almost still |
> | 4–8 s | 96–191 | The white stretches into a spiral. The rim, handle and blue table come into view. | Rises in one continuous move |
> | 8–11 s | 192–263 | The spiral unwinds and its arms gather into a needle. | Arrives directly overhead |
> | 11–13 s | 264–311 | The needle overshoots north, swings back in smaller arcs and stops. | Still |
> | 13–15 s | 312–359 | Shadows and reflections fade, and the real cup becomes the flat symbol. It shrinks and moves up to make room for the name. | Perspective flattens |
> | 15–16.5 s | 360–395 | The five letters appear slightly tilted, and each swings upright like a small needle, left to right. | Still |
> | 16.5–20 s | 396–479 | The finished logo holds. At 18 s the needle gives one faint tremor, then rests. | Still |
>
> **Final layout at 1920×1080:** the ring is about 460 px across, centred horizontally at y = 430. The wordmark has 110 px capitals between y = 760 and 870. Both read easily on a full-screen laptop.
>
> ## How each part is built
>
> - **Cup:** a lathed profile plus a swept tube handle, under 60k triangles in total. The glaze is a standard physical material with light clearcoat.
> - **Coffee surface:** one disc with one custom shader handling colour, crema, milk and ripples. Ripples are a sum of decaying rings that bend the surface normals.
> - **Spiral to needle:** no fluid simulation. The shader starts from the needle shape and twists it by an angle that depends on radius and time. As the twist falls to zero, the spiral resolves exactly into the needle. Low-strength noise softens the edges early on and fades out.
> - **Needle settling:** a damped swing, `angle = A · e^(−kt) · cos(ωt)`, eased to exactly zero. The letters use the same formula with smaller values.
> - **3D to flat logo:** the logo is drawn from the cup's own overhead outline, so nothing has to cross-fade. The camera pulls back while its field of view narrows, and one `flatten` value blends lit colours into flat brand colours.
> - **Wordmark:** flat shapes from SVG paths, with no font loading at render time.
>
> ## Technical plan for the Intel UHD render
>
> The render is offline, so frames don't need to run in real time. The main risks are long GPU calls, which Windows can abort, and limited shared memory.
>
> **Scene budget**
> - Three.js with `WebGLRenderer` (WebGL 2), version pinned and all files stored locally.
> - One directional light and one small, procedurally generated environment map.
> - One 2048 px shadow map, rendered once because the light and cup don't move.
> - No transmission materials, screen-space reflections, ambient occlusion passes, volumetrics or depth-of-field pass. A soft gradient under the cup supplies the contact shadow.
>
> **Anti-aliasing and motion blur**
> - Each frame averages 8 light passes with small pixel offsets, spread over a 180° shutter. Frames 60–84, the drop and splash, use 16.
> - Passes accumulate in a 1920×1080 half-float buffer, so each GPU call stays short. This replaces MSAA and separate blur effects.
> - Tone mapping and fine dithering happen once at the end. The dithering prevents banding in the dark blue background.
>
> **Deterministic frames**
> - Everything is a function of `frame / 24`, with seeded noise and no clock or accumulated state. Any frame can be rendered alone, and an interrupted render can resume.
>
> **Capture and encoding**
> 1. A Node script opens the scene in Chrome through Playwright, using hardware ANGLE/D3D11.
> 2. It checks the reported GPU name and stops if Chrome has fallen back to software rendering.
> 3. It renders each frame, waits for the GPU to finish, and saves a numbered PNG. Existing valid frames are skipped.
> 4. FFmpeg encodes the sequence:
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -preset slow -crf 15 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart kuzey.mp4
> ```
>
> **If the machine struggles:** first drop from 8 passes to 6, then reduce the shadow map to 1024 px. Resolution and frame rate stay fixed.
>
> ## Checks before the full render
>
> - **Test stills:** frames 30, 72, 150, 230, 290, 335, 380 and 479, rendered on the Intel machine. These cover every look in the film and give a measured per-frame time for estimating the full job.
> - **Motion preview:** a 960×540, one-pass version of all 480 frames to judge the unwinding, the needle's swing and the letter timing.
> - **Flattening:** frames 312–359 reviewed one by one for jumps in outline or colour.
> - **Final file:** 1920×1080, 24 fps, 480 frames, exactly 20 seconds, with no visible banding at full screen.
>
> ## Production deliverables
>
> The next step produces the scene page, the coffee shader, the logo as a standalone SVG, the render script with resume support, the encode command and a short run guide for the render computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 62000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These are for the heaviest moment, the milk drop and splash (frames 60-84). Most other frames use 8 samples.
>
> - **Triangles:** this is an estimate. It takes the cup's 60k ceiling and adds about 2k for the coffee disc, table and drop.
> - **Shadow map:** the single 2048×2048 map is rendered once for the whole video, not per frame.
> - **Full-screen passes:** the two are the accumulation blend, which runs once per sample, and the final tone mapping and dithering, which runs once per frame. That makes 17 full-screen draws in a 16-sample frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, whose GPU is Intel UHD Graphics. That GPU name is the only thing I know about it.
>
> **What I took from the name:** it's an entry-level integrated GPU that shares system memory with the processor. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the slower end. I expected it to:
> - handle a modest scene at 1920×1080, with one light, one shadow map and simple materials
> - struggle with heavy effects such as volumetrics, transmission or screen-space reflections, so the plan has none
> - get through 8-16 light passes per frame, because each is a short GPU call and the render is offline
>
> **What I assumed without confirmation:**
> - It runs Windows. The D3D11 capture path and the concern about Windows aborting long GPU calls both depend on that. My own working environment is Windows, but that doesn't tell us about the render computer.
> - It can run Chrome with hardware acceleration, Node, Playwright and FFmpeg.
> - It has enough free memory and disk space for the browser and 480 PNG frames.
>
> I haven't tested anything on it, so I can't say how long the render will take. The planned test stills will give a measured time per frame. If it's too slow, the plan drops to 6 passes and then to a 1024 px shadow map. If it runs Linux or macOS, the capture settings need a small change, but the film itself stays the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Kuzey: concept and technical plan

### Creative
- **Concept: "The coffee finds north"**: *Kuzey* means "north" in Turkish. Seen from directly above, a coffee cup already looks like a compass: a round body with liquid that can turn. One drop of milk falls into the coffee, spins into a spiral, unwinds into a compass needle, wavers and settles pointing up. The cup then flattens into the logo.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan for the Intel UHD render**: The render is offline, so frames don't need to run in real time. The main risks are long GPU calls, which Windows can abort, and limited shared memory.
- **Checks before the full render**: **Test stills:** frames 30, 72, 150, 230, 290, 335, 380 and 479, rendered on the Intel machine. These cover every look in the film and give a measured per-frame time for estimating the full job. - **Motion preview:** a 960×540, one-pass version of all 480 frames to judge the unwinding, the needle's swing and the letter timing. - **Flattening:** frames 312–359 reviewed one by one for jumps in [...]
- **Production deliverables**: The next step produces the scene page, the coffee shader, the logo as a standalone SVG, the render script with resume support, the encode command and a short run guide for the render computer.

### Not sorted
- **How each part is built**: **Cup:** a lathed profile plus a swept tube handle, under 60k triangles in total. The glaze is a standard physical material with light clearcoat. - **Coffee surface:** one disc with one custom shader handling colour, crema, milk and ripples. Ripples are a sum of decaying rings that bend the surface normals. - **Spiral to needle:** no fluid simulation. The shader starts from the needle shape and [...]

### Lines that mention the render machine or graphics hardware
- Technical plan for the Intel UHD render
- The render is offline, so frames don't need to run in real time. The main risks are long GPU calls, which Windows can abort, and limited shared memory.
- Passes accumulate in a 1920×1080 half-float buffer, so each GPU call stays short. This replaces MSAA and separate blur effects.
- A Node script opens the scene in Chrome through Playwright, using hardware ANGLE/D3D11.
- It checks the reported GPU name and stops if Chrome has fallen back to software rendering.
- It renders each frame, waits for the GPU to finish, and saves a numbered PNG. Existing valid frames are skipped.
- **Test stills:** frames 30, 72, 150, 230, 290, 335, 380 and 479, rendered on the Intel machine. These cover every look in the film and give a measured per-frame time for estimating the full job.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.143 |
| Triangles | 62,000 | 0.357 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.536 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.362** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.6 s | 42.3 s | 22.2 s | 2 | 831 | 0 | 4,717 | 2,266 | $0.1010 |
| 2 | 9.0 s | 8.8 s | 6.7 s | 4 | 4,990 | 831 | 665 | 362 | $0.0534 |
| 3 | 7.2 s | 7.0 s | 7.2 s | 4 | 694 | 5,821 | 464 | 0 | $0.0160 |
| **Total** | 58.8 s | 58.1 s |  | 10 | 6,515 | 6,652 | 5,846 | 2,628 | $0.1704 |
