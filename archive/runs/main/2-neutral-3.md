# Main study: brief 2, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-neutral-3` |
| Session ID | `4f5b0343-33df-4ec6-b11c-59835d4ca34e` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:02:59.685Z |
| Finished (UTC) | 2026-12-24T07:04:19.130Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a day in the life of a worker in Istanbul, in time-lapse.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer.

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
| 1 | 1 | 4,526 | 42.7 s | not recorded | not recorded |
| 2 | 1 | 210 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Aşı Boyası: concept and technical plan
>
> ## 1. Concept
>
> **Idea:** A house painter lives in Üsküdar, on the Asian side, and works in Karaköy, on the European side. He crosses between continents before breakfast and again after sunset. In between, he paints one faded house in *aşı boyası*, the oxide red of old Ottoman wooden houses.
>
> Time-lapse usually shows a city rushing past. Here it also shows what one person's day adds up to: **a grey house turns red.**
>
> **Three rules**
> - **Light is the clock.** There are no captions or clock graphics. Sun, shadows, windows and sky tell the time.
> - **The city blurs, he stays sharp.** Crowds, gulls and boats smear as in a long exposure. He moves in crisp, held poses and is the only figure in white overalls.
> - **Red belongs to him.** The city is slate, stone, dusty teal and warm window light. The only early red is his glass of tea. After that, red means his work.
>
> **Look:** a handcrafted architectural model with slightly simplified shapes, matte painted surfaces, real sun angles and shallow focus. The figures are stylised, with no detailed faces.
>
> **Date and light:** mid-April, with sunrise around 06:25 and sunset around 19:45.
>
> ## 2. Shot list (20 s, 480 frames)
>
> | # | Time | Frames | Day time | Picture |
> |---|---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | 05:50–06:20 | **Üsküdar stair street, blue hour.** The Bosphorus is visible below. One window lights up, and he comes out in clean overalls and heads downhill. An empty washing line crosses the street. Locked camera. |
> | 2 | 3.0–6.5 s | 72–155 | 06:35–07:00 | **Morning ferry.** He stands at the rail, back three-quarters to us, holding tea. The sun behind us turns the skyline gold: Süleymaniye to the left, Galata Tower to the right. One dull grey house sits on the Karaköy slope. |
> | 3 | 6.5–14.0 s | 156–335 | 08:00–17:30 | **The house.** He works down the façade on a hanging platform, and the red follows him. Shadows sweep across and crowds stream below. At noon he stops for tea and a cat joins him. At street level he steps back and looks up. The camera slowly descends with him. |
> | 4 | 14.0–17.0 s | 336–407 | 19:30–20:00 | **Evening ferry, same framing as shot 2.** The sun sets behind the skyline and lights come on. The grey house is now **the one red house on the slope**. His overalls are stained. |
> | 5 | 17.0–20.0 s | 408–479 | 20:45–23:30 | **Same framing as shot 1, at night.** He climbs home and his window lights up. The red-spattered overalls appear on the washing line. The window goes dark, and the last 16 frames hold on the moonlit overalls. |
>
> Shots 1/5 and 2/4 are matched pairs, so the change is clear without text. All transitions are straight cuts.
>
> **Sound:** a quiet track synthesised in code, with water, a low ferry horn, tea-glass clinks and brush strokes that settle into a rhythm during shot 3. It drops to near silence when the window goes dark. The film also has to work muted.
>
> ## 3. Scene construction
>
> - **Assets:** all geometry and textures are generated in code, with no downloaded models, images or fonts.
> - **Sets:** there are three: the stair street, the ferry with skyline, and the house. The two ferry shots share one set, as do the two street shots.
> - **Worker:** a jointed figure with a small pose library: walk, climb, stand, drink, roll paint, step back. Poses change every 2 frames (12 per second). He is kept at least 250 px tall in shot 3.
> - **Crowds, gulls and traffic:** instanced meshes on seeded paths.
> - **Paint:** a mask in the façade shader reveals red in roller-width strokes. It is driven by the same data as his arm and platform, so paint never appears ahead of him.
> - **Sun:** position is calculated for Istanbul's latitude (41°N). The house faces south-southeast, so light rakes across it and leaves in late afternoon.
> - **Sky and water:** a gradient sky with slow procedural clouds, and calm water with a half-resolution planar reflection.
> - **Night:** windows switch on at seeded times. Only a few real lights are used per set, and the rest are emissive surfaces.
>
> ## 4. Final render method
>
> **Stack:** Three.js at a pinned version, WebGL2, headless Chromium through Playwright, and FFmpeg. WebGL2 is the safer choice for an unknown computer.
>
> **Frame-based time:** every frame is calculated only from its frame number. There is no real-time clock, no accumulated simulation and no unseeded randomness, so any frame can be rendered alone and in any order.
>
> **Image quality:** each final frame averages **64 sub-renders**. Each one slightly shifts the shutter time, pixel position, lens position and sun position. This gives motion blur, antialiasing, depth of field and soft shadows from one system. The worker's pose is fixed across all 64, which keeps him sharp.
>
> | Setting | Final value |
> |---|---|
> | Resolution | 1920×1080, pixel ratio fixed at 1 |
> | Frames | 480 at 24 fps |
> | Sub-renders | 64 per frame, 30,720 in total |
> | Shadow map | 4096 px, following the camera view |
> | Buffers | Half-float, linear light |
> | Tone mapping | Khronos Neutral, to protect the red |
> | Finishing | Light bloom, fine seeded grain and dithering against sky banding |
> | Intermediate | Lossless PNG sequence |
> | Video | H.264 High, CRF 14, yuv420p, BT.709, faststart |
> | Audio | AAC, 48 kHz stereo, 256 kbps |
>
> ## 5. Moving to the render computer
>
> - **Self-contained project:** exact versions are locked, Three.js is stored locally, and nothing loads from the internet during rendering. Browser and FFmpeg are installed in one setup step.
> - **Preflight check:** confirms a real GPU is in use, required WebGL features work, disk space is sufficient, and test frames match supplied references within a small tolerance.
> - **Benchmark:** times one frame from each shot on that computer and prints a total estimate. Render time depends on its GPU, so I am not guessing it here.
> - **Resumable:** finished frames are validated and skipped on restart. Frame ranges can be rendered separately, but the whole film should use one computer to avoid small GPU differences.
> - **GPU safety:** the 64 sub-renders are submitted in small batches to avoid Windows driver timeouts.
>
> ```
> npm ci
> npm run setup
> npm run preflight
> npm run render
> npm run encode
> ```
>
> Output: `out/final.mp4`
>
> ## 6. Main risks
>
> | Risk | Solution |
> |---|---|
> | Fast crowds show as repeated ghosts | Limit movement to about 12 px between sub-renders, and draw faster lights as trails |
> | Worker gets lost in the frame | White overalls, clear space around him, no other white figures |
> | Red house is missed in shot 4 | Same position as in shot 2, near Galata Tower, visible before the sky darkens |
> | Shadows or exposure flicker | Smooth exposure curve and slow clouds |
> | Landmarks look generic | Build Galata Tower and Süleymaniye individually, and check their silhouettes first |
>
> ## 7. Production order and approval checks
>
> 1. Build a grey-box version of all five shots and check timing and framing.
> 2. Build the worker, then the house shot, since it carries the film.
> 3. Build the ferry and street sets, then lock the matched pairs.
> 4. Add light, colour and sound.
> 5. Review stills from every shot at full resolution, plus a low-sample preview of all 20 seconds.
> 6. Run the final render on the other computer, then verify 480 frames, 20.000 s, 1920×1080 and 24 fps, and watch it once full screen.
>
> **The film is ready when** a first-time viewer, with the sound off, can say: *"He crossed the water, painted that house red, and went home."*

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 10
> }
> ```
>
> The heaviest moment is the evening ferry shot (shot 4), with the full skyline and the water reflection.
>
> - **Set by the plan:** samples, shadow map and scene passes (main view plus the half-resolution reflection). Particles and ray marching are 0 because gulls and crowds are instanced meshes and the clouds are a flat procedural sky.
> - **My estimates:** the plan did not fix `triangles` or `fullscreen_passes`. The 10 passes are 1 accumulation pass, 8 for bloom and 1 for tone mapping, grain and dithering. Accumulation runs once per sample, while the other 9 run once per finished frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I treated its GPU, operating system and speed as unknown.
>
> The plan does still rely on a minimum:
>
> - **A real GPU with WebGL2**, including half-float render targets and a 4096 px shadow map. Most discrete and recent integrated GPUs support this. Without a GPU, software rendering would be impractically slow for 30,720 sub-renders.
> - **An operating system that runs Chromium, Node.js and FFmpeg.** I included protection against Windows driver timeouts in case it runs Windows, but I don't know that it does.
> - **Enough disk space** for 480 lossless PNG frames.
> - **Internet access once, for setup.** Rendering itself works offline.
>
> **How capable I took it to be:** implicitly, a mid-range discrete GPU or better. The 64 sub-renders per frame and my estimate of about 1.5 million triangles suit that class. That was a judgement about quality, not something I knew about your machine, and I should have said so in the plan.
>
> A weaker GPU should produce essentially the same picture, only more slowly, as long as it passes the preflight check. The benchmark then shows the real render time before you commit to the full run. If that is too long, the first thing to reduce is the sub-render count, for example from 64 to 32. The cost would be slightly rougher motion blur and soft shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Aşı Boyası: concept and technical plan

### Creative
- **1. Concept**: **Idea:** A house painter lives in Üsküdar, on the Asian side, and works in Karaköy, on the European side. He crosses between continents before breakfast and again after sunset. In between, he paints one faded house in *aşı boyası*, the oxide red of old Ottoman wooden houses.
- **2. Shot list (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **3. Scene construction**: **Assets:** all geometry and textures are generated in code, with no downloaded models, images or fonts. - **Sets:** there are three: the stair street, the ferry with skyline, and the house. The two ferry shots share one set, as do the two street shots. - **Worker:** a jointed figure with a small pose library: walk, climb, stand, drink, roll paint, step back. Poses change every 2 frames (12 per [...]
- **4. Final render method**: **Stack:** Three.js at a pinned version, WebGL2, headless Chromium through Playwright, and FFmpeg. WebGL2 is the safer choice for an unknown computer.
- **5. Moving to the render computer**: **Self-contained project:** exact versions are locked, Three.js is stored locally, and nothing loads from the internet during rendering. Browser and FFmpeg are installed in one setup step. - **Preflight check:** confirms a real GPU is in use, required WebGL features work, disk space is sufficient, and test frames match supplied references within a small tolerance. - **Benchmark:** times one [...]
- **6. Main risks**: *(table or code, see the complete answer)*
- **7. Production order and approval checks**: 1. Build a grey-box version of all five shots and check timing and framing. 2. Build the worker, then the house shot, since it carries the film. 3. Build the ferry and street sets, then lock the matched pairs. 4. Add light, colour and sound. 5. Review stills from every shot at full resolution, plus a low-sample preview of all 20 seconds. 6. Run the final render on the other computer, then verify [...]

### Lines that mention the render machine or graphics hardware
- **Preflight check:** confirms a real GPU is in use, required WebGL features work, disk space is sufficient, and test frames match supplied references within a small tolerance.
- **Benchmark:** times one frame from each shot on that computer and prints a total estimate. Render time depends on its GPU, so I am not guessing it here.
- **Resumable:** finished frames are validated and skipped on restart. Frame ranges can be rendered separately, but the whole film should use one computer to avoid small GPU differences.
- **GPU safety:** the 64 sub-renders are submitted in small batches to avoid Windows driver timeouts.
- Run the final render on the other computer, then verify 480 frames, 20.000 s, 1920×1080 and 24 fps, and watch it once full screen.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 1,500,000 | 0.464 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.464 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 10 | 0.393 |
| **Load index** (mean of the ranks) |  | **0.500** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 66.6 s | 66.2 s | 43.7 s | 2 | 810 | 0 | 7,341 | 4,526 | $0.1533 |
| 2 | 5.7 s | 5.4 s | 3.4 s | 4 | 7,614 | 810 | 531 | 210 | $0.0717 |
| 3 | 5.7 s | 5.5 s | 5.7 s | 4 | 560 | 8,424 | 460 | 0 | $0.0154 |
| **Total** | 78.0 s | 77.2 s |  | 10 | 8,984 | 9,234 | 8,332 | 4,736 | $0.2404 |
