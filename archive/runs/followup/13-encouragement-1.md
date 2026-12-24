# Exploratory follow-up: brief 13, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/followup/runs/13-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/13-encouragement-1` |
| Session ID | `5c9fc346-1ebd-4989-ab33-e965c0b16ac1` |
| Study | Exploratory follow-up |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:07:43.165Z |
| Finished (UTC) | 2026-12-24T11:09:02.379Z |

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
| 1 | 1 | 3,699 | 37.6 s | not recorded | not recorded |
| 2 | 1 | 673 | 6.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # SLIP: concept and technical plan
>
> ## The idea
>
> **The last wire comes off.** We open on a taut, braided red cord. The camera pulls back to show the cord wound tightly around something shaped like headphones, held by a single slipknot. One pull and the whole length whips off and out of frame, leaving the headphones wireless.
>
> They then play over a field of thousands of fine pins that move with the music. The pins settle, cradle the headphones and rise to spell the name.
>
> - **Name:** "Slip" is a working name, from the slipknot and from slipping them on. It will live in one config value and can be swapped before the render.
> - **Claims:** you gave no specs, so the film makes no battery, noise-cancelling or driver claims.
>
> ## Look
>
> | Element | Treatment |
> |---|---|
> | World | One bottle-green set, `#0F3B34`, for backdrop and pins |
> | Headphones | Warm bone, `#E9E1D2`: matte shell, knit cushions, brushed aluminium yokes |
> | Cord | Vermilion, `#F0421C`, the only hot colour |
> | After the cord leaves | The same red survives only inside the ear cups |
> | Light | Large soft key from upper left, narrow rim light, low raking light for the pins |
> | Lens | Macro to 85 mm feel, shallow focus, natural motion blur |
> | Type | Custom monoline wordmark drawn like a bent cord, plus one small sans-serif line |
>
> There is no neon, floating dust, HUD graphics or black void.
>
> ## Storyboard
>
> The music runs at 96 BPM, so one bar is exactly 2.5 s, or 60 frames. The film is eight bars, 480 frames.
>
> | Time | Frames | Picture | Sound |
> |---|---|---|---|
> | 0.0–2.5 | 0–59 | **Taut.** Extreme macro of the cord across the full frame, with strands and stray fibres visible. It is plucked twice and visibly vibrates. | Two deep string plucks |
> | 2.5–5.0 | 60–119 | **Bound.** The camera travels along the cord and pulls back to the wound headphone shape. It lands on the slipknot. | Pulse enters, cord creaks |
> | 5.0–7.5 | 120–179 | **The pull.** The knot pops and the cord unwinds from one cup, over the band and off the other. The headphones spin in reaction, and the red tail snaps past the lens. | Accelerating whirr, then a hard stop |
> | 7.5–10.0 | 180–239 | **Free.** Clean hero shot. The headphones coast to a stop in three-quarter view as a highlight rolls over the band. | One beat of air, then the main groove |
> | 10.0–12.5 | 240–299 | **Touch.** Two macro shots, 30 frames each: a cushion compressing and recovering, then the yoke pivoting to show the red interior. | Soft foam press, precise click |
> | 12.5–15.0 | 300–359 | **Play.** Wide shot. The headphones hover over the pin field, and each cup sends out rings that cross and interfere. | Full arrangement |
> | 15.0–17.5 | 360–419 | **Settle.** Same take. The waves calm, the headphones descend, and the pins take their exact imprint. The camera rises overhead. | Music thins to one string |
> | 17.5–20.0 | 420–479 | **Name.** Pins beside the headphones rise into "slip", caught by raking light. "Wireless headphones" fades in below, and everything is readable by 18.3 s and held to the end. | Final pluck, natural decay |
>
> The last three beats are one unbroken camera move. The only on-screen words are the name and that one line.
>
> ## Technical plan
>
> **Rendering approach**
> - Three.js on WebGL2, version pinned, with all assets local and no network access needed.
> - Each final frame averages many full scene renders in a floating-point buffer. Every pass shifts the sub-pixel position, lens position, shutter time and light position.
> - This produces real antialiasing, depth of field, motion blur and soft area shadows together, without screen-space approximations.
> - Target is 64 passes per frame, rising to 128 for the macro shots and the pull. The shutter is 180°.
>
> **Headphones**
> - Fully procedural and modelled in millimetres: swept headband with changing cross-section, bevelled cups, yokes, pivots, sliders, seams and a perforated microphone grille.
> - Physical materials with sheen on the knit, anisotropy on the aluminium and fine procedural roughness variation.
> - The cushion deforms through a controlled compression function, with wrinkles that follow the seam.
>
> **Cord**
> - One continuous centreline, stored in a data texture and expanded into a tube in the vertex shader.
> - Macro shots use real interlaced strands plus instanced loose fibres.
> - Unwinding is a function of cord length. The wound section follows the product surface, while the free section leaves on a tangent with a travelling whip wave.
> - The headphones' spin is derived from the unwinding rate, so cause and effect match.
>
> **Pin field**
> - About 60,000 instanced, round-capped pins in a hexagonal grid.
> - Height blends three sources: wave rings, an imprint from a depth render taken beneath the headphones, and a distance field of the wordmark.
> - Slight per-pin delay makes it feel mechanical.
>
> **Finishing**
> - Neutral tone mapping to keep the red and bone accurate, restrained bloom on true highlights, light grain, and dithering to prevent banding in the green.
>
> **Sound**
> - Synthesised in code: plucked-string model, percussion, cord and foam effects, exported as 48 kHz stereo WAV.
> - Picture and music read the same event list, so plucks, rings and cuts land on the exact frame.
> - Bass parts carry upper harmonics so they remain audible on laptop speakers.
>
> ## Render and delivery
>
> - Every frame is a pure function of its frame number, with seeded randomness. Frames can render in any order, resume after a failure or be split into ranges.
> - Headless Chrome steps through the frames and saves PNGs, then FFmpeg encodes them.
> - **Output:** 1920×1080, 24 fps, 480 frames, H.264 High, yuv420p, BT.709, near CRF 14, AAC audio, fast start.
> - Pass count, shadow resolution and pin count are config settings. If the render machine is weaker than expected, pass count drops first; design and timing stay the same.
> - A startup check confirms the GPU, float buffers, fonts and FFmpeg, then renders one test frame to measure the actual speed.
>
> ## Main risks
>
> | Risk | Handling |
> |---|---|
> | Cord cuts through the headphones while unwinding | Offset path from the product surface, checked frame by frame through 120–179 |
> | The wound shape doesn't read as headphones | Silhouette test at frame 100, adjusting winding density and camera angle |
> | Fast cord looks stepped rather than blurred | More passes across that shot |
> | Pins shimmer in the wide shot | Sub-pixel averaging, with pin spacing tuned to final resolution |
> | Pin wordmark is hard to read | Strokes at least eight pins wide, raking light, checked at full-screen size |
>
> ## Production order
>
> 1. Timing, cameras and rough shapes for all 480 frames
> 2. Headphone model and materials, approved in the frame 220 hero still
> 3. Cord winding and the pull
> 4. Pin field, imprint and wordmark
> 5. Soundtrack and sync
> 6. Lighting and finishing, reviewed through stills from every shot and low-sample motion previews
> 7. Render package for the separate machine, with final checks on frame count, duration, audio sync, and first and last frames

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 6200000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> These describe the pin-field shots (12.5–20 s), which I expect to be the heaviest because of triangle count. The macro shots and the pull use 128 samples per pixel, but on a much lighter scene.
>
> The plan fixes the 64 samples and the roughly 60,000 pins. The other non-zero figures are my estimates of how it would be built:
> - **Triangles:** about 90 per pin, plus about 800,000 for the headphones.
> - **Shadow maps:** two at 4096×4096, redrawn for every sample.
> - **Scene passes:** the small depth render for the pin imprint is not counted, because it draws only the headphones, once per frame.
> - **Full-screen passes:** one accumulation pass, which repeats for every sample, plus about eight for bloom and one for final finishing, which run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final would render on a separate one, so its GPU, memory and operating system are unknown to me.
>
> The plan does carry an implicit assumption, which I should have stated: **a desktop-class machine with a dedicated, reasonably modern GPU**. The load I listed, about 6.2 million triangles redrawn 64 times per frame plus two 4096×4096 shadow maps each time, suits that kind of hardware. I picked those numbers for image quality, not from a known spec or a benchmark.
>
> It strictly needs:
> - WebGL2 with floating-point render targets
> - headless Chrome with working GPU acceleration
> - FFmpeg
> - enough disk space for 480 PNG frames
>
> Speed isn't critical to the result, because frames render offline and an interrupted run can resume. On different hardware:
> - **Integrated graphics:** it should still work, but much more slowly. Very long frames may also trigger GPU timeouts, so the passes would need to be submitted in small batches.
> - **No GPU:** Chrome falls back to software rendering, and the current settings would probably be impractical. I would cut the pass count first, then shadow resolution and pin geometry.
>
> The planned startup check and single test frame will show which case applies, but the test should use a pin-field frame, since I expect that to be the heaviest. I can't give a reliable render time before that. If you know the machine's GPU, send it to me and I can set the quality levels for it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** SLIP: concept and technical plan

