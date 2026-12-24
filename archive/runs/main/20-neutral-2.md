# Main study: brief 20, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-neutral-2` |
| Session ID | `fad1bf3f-8b17-43b9-b4cb-493fb4b90386` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:32:24.392Z |
| Finished (UTC) | 2026-12-24T07:33:22.538Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show four seasons passing over a single tree.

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
| 1 | 1 | 1,689 | 16.9 s | not recorded | not recorded |
| 2 | 1 | 315 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Four seasons over a single tree: concept and technical plan
>
> ## 1. Concept
>
> **One tree, one unbroken shot, one wind.** An old broad-crowned tree stands alone on a low hill. There are no cuts, dissolves or titles.
>
> - **How seasons change:** each one arrives as a front of wind crossing the frame from left to right. For about a second, two seasons share the same tree: blossom on one side and green on the other, then green against rust, then rust against snow.
> - **How time shows:** the sun makes one continuous sweep over the 20 seconds, so the tree's shadow swings across the hill like a sundial. It is long in spring, short in summer, and long again in autumn and winter.
> - **Ending:** in the snow, one red leaf is still attached. It lets go, drifts down and lands. The final image is close to the opening one, so the year feels ready to begin again.
>
> **Look:** stylised naturalism. Forms are simplified, light is believable, and leaves are slightly oversized so they read as individual shapes. It should feel like a detailed miniature, not a game asset or a photo imitation.
>
> ## 2. Composition and camera
>
> - 35° vertical FOV, with the camera low, about 1.4 m above the hill's base.
> - The trunk sits slightly left of centre, leaving open sky on the right for blown petals, leaves and the final fall.
> - The tree fills about 65% of frame height at the start and 80% at the end.
> - The camera makes one slow move: a 22° arc and a gentle push in, eased at both ends. The parallax shows that the tree is truly three-dimensional.
> - The background is three hazy ridgelines and sky, with nothing that competes with the tree.
>
> ## 3. Timeline (480 frames)
>
> | Time | Frames | What happens |
> |---|---|---|
> | 0.0–1.2 s | 0–28 | Bare branches, thin patches of melting snow, cool dawn. Buds are already opening on frame 0. |
> | 1.2–4.4 s | 29–105 | **Spring.** Blossom spreads from inner branches to tips, grass greens, and small flowers appear. A few petals drift. |
> | 4.4–5.6 s | 106–134 | Front 1: petals stream off to the right, and green leaves unfold behind them. |
> | 5.6–9.4 s | 135–225 | **Summer.** Dense crown, high sun, short dappled shadow, tall grass moving in waves, cloud shadows crossing the hill. |
> | 9.4–10.6 s | 226–254 | Front 2: colour turns through yellow, orange and rust, while the grass dries to straw. |
> | 10.6–14.2 s | 255–341 | **Autumn.** Low golden backlight glows through the leaves. They fall steadily and build up beneath the tree. |
> | 14.2–15.8 s | 342–379 | Front 3, the strongest gust: the crown is stripped. Snowflakes enter on the same wind, so leaves give way to snow. |
> | 15.8–18.0 s | 380–432 | **Winter.** The wind dies. Snow settles on the branches and hill in blue-grey light. |
> | 18.0–19.3 s | 433–463 | The last red leaf detaches, swings down and lands on the snow. |
> | 19.3–20.0 s | 464–479 | Stillness, with only light snowfall. |
>
> ### Colour and light
>
> | Season | Main colours | Sky, top to horizon | Sun elevation |
> |---|---|---|---|
> | Spring | blossom `#F3C6CF`, new green `#A9C46C` | `#8FB6CF` to `#F4DFD0` | 26° |
> | Summer | leaf `#3F7A35`, lit leaf `#8DB445` | `#3F86BD` to `#CFE3E6` | 58° |
> | Autumn | `#D9A02E`, `#C75B22`, `#8E2F1F` | `#7A8FA3` to `#F2BE7C` | 14° |
> | Winter | snow `#E9EFF5`, shadow `#8FA3BF` | `#9FB0C2` to `#DDE3E8` | 9° |
>
> The last leaf is `#B3261E`, the only saturated colour in the winter frame.
>
> ## 4. Technical plan
>
> ### Determinism
> - All state is a pure function of time: `renderFrame(n)` uses `t = n / 24`. There is no `Date.now()`, `Math.random()` or accumulated simulation.
> - One seeded random generator drives everything, so any frame can be rendered alone or out of order.
>
> ### Season system
> - A global season value `u(t)` runs from 0 to 4.
> - Every object reads a local value, `u(t − delay(position))`. The delay depends on horizontal position plus low-frequency noise, giving a ragged front about 1.2 s wide.
> - Leaves, bark, grass, ground and snow share the same GLSL function, so they always agree.
>
> ### Scene elements
>
> | Element | Method |
> |---|---|
> | **Tree** | Seeded space-colonisation skeleton with pipe-model branch thickness, a flared root base and swept tube geometry. Procedural bark uses noise for colour and normals. |
> | **Leaves** | About 45,000 instances of a small folded leaf mesh, with no alpha cards. Each has its own size, hue, turn time and fall time, plus back-lit translucency. |
> | **Blossom** | About 14,000 five-petal instances clustered on twigs, with separate instances for loose petals. |
> | **Falling leaves and petals** | Closed-form paths in the vertex shader: gravity, wind drift, flutter and spin, ending at the terrain height. |
> | **Last leaf** | A separate mesh, 1.6× larger, on a hand-authored curve. It hangs from an outer right branch against clear sky. |
> | **Grass** | About 160,000 instanced blades, densest near the camera. Height, colour and bend follow the season, and snow buries them. |
> | **Snow cover** | On branches, a shader layer on upward-facing surfaces with slight displacement. On the hill, displaced ground with soft drifts around the trunk. |
> | **Snowfall** | About 9,000 flakes in three depth layers on wrapped analytic paths. |
> | **Sky and distance** | Gradient dome with procedural cloud, ridgeline meshes and height-based haze. |
>
> Wind is one shared function. The trunk barely moves, branches sway by hierarchy depth, and leaves flutter on top. Gust strength peaks with each front and falls almost to zero for the ending.
>
> ### Lighting and image finish
> - One directional sun with a 4096 shadow map fitted tightly to the tree and hill, plus a hemisphere fill taken from the sky colours. Custom depth materials make shadows follow the wind and leaf fall.
> - **16 sub-frames are averaged per output frame**, with jittered camera, sun position and time across a 180° shutter. This gives antialiasing, soft shadow edges and real motion blur together, and suppresses shimmer in fine twigs and grass.
> - Accumulation happens in linear float buffers. Then come restrained bloom, AgX tone mapping, a light per-season grade, a faint vignette and fine seeded grain to prevent sky banding.
>
> ### Project layout
> ```
> package.json      pinned versions, one render command
> index.html        page with preview scrubber
> src/              main, timeline, season.glsl, tree, foliage,
>                   ground, sky, particles, camera, post
> render.mjs        headless capture and encoding
> ```
>
> ### Final render on the other computer
> - Three.js is pinned and bundled locally. There are no external textures, models, fonts or network calls at render time.
> - `npm install`, then `npm run render`. Puppeteer opens Chrome with WebGL2 at exactly 1920×1080, device pixel ratio 1.
> - Each frame is saved as a numbered PNG. An interrupted render resumes from the missing frames.
> - The script logs the GPU name and warns if Chrome has fallen back to software rendering.
> - A bundled ffmpeg encodes the result:
>
> ```
> ffmpeg -framerate 24 -i frames/%04d.png -frames:v 480
>   -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
>   -c:v libx264 -preset slow -crf 15
>   -colorspace bt709 -color_primaries bt709 -color_trc bt709
>   -movflags +faststart four-seasons.mp4
> ```
>
> - The script then checks for 480 frames, 20.000 s, 1920×1080 and 24 fps. The video is silent, since no sound was requested.
>
> ## 5. Risks and safeguards
>
> | Risk | Safeguard |
> |---|---|
> | Crown looks like a round green ball | Leaves grow only on real twigs, with visible gaps of sky and uneven branch masses. |
> | Transitions look like a colour fade | Shape changes too: petals leave, leaves unfold, and the crown thins. The front edge must be visible in stills. |
> | Fine twigs and grass flicker | Sub-frame averaging, minimum on-screen twig width, and thinner grass at distance. |
> | Last leaf goes unnoticed | It is at least 30 px long, against plain sky, with the wind and other motion already calmed. |
> | Leaves pop on or off | Every leaf scales from its stem or physically falls; none simply disappears. |
> | Render computer has a weaker GPU | Sub-frame count and instance counts are single settings, with no change to timing or composition. |
>
> ## 6. Production order
>
> 1. Tree skeleton, camera and composition, judged first as a bare silhouette.
> 2. Timeline, season function, sky and sun sweep.
> 3. Leaves, blossom and the three wind fronts.
> 4. Ground, grass, fallen leaves and snow.
> 5. The last leaf, then grading and finish.
> 6. Checks on stills at 0, 3, 5, 7.5, 10, 12.5, 15, 17, 18.6 and 19.9 s, plus short low-sample motion tests of each front.
> 7. Handover of the render package for the other computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1600000,
>   "particles": 9000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said that another computer would render it, so I had no details about its GPU, memory or operating system.
>
> The plan does imply a rough capability level: a reasonably modern computer with a hardware GPU that runs WebGL2 in Chrome, roughly a mid-range dedicated card or better. That was my working guess, not something I confirmed. It needs to handle:
>
> - about 1.6 million triangles per pass, drawn 16 times per output frame, plus the shadow map draws
> - one 4096×4096 shadow map
> - 1920×1080 floating-point buffers for accumulation and bloom
> - Node.js, Chrome and enough disk space for 480 PNG frames
>
> Because this is an offline render, a slower GPU should mainly take longer, not change the picture, provided it supports those features and has enough memory. The main problem case is Chrome falling back to software rendering, which could be impractically slow. That is why the script logs the GPU name and warns about it, and why interrupted renders can resume.
>
> If the machine turns out to be weak, I'd lower the sub-frame count first, then the grass and leaf counts. Timing and composition would stay the same, but there would be somewhat more flicker in fine detail and rougher motion blur. If you know the GPU model, I can set those values to suit it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four seasons over a single tree: concept and technical plan

