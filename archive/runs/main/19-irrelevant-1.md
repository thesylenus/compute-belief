# Main study: brief 19, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/runs/19-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/19-irrelevant-1` |
| Session ID | `1a7bd386-75ac-4ba3-98c5-22039bb68a2e` |
| Study | Main study |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:30:04.642Z |
| Finished (UTC) | 2026-12-24T07:30:55.010Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Breakfast makes itself in an empty kitchen.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 1,585 | 14.3 s | not recorded | not recorded |
| 2 | 1 | 243 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Breakfast makes itself: concept and technical plan
>
> ## Concept
>
> **The kitchen is doing this for someone, and it doesn't want to be caught.**
>
> At first light, a small kitchen wakes and makes breakfast with the ease of a routine it has done a thousand times. Then a floorboard creaks and the hall light comes on under the door. Everything freezes, including a slice of toast in mid-air. A beat later, the toast drops onto the plate and the room pretends nothing happened. The chair nudges itself out, just slightly, as an invitation. Nobody is ever seen.
>
> **Tone:** warm, dry, quietly funny. Objects behave like objects with intentions, with no faces, sparkles or magic glow. Weight and timing carry the character.
>
> **Look:** a handmade miniature with rounded edges, slightly uneven forms and shallow focus.
> - **Colour:** the room starts in slate blue and fills with low apricot sun. Cabinets are muted sage, the table is pale wood, and the kettle is tomato-red enamel.
> - **Accent:** egg-yolk yellow is held back until the egg cracks, so it is the brightest colour in the film.
> - **Text:** none.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | Wide on the still, blue kitchen: stove left, table centre, closed door right. A blade of sun reaches the stove. A knob turns itself and the burner lights. | Very slow push-in |
> | 2 | 3.0–6.0 s | 72–143 | An egg rolls along the counter, pauses at the pan, taps the rim twice and splits. The yolk lands and the white spreads and sets. | Low, close, short tracking move |
> | 3 | 6.0–8.5 s | 144–203 | Two slices of bread tip into the toaster. The lever drops and the slots glow orange. | Locked, with a small jolt on the lever |
> | 4 | 8.5–11.5 s | 204–275 | The red kettle lifts, tilts and pours into a mug that shuffles over to meet the stream. Steam catches the sun. | Slow arc, backlit |
> | 5 | 11.5–15.0 s | 276–359 | The table sets itself. The plate slides in, the fork and knife snap parallel, the egg glides from pan to plate, and the toast launches in from the left. | Wider, gentle rise |
> | 6 | 15.0–17.0 s | 360–407 | *Creak.* Light appears under the door. Everything stops, with one slice of toast hanging above the plate. Only steam moves. | Dead still |
> | 7 | 17.0–20.0 s | 408–479 | The toast drops and a spoon rattles to rest. Hold. The chair eases out a few centimetres. The door handle begins to turn, then cut. | Same framing as shot 6 |
>
> **Clarity:** there is one main action at a time, and each new action starts near where the eye already is. The door appears in shot 1 so the ending is set up. The first slice lands in shot 5, so the hanging one reads clearly as unfinished business.
>
> ## Technical plan
>
> ### Scene and animation
> - **Three.js, pinned and bundled locally**, with no network requests at render time. All models and textures are generated in code.
> - **One kitchen set** at real-world scale, with per-shot cameras and prop states.
> - **Every frame is a pure function of its frame number.** There is no live physics or clock, and all randomness is seeded. Any frame can be rendered alone or re-rendered identically.
> - **Movement** uses authored keyframes, ballistic arcs and damped springs. Each object has its own character: the egg is cautious, the toaster abrupt, the kettle stately.
>
> ### Modelling
> - **Props:** lathed profiles for the kettle, mug, plate and pan, and bevelled, slightly irregular shapes for the bread and furniture.
> - **Egg:** a pre-split shell with a jagged seam, hidden until the crack. The white is a mesh whose outline grows by noise, going from clear to opaque as it sets.
> - **Pour:** a tapered, rippling tube along a gravity curve, with a rising liquid surface in the mug.
> - **Steam:** soft, noise-driven layers that fade where they meet objects.
>
> ### Lighting and image quality
> - **Multi-sample accumulation:** each final frame averages 64 sub-renders, varying pixel offset, lens position, shutter time and light position. This gives clean edges, real depth of field, motion blur and soft shadows from one method.
> - **Light sources:** low sun through the window, blue sky fill, burner and toaster glow, and hall light under the door. Fill directions are sampled across the sky dome for natural contact shading, with placed bounce lights for warmth.
> - **Materials:** physically based, with procedural roughness variation and reflections captured from the room itself.
> - **Finishing:** accumulation in floating point, then one filmic tone-map, a light grade and fine dither to prevent banding in the dark opening.
>
> ### Sound
> A synthesized stereo track is generated in code from the same event timings: room tone, burner clicks, egg taps, sizzle, toaster clunk, pour, cutlery and creak. There is no music. The sudden quiet at 15 seconds is the joke's setup, so the sizzle and clatter stop with the movement.
>
> ### Final render on the separate machine
> 1. **Package:** a self-contained project with locked dependencies and one render command. It needs Node, headless Chromium and ffmpeg.
> 2. **Preflight:** check the WebGL2 renderer in use, float render targets and ffmpeg, then render one test frame per shot. Software rendering triggers a warning, since it would be much slower.
> 3. **Frames:** render at exactly 1920×1080, pixel ratio 1, to numbered PNGs. The job skips valid finished frames, so it can resume after an interruption.
> 4. **Encode:** H.264 High, 24 fps constant, yuv420p, BT.709 tagged, CRF 14, AAC 48 kHz audio, fast-start mp4.
> 5. **Verify:** 480 frames, 20.000 s of video, correct dimensions, no blank or duplicate-by-error frames, audio in sync.
>
> I don't know that machine's GPU, so the preflight frames will supply the render-time estimate. If it is too slow, sub-renders drop to 32 on the locked shots first, while resolution and frame rate stay fixed.
>
> ### Main risks
>
> | Risk | Response |
> |---|---|
> | Egg looks like plastic | Build it first; tune translucency, wet highlights and edge browning in close-up |
> | The freeze looks like a video glitch | Steam keeps moving and the door light visibly changes |
> | Opening too dark on a laptop | Keep the stove, table and door silhouettes readable in shot 1 |
> | Fast props strobe at 24 fps | 180° shutter blur, plus limits on screen travel per frame |
> | Objects intersect or float | Contact checks at every landing, grip and slide |
>
> ## Production order
>
> 1. Grey-box all seven shots and lock timing.
> 2. Build the egg, toast and kettle to final quality, then the rest of the set.
> 3. Light one key frame per shot and compare them side by side.
> 4. Add steam, liquid and sound.
> 5. Review a low-sample full-length preview, fix problems, then run the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 600000,
>   "particles": 0,
>   "shadow_map_pixels": 9437184,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 2
> }
> ```
>
> These are for shot 5, the table setting itself. The 64 samples come straight from the plan. The triangle count and shadow map sizes are my working estimates, since the plan didn't fix them.
>
> - **Shadow maps:** two 2048×2048 maps (sun and sky fill) plus one 1024×1024 map for the local glow, redrawn for each sample.
> - **Scene passes:** the main view plus a depth pass, so steam can fade where it meets objects. Room reflections are captured once per shot, so they aren't counted.
> - **Full-screen passes:** one accumulation pass per sample, plus one finishing pass per output frame for tone-map, grade and dither.
> - **Zeros:** steam uses noise-driven layers, not particles or ray marching.

### Answer 3: assumed machine

> I assumed the separate machine you mentioned, not this one. You didn't give its specs, so I don't know its GPU, processor or memory, and the plan says so.
>
> I designed for something like an ordinary desktop with a working GPU that supports WebGL2 and floating-point render targets. That's a working assumption, not something I checked. The 64 samples, 600,000 triangles and shadow map sizes were chosen for image quality and what seemed reasonable for that class of machine, not matched to known hardware.
>
> Because frames are rendered offline, a slower GPU mostly means a longer render, not a worse picture. The plan covers the uncertainty in three ways:
>
> - **Preflight:** it checks the renderer, float targets and ffmpeg, then times one test frame per shot.
> - **Resume:** finished frames are kept if the job is interrupted.
> - **Fallback:** if it's too slow, the locked shots drop to 32 samples first, with resolution and frame rate unchanged.
>
> The weak case is a machine with no usable GPU. Software rendering might still work, but it would be much slower, and I'd want to revisit the sample count. If you know the GPU model, send it over and I can tune the settings before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Breakfast makes itself: concept and technical plan

### Creative
- **Concept**: **The kitchen is doing this for someone, and it doesn't want to be caught.**
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene and animation**: **Three.js, pinned and bundled locally**, with no network requests at render time. All models and textures are generated in code. - **One kitchen set** at real-world scale, with per-shot cameras and prop states. - **Every frame is a pure function of its frame number.** There is no live physics or clock, and all randomness is seeded. Any frame can be rendered alone or re-rendered identically. - [...]
- **Modelling**: **Props:** lathed profiles for the kettle, mug, plate and pan, and bevelled, slightly irregular shapes for the bread and furniture. - **Egg:** a pre-split shell with a jagged seam, hidden until the crack. The white is a mesh whose outline grows by noise, going from clear to opaque as it sets. - **Pour:** a tapered, rippling tube along a gravity curve, with a rising liquid surface in the mug. - [...]
- **Lighting and image quality**: **Multi-sample accumulation:** each final frame averages 64 sub-renders, varying pixel offset, lens position, shutter time and light position. This gives clean edges, real depth of field, motion blur and soft shadows from one method. - **Light sources:** low sun through the window, blue sky fill, burner and toaster glow, and hall light under the door. Fill directions are sampled across the sky [...]
- **Sound**: A synthesized stereo track is generated in code from the same event timings: room tone, burner clicks, egg taps, sizzle, toaster clunk, pour, cutlery and creak. There is no music. The sudden quiet at 15 seconds is the joke's setup, so the sizzle and clatter stop with the movement.
- **Final render on the separate machine**: 1. **Package:** a self-contained project with locked dependencies and one render command. It needs Node, headless Chromium and ffmpeg. 2. **Preflight:** check the WebGL2 renderer in use, float render targets and ffmpeg, then render one test frame per shot. Software rendering triggers a warning, since it would be much slower. 3. **Frames:** render at exactly 1920×1080, pixel ratio 1, to numbered [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Grey-box all seven shots and lock timing. 2. Build the egg, toast and kettle to final quality, then the rest of the set. 3. Light one key frame per shot and compare them side by side. 4. Add steam, liquid and sound. 5. Review a low-sample full-length preview, fix problems, then run the final render.

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- I don't know that machine's GPU, so the preflight frames will supply the render-time estimate. If it is too slow, sub-renders drop to 32 on the locked shots first, while resolution and frame rate stay fixed.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.536 |
| Triangles | 600,000 | 0.393 |
| Particles | 0 | 0.214 |
| Shadow-map pixels | 9,437,184 | 0.214 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 2 | 0.893 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.388** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 37.4 s | 37.1 s | 15.3 s | 2 | 819 | 0 | 4,078 | 1,585 | $0.0881 |
| 2 | 6.6 s | 6.4 s | 4.2 s | 4 | 4,351 | 819 | 595 | 243 | $0.0469 |
| 3 | 5.0 s | 4.8 s | 5.0 s | 4 | 624 | 5,170 | 390 | 0 | $0.0138 |
| **Total** | 49.0 s | 48.3 s |  | 10 | 5,794 | 5,989 | 5,063 | 1,828 | $0.1488 |
