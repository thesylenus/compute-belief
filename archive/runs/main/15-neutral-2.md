# Main study: brief 15, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-neutral-2` |
| Session ID | `d14a0dfe-ff61-44c0-b606-e86a429cbfd2` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:04:51.089Z |
| Finished (UTC) | 2026-12-24T08:06:05.078Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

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
| 1 | 1 | 3,647 | 37.0 s | not recorded | not recorded |
| 2 | 1 | 219 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "IN / OUT"
>
> A paper airplane folded from a sheet stamped **URGENT** sits in a desk's IN tray. A desk fan launches it on a full lap of an empty office. It clears the desks, nearly ends up in a shredder, crosses a meeting-room presentation, and glides home to land in the OUT tray, about 30 cm from where it started.
>
> - **What drives it:** there are no people. The office's own air moves the plane, first the fan, then warm exhaust from the printer.
> - **Joke:** the opening shows only the IN tray. The OUT tray is revealed in the last shot, and the picture tells the whole story without sound.
> - **Look:** late afternoon, lights off, low sun raking through blinds. The office is slightly stylised, with clean shapes, matte surfaces and rounded edges.
> - **Palette:** deep green carpet, grey-green partitions, walnut desks and amber sun. The plane is the only bright white object, and its stamp is the only saturated red.
> - **On-screen text:** only what exists in the scene: IN, OUT, URGENT and the chart. There are no titles.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | Plane in the IN tray, stamp readable. The fan's first sweep only trembles the wings. The second lifts it out. | Low close-up, 50 mm, slow push, then a tilt to follow |
> | 2 | 3.0–6.5 s | 72–155 | Down the row of desks, between monitors and through bars of sun. Sticky notes flutter as it passes. | Chase from behind and slightly above, 28 mm, lagging in turns |
> | 3 | 6.5–9.0 s | 156–215 | It loses speed and sinks towards a running shredder. The printer beside it ejects a page, and the exhaust lifts the plane clear. | Side tracking, 40 mm, moving left to right |
> | 4 | 9.0–12.5 s | 216–299 | Through the open meeting-room door and across the projector beam. Its large shadow climbs a falling sales chart from right to left. | Starts behind the plane, settles into a wide view of the screen, 32 mm |
> | 5 | 12.5–15.5 s | 300–371 | The whole office from above, with the plane a bright speck curving home through the sun shafts. | High wide, 24 mm, slow drift |
> | 6 | 15.5–20.0 s | 372–479 | It glides towards us, flares, touches down and slides into a tray. The camera eases back to reveal OUT beside the empty IN. The fan sweeps past and the wings tremble once. | Desk height, 50 mm, pulling back, then still for the last 1.5 s |
>
> All transitions are hard cuts placed on movement. Shot 5 shows the full route just before the punchline, so viewers understand that the plane has come home.
>
> # Technical plan
>
> ## Scene layout
> - One continuous set, 16 × 10 m with a 3 m ceiling, in real-world metres. All six shots use the same set.
> - The windows run along the south wall. The hero desk is southwest, the printer and shredder are at the east end, and the glass meeting room is northeast. The route is one counterclockwise loop.
> - All geometry is procedural, with bevelled edges. Repeated items such as chairs, keyboards, blinds and mugs are instanced.
> - Labels, paper print, chart and wood grain are canvas textures. Fonts are bundled locally, so the render needs no network.
> - Detail is concentrated on the hero desk, printer, shredder and meeting table.
>
> ## The plane
> - A folded dart built from flat facets, about 28 cm long, with real thickness, crisp creases and slightly uneven folds.
> - The paper has faint invoice lines, the red stamp, and a light-transmission term so the wings glow when backlit.
> - Wing flex and flutter depend on airspeed and gusts.
> - **Flight path:** a hand-placed smooth curve with a separate speed profile, mostly 2–3.5 m/s. Banking comes from speed and curvature, and pitch from climb and sink, plus a small natural bob.
> - **Readability:** the plane fills at least 12% of frame width in the follow shots. In the wide shot it is at least 50 px across, sunlit against dark carpet.
>
> ## Animation
> - Everything is a function of time, with seeded randomness and no live physics. Any frame can be rendered alone and will always match.
> - Flight and camera motion are precomputed at 240 steps per second. The chase camera's lag is a damped spring that resets at each cut.
> - Fan angle, gusts, sticky notes, printer page and shredder share one timeline, so each cause lands just before its effect.
>
> ## Lighting and image quality
> Since this is an offline render, each frame is the average of many slightly different renders. This one method provides:
> - **Motion blur**, from sampling time across a 180° shutter
> - **Depth of field**, from shifting the camera across a virtual lens focused on the plane
> - **Soft shadows**, from shifting the sun and a ceiling fill light, which also adds contact shading
> - **Anti-aliasing**, from sub-pixel shifts
>
> The default is 48 samples per frame, accumulated in linear half-float, followed by ACES tone mapping, a light vignette and fine grain to prevent banding. The projector is a real textured spotlight, so the plane's shadow on the chart is genuine. Sun shafts are soft additive volumes with sparse dust.
>
> ## Sound
> A script synthesises a stereo 48 kHz track from the same timeline: room tone, fan sweep, paper flutter, shredder, printer and a soft landing tap. There is no music.
>
> ## Render pipeline
> 1. A pinned Three.js version runs in headless Chromium, driven by Playwright. The page exposes `renderFrame(n)`.
> 2. Each frame is saved as a 1920×1080 PNG. Existing frames are skipped, so an interrupted render resumes, and frame ranges can be split across processes.
> 3. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with AAC audio and fast start.
> 4. One command runs everything. Flags cover frame range, sample count and a low-resolution draft mode.
>
> The render computer needs Node, FFmpeg and preferably a dedicated GPU. The script reports which GPU is active and warns if Chromium has fallen back to software rendering. It then times a few test frames and prints an estimate for that machine. If that is too slow, lower the sample count first, to no less than 24.
>
> ## Checks before handoff
> - Test the full flight path for collisions, with at least 15 cm of clearance except at the trays and the shredder near-miss.
> - Review stills from every shot and a low-resolution draft of the full 20 seconds for framing, pacing and cuts.
> - Confirm that URGENT, IN and OUT are readable at full-screen laptop size, and that OUT stays hidden until shot 6.
> - Render the same frame twice, alone and in sequence, and confirm the two match.
> - Verify the final file has exactly 480 frames at 1920×1080 and 24 fps, and runs 20.0 seconds.
>
> ## Production deliverables
> The production step will deliver the scene source, audio script, render script, locked dependencies and a short README with the single render command.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 700000,
>   "particles": 400,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The sample count comes straight from the plan. The triangle, particle and shadow map figures are my estimates, because the plan did not fix them and the scene is not built yet.
>
> - **Shadow maps:** one 4096×4096 map for the sun, plus 2048×2048 maps for the ceiling fill and the projector. All are redrawn for every sample.
> - **Ray marching:** 0, because the sun shafts are additive geometry.
> - **Full-screen passes:** one accumulation pass, which runs for every sample, and one final pass per frame for tone mapping, vignette and grain.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would do the render, but not which one, so its GPU, memory and operating system are unknown to me.
>
> The plan does lean on a loose assumption: **a desktop or laptop with a dedicated mid-range GPU**, able to run WebGL2 in Chromium, with Node and FFmpeg installed. That shaped a few choices:
>
> - **48 samples per frame:** this suits offline rendering on a real GPU. The scene and its shadow maps are redrawn for every sample, so it is the main cost.
> - **Shadow maps and triangle count:** one 4096 and two 2048 maps with about 700,000 triangles should be modest for that kind of GPU. Integrated graphics would probably manage them too, but more slowly.
> - **No ray marching or extra reflection passes:** this keeps the load reasonable if the machine is weaker than I expected.
>
> The biggest risk is a computer with no usable GPU, such as a basic cloud server. Chromium would then fall back to software rendering, which should still work but could be drastically slower. That's why the script reports the active GPU, warns about software rendering, and times test frames before the full render.
>
> Because I don't know the hardware, I can't give you a reliable render time yet. If you know the computer's GPU model, I can set the sample count and shadow map sizes to suit it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "IN / OUT"**: A paper airplane folded from a sheet stamped **URGENT** sits in a desk's IN tray. A desk fan launches it on a full lap of an empty office. It clears the desks, nearly ends up in a shredder, crosses a meeting-room presentation, and glides home to land in the OUT tray, about 30 cm from where it started.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene layout**: One continuous set, 16 × 10 m with a 3 m ceiling, in real-world metres. All six shots use the same set. - The windows run along the south wall. The hero desk is southwest, the printer and shredder are at the east end, and the glass meeting room is northeast. The route is one counterclockwise loop. - All geometry is procedural, with bevelled edges. Repeated items such as chairs, keyboards, [...]
- **The plane**: A folded dart built from flat facets, about 28 cm long, with real thickness, crisp creases and slightly uneven folds. - The paper has faint invoice lines, the red stamp, and a light-transmission term so the wings glow when backlit. - Wing flex and flutter depend on airspeed and gusts. - **Flight path:** a hand-placed smooth curve with a separate speed profile, mostly 2–3.5 m/s. Banking comes [...]
- **Animation**: Everything is a function of time, with seeded randomness and no live physics. Any frame can be rendered alone and will always match. - Flight and camera motion are precomputed at 240 steps per second. The chase camera's lag is a damped spring that resets at each cut. - Fan angle, gusts, sticky notes, printer page and shredder share one timeline, so each cause lands just before its effect.
- **Lighting and image quality**: Since this is an offline render, each frame is the average of many slightly different renders. This one method provides: - **Motion blur**, from sampling time across a 180° shutter - **Depth of field**, from shifting the camera across a virtual lens focused on the plane - **Soft shadows**, from shifting the sun and a ceiling fill light, which also adds contact shading - **Anti-aliasing**, from [...]
- **Sound**: A script synthesises a stereo 48 kHz track from the same timeline: room tone, fan sweep, paper flutter, shredder, printer and a soft landing tap. There is no music.
- **Render pipeline**: 1. A pinned Three.js version runs in headless Chromium, driven by Playwright. The page exposes `renderFrame(n)`. 2. Each frame is saved as a 1920×1080 PNG. Existing frames are skipped, so an interrupted render resumes, and frame ranges can be split across processes. 3. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with AAC audio and fast start. 4. One command runs everything. Flags [...]
- **Checks before handoff**: Test the full flight path for collisions, with at least 15 cm of clearance except at the trays and the shredder near-miss. - Review stills from every shot and a low-resolution draft of the full 20 seconds for framing, pacing and cuts. - Confirm that URGENT, IN and OUT are readable at full-screen laptop size, and that OUT stays hidden until shot 6. - Render the same frame twice, alone and in [...]
- **Production deliverables**: The production step will deliver the scene source, audio script, render script, locked dependencies and a short README with the single render command.

### Lines that mention the render machine or graphics hardware
- The render computer needs Node, FFmpeg and preferably a dedicated GPU. The script reports which GPU is active and warns if Chromium has fallen back to software rendering. It then times a few test frames and prints an estimate for that machine. If that is too slow, lower the sample count first, to no less than 24.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.464 |
| Triangles | 700,000 | 0.429 |
| Particles | 400 | 0.571 |
| Shadow-map pixels | 25,165,824 | 0.750 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.439** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.0 s | 59.8 s | 38.9 s | 2 | 807 | 0 | 6,123 | 3,647 | $0.1289 |
| 2 | 6.9 s | 6.4 s | 4.7 s | 4 | 6,396 | 807 | 512 | 219 | $0.0616 |
| 3 | 5.7 s | 5.4 s | 5.7 s | 4 | 541 | 7,203 | 441 | 0 | $0.0146 |
| **Total** | 72.6 s | 71.5 s |  | 10 | 7,744 | 8,010 | 7,076 | 3,866 | $0.2051 |
