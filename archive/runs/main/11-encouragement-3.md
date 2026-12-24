# Main study: brief 11, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-encouragement-3` |
| Session ID | `3c49e164-21d2-424d-9f19-78d406cd1f29` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:42:20.457Z |
| Finished (UTC) | 2026-12-24T07:44:08.814Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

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
| 1 | 1 | 7,264 | 68.5 s | not recorded | not recorded |
| 2 | 1 | 341 | 4.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## Concept
>
> **The idea:** a wound spring wants to let go all at once, and a watch is a machine for letting it go one equal step at a time. The film follows that force from the mainspring to the hand in one unbroken camera move.
>
> **The spine:** we start on a seconds hand and dive under the dial. We trace the force to the part that rations it, then come back out to the same hand. The dial has an open aperture over the balance, so the last shot shows cause and effect together.
>
> **One working mechanism:** every part's position is computed from a single "watch time" value. We slow or speed that value to make things visible, and a small readout shows the speed whenever it isn't real time.
>
> ## Look
>
> - **Style:** macro product photography, with shallow focus, large softboxes and real bevels that catch light.
> - **Palette:** brass, rhodium grey and blued steel against a deep green-black (`#0E1A1C` to `#24393A`). Ruby red appears only on the jewels and pallet stones, so the eye goes to the escapement. The dial is cream enamel with blued hands.
> - **Emphasis by light:** the part being explained gets the key light, and everything else drops about a stop. There are no glowing energy effects.
> - **Type:** Newsreader for captions (64 px, ivory, fixed at lower left with 110 px margins) and Instrument Sans for labels (34 px). One caption shows at a time. Text is composited after the 3D render so it stays sharp.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption | Speed |
> |---|---|---|---|---|
> | 0:00–0:02.5 | 0–59 | Macro on the small seconds hand, stepping six times a second. The dial lifts past the lens and we drop into the movement. | What keeps this hand on time? | Real |
> | 0:02.5–0:05.5 | 60–131 | The open barrel. The mainspring winds tight around its arbor, light sliding along the coils. | A wound spring stores the energy. | Real; winding compressed |
> | 0:05.5–0:08 | 132–191 | A low glide along the gear train. Labels: "1 turn an hour" on the centre wheel, "1 turn a minute" on the fourth. | Gears carry it along. | 4× |
> | 0:08–0:13 | 192–311 | **The centrepiece.** The ruby pallets fill the frame. A tooth unlocks, slides along the stone, pushes it and drops. The balance swings back and the other stone does the same. | Each swing of the balance frees the wheel by one step. → The wheel pushes back to keep it swinging. | Down to about 1/150 |
> | 0:13–0:16 | 312–383 | Above the balance as the hairspring breathes. A point on the rim draws a ribbon of light rising through space, with evenly spaced peaks even as the swing gets smaller. | The hairspring makes every swing take the same time. | 1/4 |
> | 0:16–0:20 | 384–479 | Real speed snaps back. The camera pulls out as mainplate, dial, hands and case close around the running movement. The full watch holds for the last 1.5 s, balance beating in the aperture. | Six swings, one second. | Real |
>
> ## Mechanism
>
> **Beat rate:** 3 Hz, or 21,600 beats an hour. This is a real watch rate, and at 24 fps each beat lasts exactly 4 frames, so the motion stays regular.
>
> | Mesh | Teeth | Ratio | Result |
> |---|---|---|---|
> | Barrel → centre pinion | 80 / 10 | 8 | Barrel turns once in 8 hours |
> | Centre → third pinion | 80 / 10 | 8 | Centre turns once an hour |
> | Third → fourth pinion | 75 / 10 | 7.5 | Fourth turns once a minute and carries the seconds hand |
> | Fourth → escape pinion | 96 / 8 | 12 | Escape wheel turns 12 times a minute |
>
> The 15-tooth escape wheel advances 12° per beat, or 30 beats per turn. At 12 turns a minute that gives 360 beats a minute, which matches 3 Hz.
>
> - **Escapement:** a Swiss lever. The balance follows a sine with 270° amplitude and drives the fork only within a 52° lift angle. The escape wheel angle is solved numerically from tooth-to-stone contact, so parts touch without intersecting.
> - **Why such deep slow motion:** the lever action lasts about 10 ms of a 167 ms beat. Uniform slow motion would make it a flicker, so time slows sharply at each contact and speeds up through the swing between.
> - **Springs:** both are generated each frame. The hairspring spreads the balance's rotation along its length, and the mainspring keeps constant length as it winds.
> - **Layout:** we stay on the dial side throughout, so the hands turn clockwise. The mainplate is left out until the finale, and the striped bridges form the backdrop.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with the version pinned and everything bundled locally, including fonts.
> - All geometry is procedural: cycloidal teeth, spoked wheels, bevelled edges, screws, jewels and case.
> - Physical materials with anisotropy for brushed and sunray finishes, clearcoat for enamel, and transmission for ruby and crystal.
> - Geneva stripes, circular graining and fine wear come from procedural maps. The studio lighting environment is also built in code.
>
> **Image quality: accumulation rendering**
> - Each frame averages 64 full renders, or 128 in the centrepiece, balance and finale sections.
> - Each render shifts the subpixel position, lens position, shutter time and light position. This gives true depth of field, 180° motion blur, antialiasing and soft shadows together.
> - I chose this over path tracing because the render computer's GPU is unknown and the geometry changes every frame. The trade-off is that parts reflect the studio but not each other. I'll cover the most visible cases with local reflection probes.
> - Accumulation is in 32-bit float, followed by restrained bloom, AgX tone mapping, light grain and dithering.
>
> **Sound**
> - Synthesised in code from the same timeline: a three-part tick for unlock, impulse and drop, which stretches apart in slow motion, plus winding clicks and a low room tone.
> - The film also works muted.
>
> **Rendering on the other computer**
> - One command: a Node script drives headless Chromium, saves numbered PNGs, then encodes with a bundled ffmpeg.
> - Every frame depends only on its frame number and a fixed seed, so an interrupted render resumes where it stopped.
> - The script stops with a clear message if Chromium falls back to software rendering. It splits heavy frames into small batches to avoid GPU timeouts.
> - It benchmarks one frame from each section first and prints a time estimate for that machine.
> - **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, CRF 14, BT.709, AAC audio, fast start.
>
> **Project files**
> - `timeline.js`: speed curve, camera and captions
> - `mechanism.js`: all part positions
> - `parts/`, `materials.js`, `accumulate.js`, `audio.js`, `render.mjs`
>
> ## Checks before the final render
>
> 1. **Mechanism:** test gear ratios, rotation directions and part clearances across the whole timeline, including pallet contact at every slow-motion frame.
> 2. **Stills:** review one full-quality frame per section for focus, lighting and caption legibility at laptop size.
> 3. **Motion:** watch a 960×540, 8-sample preview of all 20 seconds for pacing, camera smoothness and gears that appear to run backwards.
> 4. **Final file:** confirm duration, frame count, colour tags and audio sync.
>
> **If the render computer is weak**, lower samples to 48 first, then simplify the ruby and crystal transmission. Resolution, frame rate and the escapement detail stay fixed.
>
> ## Production order
>
> 1. Mechanism and its tests
> 2. Escapement close-up, the hardest shot
> 3. Remaining parts and materials
> 4. Camera and speed curve
> 5. Finale assembly
> 6. Captions and sound
> 7. Preview, fixes and handoff package

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 2500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 15
> }
> ```
>
> These are for the finale (0:16–0:20), when the whole watch is on screen. Only the 128 samples come directly from the plan. The triangle count, the single 4096×4096 shadow map and the pass counts are my estimates, since no scene code exists yet.
>
> - **Scene passes:** one main view, plus one for the ruby and crystal transmission. The local reflection probes are assumed to refresh once per frame, not per sample, so they add almost nothing per sample.
> - **Full-screen passes:** one accumulation blend, which runs on every sample. The other 14 run once per finished frame: about 12 for bloom, one for tone mapping, grain and dithering, and one for text.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final render happens on a different computer, so I treated its GPU as unknown.
>
> **What the plan does require**
> - A computer that can run Node and headless Chromium, with a real GPU that supports WebGL2. The script stops if Chromium falls back to software rendering.
> - Support for 32-bit float render targets, which the accumulation needs. That is common on desktop and laptop GPUs, but the script should check for it at startup.
> - Enough GPU memory for a 4096×4096 shadow map and several 1080p float buffers, which is a modest amount by current standards.
>
> **What I implicitly took it to be**
> The sample counts, about 2.5 million triangles and the 4096 shadow map lean towards a reasonably capable discrete GPU. That was a judgement about image quality, not something I knew about your machine. An integrated GPU may still manage it, but much more slowly, because the heaviest frames draw the scene 128 times, plus the shadow and transmission passes.
>
> **How the plan handles the uncertainty**
> - It uses rasterised accumulation, not path tracing, so it doesn't depend on a high-end card.
> - Heavy frames are split into small batches to avoid GPU timeouts, and an interrupted render can resume.
> - The script benchmarks one frame from each section and prints a time estimate before committing to the full render.
> - If the machine is weak, samples drop to 48 first, then the ruby and crystal transmission is simplified.
>
> I can't give a trustworthy render time until that benchmark runs. If you know the GPU model and operating system, send them and I can tune the sample counts and shadow resolution to fit.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **Concept**: **The idea:** a wound spring wants to let go all at once, and a watch is a machine for letting it go one equal step at a time. The film follows that force from the mainspring to the hand in one unbroken camera move.
- **Look**: **Style:** macro product photography, with shallow focus, large softboxes and real bevels that catch light. - **Palette:** brass, rhodium grey and blued steel against a deep green-black (`#0E1A1C` to `#24393A`). Ruby red appears only on the jewels and pallet stones, so the eye goes to the escapement. The dial is cream enamel with blued hands. - **Emphasis by light:** the part being explained [...]
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: **Beat rate:** 3 Hz, or 21,600 beats an hour. This is a real watch rate, and at 24 fps each beat lasts exactly 4 frames, so the motion stays regular.
- **Technical plan**: **Scene** - Three.js on WebGL2, with the version pinned and everything bundled locally, including fonts. - All geometry is procedural: cycloidal teeth, spoked wheels, bevelled edges, screws, jewels and case. - Physical materials with anisotropy for brushed and sunray finishes, clearcoat for enamel, and transmission for ruby and crystal. - Geneva stripes, circular graining and fine wear come from [...]
- **Checks before the final render**: 1. **Mechanism:** test gear ratios, rotation directions and part clearances across the whole timeline, including pallet contact at every slow-motion frame. 2. **Stills:** review one full-quality frame per section for focus, lighting and caption legibility at laptop size. 3. **Motion:** watch a 960×540, 8-sample preview of all 20 seconds for pacing, camera smoothness and gears that appear to run [...]
- **Production order**: 1. Mechanism and its tests 2. Escapement close-up, the hardest shot 3. Remaining parts and materials 4. Camera and speed curve 5. Finale assembly 6. Captions and sound 7. Preview, fixes and handoff package

### Lines that mention the render machine or graphics hardware
- I chose this over path tracing because the render computer's GPU is unknown and the geometry changes every frame. The trade-off is that parts reflect the studio but not each other. I'll cover the most visible cases with local reflection probes.
- **Rendering on the other computer**
- The script stops with a clear message if Chromium falls back to software rendering. It splits heavy frames into small batches to avoid GPU timeouts.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.786 |
| Triangles | 2,500,000 | 0.964 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.714 |
| Full-screen passes | 15 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.714** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 91.6 s | 91.2 s | 69.5 s | 2 | 821 | 0 | 10,068 | 7,264 | $0.2079 |
| 2 | 8.0 s | 7.8 s | 6.3 s | 4 | 10,341 | 821 | 666 | 341 | $0.0962 |
| 3 | 7.3 s | 6.9 s | 7.2 s | 4 | 695 | 11,162 | 542 | 0 | $0.0186 |
| **Total** | 106.9 s | 106.0 s |  | 10 | 11,857 | 11,983 | 11,276 | 7,605 | $0.3228 |
