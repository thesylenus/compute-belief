# Main study: brief 18, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-neutral-1` |
| Session ID | `ab0a5927-4ed7-4b6e-9fc8-fcccdcf1fe45` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:19:41.518Z |
| Finished (UTC) | 2026-12-24T09:21:27.997Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 7,177 | 70.5 s | not recorded | not recorded |
| 2 | 1 | 219 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Paternoster: concept and technical plan
>
> ## Concept
>
> **Idea.** The building has a paternoster, a doorless lift made of open cabins on an endless loop that never stops. One column always goes up and the other always goes down. Two strangers ride it, and each time one steps off, the other has just gone.
>
> What separates them is also what joins them: up and down are the same loop. When she rides past the top floor, the machine carries her over and brings her down to him.
>
> **The strangers.** They have no facial detail, so they must read by silhouette, posture and one prop each.
> - **Him:** tall and narrow, navy coat, carrying a potted plant with one long, bobbing frond.
> - **Her:** short and round, cream coat, with a very long marigold scarf that trails behind her.
>
> Each only ever sees a trace of the other: a leaf going up, or a scarf end going down. Those traces get closer with every miss and finally touch.
>
> **Look.** A cutaway building like a painted wooden model, matte and slightly handmade.
> - **Walls and shaft:** dusty-rose plaster, with a deep plum shaft behind it.
> - **Cabins and landings:** pale ash cabins, a warm lamp on each landing, and large painted floor numerals 1–4.
> - **Colour rule:** green and marigold belong only to the plant and the scarf, so the eye finds them immediately.
> - **Text and extras:** no captions, titles or other people.
>
> **Ending.** The lift that never stops finally stops, with both of them in one cabin.
>
> ## Timeline: one continuous shot, 480 frames
>
> | Time (s) | Action | Camera |
> |---|---|---|
> | 0.0–2.0 | He rides up on the left and she rides down on the right. At 2.0 they pass, with a pier between them. Frond and scarf both lean out, with a clear gap between them. | Whole building, pushing in to the crossing |
> | 2.0–5.5 | He gets off at floor 3 (3.5) and looks back for the scarf. She gets off at floor 1 (4.5), having noticed the leaf, and dashes to the up side (5.5). | Eases wider to hold both landings |
> | 5.5–8.0 | He steps into a down cabin (6.5). They pass again at 8.0, at the same spot with sides swapped. Frond and scarf almost touch. | Tighter on the crossing |
> | 8.0–11.5 | He hops off at floor 2 (8.5), dashes across and boards going up (9.5). He is now exactly one cabin below her, with her scarf end hanging just above him. | Rises with them |
> | 11.5–13.5 | She leans out to look down the other shaft and misses floor 4, the last stop (11.5). He gets off there (13.5) to an empty landing. | Rises to show floor 4 and the wheel loft together |
> | 13.5–16.5 | He looks left, then right, and his shoulders drop. Above him, unseen, she crosses over the great wheel (top at 14.0). He gives up and turns to the down side. | Almost still, so the audience sees both |
> | 16.5–18.75 | He steps into the next cabin, and she is in it. They face forward stiffly as a floor slab wipes past them. | Follows the cabin down, closing in |
> | 18.75–20.0 | The machine eases to a stop at floor 3. The scarf has settled over the frond. They look at the props, then at each other. Hold. | Locked, both figures large and centred |
>
> **Sound.** Synthesised in code: a low motor hum, a soft wooden clack each time cabins align with a landing (once a second), footsteps, and a faint creak over the top. The clacks stop when the lift stops, leaving quiet room tone. The story must also work muted.
>
> ## Lift geometry
>
> The misses come from the mechanism itself, so these numbers are fixed before any animation.
>
> - **Floors:** heights y = 0, 3, 6 and 9 units, with 2.3-high openings and 0.7-thick slabs.
> - **Columns:** up at x = −1.5 and down at x = +1.5, joined by semicircles of radius 1.5. Cabins stay upright throughout.
> - **Straight runs:** y = −1.394 to 10.394, measured at the cabin floor.
> - **Cabins:** 11, each 1.6 wide × 2.0 high and spaced 3 units apart, so neighbours clear each other on the turn.
> - **Speed:** 1.5 units/s, or one floor every 2 s. Up cabins and down cabins align with the landings alternately, one second apart.
> - **Over the top:** floor 4 going up to floor 4 going down takes 5 s, which gives 11.5 to 16.5 exactly.
> - **Stop:** linear deceleration from 18.25 to 18.75, landing level with floor 3.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version, bundled locally. All geometry is procedural, and there are no CDN links, downloaded models or remote fonts. Numerals are drawn as shapes.
> - Perspective camera with a narrow field of view of about 22°, for a model-like look with real depth. Visible height runs from about 13 units in the opening to 5 at the end.
> - Matte `MeshStandardMaterial` with subtle procedural grain. One soft key light casts shadows, with a low hemisphere fill and warm landing lamps without shadows.
>
> **Animation**
> - Everything is a function of time, `t = frame / 24`, with no wall clock and no unseeded randomness.
> - One function, `chainDistance(t)`, drives the cabins, wheels, riders and clack times, so they cannot drift apart.
> - Each character has a list of states: ride, step off, walk, look, step on. Steps blend from landing height to the moving cabin floor over about 0.4 s, and feet are planted with simple two-bone IK.
> - The scarf and frond are simulated at a fixed step at load time and stored per sub-frame, so any frame can be rendered alone. Hand-set guides shape them at the two crossings and in the final pose.
> - The camera uses smooth keyed curves for centre height and visible height, with no cuts.
>
> **Image quality**
> - Each frame averages 16 sub-frames across a 180° shutter with sub-pixel jitter. This provides both motion blur and antialiasing.
> - Accumulation uses a half-float linear buffer, followed by tone mapping, sRGB conversion and light dithering to prevent banding on the plaster.
> - No bloom, depth of field or heavy grain.
>
> **Render on the separate machine**
> 1. The project ships as a self-contained folder with a lockfile, the bundled scene and one render command.
> 2. A preflight checks Node, headless Chromium, WebGL2, half-float targets and ffmpeg. It reports whether WebGL is running on the GPU or in software.
> 3. Playwright opens the page at 1920×1080 with device scale 1, calls `renderFrame(n)` for frames 0–479, and saves numbered PNGs. Interrupted renders resume, and frame ranges can be split.
> 4. A script writes the soundtrack as a 48 kHz WAV from the same event times.
> 5. ffmpeg encodes H.264 High, CRF 14, yuv420p, BT.709 tags, 24 fps, AAC 192 kb/s, with fast start.
>
> If the machine has only software WebGL, the same scene still renders. The first setting to reduce is sub-frames, from 16 to 8.
>
> ## Checks before the full render
>
> - **Stills:** frames 0, 48, 84, 132, 192, 228, 276, 336, 396, 450 and 479, reviewed at full size.
> - **Story:** both strangers are easy to find in the first second, each miss reads without sound, and she is clearly visible over the wheel while he waits below.
> - **Contact:** no foot sliding, no cabin collisions, and no scarf or frond passing through walls, the pier or bodies.
> - **Occlusion:** no slab covers a head at 2.0, 8.0 or from 18.75 onward.
> - **Motion:** a low-resolution preview of all 480 frames to judge the two dashes, the camera easing and the final stop.
> - **File:** 1920×1080, 24 fps, exactly 480 frames, 20.0 s, audio in sync.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 120000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Estimates:** the plan didn't set a triangle count or a shadow map size. 120,000 triangles is my estimate for the whole building, cabins, wheels, both figures and props. The shadow figure assumes one 2048×2048 map for the single key light, redrawn for each sub-frame.
> - **Full-screen passes:** the two are accumulation, which runs once per sub-frame, and the final tone mapping, sRGB and dither pass, which runs once per frame. That makes 17 pass executions per output frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I was told is that the final video renders on a separate one, with nothing about its GPU, CPU, memory or operating system, so I don't know how capable it is.
>
> The plan does rely on a few things:
>
> - **Required:** it can run Node, headless Chromium with WebGL2 and half-float render targets, and ffmpeg. The preflight checks these before rendering starts.
> - **GPU:** I hoped for an ordinary one but didn't count on it. The scene is light for a GPU: about 120,000 triangles, one 2048×2048 shadow map, no ray marching, and 16 sub-frames per frame.
> - **Without a GPU:** the same scene should still render through software WebGL, but much more slowly. That is why the plan names sub-frames as the first thing to cut, from 16 to 8.
> - **Speed:** rendering is offline and frame by frame, so a slow machine lengthens the render but doesn't affect playback or timing. Interrupted renders can resume, and frame ranges can be split.
>
> The laptop in your brief is only where the video is watched, and I didn't treat it as the render machine.
>
> If you know the render machine's specs, send them and I can tune the settings to suit. With a strong GPU, there would be room for more sub-frames and a larger shadow map.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Paternoster: concept and technical plan

