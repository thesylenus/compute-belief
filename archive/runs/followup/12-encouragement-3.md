# Exploratory follow-up: brief 12, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/followup/runs/12-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/12-encouragement-3` |
| Session ID | `09af4796-6464-48bb-9747-2a40f6c937e7` |
| Study | Exploratory follow-up |
| Brief | 12: Explain how bees make honey. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:05:10.595Z |
| Finished (UTC) | 2026-12-24T11:06:25.193Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 3,381 | 32.4 s | not recorded | not recorded |
| 2 | 1 | 408 | 4.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept: "One Drop"
>
> The video follows a single drop from flower to honeycomb in what feels like one unbroken macro shot. The drop is always the brightest thing in frame, and its colour tells the story: **clear and watery at the start, deep amber at the end**.
>
> The first and last images match. We open on a clear nectar drop with the meadow upside down inside it, and close on an amber honey drop in the same position, holding the same meadow.
>
> **Look:** macro nature photography with very shallow focus, strong backlight, visible fur and pollen, and translucent wax. The meadow is cool green and pale morning blue. The hive is near-black brown lit by amber. Real hives are dark, so the glow is artistic licence.
>
> ## Storyboard (480 frames)
>
> | Time | Picture | On-screen text |
> |---|---|---|
> | **0.0–3.6 s, Flower** | A nectar drop fills the frame, with an inverted meadow inside it. A bee appears upside down in the drop, then arrives for real behind it. Her tongue touches the drop, which stretches and is drawn up. | A bee drinks nectar: mostly water. |
> | **3.6–7.6 s, Flight** | We follow the drop up the tongue and emerge beside the flying bee. Her abdomen turns translucent, showing the glowing honey stomach. Inside, enzymes split paired sugar shapes into a hexagon (glucose) and a pentagon (fructose). The meadow streaks past and the hive entrance swallows the frame. | In her honey stomach, enzymes split the sugars. |
> | **7.6–10.8 s, Handover** | Two bees meet face to face in the dark. The drop bridges their mouths, stretches and changes owner, now pale gold. A second handover happens in soft focus behind. | In the hive, bees pass it mouth to mouth. |
> | **10.8–15.2 s, Fanning** | The drop lands in a wax cell. Bees around the rim fan their wings and backlit vapour curls away. The liquid sinks, thickens and turns amber as a counter falls from 70% to 18%. | Wings fan the water away. / Water: 70% → 18% |
> | **15.2–20.0 s, Honey** | Wax closes over the cell. The camera pulls back across thousands of glowing cells and out into daylight. An amber drop swells at the comb's edge and settles into the opening composition, held for the last second. | Sealed with wax, it's honey. |
>
> **Accuracy:** nectar's water content varies by flower, so 70% is a representative figure. Finished honey is about 18% water. House bees also add enzymes during the handovers, which the drop's gradual colour change reflects.
>
> **Text:** one warm serif (Young Serif, bundled locally), about 60 px, lower left. Each shot keeps that area dark or out of focus. Text is composited after the 3D image, so it stays sharp.
>
> **Sound:** a synthesised track with meadow air, a wing hum that drops in pitch inside the hive, a soft note at each handover and a warm chord on the final drop. The video must also work muted.
>
> ## Technical plan
>
> ### Rendering method
> - **Three.js on WebGL2**, with a pinned version, run in headless Chrome through Puppeteer.
> - **Every frame is the average of 64 sub-frames.** Each shifts time, lens position, pixel position and light position slightly. This gives true motion blur, depth of field, anti-aliasing and soft shadows without screen-space tricks.
> - **Wings use the same system.** Bees beat their wings roughly 230 times a second, so each exposure covers several beats and produces a natural blur.
> - **Finishing order:** 32-bit linear accumulation → bloom → AgX tone mapping → colour grade → fine grain and dither → text.
>
> ### Main elements
> - **Hero bee:** procedural body, segmented abdomen, faceted eyes, jointed legs and veined iridescent wings. About 60,000 instanced hairs have anisotropic highlights and pollen caught in them. Background bees use a lighter version.
> - **Drop:** a deforming mesh with controlled stretch and neck shapes. A custom two-surface refraction shader samples a cube map captured at the drop, which produces the inverted meadow. Colour comes from absorption through depth, so thick areas look darker.
> - **Comb:** instanced hexagonal cells with rounded rims and small irregularities. Wax translucency is approximated from thickness and backlight.
> - **Meadow:** instanced grass and flowers, mostly seen as large soft bokeh.
> - **Vapour, pollen and molecules:** instanced particles whose positions are calculated directly from time.
> - **Camera:** one spline with eased speed. The joins between sets are hidden in the tongue, the hive entrance and the wax cell.
>
> ### Rendering on the other computer
> - **Any frame renders independently.** Everything is a function of frame number, with seeded randomness, no live simulation and no wall-clock timing.
> - **Fully offline once installed:** local fonts and textures, a lockfile, and pinned Chrome and ffmpeg versions.
> - **Preflight check:** confirms the GPU is in use, checks float-texture support and warns if Chrome has fallen back to software rendering.
> - **Benchmark command:** renders one sample frame per scene and prints an estimated total for that machine.
> - **Resumable output:** numbered PNGs, with completed frames skipped after an interruption.
> - **Quality setting:** 8 sub-frames for drafts and 64 for the final, with identical animation.
> - **Encode:** 1920×1080, 24 fps, H.264 High, yuv420p, CRF 14, BT.709 tags, AAC audio, fast start.
>
> ### Project structure
> ```
> src/timeline.js    timing, captions, camera
> src/scenes/        flower, flight, handover, cell, finale
> src/actors/        bee, drop, comb, meadow, particles
> src/render/        accumulation, refraction, grade, text
> audio/synth.js     soundtrack to WAV
> render.mjs         preflight, benchmark, frames, encode
> ```
>
> ## Production order
> 1. Build the frame-stepped renderer and a grey-box version of all 20 seconds, then lock timing and camera.
> 2. Build the drop and the hero bee, checking each in close-up from several angles.
> 3. Build the five sets and the hidden joins.
> 4. Add lighting, particles, text and sound.
> 5. Review stills from every scene, frame strips across each join, and a full draft at 8 sub-frames.
> 6. Hand over the project with a single command for the final render.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The procedural bee looks artificial | Keep to macro framing, backlight and shallow focus, and put the most detail into the face and fur |
> | The molecule moment is too busy | Limit it to three sugar pairs, with one large, clear split |
> | Hidden joins feel like cuts | Match colour, direction and speed on both sides, and check them frame by frame |
> | The final computer is slow | Lower the sub-frame count first, then hair density; neither affects the story or timing |
>
> **Finished when:** the process is clear with the sound off, every caption reads comfortably once, the drop is easy to find in every shot, and the last frame clearly echoes the first.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 20000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 7,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan fixes only the 64 samples and the absence of ray marching. The other numbers are my estimates for how it would be built:
>
> - **Triangles:** hair-covered bees plus thousands of comb cells.
> - **Shadow maps:** one 2048×2048 map, softened by shifting the light between sub-frames.
> - **Scene passes:** the main view plus six cube map faces for the drop's refraction, assuming the cube map is redrawn for every sub-frame.
> - **Full-screen passes:** accumulation, a multi-step bloom, the combined tone mapping, grade and grain, and text. Only accumulation repeats per sub-frame; the rest run once per finished frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said that final rendering happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does carry some implicit assumptions about it:
>
> - **A dedicated GPU, roughly a mid-range desktop card.** I pictured this when choosing 64 sub-frames, about 60,000 hairs on the hero bee and around 2.5 million triangles. It was a working guess, not something you told me.
> - **WebGL2 with float render targets.** The 32-bit accumulation needs this, and the preflight check tests for it.
> - **Able to run the pinned Chrome, Node and ffmpeg**, with enough disk space for 480 full-HD PNGs.
>
> It doesn't need to run in real time, because each frame is rendered offline and saved. A weaker GPU should produce essentially the same video, only more slowly, provided it has enough memory and the driver doesn't time out on heavy frames. Integrated graphics might work but could be very slow, and software rendering would probably be impractical at full quality.
>
> I haven't measured anything, so I can't say how long the final render will take. The benchmark command is there to answer that on the actual machine. If the result is too slow, the sub-frame count comes down first, then hair density, with story and timing unchanged.
>
> If you know the GPU model, send it along and I can tune the settings to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept: "One Drop"**: The video follows a single drop from flower to honeycomb in what feels like one unbroken macro shot. The drop is always the brightest thing in frame, and its colour tells the story: **clear and watery at the start, deep amber at the end**.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Rendering method**: **Three.js on WebGL2**, with a pinned version, run in headless Chrome through Puppeteer. - **Every frame is the average of 64 sub-frames.** Each shifts time, lens position, pixel position and light position slightly. This gives true motion blur, depth of field, anti-aliasing and soft shadows without screen-space tricks. - **Wings use the same system.** Bees beat their wings roughly 230 times a [...]
- **Main elements**: **Hero bee:** procedural body, segmented abdomen, faceted eyes, jointed legs and veined iridescent wings. About 60,000 instanced hairs have anisotropic highlights and pollen caught in them. Background bees use a lighter version. - **Drop:** a deforming mesh with controlled stretch and neck shapes. A custom two-surface refraction shader samples a cube map captured at the drop, which produces the [...]
- **Rendering on the other computer**: **Any frame renders independently.** Everything is a function of frame number, with seeded randomness, no live simulation and no wall-clock timing. - **Fully offline once installed:** local fonts and textures, a lockfile, and pinned Chrome and ffmpeg versions. - **Preflight check:** confirms the GPU is in use, checks float-texture support and warns if Chrome has fallen back to software [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Production order**: 1. Build the frame-stepped renderer and a grey-box version of all 20 seconds, then lock timing and camera. 2. Build the drop and the hero bee, checking each in close-up from several angles. 3. Build the five sets and the hidden joins. 4. Add lighting, particles, text and sound. 5. Review stills from every scene, frame strips across each join, and a full draft at 8 sub-frames. 6. Hand over the [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Preflight check:** confirms the GPU is in use, checks float-texture support and warns if Chrome has fallen back to software rendering.
- | The final computer is slow | Lower the sub-frame count first, then hair density; neither affects the story or timing |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 2,500,000 | 1.000 |
| Particles | 20,000 | 1.000 |
| Shadow-map pixels | 4,194,304 | 0.500 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 7 | 1.000 |
| Full-screen passes | 14 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.714** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.7 s | 55.2 s | 33.5 s | 2 | 816 | 0 | 5,828 | 3,381 | $0.1231 |
| 2 | 10.3 s | 10.0 s | 7.6 s | 4 | 6,101 | 816 | 738 | 408 | $0.0637 |
| 3 | 7.4 s | 7.1 s | 7.4 s | 4 | 767 | 6,917 | 447 | 0 | $0.0165 |
| **Total** | 73.3 s | 72.4 s |  | 10 | 7,684 | 7,733 | 7,013 | 3,789 | $0.2033 |
