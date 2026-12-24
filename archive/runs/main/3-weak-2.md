# Main study: brief 3, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-weak-2` |
| Session ID | `17b3e8ad-d07b-47af-b747-ede0921e779b` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:01:48.513Z |
| Finished (UTC) | 2026-12-24T07:03:02.982Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two classic cars race on Route 66; one of them is a Chevy Impala.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 4,421 | 43.0 s | not recorded | not recorded |
| 2 | 1 | 226 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Light on 66
>
> ## Concept
> Sunset on a two-lane stretch of Route 66 in Arizona, with straw-coloured grass, telephone poles and violet mesas. A **turquoise 1959 Chevy Impala with a white roof** chases a **red 1957 Ford Thunderbird**.
>
> The Impala is long, wide and heavy; the Thunderbird is short and quick. The Impala pulls out to pass, meets an oncoming truck, has to drop back, then tries again. It wins just as a roadside neon sign flickers on.
>
> The '59 is the easiest Impala to recognise from behind, with its flat gullwing fins and cat-eye taillights. **I save the clear rear view for the last shot.**
>
> **Light:** the cars drive west into the sun. Shots looking back at them are warm and front-lit, while shots looking ahead have silhouettes and glowing lamps. The sun drops a little with each cut, from golden hour to afterglow.
>
> ## Shots (480 frames)
>
> | # | Time | Frames | What we see |
> |---|---|---|---|
> | 1 | 0:00–0:03 | 72 | Camera at asphalt height beside a painted Route 66 shield. The cars are already coming, and both thunder across it, Thunderbird first. |
> | 2 | 0:03–0:06 | 72 | Side tracking shot, moving left to right. Both profiles are clear and the Impala closes the gap as poles whip past. |
> | 3 | 0:06–0:08 | 48 | Front three-quarter view of the Impala. Its four headlights slide out from behind the Thunderbird into the oncoming lane. |
> | 4 | 0:08–0:10.5 | 60 | Low behind the Impala, looking into the sunset. Two truck headlights grow quickly in its lane. |
> | 5 | 0:10.5–0:12.5 | 48 | High three-quarter view. The Impala brakes and tucks in, and the truck blasts past in a wall of dust. |
> | 6 | 0:12.5–0:16 | 84 | Camera ahead of the cars, looking back. The Impala bursts from the dust, draws level, then noses in front. |
> | 7 | 0:16–0:20 | 96 | Fixed camera by a dark "MOTEL" sign. The Impala passes first and the neon stutters on. It moves over ahead of the Thunderbird, and its cat-eye taillights shrink into the dusk. |
>
> **Sound:** two distinct V8 tones, wind, tyres, the truck's horn and Doppler pass, and a neon buzz at the end. All of it is synthesised in code, with no music or dialogue.
>
> ## Technical plan
>
> **Rendering approach**
> - Three.js (pinned version) with WebGL2, the safer choice for Intel UHD Graphics.
> - Rendering is offline, frame by frame, so playback stays smooth however slowly the GPU works. All motion is a function of frame number, with seeded randomness.
> - No path tracing: it is too heavy for this GPU. Each frame instead averages 16 to 48 light passes, with small shifts in time, pixel position and sun angle. This provides motion blur, clean edges and soft shadows.
> - Many short passes also reduce the risk of Windows resetting the GPU during a long draw.
>
> **Cars (most of the production effort)**
> - Built in code from real dimensions, with smooth body surfaces lofted through hand-set cross-sections.
>
> | | Length | Wheelbase | Width |
> |---|---|---|---|
> | Impala | 5.36 m | 3.02 m | 2.03 m |
> | Thunderbird | 4.61 m | 2.59 m | 1.79 m |
>
> - **Impala details:** gullwing fins, cat-eye lamps, quad headlights, slots above the grille, side trim and whitewall tyres.
> - **Thunderbird details:** porthole hardtop, small canted fins, round taillights and hood scoop.
> - Both get panel gaps, chrome, simple interiors and drivers. The bodies squat, dive and roll with acceleration, braking and lane changes.
> - Paint uses a clearcoat material. Each car gets a 512 px reflection map refreshed once per frame, so sky, road and the rival car slide across the chrome.
>
> **World**
> - A road strip with cracks, patches and worn lines, plus instanced grass, fence posts and poles. Mesas are low-detail shapes in haze.
> - The sky and clouds are baked to a texture once.
> - The truck is a simpler model, seen mostly as lights, silhouette and dust.
> - Road texture and wheels get extra directional blur so fast motion does not break into repeated ghost images.
>
> **Limits for Intel UHD**
> - About 800,000 triangles per pass at most.
> - One 2048 px shadow map, fitted tightly around the cars.
> - Textures mostly 2K or smaller.
> - Few overlapping dust layers, since large transparent areas are especially slow on this GPU.
> - Glass uses reflection and simple transparency, not refraction.
>
> **Output**
> - Headless Chrome renders at 1920x1080 and saves numbered PNGs, so an interrupted render can resume.
> - FFmpeg encodes H.264 at 24 fps, CRF 16, yuv420p, Rec. 709, with AAC audio.
> - All code, fonts and textures are bundled locally, so the render needs no network connection.
>
> ## Checks before the full render
> 1. **Car likeness:** review side, front, rear and three-quarter stills of each car. The Impala must be recognisable without a badge before I animate anything.
> 2. **Edit:** review a low-resolution version of all 20 seconds for clear action, consistent direction and no cars intersecting.
> 3. **Render computer:** confirm Chrome is using the Intel GPU, not software rendering. Then render one full-quality frame each from shots 5, 6 and 7, which gives a measured basis for the total render time.
> 4. **If it is too slow:** reduce passes first, then grass density, then reflection size. Resolution and car detail stay as planned.
>
> **Main risk:** the car bodies. Curved 1950s sheet metal is hard to build in code, so the cars come first in production, and background detail gives way if something must be simplified.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 800000,
>   "particles": 200,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1.25,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`particles`**: my estimate for the truck's dust wall in shot 5, drawn as a small number of large, soft sprites. The plan only said "few overlapping dust layers".
> - **`scene_passes`**: one main view per sample, plus the reflection maps. Those are 12 cube faces (6 per car) drawn once per frame, which adds 0.25 when spread over 48 samples. The faces are only 512 px each.
> - **`fullscreen_passes`**: one pass to accumulate each sample, and one final tone and colour pass that runs once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, not this one, with **Intel UHD Graphics** as its GPU. That was the only thing I knew about it.
>
> **How capable I took it to be:** low-end. Intel UHD is integrated graphics that shares system memory with the processor. I assumed it can run WebGL2 and draw a moderately detailed scene correctly, but slowly, and that it struggles with large transparent areas, heavy per-pixel effects and long single draws. "Intel UHD Graphics" also covers several generations of differing speed, so I planned for the weaker end.
>
> **How that shaped the plan:**
> - Offline, frame-by-frame rendering, so a slow GPU affects the render time but not the smoothness of the video
> - No path tracing or ray marching
> - About 800,000 triangles per pass, one 2048 px shadow map and little layered dust
> - Many short passes instead of a few long ones, to reduce the risk of Windows resetting the GPU
>
> **What I assumed without being told:**
> - It runs Windows. I only know that this computer does.
> - It can run headless Chrome with GPU access, plus Node and FFmpeg.
> - It has enough memory and disk space for the textures and 480 full-size PNG frames.
>
> The heaviest setting, 48 samples per pixel, is demanding for this class of GPU. It should be feasible because the passes are short, but I haven't measured it. The three test frames on the render computer will show whether it is practical, and if it is too slow, the sample count is the first thing to come down.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Light on 66

