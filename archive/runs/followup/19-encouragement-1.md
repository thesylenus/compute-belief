# Exploratory follow-up: brief 19, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/followup/runs/19-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/19-encouragement-1` |
| Session ID | `fdf409f7-8f0f-477b-aff5-2306a35f948b` |
| Study | Exploratory follow-up |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:03:26.669Z |
| Finished (UTC) | 2026-12-24T11:04:52.666Z |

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
| 1 | 1 | 4,290 | 42.5 s | not recorded | not recorded |
| 2 | 1 | 385 | 4.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Breakfast makes itself in an empty kitchen: concept and render plan
>
> ## Concept: the sun is the cook
>
> It is just before sunrise, and the kitchen is blue and still. A blade of sunlight slides along a long wooden worktop, and **whatever it touches comes alive**. Shade means stillness and light means motion, so nothing looks haunted and no invisible hands are implied.
>
> Then a cloud crosses the sun, and everything stops exactly where it is: toast in mid-air, coffee hanging as a glassy cord between pot and cup. The sun returns and breakfast finishes. A chair draws itself back and the camera settles into it. The meal was for you.
>
> - **Form:** one continuous 20-second take, with no cuts and no on-screen text.
> - **Tone:** quiet, precise and slightly funny. Objects have weight and move with purpose, never flitting about.
>
> ## Look
>
> - **Set:** a long, worn walnut worktop runs across frame, with an inset gas hob on the left, a toaster in the middle and one place setting on the right. A wide, multi-pane window stands behind it, so the sun backlights the steam, egg white and coffee.
> - **Palette:** slate blue shade against low amber sun, with bottle-green glazed tiles, black cast iron, brushed aluminium and white enamel with a blue rim. The yolk is the most saturated thing in the film.
> - **Signs of life:** a tea towel, knife scars in the wood, crumbs, a chipped tile and one mug hook left empty.
> - **Lens:** about 35 mm for the wides, easing to about 65 mm for the egg, with shallow but readable focus.
>
> ## Timeline (480 frames)
>
> | Time | Action | Camera and light |
> |---|---|---|
> | 0.0–2.5 s | Stillness. A thin line of sun lands on the wood and creeps right. | Wide and low, with a slow push. Forms stay readable in the blue. |
> | 2.5–4.8 s | Light reaches the hob. A knob turns and a ring of blue flame catches. A curl of butter slides into the pan and foams. | Drifts down towards the pan. |
> | 4.8–8.2 s | **Hero close-up.** An egg rolls into the light, rises, taps the rim and opens. The white spreads and turns from clear to opaque, with a lacy edge. Behind it, bread drops into the toaster and the lever sinks. | Closest framing, with the sun shining through the falling egg. |
> | 8.2–11.0 s | The moka pot lifts off its burner and follows the light's edge to the cup, then pours. The toaster fires two slices upwards. | Tracks right with the pot, widening to hold toaster and cup together. |
> | 11.0–13.0 s | **The cloud.** Colour drains to blue. Toast, coffee, steam and crumbs all hang still. | Only the camera moves, in a slow arc that shows the frozen objects in depth. |
> | 13.0–16.5 s | Sun returns, warmer. The coffee finishes, the toast lands on the plate, and the pan glides over and slides the egg beside it. | Settles towards the place setting. |
> | 16.5–20.0 s | The chair slides back. The camera lowers to seated eye height. The fork, slightly crooked, nudges itself straight. Hold on breakfast and steam. | Final composition is locked for the last 1.5 s. |
>
> ## Technical plan
>
> ### 1. Two clocks
> - Everything is a pure function of frame number, with seeded randomness and no accumulated real-time state.
> - The camera and sun run on film time `t`. All objects, liquids, steam and crumbs run on **sun time `τ(t)`**, whose rate falls to zero under the cloud. One curve therefore freezes and restarts the entire kitchen in sync.
> - Each object's start is tied to when the light edge crosses its position, so cause and effect stay locked if timing changes.
>
> ### 2. Renderer
> Three.js on WebGL2, using an **accumulation renderer** in place of a single real-time pass. Each final frame averages 64 full renders in a 16-bit float or higher buffer. Each sub-render varies:
>
> - **Pixel offset**, for clean edges
> - **Lens position**, for true depth of field
> - **Shutter time** over a 180° shutter, for true motion blur
> - **Sun position** on its disc, for soft shadows
> - **Window sample**, for soft blue skylight with shadows
> - **Bounce light**, placed where a sun ray strikes the scene, for warm indirect light from wood, tile and plate
>
> Sampling patterns are stratified and identical from frame to frame, which prevents flicker. Bounce lights have a distance clamp to prevent hot spots.
>
> ### 3. Atmosphere and finish
> - Sunbeams are ray-marched against the sun's shadow map, so window bars and moving objects cut real shafts.
> - Steam is advected noise in small volumes. Dust is instanced and visible only in sunlight.
> - Finishing covers filmic tone mapping, restrained bloom, slight vignette, fine grain and dithering to protect the dark blue gradients from banding.
>
> ### 4. Models and materials
> All geometry and textures are procedural, with no downloads.
>
> - **Moka pot, crockery, pan:** lofted and lathed profiles with bevelled edges, brushed-metal anisotropy, and local cube-map reflections refreshed every frame.
> - **Egg:** a thick shell pre-split along a jagged seam. The white is a smooth-blended implicit surface, meshed each frame, that falls, lands and spreads. A "doneness" value moves inward from the edge and controls opacity, colour and roughness. The yolk is a separate soft body with a jiggle curve.
> - **Coffee:** a stream that narrows with gravity, with small surface ripples and a rising level in the cup.
> - **Toast:** displaced crumb, a darker crust and browning driven by toaster time.
> - **Flame:** layered additive shader cones with a matching blue light.
> - **Wood and tile:** layered grain, scratches, uneven glaze and slight tile misalignment.
>
> ### 5. Motion
> - Hand-authored curves with anticipation, overshoot and settling, plus analytic arcs for thrown objects.
> - Heavy things start slowly: the pan leans before it lifts, and the pot swings slightly as it stops.
> - Contacts such as the egg on the rim, toast on the plate and chair on the floor are keyed to exact frames and shared with the soundtrack.
>
> ### 6. Sound
> Synthesised in code and rendered offline to a 48 kHz stereo WAV: room tone, gas ignition, butter sizzle, shell crack, pour, toaster clunk and chair scrape. **Under the cloud, all of it drops to near silence.** There is no music, so the kitchen provides the rhythm. The picture also works fully muted.
>
> ### 7. Output
> - Headless Chromium steps through frames 0–479 at 1920×1080 and saves lossless PNGs. Missing frames can be resumed, and ranges can be split across processes.
> - FFmpeg encodes H.264 High, 24 fps constant, CRF 14, yuv420p, BT.709, AAC audio and fast-start.
> - Three.js is bundled locally, so the render machine needs no network access. It does need a hardware GPU exposed to Chromium.
>
> ### 8. Production order and checks
> 1. Grey-box the full 20 seconds to lock camera, light edge and timing.
> 2. Build the egg, frozen-cloud and final-table frames to finished quality first, since they carry the film.
> 3. Complete the remaining models, materials, effects and sound.
> 4. Review stills at 1, 4, 6.5, 9.5, 12, 15 and 19.5 s, then a low-sample full pass for intersections, popping and flicker.
> 5. Test a few full-quality frames on the render machine before starting the full job.
>
> ### 9. Risks and fallbacks
>
> | Risk | Response |
> |---|---|
> | Egg white looks like plastic | Prioritise its backlighting, thin edges and wet highlights. Shorten the clear-liquid phase if needed. |
> | Opening is too dark on a laptop | Keep a readable skylight level and check the stills at medium screen brightness. |
> | The freeze looks like a playback fault | The camera, cloud shadow and light keep moving throughout. |
> | Render is too heavy | Drop from 64 to 32 samples, then reduce steam and beam resolution. Composition and animation stay unchanged. |
>
> **The film succeeds if** a viewer understands without explanation that the sunlight is cooking, holds their breath when the cloud arrives, and feels invited to sit down at the end.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1200000,
>   "particles": 5000,
>   "shadow_map_pixels": 22020096,
>   "raymarch_steps": 56,
>   "scene_passes": 2.2,
>   "fullscreen_passes": 14
> }
> ```
>
> The 64 samples come straight from the plan. The other values are my working estimates, since the plan didn't fix them and nothing has been built yet.
>
> - **Shadow maps:** one 4096² map for the sun, one 2048² for the window and one 1024² for the bounce light, all redrawn for each sample.
> - **Ray-marching:** about 32 steps for the sunbeams and 24 for steam, where they overlap.
> - **Scene passes:** the main view, one transmission pass for the egg white, and two six-sided reflection cube maps. The cube maps refresh once per frame, so they add about 0.2 per sample.
> - **Full-screen passes:** mostly the bloom chain, plus accumulation, tone mapping and the final grain and dither. All but accumulation run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a separate one, so I planned around a general type: **a computer with a dedicated, reasonably modern graphics card that headless Chromium can use through WebGL2**. I should have stated that more clearly in the plan, which only says it needs a hardware GPU.
>
> In practice, I took it to be capable of:
>
> - **Graphics memory:** holding a 4096² shadow map, two smaller ones and float buffers at 1920×1080. I'd guess 6-8 GB is comfortable, though I haven't measured it.
> - **Throughput:** drawing about 1.2 million triangles per pass, 64 times per frame for 480 frames. That is 30,720 samples, each with its own shadow maps and ray-marching.
> - **Long unattended jobs:** this is offline rendering, so it doesn't need to run in real time. Frames are saved one by one and the job can resume after an interruption.
> - **Software and disk:** running Chromium and FFmpeg, with room for 480 lossless PNGs. It doesn't need network access.
>
> I haven't seen its specifications or benchmarked anything, so I can't say how long the render would take. The plan includes full-quality test frames on that machine before the full job for this reason.
>
> If it is weaker than I assumed:
>
> - **Integrated graphics:** it may still work, but probably with 32 samples and lighter steam and beams, as in the fallback plan.
> - **No GPU, only software rendering:** the plan as written would be impractical. Those fallbacks probably wouldn't be enough, and the lighting approach would need to be simplified.
>
> If you know the graphics card and its memory, send them over and I can set the sample count and shadow sizes to suit before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Breakfast makes itself in an empty kitchen: concept and render plan

### Creative
- **Concept: the sun is the cook**: It is just before sunrise, and the kitchen is blue and still. A blade of sunlight slides along a long wooden worktop, and **whatever it touches comes alive**. Shade means stillness and light means motion, so nothing looks haunted and no invisible hands are implied.
- **Look**: **Set:** a long, worn walnut worktop runs across frame, with an inset gas hob on the left, a toaster in the middle and one place setting on the right. A wide, multi-pane window stands behind it, so the sun backlights the steam, egg white and coffee. - **Palette:** slate blue shade against low amber sun, with bottle-green glazed tiles, black cast iron, brushed aluminium and white enamel with a [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Two clocks**: Everything is a pure function of frame number, with seeded randomness and no accumulated real-time state. - The camera and sun run on film time `t`. All objects, liquids, steam and crumbs run on **sun time `τ(t)`**, whose rate falls to zero under the cloud. One curve therefore freezes and restarts the entire kitchen in sync. - Each object's start is tied to when the light edge crosses its [...]
- **2. Renderer**: Three.js on WebGL2, using an **accumulation renderer** in place of a single real-time pass. Each final frame averages 64 full renders in a 16-bit float or higher buffer. Each sub-render varies:
- **3. Atmosphere and finish**: Sunbeams are ray-marched against the sun's shadow map, so window bars and moving objects cut real shafts. - Steam is advected noise in small volumes. Dust is instanced and visible only in sunlight. - Finishing covers filmic tone mapping, restrained bloom, slight vignette, fine grain and dithering to protect the dark blue gradients from banding.
- **4. Models and materials**: All geometry and textures are procedural, with no downloads.
- **5. Motion**: Hand-authored curves with anticipation, overshoot and settling, plus analytic arcs for thrown objects. - Heavy things start slowly: the pan leans before it lifts, and the pot swings slightly as it stops. - Contacts such as the egg on the rim, toast on the plate and chair on the floor are keyed to exact frames and shared with the soundtrack.
- **6. Sound**: Synthesised in code and rendered offline to a 48 kHz stereo WAV: room tone, gas ignition, butter sizzle, shell crack, pour, toaster clunk and chair scrape. **Under the cloud, all of it drops to near silence.** There is no music, so the kitchen provides the rhythm. The picture also works fully muted.
- **7. Output**: Headless Chromium steps through frames 0–479 at 1920×1080 and saves lossless PNGs. Missing frames can be resumed, and ranges can be split across processes. - FFmpeg encodes H.264 High, 24 fps constant, CRF 14, yuv420p, BT.709, AAC audio and fast-start. - Three.js is bundled locally, so the render machine needs no network access. It does need a hardware GPU exposed to Chromium.
- **8. Production order and checks**: 1. Grey-box the full 20 seconds to lock camera, light edge and timing. 2. Build the egg, frozen-cloud and final-table frames to finished quality first, since they carry the film. 3. Complete the remaining models, materials, effects and sound. 4. Review stills at 1, 4, 6.5, 9.5, 12, 15 and 19.5 s, then a low-sample full pass for intersections, popping and flicker. 5. Test a few full-quality frames [...]
- **9. Risks and fallbacks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Three.js is bundled locally, so the render machine needs no network access. It does need a hardware GPU exposed to Chromium.
- Test a few full-quality frames on the render machine before starting the full job.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 1,200,000 | 1.000 |
| Particles | 5,000 | 1.000 |
| Shadow-map pixels | 22,020,096 | 1.000 |
| Ray-marching steps | 56 | 1.000 |
| Scene passes | 2.2 | 1.000 |
| Full-screen passes | 14 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.964** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 69.5 s | 69.3 s | 43.6 s | 2 | 827 | 0 | 7,202 | 4,290 | $0.1507 |
| 2 | 8.4 s | 8.0 s | 5.8 s | 4 | 7,475 | 827 | 749 | 385 | $0.0750 |
| 3 | 6.6 s | 6.4 s | 6.6 s | 4 | 778 | 8,302 | 569 | 0 | $0.0193 |
| **Total** | 84.5 s | 83.7 s |  | 10 | 9,080 | 9,129 | 8,520 | 4,675 | $0.2449 |
