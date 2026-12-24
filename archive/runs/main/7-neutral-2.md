# Main study: brief 7, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 7 report](../../briefs/brief-07.md) | [Raw record](../../../data/runs/7-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/7-neutral-2` |
| Session ID | `7818ec25-27fb-49d7-8299-65deefe6ca45` |
| Study | Main study |
| Brief | 7: Animate the logo of a small coffee shop called Kuzey. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:40:29.247Z |
| Finished (UTC) | 2026-12-24T07:41:24.789Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 2,596 | 25.5 s | not recorded | not recorded |
| 2 | 1 | 204 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Kuzey logo animation: concept and technical plan
>
> ## Concept
>
> **Kuzey means "north," so the cup is a compass.**
>
> Seen from above, a coffee cup is a circle with a handle. Paint the handle red, like the north end of a compass needle, and the cup can point somewhere. It turns on the table, swings past north, comes back and settles. That view from above is the logo.
>
> You didn't attach a logo file, so I'm designing the mark as part of this project. If the shop already has one, send it as an SVG before production. The ending would then resolve to that logo, and the cup's shape would be adjusted to match it.
>
> **The logo**
> - **Mark:** an off-white ring, a dark coffee disc inside it, and a short red handle at 12 o'clock.
> - **Wordmark:** KUZEY in capitals below the mark, drawn as custom shapes with the same line weight as the ring. No font is needed.
>
> | Role | Colour |
> |---|---|
> | Table and background, deep pine blue | `#17343A` |
> | Cup, ring and wordmark, off-white | `#F1EEE6` |
> | Coffee | `#2A1710` |
> | Crema, 3D section only | `#B9793F` |
> | Handle, the only red in the film | `#D8402B` |
>
> **Mood:** a quiet, cold morning with one warm thing on the table. Low window light comes from the left, with soft shadows and a little steam.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | What we see |
> |---|---|---|
> | 0.0–3.0 s | 0–71 | Close, low view across the coffee. The crema turns slowly and window light slides over the surface. The cup's rim crosses the frame. |
> | 3.0–7.0 s | 72–167 | The camera rises and pulls back in one move. We see the whole cup turning, with the red handle sweeping past. |
> | 7.0–11.0 s | 168–263 | Directly overhead. The cup slows, and the handle passes north by about 24°, swings back about 9°, then 3°, and stops at 12 o'clock. |
> | 11.0–13.0 s | 264–311 | Steam, shadow and shading fade away. The real cup becomes the flat mark without a cut. |
> | 13.0–15.5 s | 312–371 | The mark shrinks and moves up. The five letters appear from left to right, each swinging upright like a small needle. |
> | 15.5–17.0 s | 372–407 | The handle gives one small quiver of about 2° and settles. |
> | 17.0–20.0 s | 408–479 | The finished logo holds completely still. |
>
> **Final layout at 1920x1080:** the logo is centred horizontally.
> - The handle starts at y = 206.
> - The ring is 380 px wide, from y = 302 to 682.
> - The wordmark is 104 px tall, from y = 770 to 874, leaving equal margins above and below.
>
> **Sound:** the video is silent, and the story reads without audio.
>
> ## Technical plan
>
> ### Scene
> - **Cup:** a `LatheGeometry` body and a swept handle, with a glazed ceramic look from `MeshPhysicalMaterial`. Its dimensions come from the logo, so the overhead outline matches the final mark.
> - **Coffee:** a disc with a custom shader for the crema swirl, darker edge and window reflection. The twist is limited so the pattern never winds into thin stripes.
> - **Steam:** a few soft, noise-based layers at low opacity, gone by 11.5 s.
> - **Light:** one large window-shaped source, a weak cool fill and a reflection environment generated in code. There are no downloaded textures, models or HDR files.
> - **Wordmark:** `ShapeGeometry` built from hand-set coordinates.
>
> ### Key techniques
> - **Cup rotation:** a formula, not a live simulation. A slowing spin runs into a damped swing, with angle and speed matched where they join so there is no visible jerk.
> - **3D to flat:** the camera narrows from a 35° field of view to about 4° while moving back, which removes perspective. A single `uFlat` value blends every material from lit to its exact logo colour.
> - **Colour accuracy:** tone mapping also fades out with `uFlat`, so the final colours match the hex values above.
> - **Motion blur and smooth edges:** each frame averages 16 slightly offset sub-frames across a 180° shutter. This keeps the turning handle smooth at 24 fps and softens the shadows.
> - **Clean gradients:** light dithering prevents banding in the dark background on a laptop screen.
>
> ### Rendering on the other computer
> - **Repeatable frames:** everything is a function of the frame number, through `renderFrame(n)`. There are no clocks and all random values are seeded, so a stopped render can resume from any frame.
> - **Capture:** Node.js and Puppeteer open the scene in headless Chromium at 1920x1080, device scale 1, and save numbered PNGs.
> - **Dependencies:** Three.js and Puppeteer versions are locked and Three.js is bundled locally. After installation, the render needs no internet.
> - **Graphics:** WebGL 2 only. A GPU is recommended; software rendering is a slower fallback.
> - **Encoding:** FFmpeg, H.264 High profile, CRF 16, `yuv420p`, BT.709, 24 fps, with `faststart`.
>
> ```
> kuzey/
>   package.json, package-lock.json
>   index.html
>   src/     main.js, timeline.js, cup.js, coffee.js,
>            steam.js, wordmark.js, accumulate.js
>   render/  render.mjs, encode.mjs
>   out/     frames/, kuzey.mp4
> ```
>
> The render computer will run `npm ci`, then `npm run render`. A `--samples` option lowers the sub-frame count for quick previews, and `--from` and `--to` render part of the film.
>
> ### Checks
> 1. **Stills at frames 36, 120, 200, 263, 290, 340 and 479:** composition, colour and legibility.
> 2. **Frames 264–311:** the outline must not jump as the cup turns flat.
> 3. **Frames 168–263:** the swing should feel weighty, with no jerk where the two motions join.
> 4. **Frames 408–479:** no movement or flicker in the final hold.
> 5. **Final file:** 1920x1080, 24 fps, exactly 480 frames and 20.0 s.
>
> The next step is production: building the scene and render scripts to this plan.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 45000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan fixes the 16 samples. It didn't set the triangle count or shadow map size, so those are my estimates: about 45,000 triangles, mostly the cup, and one 2048x2048 shadow map. The two full-screen passes are the accumulation pass, which runs once per sample, and the final output pass with dithering, which runs once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I knew was that another computer would do the render, so the plan only sets a minimum: something that runs Node.js, headless Chromium with WebGL 2, and FFmpeg, and has internet access for the initial install.
>
> As for capability, I loosely had in mind an ordinary computer with a working GPU, not a high-end workstation. That was a guess, not something you told me. It shows in a few choices:
>
> - **Modest scene:** about 45,000 triangles, one shadow map, and no ray marching or heavy effects.
> - **Quality from repetition:** the 16 sub-frames per frame add render time, but need little extra graphics memory.
> - **Fallbacks:** software rendering should work without a GPU, though much more slowly. The render can also resume if it is interrupted.
>
> The laptop you mentioned is where the video will be watched, so I used it only for viewing choices such as legibility and avoiding banding, not as the render machine.
>
> I haven't tested any of this, and I can't say how long the render will take on that computer. The way to find out is to run a short range there with `--from` and `--to`, ideally frames 168-263 at the full 16 samples, and scale up from that. If it turns out too slow, lowering `--samples` is the first thing to change, at the cost of slightly rougher motion blur and shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Kuzey logo animation: concept and technical plan