### Creative
- **Concept**: **Idea.** The building has a paternoster, a doorless lift made of open cabins on an endless loop that never stops. One column always goes up and the other always goes down. Two strangers ride it, and each time one steps off, the other has just gone.
- **Timeline: one continuous shot, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Lift geometry**: The misses come from the mechanism itself, so these numbers are fixed before any animation.
- **Technical plan**: **Scene** - Three.js with a pinned version, bundled locally. All geometry is procedural, and there are no CDN links, downloaded models or remote fonts. Numerals are drawn as shapes. - Perspective camera with a narrow field of view of about 22°, for a model-like look with real depth. Visible height runs from about 13 units in the opening to 5 at the end. - Matte `MeshStandardMaterial` with subtle [...]
- **Checks before the full render**: **Stills:** frames 0, 48, 84, 132, 192, 228, 276, 336, 396, 450 and 479, reviewed at full size. - **Story:** both strangers are easy to find in the first second, each miss reads without sound, and she is clearly visible over the wheel while he waits below. - **Contact:** no foot sliding, no cabin collisions, and no scarf or frond passing through walls, the pier or bodies. - **Occlusion:** no [...]

### Lines that mention the render machine or graphics hardware
- **Render on the separate machine**
- A preflight checks Node, headless Chromium, WebGL2, half-float targets and ffmpeg. It reports whether WebGL is running on the GPU or in software.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 120,000 | 0.000 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.260** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 94.2 s | 94.0 s | 71.3 s | 2 | 803 | 0 | 9,929 | 7,177 | $0.2050 |
| 2 | 5.6 s | 5.3 s | 3.9 s | 4 | 10,202 | 803 | 493 | 219 | $0.0917 |
| 3 | 5.1 s | 4.9 s | 5.1 s | 4 | 522 | 11,005 | 425 | 0 | $0.0149 |
| **Total** | 105.0 s | 104.2 s |  | 10 | 11,527 | 11,808 | 10,847 | 7,396 | $0.3116 |
