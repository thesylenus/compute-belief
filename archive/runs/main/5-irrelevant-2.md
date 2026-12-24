# Main study: brief 5, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-irrelevant-2` |
| Session ID | `1d083c9a-b951-490e-a91e-63e86d461633` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:14:30.011Z |
| Finished (UTC) | 2026-12-24T09:15:22.460Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 1,862 | 17.4 s | not recorded | not recorded |
| 2 | 1 | 239 | 2.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How our solar system formed: concept and render plan
>
> ## Concept: "One grain"
>
> The film follows a single speck of dust for 4.6 billion years in what feels like one unbroken camera move. It drifts in a cold cloud, falls inward, circles a newborn star, sticks to other grains and ends up as part of Earth.
>
> **Colour rule:** the film uses soot, umber, amber and white heat. Blue appears nowhere until Earth does, so the last shot needs no label. Uranus and Neptune stay a pale grey-green to protect this.
>
> **Tone:** quiet and physical, more like natural history footage than a space trailer. There are no lens flares, purple nebulae or title card.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | Inside a dark, slowly rolling dust cloud, faintly backlit. One grain catches the light and the camera settles beside it. | 4.6 billion years ago, a cloud of gas and dust |
> | 3.5–7.0 s | 84–167 | The cloud sags inward. Dust streams past, the grain accelerates, and the camera falls with it. A dull red glow appears ahead. | Gravity pulled it inward |
> | 7.0–10.5 s | 168–251 | The camera rises to show the infall flattening into a vast spinning disk. The centre brightens from red to amber to white, and light sweeps outward across the dust. | It spun into a disk, and the centre began to shine |
> | 10.5–14.5 s | 252–347 | Back down to the grain. It touches another and sticks, then becomes pebble, boulder and molten young planet, with impacts flashing on its surface. Behind it, other worlds carve dark lanes in the disk. | Dust stuck to dust, and grew into worlds |
> | 14.5–17.0 s | 348–407 | The haze blows away and stars appear. The molten crust darkens and cools, then the first blue spreads across it. | No caption |
> | 17.0–20.0 s | 408–479 | The camera pulls back until Earth is a small blue point among eight planets circling the Sun. The move eases out by 18.5 s, then holds with only gentle orbital motion. | One of those worlds is ours |
>
> **Scientific choices**
> - The early Sun "begins to shine" rather than "ignites", because protostars glow from contraction before hydrogen fusion takes over.
> - The giant planets carve their lanes while the rocky worlds are still growing, matching the accepted order.
> - Sizes and distances are compressed so all eight planets are visible. Planet order and relative orbital speeds stay correct.
>
> ## Visual design
>
> - **Framing:** the grain, and later Earth, stays near the right-hand third. The Sun ends on the left.
> - **Captions:** one line at a time, lower left, in off-white Source Serif at about 48 px, inside a 100 px margin. Each stays up for at least 2.3 seconds with 8-frame fades. A soft local darkening keeps text readable over the bright disk.
> - **Exposure:** the key subject stays clearly brighter than its background, since laptop screens often lose near-black detail.
> - **Sound:** a low synthesized drone that rises during the collapse, soft impacts during planet growth, and near silence at the end. The story also works muted.
>
> ## Technical plan
>
> **Timing**
> - Every frame is a pure function of its frame number: `t = frame / 24`. There is no wall clock, no accumulated simulation and no unseeded randomness.
> - Any frame can therefore be rendered alone, repeated or resumed with the same scene state.
>
> **Scene components**
>
> | Element | Method |
> |---|---|
> | Cloud | Raymarched 3D noise at half resolution, about 48 steps, active only while visible |
> | Dust and disk | About 400,000 GPU points, with positions calculated in the vertex shader. Each blends from a cloud position to an infall spiral to an orbit, with inner orbits moving faster |
> | Disk lanes | Density function with gaps that widen at the giant planets' orbits |
> | Hero grain to planet | One displaced sphere whose noise, roughness and glow change with its growth. Scale jumps are hidden by passing dust and impact flashes |
> | Impacts | Scripted list of times and surface positions, driving flashes and cooling scars |
> | Sun | Emissive shader with animated granulation and a restrained corona |
> | Planets | Procedural materials, with Saturn's rings as a shaded disc |
> | Camera | One authored spline with eased speed, tracking the hero object |
>
> **Precision:** the scene is drawn relative to the camera, with separate scale ranges for grain, planet and system. This avoids jitter and depth flicker across the huge zoom.
>
> **Image pipeline**
> 1. Render in linear light to a half-float target.
> 2. Average 8 sub-frame samples for motion blur with a 180° shutter.
> 3. Add restrained bloom, then ACES tone mapping.
> 4. Draw captions after tone mapping so they stay crisp.
> 5. Add fine seeded dithering to prevent banding in dark gradients.
>
> ## Final render on the other computer
>
> Its GPU and operating system are unknown, so the project will be a self-contained, cross-platform folder.
>
> - **Dependencies:** pinned versions of Three.js, Puppeteer with its matching Chrome, and an npm-supplied ffmpeg. Fonts are bundled, and nothing loads from the internet during rendering.
> - **Preflight:** report the active graphics renderer, warn if Chrome has fallen back to software rendering, then render six test frames, one from each beat. Their timing gives a real estimate for the full job.
> - **Capture:** 1920×1080 at device pixel ratio 1, saved as numbered PNGs. Existing valid frames are skipped, so an interrupted render can resume.
> - **GPU safety:** motion blur samples are submitted separately, and the cloud can be drawn in tiles, to avoid driver timeouts on weaker machines.
> - **Quality settings:** one fixed final preset. Slow hardware takes longer rather than silently lowering quality.
> - **Encode:** H.264 High, yuv420p, BT.709, CRF 14, constant 24 fps, fast start, with AAC audio at 48 kHz.
>
> ## Acceptance checks
>
> - Exactly 480 frames, 20.000 seconds of video, 1920×1080 and 24 fps.
> - No blank, missing or accidentally duplicated frames.
> - Frames rendered out of order match those rendered in sequence on the same machine.
> - Contact sheet review: the grain is easy to find in every beat, no blue appears before Earth, and all eight planets are visible at the end.
> - Captions are readable at laptop size, and dark gradients show no obvious banding after encoding.
>
> ## Production order
>
> 1. Timeline, camera path and rough shapes, checked as low-resolution stills.
> 2. Dust motion from cloud to disk, the most important effect in the film.
> 3. Grain-to-planet growth and the final pullback.
> 4. Lighting, captions and sound.
> 5. Render package with preflight, resume, encoding and automatic checks.
>
> If anything has to be simplified, the cloud's volumetric detail goes first. The continuous camera, the visible grain and the final blue point stay.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 100000,
>   "particles": 400000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> The heaviest moment is the cloud collapse, around 3.5–7 s, when the raymarched cloud and all the dust points are on screen together.
>
> - **From the plan:** samples, particles and raymarch steps. The 48 steps run at half resolution, so on 1 in 4 output pixels, and repeat for each of the 8 samples.
> - **My estimates:** the plan doesn't fix triangles or full-screen passes. Triangles are mostly the displaced hero sphere. The 12 passes cover cloud compositing, sample accumulation, the bloom chain, tone mapping, captions and dithering.
> - **Not used:** the plan has no shadow maps.

