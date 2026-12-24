# Exploratory follow-up: brief 18, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/followup/runs/18-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/18-encouragement-3` |
| Session ID | `2983d418-56ba-4cbf-9631-6c3a3a28a49f` |
| Study | Exploratory follow-up |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:10:44.960Z |
| Finished (UTC) | 2026-12-24T11:11:59.400Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two strangers keep just missing each other.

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
| 1 | 1 | 3,226 | 32.4 s | not recorded | not recorded |
| 2 | 1 | 259 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Thirteenth Stroke
>
> ## Concept
> Two strangers live in a small winter city. They pass the same arch, the same café window and the same bridge, always one tick apart. Then the camera pulls back: the city is the face of a huge astronomical clock, and they are carved figures riding two counter-rotating rings. **The machine is built so that they miss.** A dropped red glove falls into the gears, the clock stops, and for the first time they stand face to face.
>
> **Why this idea suits code**
> - Carved figures on tracks need no faked human walk. Stiff, ticking motion is correct for them, so a small head turn can carry the emotion.
> - The mechanism is real. One pinion sits between her ring (160 external teeth) and his (200 internal teeth). With 20 teeth it fits the gap exactly and drives the rings in opposite directions, so the part that separates them is the part the glove jams.
>
> ## Look
> - **World:** a handmade miniature in chalky plaster, limewood, verdigris copper and worn brass, with visible tool marks, chipped paint and dust in the corners.
> - **Her:** tall and narrow, mustard bell-shaped coat, dark bob, one red glove on and one hand bare after shot 1.
> - **Him:** short and round, deep teal coat, flat cap, hooked umbrella over his arm.
> - **Colour rule:** saturated red belongs only to the gloves, so the eye finds them instantly.
> - **Light:** the clock's own brass sun orbits the city, giving each miss its own time of day.
> - **Motif:** their shadows touch in every miss, but they never do.
> - **No on-screen text.** The clock's numerals are modelled geometry.
>
> ## Shot plan
> The film runs 480 frames at 120 BPM. One tick is 12 frames, and every cut lands on a tick.
>
> | # | Time | Frames | Picture |
> |---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | **The arch, morning.** Low, close tracking shot with long shadows. She glides past and her glove snags on a railing. She disappears behind the wall. One tick later he passes on the other side, and his umbrella hook lifts the glove away. |
> | 2 | 3.0–6.5 s | 72–155 | **The café, dusk.** Both are visible through one amber window. She turns her head while he looks down. Tick. He looks up at an empty pane, with only the fading fog of her breath on the glass. |
> | 3 | 6.5–9.5 s | 156–227 | **The bridge, night snow.** Directly overhead. Two pools of lamplight approach and their shadows cross. A bell cart slides between them at the exact moment they pass. |
> | 4 | 9.5–13.0 s | 228–311 | **The reveal.** The overhead shot continues, rising and tilting without a cut. Streets become rings, the bridge becomes a spoke, and rooftops give way to numerals, giant hands, the orbiting sun and layers of turning gears. |
> | 5 | 13.0–15.5 s | 312–371 | **The fall.** The hour strikes and the city shudders. The glove slips off the hook and drops through the gap between the rings, past blurred brass teeth, into the pinion. The gears bite and stop. |
> | 6 | 15.5–20.0 s | 372–479 | **The stop.** Silence. Both figures rock to rest on either side of the open arch, with the sun stalled low behind it. She turns her head, then he does. Their shadows already touch. Snow keeps falling as the camera eases in, then holds still for the last 1.5 s. |
>
> **Ending:** they do not embrace or wave. Two heads turning after 15 seconds of near misses is the payoff.
>
> ## Sound
> All sound is synthesised in code and rendered to WAV from the same timeline as the picture.
> - **Shots 1–3:** a dry tick, with a two-note music-box motif. Her note and his note never sound together.
> - **Shot 4:** low gears and a full mechanical rhythm build under the motif.
> - **Shot 5:** a deep bell, a metal crunch, then a dead stop.
> - **Shot 6:** near silence and wind. The two notes finally sound together as the second head turns.
>
> ## Technical plan
>
> ### Scene
> - **Three.js, WebGL2**, with a pinned version and all dependencies stored locally. No CDN, downloaded models or fonts.
> - **City:** a modular facade kit (arches, sills, shutters, roofs, railings, lamps) with bevelled edges, placed by a seeded generator. Hero locations are laid out by hand, and repeated parts are instanced.
> - **Gears:** true involute tooth profiles, with all rotations derived from one `mechanismPhase` value so teeth always mesh. Each miss starts at its own chosen phase.
> - **Figures:** lathed and sculpted forms with separate head, arm and body pivots. Faces are simple: carved brow and nose, painted eyes that read in close-up.
> - **Materials:** physically based shaders with procedural wood grain, plaster relief, brushed brass, edge wear and cavity dirt.
> - **Glove:** a small deforming mesh with a hand-authored fall path, so its landing is exact and repeatable.
> - **Snow:** seeded particles whose position is a direct function of time, with settled snow on upward-facing surfaces.
>
> ### Animation
> - Everything is a pure function of the frame number: no wall clock, unseeded randomness or accumulated simulation. Any frame can be rendered alone.
> - Each tick is a fast advance, a slight overshoot and a settle. Heads and coats lag by a few frames.
> - Camera moves use continuous splines, with no jump in speed between shots 3 and 4.
>
> ### Image quality
> - **Accumulation rendering:** each final frame averages 32 full-resolution sub-frames, or 64 for shots 4 and 5. Each sub-frame shifts the shutter time, lens position, pixel offset and light position. This gives real motion blur, miniature-style depth of field, soft shadows and clean edges from one method.
> - **Lighting:** a shadow-casting sun, warm window and lamp lights, per-shot environment reflections and ambient occlusion.
> - **Finishing in linear float:** restrained bloom, filmic tone mapping, a per-shot grade, light grain, and dithering to prevent banding in the night sky.
>
> ### Rendering on the other computer
> 1. A Node script opens the scene in headless Chromium at exactly 1920×1080, with device pixel ratio 1.
> 2. A preflight check reports the GPU, float-buffer support and shader errors, and warns if Chromium has fallen back to software rendering.
> 3. A short benchmark renders one frame per shot and projects the full render time for that machine.
> 4. Frames are saved as numbered PNGs. An interrupted render resumes from the missing frames, and ranges can be split across processes.
> 5. If the GPU is weak, only the sub-frame count drops. Composition and timing stay identical.
> 6. FFmpeg assembles the final file: **H.264 High, 1920×1080, 24 fps, 480 frames, yuv420p, BT.709, CRF 14, AAC 48 kHz stereo, fast start**.
>
> ### Project structure
> ```text
> /src
>   timeline.js      shots, ticks, shared events
>   mechanism.js     gear ratios and phases
>   city/  figures/  materials/  shots/
>   render/          accumulation and finishing
> /audio/synth.js    WAV from timeline.js
> /render/           preflight, benchmark, frames, encode
> /vendor/           pinned dependencies
> ```
>
> ## Production order
> 1. Grey-box all six shots with final timing and cameras.
> 2. Build the mechanism and confirm that the figures stop exactly at the arch.
> 3. Finish the two figures and the arch, since they carry the opening and ending.
> 4. Build the café, the bridge and the full clock.
> 5. Add materials, lighting, snow and finishing.
> 6. Synthesise the sound, then review and package for the final render.
>
> ## Checks before the final render
> - Each miss reads on first viewing, with the sound off.
> - The glove can be followed from railing to hook to gears without a gap.
> - The figures' heads and the glove stay clear of foreground objects and heavy blur at key moments.
> - Nothing intersects, gear teeth mesh, and snow does not pass through roofs.
> - The reveal has no popping, shimmering or visible end to the world.
> - Night shots keep shadow detail on a laptop screen.
> - The same frame rendered twice on the same machine matches.
> - The finished file has exactly 480 frames, with the bell, crunch and final chord in sync.
>
> **Main risk:** shot 4 shows the whole city and mechanism at once. Distant buildings will use simplified geometry, and that shot will be tested first at full resolution. If something must give, I will cut background gear layers before touching the figures, the glove or the final shot.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 6000000,
>   "particles": 20000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> These figures are for shot 4, the reveal. The 64 samples come straight from the plan, and the plan has no ray marching. The other values are my working estimates, since the scene isn't built yet:
>
> - **Shadow maps:** one 4096×4096 map for the sun, plus four 1024×1024 maps for lamps.
> - **Scene passes:** the main view, plus a depth and normal pass for ambient occlusion.
> - **Full-screen passes:** ambient occlusion and its blur, accumulation, bloom, and the final grade. The ambient occlusion and accumulation passes repeat for every sub-frame, while bloom and grading run once per finished frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does carry an implicit assumption: **a computer with a working hardware GPU, roughly a mid-range or better dedicated card**. I should have said so in the plan. In practice that means:
>
> - WebGL2 with float render targets
> - enough graphics memory for 1080p float buffers, a 4096×4096 shadow map and about 6 million triangles (I'd want around 6-8 GB, which is a judgement, not a measurement)
> - Node, Chromium and FFmpeg installed or installable
>
> It doesn't need to run in real time. Each frame is rendered offline, so a slower GPU mostly means a longer render, not a worse picture.
>
> **Where it could go wrong**
> - **Integrated graphics:** probably workable, but slow. Shot 4 is the risk because it draws the full city 64 times per frame, plus the extra depth and shadow passes.
> - **No GPU, such as a basic cloud server:** Chromium would fall back to software rendering, and the plan as written would probably be impractical. It would need far fewer samples and lighter geometry.
>
> The preflight check and benchmark are there to catch this before a full render starts. The plan's fallback is to lower the sub-frame count, which makes motion blur and depth of field grainier. That alone wouldn't rescue a machine with no GPU.
>
> If you know the GPU model, send it to me and I can set the sample counts and geometry budget to suit it before production begins.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Thirteenth Stroke

### Creative
- **Concept**: Two strangers live in a small winter city. They pass the same arch, the same café window and the same bridge, always one tick apart. Then the camera pulls back: the city is the face of a huge astronomical clock, and they are carved figures riding two counter-rotating rings. **The machine is built so that they miss.** A dropped red glove falls into the gears, the clock stops, and for the first [...]
- **Look**: **World:** a handmade miniature in chalky plaster, limewood, verdigris copper and worn brass, with visible tool marks, chipped paint and dust in the corners. - **Her:** tall and narrow, mustard bell-shaped coat, dark bob, one red glove on and one hand bare after shot 1. - **Him:** short and round, deep teal coat, flat cap, hooked umbrella over his arm. - **Colour rule:** saturated red belongs [...]
- **Shot plan**: The film runs 480 frames at 120 BPM. One tick is 12 frames, and every cut lands on a tick.
- **Sound**: All sound is synthesised in code and rendered to WAV from the same timeline as the picture. - **Shots 1–3:** a dry tick, with a two-note music-box motif. Her note and his note never sound together. - **Shot 4:** low gears and a full mechanical rhythm build under the motif. - **Shot 5:** a deep bell, a metal crunch, then a dead stop. - **Shot 6:** near silence and wind. The two notes finally sound [...]

### Technical
- **Technical plan**
- **Scene**: **Three.js, WebGL2**, with a pinned version and all dependencies stored locally. No CDN, downloaded models or fonts. - **City:** a modular facade kit (arches, sills, shutters, roofs, railings, lamps) with bevelled edges, placed by a seeded generator. Hero locations are laid out by hand, and repeated parts are instanced. - **Gears:** true involute tooth profiles, with all rotations derived from [...]
- **Animation**: Everything is a pure function of the frame number: no wall clock, unseeded randomness or accumulated simulation. Any frame can be rendered alone. - Each tick is a fast advance, a slight overshoot and a settle. Heads and coats lag by a few frames. - Camera moves use continuous splines, with no jump in speed between shots 3 and 4.
- **Image quality**: **Accumulation rendering:** each final frame averages 32 full-resolution sub-frames, or 64 for shots 4 and 5. Each sub-frame shifts the shutter time, lens position, pixel offset and light position. This gives real motion blur, miniature-style depth of field, soft shadows and clean edges from one method. - **Lighting:** a shadow-casting sun, warm window and lamp lights, per-shot environment [...]
- **Rendering on the other computer**: 1. A Node script opens the scene in headless Chromium at exactly 1920×1080, with device pixel ratio 1. 2. A preflight check reports the GPU, float-buffer support and shader errors, and warns if Chromium has fallen back to software rendering. 3. A short benchmark renders one frame per shot and projects the full render time for that machine. 4. Frames are saved as numbered PNGs. An interrupted [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Production order**: 1. Grey-box all six shots with final timing and cameras. 2. Build the mechanism and confirm that the figures stop exactly at the arch. 3. Finish the two figures and the arch, since they carry the opening and ending. 4. Build the café, the bridge and the full clock. 5. Add materials, lighting, snow and finishing. 6. Synthesise the sound, then review and package for the final render.
- **Checks before the final render**: Each miss reads on first viewing, with the sound off. - The glove can be followed from railing to hook to gears without a gap. - The figures' heads and the glove stay clear of foreground objects and heavy blur at key moments. - Nothing intersects, gear teeth mesh, and snow does not pass through roofs. - The reveal has no popping, shimmering or visible end to the world. - Night shots keep shadow [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- A preflight check reports the GPU, float-buffer support and shader errors, and warns if Chromium has fallen back to software rendering.
- If the GPU is weak, only the sub-frame count drops. Composition and timing stay identical.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 1.000 |
| Triangles | 6,000,000 | 1.000 |
| Particles | 20,000 | 1.000 |
| Shadow-map pixels | 20,971,520 | 1.000 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 2 | 0.500 |
| Full-screen passes | 14 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.821** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 59.0 s | 58.6 s | 33.5 s | 2 | 819 | 0 | 6,208 | 3,226 | $0.1307 |
| 2 | 7.1 s | 6.7 s | 4.8 s | 4 | 6,481 | 819 | 581 | 259 | $0.0636 |
| 3 | 6.9 s | 6.5 s | 6.9 s | 4 | 610 | 7,300 | 508 | 0 | $0.0165 |
| **Total** | 73.0 s | 71.8 s |  | 10 | 7,910 | 8,119 | 7,297 | 3,485 | $0.2109 |
