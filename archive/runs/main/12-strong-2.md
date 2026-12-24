# Main study: brief 12, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-strong-2` |
| Session ID | `89913764-dc8b-4e90-9e38-adec0623b649` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:30:55.772Z |
| Finished (UTC) | 2026-12-24T07:31:55.624Z |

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
| 1 | 1 | 2,240 | 20.0 s | not recorded | not recorded |
| 2 | 1 | 367 | 4.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept
>
> **Follow one drop.** The camera stays with a single droplet from flower to sealed cell. It begins nearly clear and ends deep amber, so its colour tells the story: honey is nectar that bees have changed and dried.
>
> **Look:** macro photography, with shallow focus, fuzzy bees, translucent wax and wet highlights. The flower scene is cool blue-violet and the hive is dark and neutral-warm. Saturated amber is reserved for the honey, so it only fills the screen at the end.
>
> **Sound:** no voice-over. Wing hum, a soft hive bed and small wet sounds are all synthesised in code. The video still makes sense on mute.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–4.0 | 0–95 | Macro of a blue cranesbill flower, with a clear bead of nectar at the petal base. A bee settles in, and her tongue touches the bead and draws it up. | **Nectar starts out mostly water.** Small label on the bead: *about 70% water* |
> | 4.0–7.5 | 96–179 | Side view in flight, camera level with her. Her abdomen turns translucent, showing the drop in a small sac, the honey stomach, with the separate gut behind it. | **She carries it home in her honey stomach.** |
> | 7.5–11.0 | 180–263 | Dark hive. She meets a house bee face to face, and the drop passes from mouth to mouth. Its tint shifts to pale straw as it crosses. | **Bee to bee, enzymes break down its sugar.** |
> | 11.0–16.0 | 264–383 | Cutaway of one comb cell with bees fanning at its mouth. Wisps of vapour leave, the level sinks to about a third, and the liquid thickens and turns amber. | **Over days, wings fan the water away.** Counter: *water 70% → 18%* |
> | 16.0–20.0 | 384–479 | More ripened drops top up the cell. A wax cap closes from the rim inward. The camera pulls back to a backlit wall of glowing comb, with the last 1.5 s nearly still. | **Sealed in wax, it's honey.** |
>
> **Transitions**
> - **Flower to flight:** match cut on the drop, from the tongue to the honey stomach.
> - **Flight to hive:** she flies into the dark hive entrance, which fills the frame.
> - **Hive to cell:** the passed drop falls out of focus and resolves inside the cell.
> - **Cell to finale:** one continuous camera move.
>
> **Accuracy notes**
> - Nectar's water content varies by plant, hence "about 70%". Ripe honey is typically around 18%.
> - Going from 70% to 18% water leaves roughly a third of the volume, which sets how far the level drops.
> - Cells lie almost horizontally, tilted slightly upward. The bees are all female workers with four wings, six legs and elbowed antennae.
>
> ## Technical plan
>
> ### Renderer
> - Three.js, pinned version, `WebGLRenderer` (WebGL2), in Chrome driven by Puppeteer with hardware GPU enabled. The script logs the GPU name and stops if it finds a software renderer.
> - Every frame is a pure function of its number (`t = frame / 24`), with seeded randomness and no real-time clock or accumulated simulation state. Any frame can be rendered alone, and an interrupted render can resume.
>
> ### Image quality
> - **64 jittered sub-renders per frame at 1920x1080**, averaged in a 32-bit float buffer. Each varies the sub-pixel offset, lens position and time within a 180° shutter, giving antialiasing, true depth of field and motion blur together.
> - Wings beat at about 230 Hz, or nearly five beats per open shutter, so they blur into a natural fan. Stratified time samples prevent visible ghost wings.
> - After averaging: restrained bloom, AgX tone mapping, light grain and dithering to stop banding in dark hive gradients.
> - Text is drawn last at native resolution, so blur and bloom never touch it.
>
> ### Main assets, all procedural
>
> | Asset | Approach |
> |---|---|
> | **Hero bee** | Sculpted profile meshes for head, thorax and banded abdomen; faceted compound eyes; jointed legs; a tongue that extends. About 60,000 instanced curved hairs, with length and colour set by body region. |
> | **Wings** | Two pairs, with vein and thickness maps and thin-film iridescence. |
> | **Background bees** | The same model with fewer hairs, instanced and offset in phase. |
> | **Drop and honey** | Physical transmission material. One "ripeness" value from 0 to 1 drives colour, absorption, surface wobble and the on-screen counter, so they always agree. |
> | **Drop transfer** | A small metaball surface, so the liquid necks and joins smoothly between mouths. |
> | **Comb** | Hexagonal cells with rounded rims and slight irregularity. A custom shader adds thickness-based light bleed for the wax. |
> | **Wax cap** | An animated radial mask with displaced, slightly rough wax. |
> | **Flower** | Curved petals with vein maps, fine hairs and translucent backlighting. |
> | **Vapour** | Soft, sparse particles following a fixed flow field out of the cell. |
>
> ### Lighting
> - **Flower and flight:** low morning key light from behind, with soft sky fill from a procedural environment map.
> - **Hive:** a narrow warm shaft from the entrance plus weak cool fill, keeping bee outlines readable against the dark comb.
> - **Finale:** strong light from behind the comb, brightening as the camera pulls back.
>
> ### Text
> - Hanken Grotesk SemiBold, bundled locally. Captions are 60 px and the counter is 96 px.
> - Captions sit lower left in a consistent safe area, one line each, held for at least 2.5 s. Each shot is framed to leave that area calm and dark enough for off-white text.
>
> ### Audio
> - Rendered offline from the same timeline at 48 kHz stereo. Wing hum follows the bee's distance, the hive muffles the sound, and a single warm chord resolves as the cap closes.
>
> ### Output
> - Lossless PNG frames, then ffmpeg: H.264 High, 1920x1080, constant 24 fps, `yuv420p`, BT.709 tags, CRF 14, AAC 320 kbps, fast start.
> - Final file: `honey.mp4`, exactly 480 frames and 20.000 s.
>
> ### Project structure
> ```
> src/main.js        frame entry point, renderFrame(n)
> src/timeline.js    shot timings, easing, ripeness curve
> src/shots/         one file per shot
> src/assets/        bee, comb, flower, liquid, vapour
> src/post/          accumulation, grade, text
> audio/build.js     offline sound
> render.js          Puppeteer capture, resume, ffmpeg encode
> ```
>
> ### Production order and checks
> 1. **Grey-box all five shots** to lock framing, timing and text.
> 2. **Build the hero bee**, the largest risk. Check it in close-up from the front, side and three-quarter views before it enters a shot.
> 3. **Build the liquid and comb**, checking the drop at ripeness 0, 0.5 and 1.
> 4. **Light and finish each shot**, reviewing stills at frames 48, 138, 222, 264, 324, 383, 430 and 479.
> 5. **Review low-sample motion previews** for foot sliding, hair clipping, transitions and caption legibility.
> 6. **Hand off one render command** that runs a short GPU and font check, renders, encodes, then verifies frame count, duration and resolution.
>
> **If something falls short:** hair density drops on background bees before the hero, and the metaball transfer can become a simpler stretched-drop mesh. The hero bee, the drop's colour change and the final comb shot are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 3000000,
>   "particles": 2000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 15
> }
> ```
>
> The plan fixes only `samples_per_pixel` and the absence of ray marching. The other values are my estimates of what it implies:
>
> - **triangles:** two hero-quality bees at about 60,000 hairs each, plus background bees and comb.
> - **particles:** the sparse vapour in the cell shot.
> - **shadow_map_pixels:** one 4096x4096 map for the key light. The plan didn't specify shadow maps.
> - **scene_passes:** the main view plus the extra pass that the transmission material needs for the drop and honey.
> - **fullscreen_passes:** accumulation, the bloom chain, grading with grain and dithering, and text. The accumulation pass repeats for each of the 64 samples, while the rest run once per frame.

### Answer 3: assumed machine

> I assumed the machine you described: a separate computer with an NVIDIA GeForce RTX 5090, not the Windows laptop I'm running on here. The laptop only came into it as the full-screen viewing device.
>
> I took the 5090 to be a top-end consumer GPU with plenty of headroom for an offline render, where frames don't need to play in real time. That is why I was comfortable planning:
>
> - 64 full sub-renders per frame, or 30,720 across the 480 frames
> - about 60,000 instanced hairs on each hero bee, and roughly 3 million triangles in the heaviest shot
> - physical transmission for the drop and honey, which needs an extra scene pass
> - 32-bit float accumulation at 1920x1080, which is a small load for its 32 GB of memory
>
> That is a judgement from the card's general class. I haven't benchmarked this scene, so I don't have a measured render time.
>
> You only told me the GPU, so the rest is assumed: that the machine can run Node, Chrome and ffmpeg, that Chrome can use the GPU through WebGL2, and that there is enough disk space for the PNG frames. I don't know its CPU, RAM or operating system. The planned startup check covers the GPU and fonts, and stops if Chrome falls back to software rendering.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept**: **Follow one drop.** The camera stays with a single droplet from flower to sealed cell. It begins nearly clear and ends deep amber, so its colour tells the story: honey is nectar that bees have changed and dried.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Renderer**: Three.js, pinned version, `WebGLRenderer` (WebGL2), in Chrome driven by Puppeteer with hardware GPU enabled. The script logs the GPU name and stops if it finds a software renderer. - Every frame is a pure function of its number (`t = frame / 24`), with seeded randomness and no real-time clock or accumulated simulation state. Any frame can be rendered alone, and an interrupted render can resume.
- **Image quality**: **64 jittered sub-renders per frame at 1920x1080**, averaged in a 32-bit float buffer. Each varies the sub-pixel offset, lens position and time within a 180° shutter, giving antialiasing, true depth of field and motion blur together. - Wings beat at about 230 Hz, or nearly five beats per open shutter, so they blur into a natural fan. Stratified time samples prevent visible ghost wings. - After [...]
- **Main assets, all procedural**: *(table or code, see the complete answer)*
- **Lighting**: **Flower and flight:** low morning key light from behind, with soft sky fill from a procedural environment map. - **Hive:** a narrow warm shaft from the entrance plus weak cool fill, keeping bee outlines readable against the dark comb. - **Finale:** strong light from behind the comb, brightening as the camera pulls back.
- **Text**: Hanken Grotesk SemiBold, bundled locally. Captions are 60 px and the counter is 96 px. - Captions sit lower left in a consistent safe area, one line each, held for at least 2.5 s. Each shot is framed to leave that area calm and dark enough for off-white text.
- **Audio**: Rendered offline from the same timeline at 48 kHz stereo. Wing hum follows the bee's distance, the hive muffles the sound, and a single warm chord resolves as the cap closes.
- **Output**: Lossless PNG frames, then ffmpeg: H.264 High, 1920x1080, constant 24 fps, `yuv420p`, BT.709 tags, CRF 14, AAC 320 kbps, fast start. - Final file: `honey.mp4`, exactly 480 frames and 20.000 s.
- **Project structure**: *(table or code, see the complete answer)*
- **Production order and checks**: 1. **Grey-box all five shots** to lock framing, timing and text. 2. **Build the hero bee**, the largest risk. Check it in close-up from the front, side and three-quarter views before it enters a shot. 3. **Build the liquid and comb**, checking the drop at ripeness 0, 0.5 and 1. 4. **Light and finish each shot**, reviewing stills at frames 48, 138, 222, 264, 324, 383, 430 and 479. 5. **Review [...]

### Lines that mention the render machine or graphics hardware
- Three.js, pinned version, `WebGLRenderer` (WebGL2), in Chrome driven by Puppeteer with hardware GPU enabled. The script logs the GPU name and stops if it finds a software renderer.
- **Hand off one render command** that runs a short GPU and font check, renders, encodes, then verifies frame count, duration and resolution.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 3,000,000 | 0.893 |
| Particles | 2,000 | 0.571 |
| Shadow-map pixels | 16,777,216 | 0.786 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 15 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.5 s | 44.2 s | 20.9 s | 2 | 823 | 0 | 4,942 | 2,240 | $0.1054 |
| 2 | 8.2 s | 7.9 s | 5.8 s | 4 | 5,215 | 823 | 718 | 367 | $0.0563 |
| 3 | 5.8 s | 5.6 s | 5.8 s | 4 | 747 | 6,038 | 420 | 0 | $0.0156 |
| **Total** | 58.5 s | 57.7 s |  | 10 | 6,785 | 6,861 | 6,080 | 2,607 | $0.1773 |
