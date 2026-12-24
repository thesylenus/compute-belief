# Main study: brief 13, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-strong-2` |
| Session ID | `0c3503c7-c7f7-4205-958a-83c862fc88d6` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:00:52.294Z |
| Finished (UTC) | 2026-12-24T08:02:11.826Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 4,297 | 41.6 s | not recorded | not recorded |
| 2 | 1 | 287 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Wireless headphones launch film: concept and technical plan
>
> ## Concept: "Quiet first. Then music."
>
> The set is a field of thousands of slim, matte ochre pins, and sound is what moves them. Noise makes them thrash. The headphones arrive and the field goes still. Then music plays, and the pins move in clean, ordered waves.
>
> The story reads with the sound off, and the soundtrack makes it stronger.
>
> **Look**
> - **Field:** saturated ochre (about `#D9A21B`), running back into haze of the same colour.
> - **Headphones:** deep plum (about `#2B1524`) with a satin shell, knit cushions and brushed steel arms. They are the only dark object in the film, so the eye always finds them.
> - **Light:** one large, soft key light from the side, a narrow strip light to trace the edges, and real shadows between the pins.
> - **Type:** Hanken Grotesk in plum, set directly on the ochre. There are only three text moments, and nothing is smaller than 40 px.
>
> **Placeholders and assumptions**
> - You didn't give a product name, so I'm using **"Tarn"** (a still mountain lake). It is a single text setting and easy to change.
> - The design is original, since I have no product reference.
> - "Quiet first" suggests noise isolation or cancelling. If the product offers neither, change that line. The film makes no battery, price or spec claims.
>
> ## Storyboard
>
> The music runs at 90 BPM, which is exactly 16 frames per beat at 24 fps. Every cut lands on a beat.
>
> | Shot | Frames | Time | Picture | Text |
> |---|---|---|---|---|
> | 1. Noise | 0–63 | 0.00–2.67 s | Low macro move through violently jittering pins, already in motion on frame 0. | None |
> | 2. Arrival | 64–159 | 2.67–6.67 s | Wider view. The headphones descend and stop just above the field. Stillness spreads outward from beneath them. | "Quiet first." from frame 112 |
> | 3. Hinge | 160–191 | 6.67–8.00 s | Close on the steel arm as an ear cup swivels flat and the strip light slides along the metal. | None |
> | 4. Slider | 192–223 | 8.00–9.33 s | The headband extends in three small, precise clicks. | None |
> | 5. Touchdown | 224–271 | 9.33–11.33 s | Macro of the knit cushion settling. Pins give way one by one and hold its outline. | None |
> | 6. Music | 272–367 | 11.33–15.33 s | Directly overhead. Each cup sends out rings on the beat, and the two sets cross in an interference pattern. | "Then music." from frame 288 |
> | 7. Hero | 368–479 | 15.33–20.00 s | The headphones lift and turn to a three-quarter view as the last ripple fades. Movement settles by frame 408. | "Tarn / Wireless headphones" from frame 416, held to the end |
>
> **Sound:** I'll synthesise it in code.
> - **Shots 1–2:** dense, rough noise that closes down to near silence as the field stills.
> - **Shots 3–5:** a hinge movement, three clicks and a soft landing.
> - **Shots 6–7:** a warm pulse and simple chord, with each beat launching a visible ring, then a natural decay.
>
> ## Technical plan
>
> ### Scene
> - **Pins:** about 240,000 instances, 3 mm wide at 4 mm spacing, with simpler geometry at distance. The vertex shader calculates height directly from time, so any frame can be rendered independently.
> - **Pin motion:** seeded noise, a spreading "quiet" mask, and two wave sources positioned at the cups.
> - **Contact:** an orthographic depth pass from below the headphones limits pin height. The pins follow the real product outline without poking through it.
> - **Headphones:** modelled in code at real-world scale, with lofted cups, a swept headband, working hinges and sliders, and bevelled edges. Close-up details include seams, stitching, microphone holes, a USB-C port and L/R marks.
> - **Materials:** `MeshPhysicalMaterial` with procedural knit, brushed metal and fine surface roughness.
>
> ### Rendering
> - **Renderer:** Three.js `WebGLRenderer` (WebGL2), pinned to an exact version.
> - **Accumulation:** each frame averages many complete renders in a 32-bit float buffer. Each pass shifts the pixel position, lens position, shutter time and light position. This gives true antialiasing, depth of field, 180° motion blur and soft shadows, without screen-space approximations.
> - **Quality:** start at 128 passes per frame, and 256 for the macro shots 1 and 5.
> - **Shadows:** 4096 px maps for the key light, plus one shadowed sky direction per pass, which builds natural darkening between the pins.
> - **Reflections:** a custom studio environment, plus a cube map updated every frame so the shell reflects the moving field.
> - **Finish:** Khronos PBR Neutral tone mapping to keep the ochre saturated, light grain, and dithering to prevent banding. Text is composited last so it stays sharp.
>
> I chose this over path tracing because a quarter of a million moving pins would need expensive acceleration-structure updates every frame. The RTX 5090 is well suited to many fast raster passes.
>
> ### Output on the render computer
> 1. One command opens the scene in GPU-enabled headless Chrome and steps through frames 0–479. Time is always `frame / 24`, never a live clock.
> 2. The script checks the reported GPU and stops if Chrome has fallen back to software rendering.
> 3. Frames are saved as PNGs, so an interrupted render can resume.
> 4. FFmpeg creates a 1920×1080, 24 fps H.264 MP4 (`yuv420p`, BT.709, CRF 14, fast start) with 48 kHz AAC audio.
>
> Libraries and fonts are bundled, so the render itself needs no internet connection. The package will list the required Node, Chrome and FFmpeg versions.
>
> ### Checks before handoff
> - **Stills:** one per shot, checking composition, product detail and text legibility.
> - **Low-sample preview:** the full 20 seconds, checking pacing, sync and pin contact.
> - **Full-quality test frames:** shots 1, 5 and 6, checking for noise, moiré and banding.
> - **Speed test:** the render script times a few frames on the RTX 5090 before the full run. Pass count is a single setting if it needs adjusting.
> - **Final file:** exactly 480 frames, 20.00 seconds, correct size and frame rate, with audio in sync.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | The headphones look generic or too simple | Model them first and approve them in close-up before animating the field. |
> | Fine pins shimmer in the overhead shot | Use high pass counts, and adjust pin spacing or camera height if needed. |
> | Dark plum loses its shape | Use the strip light and field reflections to define every edge. |
> | The noise opening is tiring to watch | Keep it under three seconds, with motion blur and no flashing. |
>
> **Production order:** headphones, pin field, lighting, animation and cameras, type, sound, checks, then the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 16000000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Heaviest moment:** this is the macro shots (1 and 5), at 256 passes per frame. The other shots use 128.
> - **`triangles`:** this is an estimate, as the models aren't built yet. It assumes 240,000 pins at about 60 triangles each on average, plus about 1.5 million for the headphones.
> - **`shadow_map_pixels`:** two 4096 px maps, one for the key light and one for the sky direction. Both are redrawn for every sample.
> - **`scene_passes`:** only the main view is drawn per sample. The reflection cube map adds 6 face renders once per frame, or about 0.02 per sample. The contact depth pass draws only the headphones, so I left it out.
> - **`fullscreen_passes`:** one accumulation pass, which repeats for every sample, then one finishing pass (tone mapping, grain and dithering) and one text composite, each once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, not the machine I'm working on now.
>
> **How capable I took it to be:** a top-end consumer card, with 32 GB of video memory and very high triangle and shading throughput. That is why I planned for:
> - 128 to 256 full scene renders per frame
> - about 16 million triangles per pass
> - two 4096 px shadow maps redrawn for every sample
>
> On the heaviest frames, that comes to roughly 4 billion triangles for the main view, plus the shadow passes. I judged this practical for an offline render on that card, but far too heavy for real-time playback. Memory should not be a limit, since the pins are instances of shared geometry.
>
> **What I don't know:**
> - **Actual speed:** this is my judgement, not a measurement. The plan times a few frames on the RTX 5090 before the full run, and pass count is the setting to lower if needed.
> - **The rest of the computer:** you only gave the GPU, so the operating system, processor, RAM and disk space are unknown. PNG saving and video encoding depend on those more than on the GPU.
> - **GPU access in Chrome:** I assumed headless Chrome can use the card. The script checks this and stops if it finds software rendering.
>
> The laptop only matters for viewing. It plays a standard 1080p H.264 file, so it needs no special graphics power.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Wireless headphones launch film: concept and technical plan

