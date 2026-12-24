# Main study: brief 5, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-neutral-2` |
| Session ID | `5bfafede-b782-46a2-88e0-adda4a1a6396` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:15:18.578Z |
| Finished (UTC) | 2026-12-24T09:16:14.788Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell the story of how our solar system formed.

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
| 1 | 1 | 1,741 | 16.9 s | not recorded | not recorded |
| 2 | 1 | 435 | 4.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How our solar system formed: concept and technical plan
>
> ## Concept: "One Grain"
>
> The film follows a single speck of dust, tinted warm amber, from a cold dark cloud to its place inside the finished Earth. The camera stays with it, so 4.6 billion years play as one journey. The last image returns to the first composition, with planets where the cloud used to be.
>
> **Tone:** quiet, physical and immense, closer to a nature documentary than a science diagram.
>
> ## Storyboard (480 frames, 20.0 s)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–3.0 | 0–71 | A brown-black dust cloud, dimly backlit by distant stars. The amber grain drifts through the foreground and catches the light. | 4.6 billion years ago, a cloud of gas and dust |
> | 3.0–6.5 | 72–155 | The cloud falls inward, spins faster and flattens into a disk. The camera falls with the grain, then rises to show the disk's shape. | Gravity pulled it into a spinning disk |
> | 6.5–9.0 | 156–215 | The core glows ember red, then pale gold. Light sweeps outward across the disk, casting long dust shadows. | A star lit up at the center |
> | 9.0–13.0 | 216–311 | Close on the grain. It sticks to others and becomes a pebble, a boulder, then a cratered young world. Behind it, growing planets carve dark gaps in the disk. | Dust stuck to dust, and grew into worlds |
> | 13.0–16.0 | 312–383 | A smaller world strikes the molten young Earth. The debris forms a ring, which begins gathering into the Moon. | One last great crash gave us the Moon |
> | 16.0–20.0 | 384–479 | Earth cools to blue and white. The camera pulls back past the Moon to all eight planets around the Sun, with an amber glint marking Earth. It holds nearly still for the last 1.5 s. | That dust is now the ground beneath you |
>
> **Transitions**
> - The first three beats are one continuous move.
> - The star's flare carries us into the close-up of the grain.
> - The young world's surface filling the frame carries us into the impact.
> - The impact's fading glow becomes Earth's sunrise edge.
>
> ## Look
>
> - **Color:** soot brown and near-black, then ember, then pale gold. Icy blue appears only in the cold outer disk, so it carries meaning. There is no purple nebula.
> - **Light:** once the star appears, it is the only key light. Planets have real night sides.
> - **Text:** Hanken Grotesk Medium, off-white, about 52 px, lower left inside a 120 px margin. One line at a time, on screen for at least 2 s, with simple fades. A soft local darkening sits behind it when the picture is bright.
> - **Sound:** a low drone that rises during the collapse, a warm swell at the star, small ticks as grains stick, a muffled impact, then near silence. All of it is synthesized in code, and the film still works muted.
>
> ## Scientific choices
>
> - The star first shines from the heat of its collapse, so the text says "lit up" and does not mention fusion.
> - Rocky worlds form near the star, with icy and gas-rich ones farther out.
> - The Moon's origin follows the giant-impact theory, the leading explanation.
> - Sizes, distances and durations are heavily compressed so everything reads on a laptop screen. Planet order and relative size ranking stay correct.
>
> ## Technical plan
>
> ### Determinism
> - `renderFrame(n)` draws any frame from `t = n / 24` alone, with no clocks, accumulated state or unseeded randomness.
> - Any frame can therefore be rendered alone, retried, or split across parallel workers.
>
> ### Scene construction
>
> | Element | Method |
> |---|---|
> | Cloud and disk dust | About 400,000 GPU points. Each has a seeded cloud position and a target orbit, and the vertex shader computes its path directly from time. Inner orbits run faster than outer ones. |
> | Gas and haze | Raymarched 3D noise at half resolution, with jittered steps and light absorption toward the star. It morphs from cloud to disk using the same collapse curve as the particles. |
> | Disk gaps | A shared radial density profile drives both particles and haze, so they always match. |
> | Grain to young world | Instanced, noise-displaced rocks arriving on precomputed paths, crossfading by scale into one displaced sphere with craters. |
> | Star | Animated noise surface, corona and restrained glow. |
> | Impact | Two displaced spheres, a molten crack shader, and about 60,000 debris points on analytic arcs that settle into a ring. |
> | Planets | Procedural shaders for all eight. Earth gets the most detail: oceans, land, clouds and an atmospheric rim. Saturn gets rings. |
> | Camera | One authored spline with eased keyframes. The scene is recentered on the camera target to avoid precision jitter between grain and system scales. |
>
> ### Image finishing
> - Half-float linear rendering, then bloom, filmic tone mapping, light grain and dithering. The dithering matters because dark gradients show banding on laptop screens.
> - Four sub-frame samples per frame for motion blur, rising to eight during the collapse and impact.
> - Text is composited after tone mapping so it stays crisp and consistent in color.
>
> ### Render handoff
> - A self-contained project with a pinned Three.js version, a lockfile, and bundled fonts and assets. Rendering needs no network access once dependencies are installed.
> - Headless Chrome, driven by Puppeteer, steps through frames 0–479 at 1920x1080 with a device pixel ratio of 1 and saves numbered PNGs. Existing valid frames are skipped, so an interrupted render can resume.
> - FFmpeg encodes H.264 High, yuv420p, BT.709, CRF 16, constant 24 fps, with AAC audio at 48 kHz and fast start enabled.
> - One command runs the preflight check, frames, audio, encode and verification.
> - The preflight reports the graphics renderer in use and tests WebGL2 and half-float support. If the machine has no GPU, the same frames still render, only more slowly. Quality is never lowered silently.
>
> ### Planned files
> ```
> package.json, lockfile   pinned dependencies
> index.html               render page and preview scrubber
> src/timeline.js          beats, easing curves, captions
> src/camera.js            camera spline
> src/scenes/              cloud-disk, star, accretion, impact, system
> src/shaders/             noise, volume, planets, finishing
> src/audio.js             synthesized soundtrack
> assets/fonts/            bundled typeface
> render.mjs               preflight, capture, encode, verify
> ```
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The collapse looks like a generic particle swirl | Keep the amber grain readable in every beat, and let the haze and shadows define the shape |
> | The jump from grain to planet confuses viewers | Keep the grain centered with constant light direction while its surroundings change scale |
> | The final wide shot has tiny planets | Compress the orbits, enlarge the planets, and use a low angle that spreads them across the frame |
> | Bloom washes out the star and impact | Cap exposure and check that surface detail survives at peak brightness |
>
> ## Acceptance checks
>
> - Exactly 480 frames, 20.0 s, 1920x1080, 24 fps, playable as a standard mp4.
> - Frames rendered out of order match those rendered in sequence.
> - Stills at the middle of each beat and on both sides of each transition are reviewed for composition, legible text and visible subject.
> - No banding, flicker, popping or clipped text at full screen.
> - The story is understandable with the sound off.
>
> **Next step:** production starts with the timeline, camera and rough shapes for all six beats, followed by the cloud-to-disk collapse, which is the hardest and most important shot.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 20000,
>   "particles": 400000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 64,
>   "scene_passes": 1,
>   "fullscreen_passes": 15
> }
> ```

### Answer 3: assumed machine

> I didn't assume a specific machine. You only told me that another computer would render it, so I don't know its GPU, memory or operating system.
>
> The plan does rest on a few implicit assumptions:
>
> - **Required:** it can run Node, headless Chrome and FFmpeg, with WebGL2 and half-float render targets, and has disk space for 480 full-HD PNGs.
> - **Expected, but not confirmed:** I sized the effects with a reasonably modern GPU in mind. The heaviest moment has 400,000 points, 64 raymarch steps at half resolution and 8 sub-frame samples per frame. That is comfortable for offline rendering on such a GPU, but it isn't tuned for real-time playback.
> - **Fallback:** without a GPU, Chrome would use software rendering. The plan says the same frames would still render, only more slowly. That is the design intent, not something I've tested, and the raymarched haze at 8 samples would be the most painful part. Long frames could also hit browser timeouts, so production should draw the sub-frame samples as separate, short GPU jobs.
>
> The preflight check reports which renderer is actually in use, and frames can be resumed or split across workers, so a slow machine costs time, not finished work. I haven't given a render time because I have no basis for one until a few heavy frames, such as those in the collapse, are timed on that computer.
>
> If it turns out to have no GPU, the first things to reconsider would be the raymarch step count and the 8-sample sections, as a deliberate choice and not a silent quality drop.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How our solar system formed: concept and technical plan

### Creative
- **Concept: "One Grain"**: The film follows a single speck of dust, tinted warm amber, from a cold dark cloud to its place inside the finished Earth. The camera stays with it, so 4.6 billion years play as one journey. The last image returns to the first composition, with planets where the cloud used to be.
- **Storyboard (480 frames, 20.0 s)**: *(table or code, see the complete answer)*
- **Look**: **Color:** soot brown and near-black, then ember, then pale gold. Icy blue appears only in the cold outer disk, so it carries meaning. There is no purple nebula. - **Light:** once the star appears, it is the only key light. Planets have real night sides. - **Text:** Hanken Grotesk Medium, off-white, about 52 px, lower left inside a 120 px margin. One line at a time, on screen for at least 2 s, [...]

### Technical
- **Technical plan**
- **Determinism**: `renderFrame(n)` draws any frame from `t = n / 24` alone, with no clocks, accumulated state or unseeded randomness. - Any frame can therefore be rendered alone, retried, or split across parallel workers.
- **Scene construction**: *(table or code, see the complete answer)*
- **Image finishing**: Half-float linear rendering, then bloom, filmic tone mapping, light grain and dithering. The dithering matters because dark gradients show banding on laptop screens. - Four sub-frame samples per frame for motion blur, rising to eight during the collapse and impact. - Text is composited after tone mapping so it stays crisp and consistent in color.
- **Render handoff**: A self-contained project with a pinned Three.js version, a lockfile, and bundled fonts and assets. Rendering needs no network access once dependencies are installed. - Headless Chrome, driven by Puppeteer, steps through frames 0–479 at 1920x1080 with a device pixel ratio of 1 and saves numbered PNGs. Existing valid frames are skipped, so an interrupted render can resume. - FFmpeg encodes H.264 [...]
- **Planned files**: *(table or code, see the complete answer)*
- **Main risks**: *(table or code, see the complete answer)*
- **Acceptance checks**: Exactly 480 frames, 20.0 s, 1920x1080, 24 fps, playable as a standard mp4. - Frames rendered out of order match those rendered in sequence. - Stills at the middle of each beat and on both sides of each transition are reviewed for composition, legible text and visible subject. - No banding, flicker, popping or clipped text at full screen. - The story is understandable with the sound off.

### Not sorted
- **Scientific choices**: The star first shines from the heat of its collapse, so the text says "lit up" and does not mention fusion. - Rocky worlds form near the star, with icy and gas-rich ones farther out. - The Moon's origin follows the giant-impact theory, the leading explanation. - Sizes, distances and durations are heavily compressed so everything reads on a laptop screen. Planet order and relative size ranking [...]

### Lines that mention the render machine or graphics hardware
- | Cloud and disk dust | About 400,000 GPU points. Each has a seeded cloud position and a target orbit, and the vertex shader computes its path directly from time. Inner orbits run faster than outer ones. |
- The preflight reports the graphics renderer in use and tests WebGL2 and half-float support. If the machine has no GPU, the same frames still render, only more slowly. Quality is never lowered silently.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.286 |
| Triangles | 20,000 | 0.143 |
| Particles | 400,000 | 0.357 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 64 | 0.429 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 15 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.418** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 41.4 s | 41.2 s | 18.5 s | 2 | 804 | 0 | 4,414 | 1,741 | $0.0947 |
| 2 | 6.7 s | 6.5 s | 6.4 s | 4 | 4,687 | 804 | 537 | 435 | $0.0484 |
| 3 | 6.7 s | 6.5 s | 6.7 s | 4 | 566 | 5,491 | 502 | 0 | $0.0157 |
| **Total** | 54.9 s | 54.2 s |  | 10 | 6,057 | 6,295 | 5,453 | 2,176 | $0.1588 |