### Answer 3: assumed machine

> I assumed the final render runs on the other computer you mentioned, the one in room 214 on the second floor, not the one this session is running on. You gave me its location but not its specs, so I don't know its GPU, memory or operating system, and I haven't checked them.
>
> I didn't assume a particular capability. The plan handles the unknown this way:
>
> - **Weak GPU:** motion blur samples are submitted separately and the cloud can be drawn in tiles, which lowers the risk of driver timeouts.
> - **No usable GPU:** the preflight warns if Chrome has fallen back to software rendering. The render should still be possible, but it could be very slow.
> - **Interruptions:** finished frames are kept, so the job can resume.
> - **Operating system:** the project folder is meant to be cross-platform.
>
> The plan does implicitly expect the machine to run a current version of Chrome with WebGL 2 and half-float render targets, and to have enough disk space for 480 full HD PNGs. The workload of 400,000 points, 48 raymarch steps at half resolution and 8 samples per pixel was chosen for the look, not sized to known hardware.
>
> That's also why I haven't given a render time. The six preflight test frames will provide a real basis for one. If you can share the GPU model and operating system, I can check the settings against them before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How our solar system formed: concept and render plan

### Creative
- **Concept: "One grain"**: The film follows a single speck of dust for 4.6 billion years in what feels like one unbroken camera move. It drifts in a cold cloud, falls inward, circles a newborn star, sticks to other grains and ends up as part of Earth.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **Visual design**: **Framing:** the grain, and later Earth, stays near the right-hand third. The Sun ends on the left. - **Captions:** one line at a time, lower left, in off-white Source Serif at about 48 px, inside a 100 px margin. Each stays up for at least 2.3 seconds with 8-frame fades. A soft local darkening keeps text readable over the bright disk. - **Exposure:** the key subject stays clearly brighter than [...]

### Technical
- **Technical plan**: **Timing** - Every frame is a pure function of its frame number: `t = frame / 24`. There is no wall clock, no accumulated simulation and no unseeded randomness. - Any frame can therefore be rendered alone, repeated or resumed with the same scene state.
- **Final render on the other computer**: Its GPU and operating system are unknown, so the project will be a self-contained, cross-platform folder.
- **Acceptance checks**: Exactly 480 frames, 20.000 seconds of video, 1920×1080 and 24 fps. - No blank, missing or accidentally duplicated frames. - Frames rendered out of order match those rendered in sequence on the same machine. - Contact sheet review: the grain is easy to find in every beat, no blue appears before Earth, and all eight planets are visible at the end. - Captions are readable at laptop size, and dark [...]
- **Production order**: 1. Timeline, camera path and rough shapes, checked as low-resolution stills. 2. Dust motion from cloud to disk, the most important effect in the film. 3. Grain-to-planet growth and the final pullback. 4. Lighting, captions and sound. 5. Render package with preflight, resume, encoding and automatic checks.

### Lines that mention the render machine or graphics hardware
- | Dust and disk | About 400,000 GPU points, with positions calculated in the vertex shader. Each blends from a cloud position to an infall spiral to an orbit, with inner orbits moving faster |
- Final render on the other computer
- Its GPU and operating system are unknown, so the project will be a self-contained, cross-platform folder.
- **GPU safety:** motion blur samples are submitted separately, and the cloud can be drawn in tiles, to avoid driver timeouts on weaker machines.
- **Quality settings:** one fixed final preset. Slow hardware takes longer rather than silently lowering quality.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.286 |
| Triangles | 100,000 | 0.321 |
| Particles | 400,000 | 0.357 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 48 | 0.250 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 12 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.327** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 39.5 s | 39.2 s | 18.3 s | 2 | 818 | 0 | 4,314 | 1,862 | $0.0928 |
| 2 | 6.5 s | 6.2 s | 4.2 s | 4 | 4,587 | 818 | 560 | 239 | $0.0481 |
| 3 | 5.2 s | 5.0 s | 5.2 s | 4 | 589 | 5,405 | 427 | 0 | $0.0143 |
| **Total** | 51.2 s | 50.4 s |  | 10 | 5,994 | 6,223 | 5,301 | 2,101 | $0.1553 |