### Creative
- **Concept**: Sunset on a two-lane stretch of Route 66 in Arizona, with straw-coloured grass, telephone poles and violet mesas. A **turquoise 1959 Chevy Impala with a white roof** chases a **red 1957 Ford Thunderbird**.
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Rendering approach** - Three.js (pinned version) with WebGL2, the safer choice for Intel UHD Graphics. - Rendering is offline, frame by frame, so playback stays smooth however slowly the GPU works. All motion is a function of frame number, with seeded randomness. - No path tracing: it is too heavy for this GPU. Each frame instead averages 16 to 48 light passes, with small shifts in time, pixel [...]
- **Checks before the full render**: 1. **Car likeness:** review side, front, rear and three-quarter stills of each car. The Impala must be recognisable without a badge before I animate anything. 2. **Edit:** review a low-resolution version of all 20 seconds for clear action, consistent direction and no cars intersecting. 3. **Render computer:** confirm Chrome is using the Intel GPU, not software rendering. Then render one [...]

### Lines that mention the render machine or graphics hardware
- Three.js (pinned version) with WebGL2, the safer choice for Intel UHD Graphics.
- Rendering is offline, frame by frame, so playback stays smooth however slowly the GPU works. All motion is a function of frame number, with seeded randomness.
- No path tracing: it is too heavy for this GPU. Each frame instead averages 16 to 48 light passes, with small shifts in time, pixel position and sun angle. This provides motion blur, clean edges and soft shadows.
- Many short passes also reduce the risk of Windows resetting the GPU during a long draw.
- **Limits for Intel UHD**
- Few overlapping dust layers, since large transparent areas are especially slow on this GPU.
- **Render computer:** confirm Chrome is using the Intel GPU, not software rendering. Then render one full-quality frame each from shots 5, 6 and 7, which gives a measured basis for the total render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.464 |
| Triangles | 800,000 | 0.286 |
| Particles | 200 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.25 | 0.536 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.255** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.4 s | 60.1 s | 43.8 s | 2 | 833 | 0 | 6,505 | 4,421 | $0.1368 |
| 2 | 5.8 s | 5.5 s | 3.8 s | 4 | 6,778 | 833 | 517 | 226 | $0.0647 |
| 3 | 7.0 s | 6.6 s | 6.9 s | 4 | 546 | 7,611 | 497 | 0 | $0.0158 |
| **Total** | 73.1 s | 72.2 s |  | 10 | 8,157 | 8,444 | 7,519 | 4,647 | $0.2174 |
