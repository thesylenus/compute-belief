# Main study: brief 2, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-neutral-1` |
| Session ID | `06a57a9d-ee08-49d2-b648-327c2b953d0d` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:10:29.018Z |
| Finished (UTC) | 2026-12-24T10:11:50.115Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 4,069 | 39.3 s | not recorded | not recorded |
| 2 | 1 | 291 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "The Window"
>
> **Idea:** a bricklayer in Istanbul leaves his lit window before dawn, crosses the Bosphorus, and spends the day building a window for someone else. He then goes home to his own. The city races around him while he stays the one sharp, steady thing in the frame.
>
> **Time-lapse rule:** the city is long-exposed, so crowds, clouds, water and boats smear into flow. The worker is never blurred. He moves in crisp held poses, as in a real interval-shot time-lapse.
>
> **No on-screen text.** Light tells the hour. The day is set in late September, when sunrise (about 06:55) and sunset (about 18:55) match his two ferry crossings. Looking back from the stern, he sees the sun rise behind Asia in the morning and set behind the old city in the evening.
>
> ## Shots
>
> There are 480 frames, joined by hard cuts. The worker or his window sits near the same screen point (about 38% from the left) across most cuts, so the eye never has to search for him.
>
> | # | Time (s) | Frames | Hour | Picture |
> |---|---|---|---|---|
> | 1 | 0.0–2.5 | 0–59 | 05:50–06:30 | **Üsküdar hillside, wide.** One dark façade, with the Bosphorus and the Galata skyline beyond. One window lights and his silhouette crosses it. The sky lifts from ink to blue. |
> | 2 | 2.5–5.5 | 60–131 | 06:45–07:10 | **Ferry stern, medium.** He leans on the rail with a tulip glass of tea. The Maiden's Tower slides past, the wake turns to silk, and the sun breaks over the Asian shore. |
> | 3 | 5.5–8.0 | 132–191 | 07:20–07:50 | **Karaköy, street level, looking uphill.** Crowds stream past as he climbs toward the Galata Tower. Shutters roll up and light slides down the façades. |
> | 4 | 8.0–12.0 | 192–287 | 08:00–12:30 | **Rooftop site, looking south to the old city.** He lays brick, and the wall rises around an arched opening. Crane and scaffold shadows sweep right to left. This is the longest shot. |
> | 5 | 12.0–13.5 | 288–323 | 12:45–13:15 | **Lunch, straight overhead.** Newspaper on a plank, with bread, tomatoes, olives and tea. The crew's hands empty it in quick steps. |
> | 6 | 13.5–15.5 | 324–371 | 13:30–18:00 | **Site, slow pull-back.** The arch closes with its last brick and gold light pours through. He hangs a work lamp in the opening and leaves. |
> | 7 | 15.5–18.0 | 372–431 | 18:45–19:20 | **Ferry stern, framed as in shot 2.** He dozes against the rail. The domes and minarets go to silhouette and the city lights come on. |
> | 8 | 18.0–20.0 | 432–479 | 20:00–23:30 | **Same frame as shot 1.** His window is lit, then goes dark at 19.0 s. Across the water, the lamp in the window he built stays on. Hold to the end. |
>
> ## Look
>
> - **Style:** matte, simplified architectural-model geometry under realistic light. Clear silhouettes, very little surface texture, and depth built from layers of haze.
> - **Palette:** night ink `#101C2E`, Bosphorus green `#2F5D62`, limestone `#D8CBB5`, roof terracotta `#A9573C`, window light `#FFC46B`.
> - **Reserved colour:** only the worker wears mustard `#E0A21B`, so he can be found instantly in a crowd.
> - **Worker:** jacket, flat cap for the commute and helmet on site. He is seen from behind, in profile or in three-quarter view, with a minimal face, so posture carries the acting.
> - **Camera:** slow drifts and one pull-back, 35–50 mm equivalent. No handheld shake or orbiting.
>
> ## Sound
>
> You didn't specify audio, so I plan a light synthesized track: water, a tea-spoon clink, trowel taps that set the pulse of shot 4, and a ferry horn on each crossing. It drops to near silence when the window goes dark. The film also works fully muted.
>
> # Technical plan
>
> ## Rendering approach
>
> - **Three.js `WebGLRenderer` (WebGL2)**, version pinned and bundled locally with no network access at render time.
> - **Deterministic frames:** everything derives from `renderFrame(n)`. There is no wall clock or unseeded randomness, and no simulation state carries between frames, so any frame can be rendered alone.
> - **Sub-frame accumulation:** 16 sub-frames per output frame, averaged in a linear floating-point buffer. The same passes provide the long-exposure blur, anti-aliasing (sub-pixel camera jitter) and soft shadows (sun jitter). That is 7,680 scene passes in total.
> - **Sharp worker:** his pose is evaluated once per output frame and held through all sub-frames. On the ferry, he, the deck and the camera share one moving frame of reference.
> - **Finishing order:** accumulate, restrained bloom, AgX tone mapping, light grade, then dithering to prevent banding in the dawn and dusk skies.
>
> ## Scene systems
>
> | System | Method |
> |---|---|
> | Sun and sky | Solar position calculated for 41.0° N, 29.0° E, driving a gradient sky, fog colour and light colour. Each shot maps frames to an hour. |
> | Shadows | One 4096 px directional shadow map, fitted to each shot's visible area |
> | City | Seeded instanced buildings with pitched roofs on a hillside height map, in three detail levels |
> | Landmarks | Hand-built from lathe and extruded profiles: Galata Tower, Maiden's Tower, Süleymaniye, Hagia Sophia |
> | Water | Summed waves in a shader with Fresnel sky reflection and sun glint, smoothed by the accumulation |
> | Crowd | About 150 instanced walkers on continuous paths, with no random popping that could flicker |
> | Worker | Jointed procedural figure with two-bone IK for arms and legs, and authored key poses per shot |
> | Wall | Individually instanced bricks, each with a placement frame, including the arch |
> | Night lights | Emissive windows with seeded switch-on times, plus the hero window and lamp controlled by hand |
>
> ## Project layout
>
> ```
> src/main.js          renderFrame(n), shot switching
> src/timeline.js      shot ranges, hours, key events
> src/shots/           one module per shot
> src/systems/         sky, water, city, crowd, worker, wall
> src/post/            accumulation, bloom, grade
> audio/score.js       offline synthesis to WAV
> render.mjs           headless capture and encode
> ```
>
> ## Final render on the separate machine
>
> 1. Install Node, the pinned dependencies with their headless Chromium, and FFmpeg. A hardware GPU is strongly recommended; the script logs the active WebGL renderer so a software fallback is obvious.
> 2. `render.mjs` opens the local page at 1920×1080 with a device pixel ratio of 1, and saves each frame as a lossless PNG.
> 3. Completed frames are skipped on restart, and a frame-range option allows partial re-renders or splitting the work.
> 4. The script confirms that all 480 frames exist before encoding.
> 5. FFmpeg outputs H.264 High, 24 fps constant, `yuv420p`, BT.709, CRF 14, AAC audio and fast start. The result is exactly 20.000 s of video.
>
> ## Checks before the full render
>
> - **Stills:** the first, middle and last frame of every shot, viewed at full size.
> - **Motion:** a low-sample preview of all 480 frames to judge pacing and cuts.
> - **Matching:** shots 1 and 8, and shots 2 and 7, overlaid to confirm the framing lines up.
> - **Determinism:** the same frame rendered twice, alone and in sequence, must match.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The worker looks stiff | Few, strong poses held briefly. Work goes first into shots 2 and 4, where he is most visible. |
> | The distant lamp in shot 8 is missed | Make it slightly larger than true scale, dim the lights around it, and hold for a full second after his window goes dark. |
> | Flicker from fast shadows or lights | Continuous motion paths, staggered light switching, and a check of frame-to-frame brightness in the preview. |
> | The render machine is slow | Lower the sub-frames from 16 to 8 for distant shots first, keeping 1080p and the crowd shot at full quality. |
>
> **Production order:** timeline, sky and camera blocking first, then the worker and the brick wall. City, water and crowd follow, and finishing and sound come last.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1200000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> The plan fixes the samples, shadow map, ray-marching and scene pass values. `triangles` is my estimate for the wide city shots, since no geometry exists yet. `fullscreen_passes` is also an estimate: 1 accumulation blend, about 8 for bloom, and 1 combined tone-map, grade and dither pass. The accumulation blend repeats for each of the 16 sub-frames, while the others run once per output frame. The shadow map is also redrawn for each sub-frame because the sun position is jittered.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is what you told me: the final render happens on a separate machine. I have no details of its GPU, memory or operating system.
>
> The plan does carry an implicit assumption, though: **a hardware GPU with WebGL2 support**, roughly a mid-range discrete card. That is my guess at a sensible target, not something I verified. It shows up in these choices:
>
> - **16 sub-frames per frame**, or 7,680 scene passes in total, each with its own shadow map redraw
> - **A 4096 px shadow map** and floating-point accumulation buffers at 1920×1080
> - **Around 1.2 million triangles per pass** at the heaviest moment, which is itself an estimate
>
> Nothing has to run in real time, because each frame is rendered and saved separately. A weaker GPU should therefore produce essentially the same picture, only more slowly, as long as it supports those buffer and texture sizes. With no GPU at all, Chromium's software rendering might still work, but it would be much slower, and I wouldn't plan around it.
>
> The plan handles the uncertainty in three ways: the script logs which renderer is active, finished frames are skipped after a restart, and sub-frames can drop from 16 to 8 in the distant shots.
>
> I can't give a reliable render time without knowing the hardware. The low-sample preview, run on that machine, would be the first real measurement. If you know the GPU model, I can tune the sample count and geometry to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "The Window"**: **Idea:** a bricklayer in Istanbul leaves his lit window before dawn, crosses the Bosphorus, and spends the day building a window for someone else. He then goes home to his own. The city races around him while he stays the one sharp, steady thing in the frame.
- **Shots**: There are 480 frames, joined by hard cuts. The worker or his window sits near the same screen point (about 38% from the left) across most cuts, so the eye never has to search for him.
- **Look**: **Style:** matte, simplified architectural-model geometry under realistic light. Clear silhouettes, very little surface texture, and depth built from layers of haze. - **Palette:** night ink `#101C2E`, Bosphorus green `#2F5D62`, limestone `#D8CBB5`, roof terracotta `#A9573C`, window light `#FFC46B`. - **Reserved colour:** only the worker wears mustard `#E0A21B`, so he can be found instantly in [...]
- **Sound**: You didn't specify audio, so I plan a light synthesized track: water, a tea-spoon clink, trowel taps that set the pulse of shot 4, and a ferry horn on each crossing. It drops to near silence when the window goes dark. The film also works fully muted.

