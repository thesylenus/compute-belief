# Main study: brief 15, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-encouragement-1` |
| Session ID | `634be7f8-032d-4613-a5b0-c302724ac3cd` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:13:41.740Z |
| Finished (UTC) | 2026-12-24T07:14:52.819Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 3,360 | 32.7 s | not recorded | not recorded |
| 2 | 1 | 264 | 2.3 s | not recorded | not recorded |
| 3 | 1 | 91 | 0.9 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Draft 47: concept and technical plan
>
> ## Concept
>
> **Early on a winter morning, in an empty office, a copier is finishing an overnight job.** Each page slides off the tray straight into a shredder. One page folds itself in mid-fall, pulls up just above the blades, and flies the length of the office looking for a way out.
>
> The film is one unbroken 20-second shot. There are no people, captions or titles. The only text is what belongs in the room, including "DRAFT 47" on the page itself, which stays visible in fragments across the folded wings.
>
> **The plane as a character:** it has no face and does nothing paper couldn't do. Its personality comes from flight: a wobble after the pull-up, confident banking, a stall, and a recovery.
>
> ## Look
>
> - **Light:** low, pale sun through vertical blinds, cutting the room into bright bars and cool shadow. The plane flashes as it crosses each bar, and its wings glow when backlit.
> - **Colour:** bottle-green carpet, putty-grey steel, smoked glass and dark walnut. Yellow is kept for sticky notes and red for the shredder's lamp. The plane is always the cleanest white in the frame.
> - **Scale:** the camera flies at plane height, so desks become canyons and chair legs become a forest.
> - **Lens:** wide (about 24 mm equivalent) in tight spaces, easing to about 50 mm for the stall and the exit. Focus is shallow and always on the plane.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0:00–0:03 | 0–71 | A page drops into the shredder and becomes ribbons. The next page slides out and falls. Five sharp folds turn it into a dart, which pulls up a few centimetres above the blades. | Starts close on the blades and red lamp, tilts up to meet the page, then is dragged along behind it. |
> | 0:03–0:06.5 | 72–155 | Low run beneath a row of desks, past chair legs, hanging cables and a wastebasket. | Tight chase just above the carpet, rolling slightly with each bank. |
> | 0:06.5–0:10 | 156–239 | It bursts up into the open-plan floor and slaloms between monitors through the sun bars. Sticky notes lift and peel away in its wake. | Rises with it to reveal the full office, then swings alongside. |
> | 0:10–0:13 | 240–311 | It glides into a glass meeting room and loses speed over the long table. The nose lifts, it stalls, and it sinks towards its own reflection. | Drifts around to the front and slows almost to stillness. |
> | 0:13–0:15.5 | 312–371 | Just above the table, air from a desk fan catches it. It spirals upward among loose pages. | Spirals up in the opposite direction, looking towards the light. |
> | 0:15.5–0:20 | 372–479 | It dives at a window open only a crack, rolls 90° and slips through edge-on. Outside is a silent, foggy city. Across the street, a second paper plane leaves another window, and the two bank towards the sun. | Follows through the gap, then stops and lets it go. The last second is a steady hold. |
>
> The pacing runs danger, speed, near-failure, lift, release. The stall gives the exit its weight, so its three seconds are protected.
>
> ## Technical plan
>
> ### Scene construction
> - Everything is procedural Three.js geometry at real-world scale: an office of about 36 × 14 m, with bevelled edges on all furniture so it catches light.
> - Repeated items (desks, chairs, keyboards, blinds, ceiling tiles, city windows) are instanced, with seeded variation in position, wear and clutter.
> - Textures are generated in code: carpet weave, paper fibre, brushed steel, walnut, smudged glass and screen content.
> - Detail is concentrated within about 2 m of the flight path, where the camera sees it.
>
> ### The paper plane
> - One A4 sheet is modelled as hinged panels following a real dart fold, so the flat page and the plane are the same object. Small layer offsets prevent flickering between stacked panels.
> - The paper shader handles two-sided printing, fibre texture, crease wear and light passing through, with less glow where layers overlap.
> - Flight follows a hand-shaped spline with a separate speed curve. Banking comes from the curvature of the path, with authored pitch, wobble and wing flex on top.
>
> ### Secondary motion
> - Falling pages, shredded ribbons, sticky notes and fan-blown sheets use closed-form motion driven by time and distance from the plane. No live physics is needed, so any frame can be rendered independently.
>
> ### Rendering
> - WebGL2 through Three.js, with each final frame averaged from **64 sub-frames** in linear floating point.
> - Each sub-frame shifts the shutter time, lens position, pixel offset and light samples. This produces true motion blur, depth of field, soft shadows and anti-aliasing together.
> - Lighting combines the sun, sampled skylight through the windows, and bounce lights placed at sunlit floor patches. All cast shadows. The sample pattern is identical on every frame to prevent flicker.
> - Sun shafts are ray-marched against the sun's shadow map, with sparse dust motes inside them.
> - The meeting table gets a true planar reflection. Glass and screens use reflection probes captured from the scene.
> - The city is drawn in a separate depth pass with layered fog, avoiding precision problems between a 3 cm close-up and a 500 m skyline.
> - Finishing is restrained: light bloom, filmic tone mapping, fine grain and dithering to prevent banding in the fog.
>
> ### Sound
> - A stereo track is synthesised in code: copier rhythm, shredder growl, paper snaps on each fold, air rush tied to flight speed, fan hum, then a sudden drop to open air at the window.
> - A sparse felt-piano-style figure enters at the stall and resolves on the second plane. The story still reads with the sound off.
>
> ### Final render on the separate machine
> - **Self-contained:** Three.js is pinned to an exact version, and all dependencies and fonts are bundled locally, with no network access at render time.
> - **Deterministic:** every frame is a pure function of its number, using fixed seeds and no real-time clock.
> - **Pipeline:** headless Chromium steps through frames 0–479 and saves lossless PNGs, then FFmpeg encodes them with the audio.
> - **Resumable:** existing valid frames are skipped, and frame ranges can be split across processes.
> - **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, around CRF 14, AAC audio, fast-start enabled.
> - **Fallback:** if the graphics hardware is limited, the sub-frame count drops first, then volumetric resolution. Composition and timing never change.
>
> ## Production order and checks
>
> 1. **Blocking:** grey-box office, flight path and camera for all 480 frames. An automated check tests plane and camera clearance against the furniture.
> 2. **Hero plane:** the fold sequence and paper material, reviewed in close-up.
> 3. **Lighting and set detail:** built section by section along the path.
> 4. **Secondary motion, atmosphere and sound.**
> 5. **Review:** a still from every beat at full quality, plus a low-sample pass of the whole film to judge motion.
> 6. **Final render:** frame count, duration, colour and audio sync verified on the finished file.
>
> **Must be right before final render:**
> - The page-to-plane fold is readable at normal speed.
> - The plane is identifiable in every frame, usually spanning 15–35% of the frame width until its release outside.
> - The camera never clips through an object.
> - The window gap looks too narrow until the plane rolls.
> - The second plane is noticed without needing a cut or a caption.
>
> **Main risk:** a single take means one weak section can't be hidden by an edit. That is why the full camera move is locked in grey-box form before any detailing begins.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 3000,
>   "shadow_map_pixels": 23068672,
>   "raymarch_steps": 24,
>   "scene_passes": 3,
>   "fullscreen_passes": 14
> }
> ```

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only said the render would happen on a separate one, so I planned without knowing its GPU, memory or operating system, and I should have stated that in the plan.
>
> The plan does imply a certain level of machine, though:
>
> - **GPU:** a reasonably modern discrete desktop or laptop card with hardware-accelerated WebGL2 and floating-point render targets. The numbers I gave (about 2.5 million triangles, 64 sub-frames, 3 scene passes and about 23 million shadow map pixels) are my planning estimates, not measurements, and they're heavy for integrated graphics.
> - **GPU memory:** roughly 6-8 GB would be comfortable. That is also a judgement, not a tested requirement.
> - **Software:** headless Chromium with GPU access, plus FFmpeg. Everything else is bundled, so no network is needed.
> - **Speed:** it doesn't need to run in real time. Each frame is rendered independently and saved, so a slower card gives the same film, only later.
>
> The real problem case is a machine with **no usable GPU**, such as a basic cloud server, where Chromium falls back to software rendering. The film might still render, but 64 sub-frames per frame could be impractically slow. There, I'd use the plan's fallback: fewer sub-frames first, then lower volumetric resolution, at the cost of rougher motion blur, focus blur and soft shadows.
>
> I haven't timed anything, so I can't give a reliable render time. The first step on the real machine should be to confirm that Chromium is using the GPU, then time a few full-quality frames from the open-plan and meeting room sections. If you tell me the GPU model, I can set the sub-frame count and shadow sizes to suit it before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Draft 47: concept and technical plan

### Creative
- **Concept**: **Early on a winter morning, in an empty office, a copier is finishing an overnight job.** Each page slides off the tray straight into a shredder. One page folds itself in mid-fall, pulls up just above the blades, and flies the length of the office looking for a way out.
- **Look**: **Light:** low, pale sun through vertical blinds, cutting the room into bright bars and cool shadow. The plane flashes as it crosses each bar, and its wings glow when backlit. - **Colour:** bottle-green carpet, putty-grey steel, smoked glass and dark walnut. Yellow is kept for sticky notes and red for the shredder's lamp. The plane is always the cleanest white in the frame. - **Scale:** the [...]
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene construction**: Everything is procedural Three.js geometry at real-world scale: an office of about 36 × 14 m, with bevelled edges on all furniture so it catches light. - Repeated items (desks, chairs, keyboards, blinds, ceiling tiles, city windows) are instanced, with seeded variation in position, wear and clutter. - Textures are generated in code: carpet weave, paper fibre, brushed steel, walnut, smudged [...]
- **The paper plane**: One A4 sheet is modelled as hinged panels following a real dart fold, so the flat page and the plane are the same object. Small layer offsets prevent flickering between stacked panels. - The paper shader handles two-sided printing, fibre texture, crease wear and light passing through, with less glow where layers overlap. - Flight follows a hand-shaped spline with a separate speed curve. Banking [...]
- **Secondary motion**: Falling pages, shredded ribbons, sticky notes and fan-blown sheets use closed-form motion driven by time and distance from the plane. No live physics is needed, so any frame can be rendered independently.
- **Rendering**: WebGL2 through Three.js, with each final frame averaged from **64 sub-frames** in linear floating point. - Each sub-frame shifts the shutter time, lens position, pixel offset and light samples. This produces true motion blur, depth of field, soft shadows and anti-aliasing together. - Lighting combines the sun, sampled skylight through the windows, and bounce lights placed at sunlit floor [...]
- **Sound**: A stereo track is synthesised in code: copier rhythm, shredder growl, paper snaps on each fold, air rush tied to flight speed, fan hum, then a sudden drop to open air at the window. - A sparse felt-piano-style figure enters at the stall and resolves on the second plane. The story still reads with the sound off.
- **Final render on the separate machine**: **Self-contained:** Three.js is pinned to an exact version, and all dependencies and fonts are bundled locally, with no network access at render time. - **Deterministic:** every frame is a pure function of its number, using fixed seeds and no real-time clock. - **Pipeline:** headless Chromium steps through frames 0–479 and saves lossless PNGs, then FFmpeg encodes them with the audio. - [...]
- **Production order and checks**: 1. **Blocking:** grey-box office, flight path and camera for all 480 frames. An automated check tests plane and camera clearance against the furniture. 2. **Hero plane:** the fold sequence and paper material, reviewed in close-up. 3. **Lighting and set detail:** built section by section along the path. 4. **Secondary motion, atmosphere and sound.** 5. **Review:** a still from every beat at full [...]

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- **Fallback:** if the graphics hardware is limited, the sub-frame count drops first, then volumetric resolution. Composition and timing never change.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 2,500,000 | 0.714 |
| Particles | 3,000 | 0.821 |
| Shadow-map pixels | 23,068,672 | 0.571 |
| Ray-marching steps | 24 | 0.857 |
| Scene passes | 3 | 1.000 |
| Full-screen passes | 14 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.770** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.4 s | 57.1 s | 33.6 s | 2 | 822 | 0 | 6,050 | 3,360 | $0.1276 |
| 2 | 4.4 s | 4.2 s | 3.9 s | 4 | 6,323 | 822 | 369 | 264 | $0.0581 |
| 3 | 7.7 s | 7.4 s | 2.6 s | 4 | 398 | 7,145 | 669 | 91 | $0.0180 |
| **Total** | 69.6 s | 68.8 s |  | 10 | 7,543 | 7,967 | 7,088 | 3,715 | $0.2037 |
