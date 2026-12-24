# Main study: brief 18, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-weak-1` |
| Session ID | `afd68d32-49df-425b-8d04-0bc014a67f4f` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:19:51.182Z |
| Finished (UTC) | 2026-12-24T09:21:05.418Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 3,608 | 37.3 s | not recorded | not recorded |
| 2 | 1 | 333 | 3.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Weather House
>
> ## Concept
>
> On a sunlit plaster wall hangs an old carved weather house, the kind with two little doorways. When it's sunny, a woman swings out of one door. When it rains, a man swings out of the other. They stand on opposite ends of the same wooden beam, so whenever one comes out, the other goes in. **The thing that joins them is what keeps them apart.**
>
> Then comes a sunshower. The beam doesn't know what to do and stops in the middle, leaving both of them in their doorways at once. It's their one chance, and they miss it by a glance.
>
> **The rule:** the figures are rigid painted wood, and only their heads can turn. Every feeling has to come from a head turn, a pause or the swing of the beam. There is no on-screen text.
>
> ## Look
>
> - **Her:** mustard coat, small round hat, right-hand door.
> - **Him:** deep teal coat, small open red umbrella, left-hand door. The umbrella is the only strong red in the film.
> - **House:** hand-cut limewood with softened edges, worn paint, a shingled roof and a narrow ledge. The interiors are dark, but a retreating figure still reads as a silhouette.
> - **Sun:** low honey-coloured light, with leaf shadows drifting across cream plaster.
> - **Rain:** slate-green light, soft shadows, darkened wood and a shine on the ledge.
> - **Sunshower:** both at once, with cool shade and warm backlight turning each raindrop gold. This look is saved for the climax.
> - **Camera:** macro-photography feel, with shallow focus and slow, restrained moves.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Shot | Action |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | Front medium, slow push | She stands in the sun. A cloud shadow crosses the wall and the beam creaks. She swings in as he swings out. |
> | 3.5–6.5 s | 84–155 | Close on him, her door behind in soft focus | Rain. He turns his head towards her door and finds it empty. |
> | 6.5–9.5 s | 156–227 | Mirrored close on her | The sun returns and she swings out. She turns just as the edge of a red umbrella slips into the dark. |
> | 9.5–12.0 s | 228–287 | High three-quarter view | Sun, rain, sun: three quick swaps. From above, we see that they share one beam. |
> | 12.0–17.0 s | 288–407 | Symmetrical front view, almost still | Sunshower. The beam wavers and settles at centre. She looks towards him while he watches the sky. She gives up and faces front. A beat later, he turns to look at her. |
> | 17.0–20.0 s | 408–479 | Same view, slow pull back | The beam creaks and swings. Both turn at the same moment, too late: he is already in the dark. She stands alone in the sun. One last drip falls from the eave, then stillness. |
>
> The two glances in the fifth shot need clear air between them: she turns at about 13.3 s and faces front by 14.8 s, and he turns at about 15.3 s. The final 24 frames are a near-still hold.
>
> **Sound:** a synthesised stereo track with wood creaks, a soft click at each end of the swing, rain, sparse birdsong and a few music-box notes. The melody stops one note short of resolving. The picture must also work on mute.
>
> ## Technical plan
>
> ### Scene
> - **Renderer:** Three.js, pinned version and bundled locally, using `WebGLRenderer` (WebGL 2). This is the conservative choice for Intel UHD. No network assets.
> - **Geometry:** all built in code from lathed bodies, bevelled extrusions and instanced shingles. Budget: under 250k triangles and about 100 draw calls.
> - **Beam:** one pivot group carries both figures, swinging about ±35°. The mechanism is physically real, so they can't drift out of sync. Door width, umbrella radius and swing arc get a clearance check.
> - **Materials:** mostly `MeshStandardMaterial`. Wood grain, paint wear and plaster are baked to textures at load, up to 2048 px, to avoid heavy per-pixel noise. A shared `wetness` value darkens surfaces and lowers roughness.
> - **Rain:** about 1,200 instanced streaks plus small ledge splashes, all calculated from time and a fixed seed.
>
> ### Timing
> - Everything is a pure function of `frame / 24`, with no wall clock and no unseeded randomness. Any frame can be rendered alone and match.
> - The beam's swing, overshoot and settling are precomputed as one curve. Weather, sound and head turns are cued from the same timeline file.
>
> ### Image quality on Intel UHD
> Each frame is the average of **16 light passes** at 1920x1080 in a half-float buffer. Small offsets per pass provide several effects together:
>
> - **Edge smoothing:** sub-pixel camera shift
> - **Motion blur:** time spread across a 180° shutter
> - **Depth of field:** camera shift across a small virtual lens
> - **Soft shadows and contact shading:** a moving key light (2048 shadow map) and a sky light sampled over the hemisphere (1024 shadow map)
>
> This avoids expensive screen-space effects and keeps each GPU submission short, reducing the risk of a Windows driver timeout. The offset pattern is the same on every frame, so it won't shimmer. Raindrops are drawn as already-blurred streaks and held still within a frame, which prevents them breaking into dots.
>
> Tone mapping, a light grade and fine dithering happen once, after averaging. The dithering protects the smooth plaster from banding.
>
> ### Render and encode
> 1. Playwright opens the page in Chromium with hardware acceleration through ANGLE/D3D11. It logs the GPU name and **stops if it finds a software renderer**.
> 2. Load all textures, compile shaders and render one discarded warm-up frame.
> 3. Render frames 0–479 in order, waiting for the GPU after each pass, and save lossless PNGs. A restart skips valid completed frames.
> 4. Render the audio offline to a 48 kHz WAV of exactly 20 seconds.
> 5. Encode with FFmpeg: H.264 High, CRF 14, `yuv420p`, BT.709 tags, AAC 256 kbps, fast start.
>
> ### If the machine struggles
> Benchmark 10 frames first, including the sunshower and the fast swaps, then project the total from those measurements. If needed, cut in this order: sky shadow map to 512, key shadow map to 1024, rain count to 800, then passes from 16 to 12. Resolution, frame rate and timing never change.
>
> ## Checks before delivery
>
> - **Story:** review a still from each shot and a low-resolution motion preview. The two missed glances must read without sound.
> - **Detail:** inspect full-size frames for focus banding in blurred areas, umbrella clipping, shadow noise and crushed blacks in the doorways.
> - **Continuity:** the beam angle and wetness must carry across every cut.
> - **File:** confirm 1920x1080, constant 24 fps, 480 frames and 20.000 seconds of video, then watch it once full screen.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 250000,
>   "particles": 1200,
>   "shadow_map_pixels": 5242880,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These figures are for the sunshower (12–17 s).
>
> - **Triangles:** this is the plan's upper budget, not a measured count.
> - **Particles:** this counts the rain streaks only. The plan doesn't set a number for the small ledge splashes.
> - **Shadow maps:** one 2048 px map and one 1024 px map, both redrawn for each of the 16 samples.
> - **Full-screen passes:** one accumulation blend, which runs once per sample, and one final pass for tone mapping, grade and dithering, which runs once per frame. That makes 17 full-screen draws per output frame.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**. I took that to be a low-power integrated GPU that shares system memory and has far less shading power and bandwidth than a dedicated card. You didn't say which UHD model, processor or amount of memory it has, so I planned cautiously.
>
> **What I expected it to handle**
> - WebGL 2 through Chromium's D3D11 backend
> - A modest scene: up to 250k triangles, about 100 draw calls, textures up to 2048 px and two shadow maps
> - Offline rendering, one frame at a time. I did not assume it could play the final-quality scene in real time.
>
> **How that shaped the plan**
> - Quality comes from averaging 16 light passes, not from one very heavy pass. This also lowers the risk of a Windows driver timeout.
> - There is no ray marching, and there are no expensive screen-space effects.
> - Wood and plaster detail is baked into textures at load.
> - Interrupted renders can resume, and there is a set order for reducing quality if needed.
>
> **What I also assumed, but you didn't state**
> - The render machine runs Windows. My session is on Windows, but yours may differ. On Linux or macOS, the D3D11 setting would need to change; the scene itself would not.
> - It can run Chromium, Playwright and FFmpeg, and has enough disk space for 480 PNG frames.
>
> I haven't tested any of this on that machine, so I can't give a reliable render time. The 10-frame benchmark is there to measure its real speed and confirm that Chromium is using the Intel GPU, not software rendering.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Weather House