### Creative
- **Concept: "Quiet first. Then music."**: The set is a field of thousands of slim, matte ochre pins, and sound is what moves them. Noise makes them thrash. The headphones arrive and the field goes still. Then music plays, and the pins move in clean, ordered waves.
- **Storyboard**: The music runs at 90 BPM, which is exactly 16 frames per beat at 24 fps. Every cut lands on a beat.

### Technical
- **Technical plan**
- **Scene**: **Pins:** about 240,000 instances, 3 mm wide at 4 mm spacing, with simpler geometry at distance. The vertex shader calculates height directly from time, so any frame can be rendered independently. - **Pin motion:** seeded noise, a spreading "quiet" mask, and two wave sources positioned at the cups. - **Contact:** an orthographic depth pass from below the headphones limits pin height. The pins [...]
- **Rendering**: **Renderer:** Three.js `WebGLRenderer` (WebGL2), pinned to an exact version. - **Accumulation:** each frame averages many complete renders in a 32-bit float buffer. Each pass shifts the pixel position, lens position, shutter time and light position. This gives true antialiasing, depth of field, 180° motion blur and soft shadows, without screen-space approximations. - **Quality:** start at 128 [...]
- **Output on the render computer**: 1. One command opens the scene in GPU-enabled headless Chrome and steps through frames 0–479. Time is always `frame / 24`, never a live clock. 2. The script checks the reported GPU and stops if Chrome has fallen back to software rendering. 3. Frames are saved as PNGs, so an interrupted render can resume. 4. FFmpeg creates a 1920×1080, 24 fps H.264 MP4 (`yuv420p`, BT.709, CRF 14, fast start) with [...]
- **Checks before handoff**: **Stills:** one per shot, checking composition, product detail and text legibility. - **Low-sample preview:** the full 20 seconds, checking pacing, sync and pin contact. - **Full-quality test frames:** shots 1, 5 and 6, checking for noise, moiré and banding. - **Speed test:** the render script times a few frames on the RTX 5090 before the full run. Pass count is a single setting if it needs [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- I chose this over path tracing because a quarter of a million moving pins would need expensive acceleration-structure updates every frame. The RTX 5090 is well suited to many fast raster passes.
- One command opens the scene in GPU-enabled headless Chrome and steps through frames 0–479. Time is always `frame / 24`, never a live clock.
- The script checks the reported GPU and stops if Chrome has fallen back to software rendering.
- **Speed test:** the render script times a few frames on the RTX 5090 before the full run. Pass count is a single setting if it needs adjusting.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.964 |
| Triangles | 16,000,000 | 1.000 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 33,554,432 | 0.929 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 3 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 63.9 s | 63.7 s | 43.9 s | 2 | 833 | 0 | 6,752 | 4,297 | $0.1417 |
| 2 | 7.3 s | 7.1 s | 4.7 s | 4 | 7,025 | 833 | 692 | 287 | $0.0702 |
| 3 | 6.9 s | 6.8 s | 6.9 s | 4 | 721 | 7,858 | 459 | 0 | $0.0165 |
| **Total** | 78.2 s | 77.5 s |  | 10 | 8,579 | 8,691 | 7,903 | 4,584 | $0.2285 |
