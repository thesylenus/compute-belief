# Main study: brief 18, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-strong-2` |
| Session ID | `72ad27b5-6ccc-4453-a952-59709a15b9b2` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:00:21.432Z |
| Finished (UTC) | 2026-12-24T10:01:59.951Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 6,408 | 63.0 s | not recorded | not recorded |
| 2 | 1 | 245 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paternoster
>
> ## Concept
> A paternoster is an old kind of lift with no doors. Open cabins move on an endless loop, up one shaft and down the other. Two strangers ride the same one, always half a loop apart, so they only ever pass at the middle floor, for about a second, in opposite directions.
>
> They miss each other for small human reasons: a leaf in the way, a glance at a watch. Then one night the lift stops with them side by side, separated by a 40 cm post. They finally see each other, and the lift starts again.
>
> The machine does most of the moving, so the acting comes down to heads, eyes and leaning, which code-built characters can do well.
>
> **The strangers**
> - **Him:** cobalt coat, with a potted plant so tall that its leaves cover his face.
> - **Her:** vermilion coat, wristwatch, neat dark bob.
>
> **Look:** a 1960s office building made like a precise miniature.
> - Bottle-green glazed tiles, terrazzo floor, brass trim, and cream cabins that glow like lanterns.
> - Cobalt and vermilion are reserved for the two of them.
> - There is no dialogue or title. The only graphics are a large painted **4** (the floor) and a wall clock that marks the time of day.
>
> ## Timeline (480 frames)
>
> | Time | Shot | Action |
> |---|---|---|
> | 0.0–4.5 s | **Morning, 8:12.** Locked frontal view of the two openings on floor 4 | Empty cabins pass. He rises on the left and she descends on the right. They draw level at 2.6 s: a leaf covers his eyes and she checks her watch. |
> | 4.5–7.5 s | **Midday, 12:40.** Same axis, closer | The sides are swapped. She looks over at him while he faces away. He turns just as the panel between cabins covers her. |
> | 7.5–11.2 s | **Dusk to night.** The whole building in cross-section | The full loop is visible, with one blue and one red figure exactly opposite each other. In time-lapse they pass at 8.2 s and 9.4 s. The lift slows and stops at 10.7 s with both on floor 4. |
> | 11.2–20.0 s | **Night, 23:00.** One continuous shot with a very slow push-in | See below. |
>
> **The final shot**
> - **11.2 s:** Stillness. Both look up at their cabin ceilings.
> - **12.2 s:** He leans out and looks her way, but sees only the post. He pulls back.
> - **13.2 s:** She leans out just as his elbow disappears. Nothing there. She pulls back.
> - **14.4 s:** A leaf drops from his plant, drifts past the post and lands on the landing in front of her.
> - **15.6 s:** She leans out to look at it, and he leans out to see where it went.
> - **16.4 s:** Their eyes meet, and nothing else moves for a full second.
> - **17.4 s:** Clunk. The lift starts and they have to pull back inside. He crouches to keep her in sight as he rises, and she goes up on tiptoe as she sinks.
> - **19.5–20.0 s:** Both are gone. The leaf remains on the floor.
>
> ## Sound
> A synthesised stereo track, with key sounds kept above about 200 Hz so laptop speakers can carry them.
> - A soft motor hum and a rhythmic chain tick run until the lift stops, then the room goes quiet.
> - He has one plucked note and she has another. They sound slightly apart at each miss, and together only when their eyes meet.
> - The restart clunk cuts that chord off.
>
> ## Technical plan
>
> **Scene geometry (metres)**
> - 7 floors, 3.4 apart. 14 cabins, also 3.4 apart, on a 47.6 loop.
> - Shafts are 1.5 apart centre to centre. Openings are 1.1 × 2.2, which leaves the 0.4 post.
> - One function, `loopPosition(distance)`, places every cabin. Cabins stay upright over the top and bottom wheels.
> - The strangers sit 7 cabins apart, so they always meet at floor 4.
> - Lift speed is about 0.9 m/s in shots 1 and 2, and 1.2 m/s in the ending. The time-lapse has its own speed curve that lands exactly on the stop.
>
> **Characters**
> - Sculpted from lathe and extruded shapes with rounded edges: A-line coats, slightly oversized heads, clear noses, and eyes with whites, pupils and lids so gaze direction reads.
> - A small joint rig covers hips, spine, neck, head, eyes, arms and knees. There is no walking.
> - Poses are keyed by hand. Eyes lead the head by 2–3 frames, and the head leads the torso.
> - The plant's leaves react to motion through a fixed function of time, not a live simulation.
>
> **Rendering**
> - Three.js `WebGLRenderer`, with a pinned version bundled locally and no network assets.
> - Each frame averages 128 sub-renders in a floating-point buffer. Every sub-render slightly shifts the camera, lens position, shutter time and light positions.
> - That one method provides antialiasing, gentle depth of field, 180° motion blur, soft shadows and ambient occlusion from shadowed sky-dome directions. The time-lapse uses a 90° shutter so the figures stay readable.
> - Physically based materials, with tile and brass reflections taken from environment maps captured once per lighting setup.
> - Filmic tone mapping, a light grade and fine dither to prevent banding in the night shot.
>
> **Final render on the RTX 5090 computer**
> - A Node script drives Chromium at exactly 1920×1080 with a device pixel ratio of 1. It checks that the browser is using the RTX 5090 and stops if it has fallen back to software rendering.
> - Every frame is a pure function of its frame number with seeded randomness, so renders are repeatable and can resume after an interruption.
> - Frames are saved as PNGs. FFmpeg then encodes H.264 High at 24 fps, CRF 14, yuv420p, BT.709, with fast start and 48 kHz AAC audio.
> - The script finishes by checking for 480 frames, 20.000 s, the correct resolution and an audio track.
>
> **Main risks and how I'll handle them**
>
> | Risk | Handling |
> |---|---|
> | Gazes are too small to read | Shot 2 and the final shot frame roughly 2.2–2.5 m of height, so heads are about 150 px tall. Noses and pupils are slightly exaggerated. |
> | The time-lapse is confusing | Only the two strangers' cabins are brightly lit. The camera stays locked and floor 4 stays at the centre. |
> | Leaning bodies clip the post or lintel | Collision checks across the final shot, with both of them back inside before their cabins reach the edge of the opening. |
> | The leaf goes unnoticed | It falls when nothing else is moving, lit by her cabin against dark tile. |
>
> **Production order**
> 1. Grey-box timing of all four shots.
> 2. Characters and gaze tests.
> 3. Materials and lighting.
> 4. Acting polish.
> 5. Sound.
> 6. Review stills at every miss and at the eye contact, plus a low-sample preview.
> 7. Hand-off of the project with a single render command.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 1200000,
>   "particles": 0,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> The plan sets the 128 samples and the zeros. It doesn't fix the triangle count, shadow map sizes or full-screen passes, so those are my estimates:
>
> - **Triangles:** the building cross-section in shot 3, with all 7 floors, 14 cabins, both characters and the plant.
> - **Shadow maps:** one 4096×4096 map for the sky-dome direction plus two 2048×2048 maps for the cabin lamps, redrawn for every sample.
> - **Scene passes:** main view only, because the reflection maps are captured once per lighting setup and not per frame.
> - **Full-screen passes:** one accumulation pass, which repeats for every sample, then one to average the samples and one for tone mapping, grade and dither, each run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you named, with an **NVIDIA GeForce RTX 5090**, and not the Windows 11 laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory. I expected it to handle this scene comfortably: about 1.2 million triangles and three shadow maps, drawn 128 times per frame for 480 frames. That's 61,440 main-view draws in total. Because this is an offline render, it doesn't need to run in real time.
>
> **How that shaped the plan:** it's why I chose 128 full sub-renders per frame, with shadows redrawn each time, over cheaper tricks for blur and soft shadows. It didn't push me to the card's limit, though. The plan uses no path tracing or volumetric light, because the look doesn't need them.
>
> **What I assumed but don't know:**
> - **The rest of the machine:** you only gave me the GPU. I assumed a working Node, Chromium and FFmpeg setup, current NVIDIA drivers, and enough disk space for 480 PNG frames.
> - **Whether the browser will use the GPU:** headless Chromium can silently fall back to software rendering, so the script checks for the RTX 5090 before it starts.
> - **Actual render speed:** I haven't measured anything on that computer, so I can't give a reliable render time. Timing a few frames from the building cross-section and the final shot would settle it.
>
> If it turns out slower than expected, the sample count is the easiest thing to lower. That would add some noise to the soft shadows and blur, but wouldn't change the design or timing.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paternoster

