# Main study: brief 19, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/runs/19-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/19-weak-2` |
| Session ID | `647fe59a-7e71-4c1e-b561-a6bdf55f0a6d` |
| Study | Main study |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:03:10.787Z |
| Finished (UTC) | 2026-12-24T10:04:09.478Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Breakfast makes itself in an empty kitchen.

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
| 1 | 1 | 2,978 | 28.7 s | not recorded | not recorded |
| 2 | 1 | 126 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Breakfast makes itself: concept and technical plan
>
> ## Concept
>
> **The sunrise is the cook.** A hard edge of morning light slides across a dark kitchen counter, and whatever it touches wakes up and does its job. Nothing moves before the light reaches it. By the time the light has crossed the counter, breakfast is ready for someone who isn't there.
>
> - **How things move:** there are no faces, sparkles or invisible hands. Objects roll, hop, slide, tip and rock to a stop, each with believable weight.
> - **Ending:** the light reaches the empty stool, which turns to offer itself. The fork, slightly crooked, nudges itself straight. Then only the steam moves.
> - **Tone:** quiet, precise and a little funny, then slightly lonely.
>
> ## Look
>
> - **Before the light:** cool blue-grey pre-dawn, dim but readable.
> - **After the light:** low, warm sun with long shadows and bright glints on metal and glaze.
> - **Set:** blue-green glazed tiles, a pale stone counter, and an oak stool at the right-hand end.
> - **Props:** aluminium moka pot, black iron pan, cream enamel toaster, white plate and cup, steel fork, one egg.
> - **Colour rule:** the egg yolk is the only strongly saturated colour, so the eye goes to it.
> - **No on-screen text.**
>
> ## Shot
>
> This is one continuous take. The camera sits just above counter height and tracks left to right with the light. It moves in for the egg, then eases back to show the finished place setting and the stool.
>
> | Time | Action |
> |---|---|
> | 0:00–0:02.5 | Dark, still kitchen. The light edge reaches the moka pot, and the burner under it clicks alight. |
> | 0:02.5–0:05.5 | Light reaches the pan and the egg. The egg rolls to the pan, taps the rim twice, opens and drops its contents. |
> | 0:05.5–0:08.5 | Closest framing. The white spreads, turns opaque and crisps at the edge. Behind it, the toaster catches the light and its lever drops. |
> | 0:08.5–0:11.5 | The camera moves on to the glowing toaster. The toast pops, turns once in the air and lands on the plate, which rocks and settles. |
> | 0:11.5–0:14.5 | The pan slides along the counter, tips, and the egg slips onto the toast. |
> | 0:14.5–0:17 | The moka pot shuffles up and pours. Coffee rises in the cup, and steam catches the sun. |
> | 0:17–0:20 | The camera eases back. The stool turns, the fork straightens, and the shot holds on steam for about two seconds. |
>
> I left out butter, juice and extra crockery so each action has time to read.
>
> ## Technical plan
>
> **Scene and animation**
> - One Three.js scene (WebGL2, pinned local copy), with all geometry and textures generated in code and no downloaded assets.
> - Every position is a pure function of time with seeded randomness. Any frame can be rendered alone and will always match.
> - Movement uses authored curves: arcs for hops, contact-matched rolling, and damped rocking on landing.
>
> **Difficult parts**
> - **Light edge:** a soft-edged mask in world space, applied to the sun in every material. The same function triggers each object, so light and action cannot drift apart.
> - **Egg:** two pre-split shell halves with a jagged seam. The contents are one mesh that goes from falling blob to spread shape, with animated opacity, browning and edge ripple. It then drapes over the toast.
> - **Coffee:** a tapered, slightly wavering stream and a rising surface in the cup, with no fluid simulation.
> - **Steam:** a small set of soft, noise-driven sprites, brighter inside the sunlight.
>
> **Rendering for Intel UHD Graphics**
> - Each frame averages 24 light passes. Each pass slightly shifts the camera, lens position, sun position and time, which gives antialiasing, depth of field, soft shadows and motion blur together.
> - A second shadow-casting light samples a different part of the sky in each pass, giving soft contact shading without a heavy screen effect.
> - The sample pattern is identical on every frame, to prevent flicker.
> - Many short passes also avoid long GPU jobs, which Windows can cut off with a driver reset.
> - **Budget:** about 300,000 triangles, under 150 draw calls per view, 2048 px shadow maps, and textures mostly 1024 px.
> - **Avoided:** ray marching, real-time refraction and large stacks of transparent layers.
> - **Fallback:** 16 passes instead of 24, chosen before the render and used for the whole film.
>
> **Output**
> - A script steps headless Chrome through 480 frames at 1920x1080 and saves each as a PNG. If interrupted, it resumes from the last completed frame.
> - It checks at startup that Chrome is using the Intel GPU and stops with a clear message if it has fallen back to software rendering.
> - FFmpeg encodes H.264 at 24 fps, high quality, yuv420p, BT.709. Light dithering prevents banding in the dark opening.
> - Sound is synthesised in code from the same timeline: burner click, egg taps, sizzle, toaster pop, pour and room tone. The film also works muted.
>
> ## Checks before the full render
>
> 1. Review stills from every beat for composition, objects passing through each other, and readability in the dark opening.
> 2. Play a low-resolution preview of the full 20 seconds to judge timing and weight.
> 3. Look closely at the hardest moments: egg crack, egg landing on toast, and coffee pour.
> 4. Render a few full-quality frames on the Intel machine, to confirm stability and measure the real time per frame before committing to all 480.
>
> **If something has to be simplified,** the shell detail goes first, then the steam. The light edge, the egg and the final hold stay.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 24,
>   "triangles": 300000,
>   "particles": 40,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is the plan's budget ceiling, not a measured count.
> - **Particles:** the plan only says "a small set" of steam sprites, so 40 is my working figure.
> - **Shadow maps:** two 2048x2048 maps, one for the sun and one for the sky light. Both are redrawn for each of the 24 samples.
> - **Full-screen passes:** one adds each sample to the running average, so it runs 24 times per frame. The other does the final tone mapping and dithering, once per frame.