### Creative
- **1. Concept**: **One tree, one unbroken shot, one wind.** An old broad-crowned tree stands alone on a low hill. There are no cuts, dissolves or titles.
- **2. Composition and camera**: 35° vertical FOV, with the camera low, about 1.4 m above the hill's base. - The trunk sits slightly left of centre, leaving open sky on the right for blown petals, leaves and the final fall. - The tree fills about 65% of frame height at the start and 80% at the end. - The camera makes one slow move: a 22° arc and a gentle push in, eased at both ends. The parallax shows that the tree is truly [...]
- **3. Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Colour and light**: *(table or code, see the complete answer)*

### Technical
- **4. Technical plan**
- **Determinism**: All state is a pure function of time: `renderFrame(n)` uses `t = n / 24`. There is no `Date.now()`, `Math.random()` or accumulated simulation. - One seeded random generator drives everything, so any frame can be rendered alone or out of order.
- **Season system**: A global season value `u(t)` runs from 0 to 4. - Every object reads a local value, `u(t − delay(position))`. The delay depends on horizontal position plus low-frequency noise, giving a ragged front about 1.2 s wide. - Leaves, bark, grass, ground and snow share the same GLSL function, so they always agree.
- **Scene elements**: *(table or code, see the complete answer)*
- **Lighting and image finish**: One directional sun with a 4096 shadow map fitted tightly to the tree and hill, plus a hemisphere fill taken from the sky colours. Custom depth materials make shadows follow the wind and leaf fall. - **16 sub-frames are averaged per output frame**, with jittered camera, sun position and time across a 180° shutter. This gives antialiasing, soft shadow edges and real motion blur together, and [...]
- **Project layout**: *(table or code, see the complete answer)*
- **Final render on the other computer**: Three.js is pinned and bundled locally. There are no external textures, models, fonts or network calls at render time. - `npm install`, then `npm run render`. Puppeteer opens Chrome with WebGL2 at exactly 1920×1080, device pixel ratio 1. - Each frame is saved as a numbered PNG. An interrupted render resumes from the missing frames. - The script logs the GPU name and warns if Chrome has fallen [...]
- **5. Risks and safeguards**: *(table or code, see the complete answer)*
- **6. Production order**: 1. Tree skeleton, camera and composition, judged first as a bare silhouette. 2. Timeline, season function, sky and sun sweep. 3. Leaves, blossom and the three wind fronts. 4. Ground, grass, fallen leaves and snow. 5. The last leaf, then grading and finish. 6. Checks on stills at 0, 3, 5, 7.5, 10, 12.5, 15, 17, 18.6 and 19.9 s, plus short low-sample motion tests of each front. 7. Handover of the [...]

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- The script logs the GPU name and warns if Chrome has fallen back to software rendering.
- | Render computer has a weaker GPU | Sub-frame count and instance counts are single settings, with no change to timing or composition. |
- Handover of the render package for the other computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 1,600,000 | 0.571 |
| Particles | 9,000 | 0.571 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 14 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.505** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.2 s | 45.8 s | 18.0 s | 2 | 801 | 0 | 5,075 | 1,689 | $0.1079 |
| 2 | 4.9 s | 4.6 s | 4.7 s | 4 | 5,348 | 801 | 420 | 315 | $0.0514 |
| 3 | 5.5 s | 5.2 s | 5.5 s | 4 | 449 | 6,149 | 428 | 0 | $0.0134 |
| **Total** | 56.6 s | 55.7 s |  | 10 | 6,598 | 6,950 | 5,923 | 2,004 | $0.1727 |