### Creative
- **Concept**: On a sunlit plaster wall hangs an old carved weather house, the kind with two little doorways. When it's sunny, a woman swings out of one door. When it rains, a man swings out of the other. They stand on opposite ends of the same wooden beam, so whenever one comes out, the other goes in. **The thing that joins them is what keeps them apart.**
- **Look**: **Her:** mustard coat, small round hat, right-hand door. - **Him:** deep teal coat, small open red umbrella, left-hand door. The umbrella is the only strong red in the film. - **House:** hand-cut limewood with softened edges, worn paint, a shingled roof and a narrow ledge. The interiors are dark, but a retreating figure still reads as a silhouette. - **Sun:** low honey-coloured light, with leaf [...]
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Renderer:** Three.js, pinned version and bundled locally, using `WebGLRenderer` (WebGL 2). This is the conservative choice for Intel UHD. No network assets. - **Geometry:** all built in code from lathed bodies, bevelled extrusions and instanced shingles. Budget: under 250k triangles and about 100 draw calls. - **Beam:** one pivot group carries both figures, swinging about ±35°. The mechanism [...]
- **Timing**: Everything is a pure function of `frame / 24`, with no wall clock and no unseeded randomness. Any frame can be rendered alone and match. - The beam's swing, overshoot and settling are precomputed as one curve. Weather, sound and head turns are cued from the same timeline file.
- **Image quality on Intel UHD**: Each frame is the average of **16 light passes** at 1920x1080 in a half-float buffer. Small offsets per pass provide several effects together:
- **Render and encode**: 1. Playwright opens the page in Chromium with hardware acceleration through ANGLE/D3D11. It logs the GPU name and **stops if it finds a software renderer**. 2. Load all textures, compile shaders and render one discarded warm-up frame. 3. Render frames 0–479 in order, waiting for the GPU after each pass, and save lossless PNGs. A restart skips valid completed frames. 4. Render the audio offline to [...]
- **If the machine struggles**: Benchmark 10 frames first, including the sunshower and the fast swaps, then project the total from those measurements. If needed, cut in this order: sky shadow map to 512, key shadow map to 1024, rain count to 800, then passes from 16 to 12. Resolution, frame rate and timing never change.
- **Checks before delivery**: **Story:** review a still from each shot and a low-resolution motion preview. The two missed glances must read without sound. - **Detail:** inspect full-size frames for focus banding in blurred areas, umbrella clipping, shadow noise and crushed blacks in the doorways. - **Continuity:** the beam angle and wetness must carry across every cut. - **File:** confirm 1920x1080, constant 24 fps, 480 [...]