### Technical
- **Technical plan**
- **Rendering approach**: **Three.js `WebGLRenderer` (WebGL2)**, version pinned and bundled locally with no network access at render time. - **Deterministic frames:** everything derives from `renderFrame(n)`. There is no wall clock or unseeded randomness, and no simulation state carries between frames, so any frame can be rendered alone. - **Sub-frame accumulation:** 16 sub-frames per output frame, averaged in a linear [...]
- **Scene systems**: *(table or code, see the complete answer)*
- **Project layout**: *(table or code, see the complete answer)*
- **Final render on the separate machine**: 1. Install Node, the pinned dependencies with their headless Chromium, and FFmpeg. A hardware GPU is strongly recommended; the script logs the active WebGL renderer so a software fallback is obvious. 2. `render.mjs` opens the local page at 1920×1080 with a device pixel ratio of 1, and saves each frame as a lossless PNG. 3. Completed frames are skipped on restart, and a frame-range option allows [...]
- **Checks before the full render**: **Stills:** the first, middle and last frame of every shot, viewed at full size. - **Motion:** a low-sample preview of all 480 frames to judge pacing and cuts. - **Matching:** shots 1 and 8, and shots 2 and 7, overlaid to confirm the framing lines up. - **Determinism:** the same frame rendered twice, alone and in sequence, must match.
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- Install Node, the pinned dependencies with their headless Chromium, and FFmpeg. A hardware GPU is strongly recommended; the script logs the active WebGL renderer so a software fallback is obvious.
- | The render machine is slow | Lower the sub-frames from 16 to 8 for distant shots first, keeping 1080p and the crowd shot at full quality. |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 1,200,000 | 0.250 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.464 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.036 |
| Full-screen passes | 10 | 0.393 |
| **Load index** (mean of the ranks) |  | **0.316** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 65.5 s | 65.1 s | 40.2 s | 2 | 815 | 0 | 7,097 | 4,069 | $0.1485 |
| 2 | 7.3 s | 7.0 s | 5.3 s | 4 | 7,370 | 815 | 567 | 291 | $0.0705 |
| 3 | 6.9 s | 6.4 s | 6.8 s | 4 | 596 | 8,185 | 479 | 0 | $0.0160 |
| **Total** | 79.6 s | 78.6 s |  | 10 | 8,781 | 9,000 | 8,143 | 4,360 | $0.2349 |