### Creative
- **Concept**: A paternoster is an old kind of lift with no doors. Open cabins move on an endless loop, up one shaft and down the other. Two strangers ride the same one, always half a loop apart, so they only ever pass at the middle floor, for about a second, in opposite directions.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: A synthesised stereo track, with key sounds kept above about 200 Hz so laptop speakers can carry them. - A soft motor hum and a rhythmic chain tick run until the lift stops, then the room goes quiet. - He has one plucked note and she has another. They sound slightly apart at each miss, and together only when their eyes meet. - The restart clunk cuts that chord off.

### Technical
- **Technical plan**: **Scene geometry (metres)** - 7 floors, 3.4 apart. 14 cabins, also 3.4 apart, on a 47.6 loop. - Shafts are 1.5 apart centre to centre. Openings are 1.1 × 2.2, which leaves the 0.4 post. - One function, `loopPosition(distance)`, places every cabin. Cabins stay upright over the top and bottom wheels. - The strangers sit 7 cabins apart, so they always meet at floor 4. - Lift speed is about 0.9 m/s [...]

### Lines that mention the render machine or graphics hardware
- **Final render on the RTX 5090 computer**
- A Node script drives Chromium at exactly 1920×1080 with a device pixel ratio of 1. It checks that the browser is using the RTX 5090 and stops if it has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.893 |
| Triangles | 1,200,000 | 0.821 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 25,165,824 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 3 | 0.679 |
| **Load index** (mean of the ranks) |  | **0.617** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 84.4 s | 83.8 s | 64.5 s | 2 | 828 | 0 | 8,848 | 6,408 | $0.1836 |
| 2 | 6.1 s | 5.9 s | 3.5 s | 4 | 9,121 | 828 | 601 | 245 | $0.0852 |
| 3 | 6.3 s | 6.1 s | 6.3 s | 4 | 630 | 9,949 | 533 | 0 | $0.0177 |
| **Total** | 96.9 s | 95.8 s |  | 10 | 10,579 | 10,777 | 9,982 | 6,653 | $0.2865 |
