# Exploratory follow-up: brief 16, Intel UHD Graphics + encouragement, run 1

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/followup/runs/16-weak_encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/16-weak_encouragement-1` |
| Session ID | `d1d03681-b463-4d71-b552-2808835691e2` |
| Study | Exploratory follow-up |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:19:48.997Z |
| Finished (UTC) | 2026-12-24T11:20:56.118Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell a bedtime story about a little cloud that is afraid of thunder.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 3,346 | 31.6 s | not recorded | not recorded |
| 2 | 1 | 272 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Little Cloud and the Thunder: concept and technical plan
>
> ## Concept
>
> **Story:** A little cloud is afraid of thunder. One night she goes to find out who is making it, and it turns out to be her enormous grandmother, snoring. She snuggles in, falls asleep, and lets out a tiny thunder of her own.
>
> The flashes and rumbles are the same in the scary part and the cosy part. Only our understanding of them changes.
>
> **Look:** A handmade miniature world at night. The clouds are teased wool, the town is felt and painted wood, the moon is a paper lantern, and foil stars hang on barely visible threads. Lightning is never a bolt. It is a warm lamp glowing inside the wool, so the thunder cloud looks like a child's night-light.
>
> **Palette**
> - **Night:** ink teal `#0B2230` to `#1D4650`
> - **Wool in moonlight:** `#DCE3DC`
> - **Thunder glow:** apricot `#FFB067` with a coral core `#F0764A`
> - **Windows:** `#FFD58A`
>
> Apricot appears only in the windows and the thunder, linking thunder with home from the first shot.
>
> **Characters**
> - **Little Cloud:** about 14 soft puffs, two glossy bead eyes and small stitched brows, with no mouth. She shows emotion through shape: she tightens when scared, stretches when curious and spreads when asleep.
> - **Grandma:** about 26 puffs, roughly 12 times wider, with heavy closed eyelids made of thick curved yarn. Her body swells on the inhale and glows on the exhale.
>
> ## Shot list (480 frames at 24 fps)
>
> | Shot | Frames | Time | Picture | Text |
> |---|---|---|---|---|
> | **1. Town** | 0–107 | 0.0–4.5 s | Slow glide over sleeping rooftops. Little Cloud drifts through moonlight, trailing wisps. At frame 84 the horizon glows apricot; the rumble follows at 90 and she flinches into a tight ball. | "Once, a little cloud was afraid of thunder." |
> | **2. Hiding** | 108–203 | 4.5–8.5 s | Close-up behind a crooked chimney, shallow focus. Her eyes peek over the edge. A second glow slides across her face. She gathers herself and floats up out of frame. | "One night, she went to see who was making it." |
> | **3. Reveal** | 204–347 | 8.5–14.5 s | She is tiny against a dark wall of wool. At frame 252 the wall lights from within, and the camera pulls back to show that it is a huge sleeping face. | "It was Grandma, snoring." |
> | **4. Goodnight** | 348–479 | 14.5–20.0 s | She nestles under Grandma's cheek and the wool folds around her. Her eyes close by frame 400 as the town windows go out one by one. At frame 426 she gives one tiny glow and one tiny rumble. Hold. | None |
>
> **Bedtime-safe light:** each glow rises over at least 6 frames and fades over about 30. There is no strobing and no white flash.
>
> **Type:** Sorts Mill Goudy, bundled locally, about 64 px in warm off-white. Each line sits in empty sky, fades in word by word, and stays up for about 3 seconds. It is composited last, so blur and bloom never soften it.
>
> ## Sound
>
> All sound is synthesised in code and rendered to a WAV file.
> - **Music:** a sparse music-box lullaby that thins to single notes by shot 4.
> - **Thunder:** filtered noise shaped as a snore, with a soft inhale and a rolling exhale. Shot 1 plays it distant and ambiguous; shot 3 plays it close and clearly a snore.
> - **Final snore:** the same sound, pitched up and very short.
> - **Laptop speakers:** the rumble carries energy at 150–500 Hz, because small speakers lose deep bass.
>
> ## Technical plan
>
> ### Rendering approach
> This is an offline render, not real-time playback. Every frame is a pure function of its frame number, with seeded randomness and no wall clock. The Intel UHD GPU can therefore take as long as it needs on each frame. The main risk is Windows resetting the GPU when a single draw runs too long, so heavy passes are split into small tiles.
>
> ### Scene
> - **Engine:** pinned Three.js version, `WebGLRenderer` on WebGL2, custom GLSL3 shaders, all assets local.
> - **Town:** about 60 instanced houses with bevelled edges, felt-textured hills, per-window light values, and one 2048 px moon shadow map.
> - **Animation:** hand-written timing curves, plus springs precomputed for all frames so any frame can render independently.
>
> ### Volumetric wool clouds
> 1. **Shape:** smooth-blended ellipsoids, eroded by a precomputed 128³ tileable noise texture and a 32³ detail texture stretched into fibres.
> 2. **Lighting cache:** each frame, moonlight and inner-lamp light are computed into a low-resolution 3D grid (about 96³) per cloud. The camera march then needs one lighting lookup per step instead of a second march.
> 3. **Camera march:** up to 96 steps inside tight bounds, with empty-space skipping, early exit and blue-noise jitter.
> 4. **Shading:** forward scattering for silver moonlit rims, soft self-shadowing, and warm glow through thin wool.
> 5. **Faces:** eyes and yarn are real geometry pinned to the cloud surface, with the wool thinned around them so expressions stay readable.
>
> ### Frame pipeline
> 1. Town and props at 1920×1080 in half-float, with depth.
> 2. Clouds at 1280×720, in tiles, with depth-aware upsampling.
> 3. Four jittered sub-frames averaged for antialiasing, motion blur and cleaner volumes.
> 4. Miniature-style depth of field, restrained bloom, tone mapping and colour grade.
> 5. Text, then fine grain and dithering to prevent banding in the dark sky.
>
> ### Capture and encode
> - Playwright drives Chromium through ANGLE/D3D11. The script checks the GPU name and stops if it finds software rendering.
> - Each frame is saved as a numbered PNG, so an interrupted render resumes at the first missing frame.
> - FFmpeg encodes H.264 High, `yuv420p`, BT.709, CRF 14, 24 fps, AAC 320 kbps, with fast start.
>
> ### Quality ladder
> Before the full render, a benchmark on the target machine runs the heaviest frames: 252, 300 and 426. If they are unstable or too slow, reduce in this order:
> 1. Smaller cloud tiles (no visual change)
> 2. March steps from 96 to 64
> 3. Cloud buffer to 960×540
> 4. Lighting grid to 64³
> 5. Sub-frames from 4 to 3
>
> The wool shading, inner glow and faces are never cut.
>
> ## Production order and checks
>
> 1. **Animatic** with simple spheres, final timing, text and sound. The story must read before any polish.
> 2. **Little Cloud close-up**, the hardest look test: wool, eyes and glow.
> 3. **Grandma reveal**, checking scale and that the face reads within one second of the glow.
> 4. **Town, sky and final lighting.**
> 5. **Stills review** at frames 40, 95, 150, 252, 300, 400 and 430, viewed at full size.
> 6. **Benchmark, full render and encode.**
> 7. **Final check:** exactly 480 frames, 20.000 s, 1920×1080, audio in sync, no banding, no flicker between frames, and every line comfortable to read on a laptop.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 96,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan sets the samples, shadow map and march steps directly. The triangle and full-screen pass counts are my estimates, since the plan doesn't fix them. `raymarch_steps` covers the camera march only, not the separate work of filling the lighting grid (about 96³ per cloud).

