# Main study: brief 2, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-neutral-2` |
| Session ID | `77637c4c-e4ca-4204-a0db-f0d4812814a5` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:06:12.807Z |
| Finished (UTC) | 2026-12-24T10:07:27.705Z |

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
| 1 | 1 | 3,959 | 38.3 s | not recorded | not recorded |
| 2 | 1 | 224 | 1.8 s | not recorded | not recorded |
| 3 | 1 | 62 | 0.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # A Day in Istanbul: concept and technical plan
>
> ## Concept
>
> **One yellow hard hat, one day, one floor of a building.**
>
> A construction worker lives on the Asian side, in Üsküdar, and works on a site in Karaköy, on the European side. The city races around him in time-lapse: crowds smear, shadows sweep and ferries streak. He stays sharp because he moves on a slower clock than everyone else. His hat is the only saturated yellow in the film, so the eye always finds him.
>
> The day is a mirror: **home, ferry, site, lunch, site, ferry, home**. Each return uses the same camera position as the first visit, so what changes is the light, his posture and the building, which is one floor higher.
>
> There is no on-screen text or clock. The sun tells the time.
>
> ## Shot list (20 s, 480 frames)
>
> | # | Time | Frames | Story time | What we see |
> |---|---|---|---|---|
> | 1. Home | 0.0–2.5 s | 0–59 | 05:50–06:30 | An apartment block on a dark hillside, with the Bosphorus beyond. One window lights up. The stairwell lights run down floor by floor, the door opens, and he steps out with the yellow hat. |
> | 2. Ferry | 2.5–5.0 s | 60–119 | 06:55–07:20 | He sits at the rail with a tulip glass of tea and a simit. Passengers blur past. First sun turns the old city's domes and minarets pink. |
> | 3. Site, morning | 5.0–9.0 s | 120–215 | 08:00–12:30 | A locked wide shot from above. The crane swings, the rebar grid spreads across the deck, and shadows shorten and rotate. He ties steel among a blurred crew. |
> | 4. Lunch | 9.0–11.0 s | 216–263 | 12:30–13:15 | Top-down on a cable spool used as a table: newspaper, bread, tomatoes, cheese and tea. Arms dart in, food disappears, glasses refill, and shadows creep round. |
> | 5. Site, afternoon | 11.0–14.0 s | 264–335 | 13:15–18:00 | Same camera as shot 3. Concrete floods across the grid, he levels it, and the light turns amber. The new floor is done. |
> | 6. Ferry home | 14.0–17.0 s | 336–407 | 18:40–19:15 | Same seat, shoulders lower, fresh tea. The sun drops behind the skyline, gulls streak past, and city lights come on. |
> | 7. Home | 17.0–20.0 s | 408–479 | 21:00–23:00 | Same camera as shot 1. The stairwell lights climb, his window glows, and he sets the hat on the sill. At 19.0 s his light goes out. Across the water, the crane's red beacon keeps blinking. Hold. |
>
> **Cuts:** hard cuts, matched on the hat's screen position where possible. Cameras are locked or drift very slowly, as in real time-lapse.
>
> ## Look
>
> - **Style:** a finely made architectural model with matte materials, bevelled edges and realistic light. The worker is a simplified figure, seen mostly from behind or in three-quarter view, so posture carries the emotion.
> - **Palette:** slate blue, warm stone, terracotta roofs and tea red. Yellow is reserved for the hat, and lit windows stay a paler amber.
> - **Real geography:** the home and ferry shots look west across the water. Dawn therefore lights the old city from behind the camera, and sunset silhouettes it. The site shot looks northeast towards the Bosphorus Bridge.
> - **Real sun:** late September at 41°N, with sunrise near 07:00, sunset near 19:00 and a midday height of about 49°.
> - **Landmarks:** Galata Tower, Hagia Sophia, Süleymaniye, the Maiden's Tower and the bridge, each modelled for a recognisable silhouette.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with a pinned version stored locally. All geometry, textures and shaders are generated in code, with no downloaded models or images.
> - There are four sets: home hillside, ferry deck, site and lunch table. The first two share one skyline.
> - The hillside buildings are instanced. Each window has a seeded on/off time in the shader, so the city wakes and sleeps unevenly.
> - Domes and minarets are lathe geometry. Water uses a planar reflection with softened ripples, giving the silky long-exposure look.
> - Sky colour, fog, ambient light and exposure all follow the sun's height. Clouds are procedural noise driven by story time.
>
> **Two clocks**
> - `cityTime` drives the sun, clouds, crowds, boats, crane and windows.
> - `workerTime` drives his poses, each held for 4–6 frames with short transitions.
> - Both are pure functions of the frame number. Randomness is seeded and nothing accumulates between frames, so any frame can be rendered alone and in any order.
>
> **Image quality**
> - Each final frame averages 16 sub-renders in a half-float buffer. The city clock advances between them while his pose stays fixed, which gives a blurred city and a sharp man.
> - The same passes jitter the pixel position, sun position and lens, producing anti-aliasing, soft shadows and shallow focus.
> - Crowd speed is capped so sub-renders overlap instead of showing as separate ghosts. Car and boat lights are drawn as trail geometry.
> - Tone mapping happens after averaging, followed by fine dithering to prevent banding in the dawn and dusk skies.
>
> **Sound**
> - A synthesised stereo track, generated by script as a WAV: water and city hum, a ferry horn, gulls, a spoon in a tea glass, and hammering that builds into a rhythm. It falls to near silence when the light goes out. The film also works muted.
>
> ## Final render on the other computer
>
> 1. **Preflight:** check the graphics renderer, half-float support, Node, the browser and ffmpeg. Stop with a clear message if anything is missing.
> 2. **Frames:** a Node script opens the scene in headless Chromium at exactly 1920x1080, device scale 1. It requests frames by number and saves them as PNG.
> 3. **Resume:** finished frames are skipped, and a frame range can be passed in, so an interrupted render continues where it stopped.
> 4. **Encode:** ffmpeg joins the frames and audio.
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -i audio.wav -frames:v 480 \
>   -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
>   -c:v libx264 -preset slow -crf 14 \
>   -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
>   -c:a aac -b:a 256k -t 20 -movflags +faststart istanbul_day.mp4
> ```
>
> **Files to produce next:** `index.html`, `src/` (timeline, sun and sky, city, four sets, worker, accumulation pass), `audio.mjs`, `render.mjs`, a locked `package.json` and a short README with the render command.
>
> ## Checks before the full render
>
> - **Stills:** one from the middle of each shot, reviewed at full size. The worker must be findable within half a second.
> - **Mirror pairs:** shots 1/7, 2/6 and 3/5 side by side, to confirm matching framing and clearly different light.
> - **Motion:** a low-sample preview of all 480 frames to check pacing, flicker and cuts.
> - **Repeatability:** the same frame rendered twice, alone and in sequence, must match.
> - **Final file:** 1920x1080, 24 fps, 480 frames, 20.0 s.
>
> **If the other computer is weak:** reduce the sub-renders from 16 to 8 first, then the reflection resolution. Shots, timing and output size stay the same.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1200000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the ferry shots, where the full city skyline is drawn along with its water reflection. The plan did not fix the triangle count or the shadow map size, so those two are my estimates: about 1.2 million triangles and one 4096x4096 shadow map. The two full-screen passes are the accumulation pass, which runs once per sample, and the combined tone mapping and dithering pass, which runs once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that another computer would render it, so I had no model, GPU, memory or operating system to work from, and I should have stated that in the plan.
>
> The plan does carry some implicit expectations:
>
> - **Required:** a browser with WebGL2 and half-float render targets, plus Node, headless Chromium and ffmpeg. The preflight step checks for these.
> - **Capability I had loosely in mind:** an ordinary modern computer with a working hardware GPU, roughly a mid-range desktop or laptop card. The 16 sub-renders, 4096x4096 shadow map and roughly 1.2 million triangles were chosen with that in mind, not measured on any hardware.
> - **Speed:** it doesn't need to run in real time. Frames are rendered one by one and can be resumed, so a slower GPU should give the same film, just later. That holds as long as it has enough graphics memory.
>
> The main risk is a machine with no usable GPU, such as a basic cloud server. Chromium would then fall back to software rendering, which could be very slow at these settings. The preflight reports the graphics renderer, so this would show up before the full render starts. The plan's fallback is to drop from 16 to 8 sub-renders first, then lower the reflection resolution.
>
> I haven't given a render time because I have no basis for one yet. Timing a few ferry frames on the actual machine would give a reliable estimate. If you know its GPU, I can adjust the settings to it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** A Day in Istanbul: concept and technical plan

### Creative
- **Concept**: **One yellow hard hat, one day, one floor of a building.**
- **Shot list (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** a finely made architectural model with matte materials, bevelled edges and realistic light. The worker is a simplified figure, seen mostly from behind or in three-quarter view, so posture carries the emotion. - **Palette:** slate blue, warm stone, terracotta roofs and tea red. Yellow is reserved for the hat, and lit windows stay a paler amber. - **Real geography:** the home and ferry [...]

### Technical
- **Technical plan**: **Scene** - Three.js on WebGL2, with a pinned version stored locally. All geometry, textures and shaders are generated in code, with no downloaded models or images. - There are four sets: home hillside, ferry deck, site and lunch table. The first two share one skyline. - The hillside buildings are instanced. Each window has a seeded on/off time in the shader, so the city wakes and sleeps [...]
- **Final render on the other computer**: 1. **Preflight:** check the graphics renderer, half-float support, Node, the browser and ffmpeg. Stop with a clear message if anything is missing. 2. **Frames:** a Node script opens the scene in headless Chromium at exactly 1920x1080, device scale 1. It requests frames by number and saves them as PNG. 3. **Resume:** finished frames are skipped, and a frame range can be passed in, so an [...]
- **Checks before the full render**: **Stills:** one from the middle of each shot, reviewed at full size. The worker must be findable within half a second. - **Mirror pairs:** shots 1/7, 2/6 and 3/5 side by side, to confirm matching framing and clearly different light. - **Motion:** a low-sample preview of all 480 frames to check pacing, flicker and cuts. - **Repeatability:** the same frame rendered twice, alone and in sequence, [...]

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- **If the other computer is weak:** reduce the sub-renders from 16 to 8 first, then the reflection resolution. Shots, timing and output size stay the same.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 1,200,000 | 0.250 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.464 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.357** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.6 s | 60.3 s | 39.2 s | 2 | 816 | 0 | 6,631 | 3,959 | $0.1392 |
| 2 | 5.8 s | 5.4 s | 4.1 s | 4 | 6,904 | 816 | 465 | 224 | $0.0647 |
| 3 | 7.1 s | 6.9 s | 2.4 s | 4 | 494 | 7,720 | 545 | 62 | $0.0164 |
| **Total** | 73.5 s | 72.6 s |  | 10 | 8,214 | 8,536 | 7,641 | 4,245 | $0.2203 |