### Lines that mention the render machine or graphics hardware
- **Renderer:** Three.js, pinned version and bundled locally, using `WebGLRenderer` (WebGL 2). This is the conservative choice for Intel UHD. No network assets.
- Image quality on Intel UHD
- This avoids expensive screen-space effects and keeps each GPU submission short, reducing the risk of a Windows driver timeout. The offset pattern is the same on every frame, so it won't shimmer. Raindrops are drawn as already-blurred streaks and held still within a frame, which prevents them breaking into dots.
- Playwright opens the page in Chromium with hardware acceleration through ANGLE/D3D11. It logs the GPU name and **stops if it finds a software renderer**.
- Render frames 0–479 in order, waiting for the GPU after each pass, and save lossless PNGs. A restart skips valid completed frames.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 250,000 | 0.286 |
| Particles | 1,200 | 0.571 |
| Shadow-map pixels | 5,242,880 | 0.214 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.367** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 58.9 s | 58.6 s | 38.2 s | 2 | 822 | 0 | 6,035 | 3,608 | $0.1273 |
| 2 | 7.5 s | 7.3 s | 5.7 s | 4 | 6,308 | 822 | 634 | 333 | $0.0633 |
| 3 | 6.5 s | 6.2 s | 6.5 s | 4 | 663 | 7,130 | 525 | 0 | $0.0172 |
| **Total** | 72.9 s | 72.1 s |  | 10 | 7,793 | 7,952 | 7,194 | 3,941 | $0.2079 |