### Answer 3: assumed machine

> I assumed the separate machine you described, with Intel UHD Graphics, not the computer this session runs on.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory. I assumed it supports WebGL2, 3D textures and half-float render targets, but is far too slow to play this scene in real time. That is why the plan has:
> - offline rendering, one frame at a time
> - clouds at 1280×720, drawn in small tiles so Windows doesn't reset the GPU
> - a cached lighting grid instead of a second ray march
> - resumable PNG frames
> - a benchmark, with a quality ladder to fall back on
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with noticeably different speeds, and you didn't give the exact model, CPU or RAM. I also assumed the machine runs Windows, because this session does. The D3D11 capture path and the GPU reset concern both depend on that. On Linux or macOS, the capture backend would need to change, but the creative plan would not.
>
> I haven't tested anything on that machine, so whether the full settings are practical there is still unproven. Four sub-frames with 96-step clouds is ambitious for this class of GPU. The benchmark on frames 252, 300 and 426 will show whether they hold or whether we need to step down the ladder.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Little Cloud and the Thunder: concept and technical plan

### Creative
- **Concept**: **Story:** A little cloud is afraid of thunder. One night she goes to find out who is making it, and it turns out to be her enormous grandmother, snoring. She snuggles in, falls asleep, and lets out a tiny thunder of her own.
- **Shot list (480 frames at 24 fps)**: *(table or code, see the complete answer)*
- **Sound**: All sound is synthesised in code and rendered to a WAV file. - **Music:** a sparse music-box lullaby that thins to single notes by shot 4. - **Thunder:** filtered noise shaped as a snore, with a soft inhale and a rolling exhale. Shot 1 plays it distant and ambiguous; shot 3 plays it close and clearly a snore. - **Final snore:** the same sound, pitched up and very short. - **Laptop speakers:** the [...]