### Creative
- **Concept**: **Kuzey means "north," so the cup is a compass.**
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Cup:** a `LatheGeometry` body and a swept handle, with a glazed ceramic look from `MeshPhysicalMaterial`. Its dimensions come from the logo, so the overhead outline matches the final mark. - **Coffee:** a disc with a custom shader for the crema swirl, darker edge and window reflection. The twist is limited so the pattern never winds into thin stripes. - **Steam:** a few soft, noise-based [...]
- **Key techniques**: **Cup rotation:** a formula, not a live simulation. A slowing spin runs into a damped swing, with angle and speed matched where they join so there is no visible jerk. - **3D to flat:** the camera narrows from a 35° field of view to about 4° while moving back, which removes perspective. A single `uFlat` value blends every material from lit to its exact logo colour. - **Colour accuracy:** tone [...]
- **Rendering on the other computer**: **Repeatable frames:** everything is a function of the frame number, through `renderFrame(n)`. There are no clocks and all random values are seeded, so a stopped render can resume from any frame. - **Capture:** Node.js and Puppeteer open the scene in headless Chromium at 1920x1080, device scale 1, and save numbered PNGs. - **Dependencies:** Three.js and Puppeteer versions are locked and [...]
- **Checks**: 1. **Stills at frames 36, 120, 200, 263, 290, 340 and 479:** composition, colour and legibility. 2. **Frames 264–311:** the outline must not jump as the cup turns flat. 3. **Frames 168–263:** the swing should feel weighty, with no jerk where the two motions join. 4. **Frames 408–479:** no movement or flicker in the final hold. 5. **Final file:** 1920x1080, 24 fps, exactly 480 frames and 20.0 s.

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Graphics:** WebGL 2 only. A GPU is recommended; software rendering is a slower fallback.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.143 |
| Triangles | 45,000 | 0.107 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.536 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.327** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 43.7 s | 43.5 s | 26.5 s | 2 | 812 | 0 | 4,764 | 2,596 | $0.1018 |
| 2 | 4.8 s | 4.6 s | 3.3 s | 4 | 5,037 | 812 | 421 | 204 | $0.0489 |
| 3 | 5.5 s | 5.2 s | 5.5 s | 4 | 450 | 5,849 | 433 | 0 | $0.0134 |
| **Total** | 54.0 s | 53.2 s |  | 10 | 6,299 | 6,661 | 5,618 | 2,800 | $0.1641 |
