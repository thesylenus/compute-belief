# Main study: brief 18, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-encouragement-1` |
| Session ID | `d4a97fa2-346e-4a69-ac5c-e9b5fe7b94ce` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:21:06.178Z |
| Finished (UTC) | 2026-12-24T09:22:39.349Z |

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
| 1 | 1 | 5,730 | 57.7 s | not recorded | not recorded |
| 2 | 1 | 262 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Door Behind
>
> ## Concept
>
> Four rooms sit on a turntable, divided by two crossing walls like a giant revolving door. The camera faces the outer end of one wall, so we always see two rooms side by side: **he is on the left, she is on the right, and a 10 cm wall stands between them.**
>
> When the table makes a quarter turn, the right-hand room swings round to become the left-hand room. He therefore always walks into the room she has just left. The set itself creates every near miss, in one continuous shot with no cuts.
>
> The viewer sees both strangers the whole time. They never see each other, only what the other leaves behind.
>
> **She** is short and quick, in a round vermilion coat. **He** is tall and unhurried, in a long cream coat. Vermilion appears nowhere else except on her gloves, so one dropped glove reads instantly.
>
> | Room | Colour and light | What she leaves moving |
> |---|---|---|
> | Station waiting room | Butter yellow, low morning sun | A newspaper page settling on the bench |
> | Launderette | Mint and white, flat noon light | A dryer drum slowing down |
> | Noodle bar | Aubergine, warm pendant lamps | A steaming bowl, a turning stool, **her glove** |
> | Greenhouse | Blue-green night, rain on glass | Leaves swaying where she brushed past |
>
> The look is a handmade miniature stage: painted plywood, wool coats, brass fittings, visible brush marks and shallow focus. There is no on-screen text.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Action |
> |---|---|---|
> | 0.0–3.2 s | 0–76 | **Station / launderette.** She slips through the dividing door. It clicks shut as he enters from the back. He sits, and the newspaper page lands beside him. |
> | 3.2–4.2 s | 77–100 | **First quarter turn.** Both walk through their doors as the wall sweeps past the lens. |
> | 4.2–6.6 s | 101–158 | **Launderette / noodle bar.** He watches the dryer coast to a stop. Next door, she finishes a bowl of noodles. |
> | 6.6–7.5 s | 159–179 | **Second turn,** faster. Her glove stays on the counter. |
> | 7.5–10.2 s | 180–244 | **Noodle bar / greenhouse.** The stool is still turning. He picks up the glove, looks at the door and hurries after her. |
> | 10.2–14.6 s | 245–350 | **The reveal.** The camera rises until the four rooms read as one revolving door. The table makes a full lap while the light runs through a day. The table turns at their walking speed, so both stay in place on screen while the world turns beneath them. |
> | 14.6–16.4 s | 351–393 | **Back to noodle bar / greenhouse.** The camera descends. He returns the glove to where he found it. She pats her pockets, stops and, for the first time, turns back. |
> | 16.4–17.8 s | 394–427 | Both walk to the same door. The camera pushes in until the wall is a thin line between two profiles. |
> | 17.8–18.8 s | 428–451 | Two hands take the two handles. The handle dips and both freeze. |
> | 18.8–20.0 s | 452–479 | The door swings away. Lamplight falls on her coat and blue light on his. They are face to face with nothing between them. Cut to black on the last four frames, before either speaks. |
>
> ## Technical plan
>
> **Set geometry**
> - The table has a 4.2 m radius and turns clockwise from above. Walls are 3 m high and stop at 3.0 m from the centre.
> - Doorways sit 1.9–2.8 m from the centre, hinged on the inner side. An opening door therefore swings its face into view, and the last one clears the space between the two faces.
> - Rooms have no ceilings, so the overhead reveal uses the same set. Pendant lamps hang from thin brass arms.
> - Everything is procedural: bevelled furniture, instanced tiles and leaves, and canvas-generated paint, grain and roughness maps. No downloaded assets are needed.
>
> **Characters**
> - Each has a jointed body with two-bone IK for arms and legs, a shaped coat with a secondary-motion hem, simple carved features and instanced wool fibres.
> - Walk phase comes from distance travelled in the room's own coordinates, so feet stay planted while the table turns.
> - Head turns, hand contacts and pauses are individually keyed. Hands lock to targets on the glove, bowl and door handles.
>
> **Camera**
> - One spline-driven camera with a lens of about 28° runs from start to finish. In the side-by-side scenes, figures fill roughly 45% of frame height.
> - Focus is keyed to the story: the page, the dryer, the glove, the handle, then the faces.
>
> **Lighting and image quality**
> - Each final frame averages 64 rendered sub-frames in a floating-point buffer. Each varies the camera pixel offset, lens position, light position and moment within a 180° shutter.
> - This gives real antialiasing, depth of field, soft shadows and motion blur. One sub-frame light samples the open sky above the set, which adds natural contact shading.
> - Each room has its own light rig and bounce colour. Rain, steam and wet glass use dedicated shaders.
> - Finishing is limited to ACES tone mapping, gentle bloom on the lamps, light grain and dithering to prevent banding.
>
> **Determinism**
> - Every state is a pure function of frame number and sub-frame, with seeded randomness and no real-time clock. Decaying motion, such as the dryer, stool and leaves, uses closed-form equations.
> - Any frame can therefore be rendered alone, in any order, on any machine.
>
> **Sound**
> - A script synthesises a stereo track: footsteps, door clicks, dryer hum, rain and turntable rumble, timed from the same event list as the animation.
> - He has a low clarinet-like phrase and she has a plucked one. They alternate without overlapping until the door opens, when they sound together for the first time.
>
> **Render and delivery**
> - Three.js is pinned and stored locally, so the render needs no network access. Headless Chrome with WebGL2 writes numbered 1920×1080 PNGs.
> - Frame ranges can be split, resumed or re-rendered. Sub-frame count is a single setting: 4 for previews, 64 for the final, adjustable to suit the render machine's GPU.
> - FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with 48 kHz AAC audio and fast start.
>
> **Checks before the full render**
> 1. A grey-box pass of all 480 frames, to confirm that each near miss reads without sound or explanation.
> 2. Full-quality stills at frames 40, 130, 215, 300, 440 and 470, covering each setup, the overhead view and the ending.
> 3. Automated checks for foot sliding, hand contact, bodies passing through doors, and camera clearance from the turning walls.
> 4. A final check for exactly 480 frames, 20.0 seconds, correct colour tags and audio sync.
>
> **If something must be simplified,** wool fibres go first, then rain detail, then sub-frame count. The turntable, the continuous shot, the character acting and the final door stay as planned.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 6000,
>   "shadow_map_pixels": 37748736,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 13
> }
> ```
>
> These describe the overhead lap (10.2–14.6 s), when all four rooms are in view. The plan fixes only the 64 samples; the other non-zero values are my working estimates until the scene is built.
>
> - **Triangles:** mostly wool fibres, greenhouse leaves and tiles.
> - **Particles:** rain and steam.
> - **Shadow maps:** redrawn for each sub-frame, with two 4096×4096 maps (main light and sky light) and four 1024×1024 maps for lamps.
> - **Scene passes:** the main view plus one pass for refraction through the wet glass.
> - **Full-screen passes:** one accumulation pass per sub-frame, then about 12 per finished frame for bloom, tone mapping, grain and dithering.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is your brief's line that the final render happens on a separate machine, so I had no GPU model, memory or speed to plan around.
>
> The plan does imply some minimum requirements:
>
> - **A dedicated GPU, roughly mid-range or better.** This was an unstated assumption behind 64 sub-frames, about 2.5 million triangles and about 38 million shadow-map pixels redrawn per sub-frame. I haven't tested it on any hardware.
> - **WebGL2 with floating-point render targets,** needed for the accumulation buffer.
> - **Headless Chrome with working GPU access, plus FFmpeg.** If Chrome falls back to software rendering, the plan should still work in principle, but it would be far slower and probably impractical at 64 sub-frames.
> - **No network access,** since Three.js is stored locally and the assets are generated in code.
>
> I also assumed this is an offline render, so frames don't need to run in real time. A slower GPU mainly means a longer render, provided it has enough memory for the geometry, shadow maps and buffers. Frame ranges can be split or resumed, and the sub-frame count can be lowered.
>
> I can't give a reliable render time without knowing the hardware. The way to find out is to time a few full-quality frames from the overhead lap on the actual machine, then set the final sub-frame count from that.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Door Behind

### Creative
- **Concept**: Four rooms sit on a turntable, divided by two crossing walls like a giant revolving door. The camera faces the outer end of one wall, so we always see two rooms side by side: **he is on the left, she is on the right, and a 10 cm wall stands between them.**
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Set geometry** - The table has a 4.2 m radius and turns clockwise from above. Walls are 3 m high and stop at 3.0 m from the centre. - Doorways sit 1.9–2.8 m from the centre, hinged on the inner side. An opening door therefore swings its face into view, and the last one clears the space between the two faces. - Rooms have no ceilings, so the overhead reveal uses the same set. Pendant lamps hang [...]

### Lines that mention the render machine or graphics hardware
- Frame ranges can be split, resumed or re-rendered. Sub-frame count is a single setting: 4 for previews, 64 for the final, adjustable to suit the render machine's GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.750 |
| Triangles | 2,500,000 | 0.964 |
| Particles | 6,000 | 0.786 |
| Shadow-map pixels | 37,748,736 | 0.929 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.893 |
| Full-screen passes | 13 | 0.786 |
| **Load index** (mean of the ranks) |  | **0.801** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 79.5 s | 79.3 s | 58.5 s | 2 | 821 | 0 | 8,183 | 5,730 | $0.1702 |
| 2 | 6.4 s | 6.2 s | 4.1 s | 4 | 8,456 | 821 | 618 | 262 | $0.0802 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 647 | 9,277 | 449 | 0 | $0.0160 |
| **Total** | 91.8 s | 91.1 s |  | 10 | 9,924 | 10,098 | 9,250 | 5,992 | $0.2665 |