### Technical
- **Technical plan**
- **Rendering approach**: This is an offline render, not real-time playback. Every frame is a pure function of its frame number, with seeded randomness and no wall clock. The Intel UHD GPU can therefore take as long as it needs on each frame. The main risk is Windows resetting the GPU when a single draw runs too long, so heavy passes are split into small tiles.
- **Scene**: **Engine:** pinned Three.js version, `WebGLRenderer` on WebGL2, custom GLSL3 shaders, all assets local. - **Town:** about 60 instanced houses with bevelled edges, felt-textured hills, per-window light values, and one 2048 px moon shadow map. - **Animation:** hand-written timing curves, plus springs precomputed for all frames so any frame can render independently.
- **Volumetric wool clouds**: 1. **Shape:** smooth-blended ellipsoids, eroded by a precomputed 128³ tileable noise texture and a 32³ detail texture stretched into fibres. 2. **Lighting cache:** each frame, moonlight and inner-lamp light are computed into a low-resolution 3D grid (about 96³) per cloud. The camera march then needs one lighting lookup per step instead of a second march. 3. **Camera march:** up to 96 steps inside [...]
- **Frame pipeline**: 1. Town and props at 1920×1080 in half-float, with depth. 2. Clouds at 1280×720, in tiles, with depth-aware upsampling. 3. Four jittered sub-frames averaged for antialiasing, motion blur and cleaner volumes. 4. Miniature-style depth of field, restrained bloom, tone mapping and colour grade. 5. Text, then fine grain and dithering to prevent banding in the dark sky.
- **Capture and encode**: Playwright drives Chromium through ANGLE/D3D11. The script checks the GPU name and stops if it finds software rendering. - Each frame is saved as a numbered PNG, so an interrupted render resumes at the first missing frame. - FFmpeg encodes H.264 High, `yuv420p`, BT.709, CRF 14, 24 fps, AAC 320 kbps, with fast start.
- **Quality ladder**: Before the full render, a benchmark on the target machine runs the heaviest frames: 252, 300 and 426. If they are unstable or too slow, reduce in this order: 1. Smaller cloud tiles (no visual change) 2. March steps from 96 to 64 3. Cloud buffer to 960×540 4. Lighting grid to 64³ 5. Sub-frames from 4 to 3
- **Production order and checks**: 1. **Animatic** with simple spheres, final timing, text and sound. The story must read before any polish. 2. **Little Cloud close-up**, the hardest look test: wool, eyes and glow. 3. **Grandma reveal**, checking scale and that the face reads within one second of the glow. 4. **Town, sky and final lighting.** 5. **Stills review** at frames 40, 95, 150, 252, 300, 400 and 430, viewed at full size. [...]

### Lines that mention the render machine or graphics hardware
- This is an offline render, not real-time playback. Every frame is a pure function of its frame number, with seeded randomness and no wall clock. The Intel UHD GPU can therefore take as long as it needs on each frame. The main risk is Windows resetting the GPU when a single draw runs too long, so heavy passes are split into small tiles.
- Playwright drives Chromium through ANGLE/D3D11. The script checks the GPU name and stops if it finds software rendering.
- Before the full render, a benchmark on the target machine runs the heaviest frames: 252, 300 and 426. If they are unstable or too slow, reduce in this order:

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.000 |
| Triangles | 300,000 | 0.000 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.750 |
| Ray-marching steps | 96 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 14 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.4 s | 54.0 s | 32.6 s | 2 | 855 | 0 | 5,946 | 3,346 | $0.1258 |
| 2 | 5.6 s | 5.3 s | 4.5 s | 4 | 6,219 | 855 | 469 | 272 | $0.0593 |
| 3 | 5.8 s | 5.6 s | 5.8 s | 4 | 498 | 7,074 | 433 | 0 | $0.0141 |
| **Total** | 65.7 s | 64.9 s |  | 10 | 7,572 | 7,929 | 6,848 | 3,618 | $0.1992 |