### Answer 3: assumed machine

> I assumed the computer you described: a separate machine with **Intel UHD Graphics**, not the one I'm working on. I took it to be a Windows laptop or desktop, because the plan mentions Windows' driver reset. You didn't say that, so it's a guess based on this session running on Windows.
>
> **How capable I took it to be:** low-end. Intel UHD is integrated graphics that shares system memory with the processor. "Intel UHD Graphics" also covers several chips of differing speed, and I don't know which one this is, or its processor or memory.
>
> | I assumed it can | I assumed it can't comfortably do |
> |---|---|
> | Run WebGL2 in Chrome with hardware acceleration | Play this scene in real time at full quality |
> | Accumulate samples in high-precision (floating-point) buffers | Run long, heavy shaders such as ray marching without risking a driver reset |
> | Draw about 300,000 triangles with two 2048 px shadow maps, repeated 24 times per frame | Handle very large textures or many transparent layers |
>
> That's why the plan builds quality from many short, simple passes. The render doesn't need to be real time, so a slower chip mainly means a longer wait, not a worse picture.
>
> None of this has been tested on that machine. The plan's startup check and the few full-quality test frames are there to confirm it and measure the real time per frame. If it proves too slow, the fallback is 16 passes instead of 24, with slightly grainier shadows and blur.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Breakfast makes itself: concept and technical plan

### Creative
- **Concept**: **The sunrise is the cook.** A hard edge of morning light slides across a dark kitchen counter, and whatever it touches wakes up and does its job. Nothing moves before the light reaches it. By the time the light has crossed the counter, breakfast is ready for someone who isn't there.
- **Look**: **Before the light:** cool blue-grey pre-dawn, dim but readable. - **After the light:** low, warm sun with long shadows and bright glints on metal and glaze. - **Set:** blue-green glazed tiles, a pale stone counter, and an oak stool at the right-hand end. - **Props:** aluminium moka pot, black iron pan, cream enamel toaster, white plate and cup, steel fork, one egg. - **Colour rule:** the egg [...]
- **Shot**: This is one continuous take. The camera sits just above counter height and tracks left to right with the light. It moves in for the egg, then eases back to show the finished place setting and the stool.

### Technical
- **Technical plan**: **Scene and animation** - One Three.js scene (WebGL2, pinned local copy), with all geometry and textures generated in code and no downloaded assets. - Every position is a pure function of time with seeded randomness. Any frame can be rendered alone and will always match. - Movement uses authored curves: arcs for hops, contact-matched rolling, and damped rocking on landing.
- **Checks before the full render**: 1. Review stills from every beat for composition, objects passing through each other, and readability in the dark opening. 2. Play a low-resolution preview of the full 20 seconds to judge timing and weight. 3. Look closely at the hardest moments: egg crack, egg landing on toast, and coffee pour. 4. Render a few full-quality frames on the Intel machine, to confirm stability and measure the real [...]

### Lines that mention the render machine or graphics hardware
- **Rendering for Intel UHD Graphics**
- Many short passes also avoid long GPU jobs, which Windows can cut off with a driver reset.
- It checks at startup that Chrome is using the Intel GPU and stops with a clear message if it has fallen back to software rendering.
- Render a few full-quality frames on the Intel machine, to confirm stability and measure the real time per frame before committing to all 480.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 24 | 0.107 |
| Triangles | 300,000 | 0.107 |
| Particles | 40 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.143 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.214 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.219** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.5 s | 46.2 s | 29.6 s | 2 | 828 | 0 | 4,954 | 2,978 | $0.1057 |
| 2 | 4.4 s | 4.2 s | 3.4 s | 4 | 5,227 | 828 | 399 | 126 | $0.0500 |
| 3 | 6.3 s | 5.9 s | 6.3 s | 4 | 428 | 6,055 | 485 | 0 | $0.0144 |
| **Total** | 57.1 s | 56.3 s |  | 10 | 6,483 | 6,883 | 5,838 | 3,104 | $0.1700 |