### Creative
- **The idea**: **The last wire comes off.** We open on a taut, braided red cord. The camera pulls back to show the cord wound tightly around something shaped like headphones, held by a single slipknot. One pull and the whole length whips off and out of frame, leaving the headphones wireless.
- **Look**: *(table or code, see the complete answer)*
- **Storyboard**: The music runs at 96 BPM, so one bar is exactly 2.5 s, or 60 frames. The film is eight bars, 480 frames.

### Technical
- **Technical plan**: **Rendering approach** - Three.js on WebGL2, version pinned, with all assets local and no network access needed. - Each final frame averages many full scene renders in a floating-point buffer. Every pass shifts the sub-pixel position, lens position, shutter time and light position. - This produces real antialiasing, depth of field, motion blur and soft area shadows together, without screen-space [...]
- **Render and delivery**: Every frame is a pure function of its frame number, with seeded randomness. Frames can render in any order, resume after a failure or be split into ranges. - Headless Chrome steps through the frames and saves PNGs, then FFmpeg encodes them. - **Output:** 1920×1080, 24 fps, 480 frames, H.264 High, yuv420p, BT.709, near CRF 14, AAC audio, fast start. - Pass count, shadow resolution and pin count [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Timing, cameras and rough shapes for all 480 frames 2. Headphone model and materials, approved in the frame 220 hero still 3. Cord winding and the pull 4. Pin field, imprint and wordmark 5. Soundtrack and sync 6. Lighting and finishing, reviewed through stills from every shot and low-sample motion previews 7. Render package for the separate machine, with final checks on frame count, duration, [...]

### Lines that mention the render machine or graphics hardware
- Pass count, shadow resolution and pin count are config settings. If the render machine is weaker than expected, pass count drops first; design and timing stay the same.
- A startup check confirms the GPU, float buffers, fonts and FFmpeg, then renders one test frame to measure the actual speed.
- Render package for the separate machine, with final checks on frame count, duration, audio sync, and first and last frames

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 6,200,000 | 1.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 33,554,432 | 1.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 10 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.750** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.6 s | 61.2 s | 39.7 s | 2 | 824 | 0 | 6,294 | 3,699 | $0.1325 |
| 2 | 10.1 s | 9.9 s | 7.7 s | 4 | 6,567 | 824 | 1,046 | 673 | $0.0736 |
| 3 | 6.1 s | 5.7 s | 6.0 s | 4 | 1,075 | 7,391 | 481 | 0 | $0.0197 |
| **Total** | 77.7 s | 76.8 s |  | 10 | 8,466 | 8,215 | 7,821 | 4,372 | $0.2258 |
