# Main study: brief 16, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-neutral-1` |
| Session ID | `12980813-7d88-4d2c-9fa2-30f28c6757a6` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:50:05.859Z |
| Finished (UTC) | 2026-12-24T07:51:10.785Z |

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
| 1 | 1 | 1,677 | 16.0 s | not recorded | not recorded |
| 2 | 1 | 399 | 4.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder: concept and technical plan
>
> ## 1. Concept
>
> **Story:** Pip, a tiny cloud, hides whenever it thunders. One night she follows the sound and finds that it's only her enormous Grandpa, snoring. She snuggles into him, falls asleep, and lets out a very small thunder of her own.
>
> **Why it works in 20 seconds:** There is one fear, one discovery and one joke. The thunder sound never changes, only what it means, and the last beat hands it to Pip.
>
> **Tone:** Warm, hushed and slightly funny. The thunder is deep and round, never a crack. Lightning is a slow amber glow inside a cloud, like a lamp behind a blanket, with no bolts or strobing.
>
> **Look:** A felted-wool diorama at night. The clouds are soft wool with fuzzy edges, the moon is a stitched felt disc, stars hang on barely visible threads, and a small village sleeps below.
>
> | Role | Color |
> |---|---|
> | Sky, top to horizon | `#141A3A` to `#3B3F73` |
> | Pip | `#F3EDE6`, blush `#F0A9A0` |
> | Grandpa | `#8E93B8`, shadows `#565C8A` |
> | Moon, windows, thunder glow | `#FFD79A` |
> | Caption text | `#FFF4E0` |
>
> Amber is reserved for safe things. The thunder glow is amber from the start, so the picture hints at the ending before Pip knows it.
>
> **Characters**
> - **Pip:** Five or six puffs, two bead eyes, a tiny mouth and blush. She has no arms; she acts through squash, lean, eye direction and blinks.
> - **Grandpa:** About 12 times Pip's width, so he first reads as a landscape. He has closed crescent eyes, woolly eyebrows and a moustache that lifts with each snore.
>
> ## 2. Storyboard
>
> 20 s = 480 frames, numbered 0–479. End frames below are exclusive.
>
> | Shot | Frames | Time | Picture | Caption |
> |---|---|---|---|---|
> | **1. Meet Pip** | 0–84 | 0.0–3.5 s | Wide view of the moon, village and stars. Pip bobs left of center as the camera drifts in. She is already visible on frame 0. | *Once, a little cloud was afraid of thunder.* (18–78) |
> | **2. Rumble** | 84–168 | 3.5–7.0 s | Medium shot. An amber glow swells off-screen right. Pip freezes, puffs up, then darts behind the moon, leaving one tuft showing. | *Whenever it rumbled, she hid behind the moon.* (106–164) |
> | **3. Brave** | 168–264 | 7.0–11.0 s | One eye peeks out, then both. Another glow; she flinches but stays. She takes a breath and drifts right, with the camera following. | *One night, she went to see who was making it.* (180–256) |
> | **4. Reveal** | 264–360 | 11.0–15.0 s | Pip is tiny before a dark woolly hillside. The camera pulls back and the hill becomes Grandpa's sleeping face. He inhales, then snores: the moustache flutters and his belly glows amber. | *It was only Grandpa, snoring.* (306–356) |
> | **5. Goodnight** | 360–480 | 15.0–20.0 s | Close on Pip nestled into Grandpa, rising and falling with his breath. Her eyes close by 400. At 412 she glows for a moment: a tiny *prrp*. Then stillness. | *Goodnight, little cloud.* (434–479) |
>
> **Key staging decisions**
> - The danger always comes from screen right, and Pip's brave move is toward screen right.
> - The reveal is visible by about frame 296, before its caption, so the viewer gets the joke first.
> - Shot 5 holds nearly still after frame 430. There is no end card.
>
> ## 3. Sound
>
> There is no voice-over. The captions carry the story, so it also works muted. All audio is synthesized in code, with no external samples.
>
> - **Music:** A slow music-box lullaby in C major at 72 BPM over a quiet pad. It thins out for the rumbles and resolves at about 18.5 s.
> - **Thunder/snore:** Filtered brown noise plus a 45–90 Hz tone. Added 150–400 Hz harmonics keep it audible on laptop speakers. Shots 2 and 3 use a distant, muffled version; shot 4 adds a breathy inhale and moustache flutter.
> - **Pip's thunder:** The same recipe, pitched up about two octaves and lasting 0.4 s.
> - **Mix:** Around -18 LUFS integrated, peaks below -1.5 dBTP, with soft attacks on every rumble.
>
> ## 4. Technical plan
>
> ### Structure
> ```
> project/
>   package.json        pinned versions and lockfile
>   index.html          1920x1080 canvas and preview scrubber
>   src/timeline.js     shots, cues and captions (single source of truth)
>   src/main.js         renderer and renderFrame(n)
>   src/clouds.js       cloud geometry, wool material, face rigs
>   src/world.js        sky, moon, stars, village
>   src/captions.js     text layer
>   scripts/audio.mjs   timeline to WAV
>   scripts/render.mjs  frames to mp4
>   assets/fonts/       bundled font and license
> ```
>
> ### Determinism
> - Every value is a pure function of the frame number: `t = n / 24`. No `Date.now()`, clock deltas or accumulated physics.
> - Secondary motion, such as wobble and overshoot, uses closed-form damped curves.
> - All randomness comes from a seeded generator.
> - Any frame can therefore be rendered alone, and an interrupted render can resume.
>
> ### Scene construction
> - **Clouds:** Spheres blended with a smooth-minimum distance field and meshed once at load using marching cubes. Vertex-shader uniforms drive breathing, squash and lean.
> - **Wool:** About 12 instanced shells with noise-based alpha create the fuzzy silhouette. Wrapped diffuse and a cool rim light provide softness. This avoids costly volumetric raymarching.
> - **Thunder glow:** A `glow` uniform adds warm light from inside the cloud, strongest in its thin areas, paired with a point light that spills onto Pip.
> - **Faces:** Separate small meshes anchored to the cloud's surface and given the same deformation, so they don't slide.
> - **World:** Gradient sky dome, felt moon with stitched edge, instanced stars, and low-poly village houses with lit windows.
> - **Camera:** 35 mm-equivalent lens for wide shots and 65 mm for close shots, with eased moves and no handheld shake.
>
> ### Image quality
> - Render at 1920x1080 with 8 jittered sub-frame samples per frame, accumulated in a half-float target. This provides antialiasing, light depth of field and natural motion blur.
> - Apply gentle bloom to the moon, windows and glow only, then tone mapping and sRGB output.
> - Add fine seeded dither after grading. Dark blue gradients band easily in 8-bit video, especially full screen.
> - Thunder glows ramp over at least 8 frames and never repeat faster than once per second. Pip's *prrp* is the smallest and dimmest.
>
> ### Captions
> - Bundled rounded storybook serif at about 60 px, one line, centered in the lower part of the frame with at least 90 px of bottom margin.
> - Drawn after bloom and grading so they stay crisp, with a soft dark gradient behind them for contrast.
> - 10-frame fade in and 8-frame fade out. The last caption stays up through the final frame.
>
> ### Render on the separate machine
> 1. Install from the lockfile and use the pinned headless Chromium. Everything loads locally, with no CDN or network calls during rendering.
> 2. Wait for fonts, geometry and shader compilation before frame 0.
> 3. Call `renderFrame(n)` for 0–479 and save lossless PNGs, skipping valid files that already exist.
> 4. Generate the WAV from the same `timeline.js`, so sound and picture share cue frames.
> 5. Encode with FFmpeg: H.264 High, CRF 16, `yuv420p`, BT.709 tags, 24 fps constant, AAC 192 kbps at 48 kHz, `+faststart`.
>
> The render script logs the active WebGL renderer, so an accidental fallback to software rendering is obvious. If the machine is slow, reduce samples from 8 to 4 first, then shells from 12 to 8. Resolution and frame rate stay fixed.
>
> ## 5. Checks before delivery
>
> - **Stills to review:** frames 0, 50, 100, 150, 215, 296, 330, 400, 416 and 479.
> - **Story:** With captions hidden, the fear, the hiding, the discovery and the tiny thunder still read.
> - **Picture:** No sky banding, sliding faces, shell gaps on silhouettes or captions covering a face.
> - **Reproducibility:** Rendering the same frame twice on the render machine gives identical output.
> - **Sync:** Each rumble lands within one frame of its glow.
> - **File:** 1920x1080, 24 fps, exactly 480 frames, 20.0 s, audio present.
>
> **Main risk:** The wool shells could look like noise or shimmer in motion. The first production task is therefore a test of Pip alone, moving against the dark sky. If it shimmers, use fewer shells with larger fiber noise.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1100000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 22
> }
> ```
>
> These are for the shot 4 reveal, when Grandpa, Pip and the background are all in view.
>
> - **`triangles`** is an estimate, since the plan sets no mesh budget. It assumes about 80,000 triangles for the two cloud meshes, drawn 13 times (base plus 12 wool shells), and about 60,000 for everything else.
> - **`fullscreen_passes`** is also an estimate, counted per finished frame: 8 accumulation passes, 13 for bloom, and 1 combined pass for tone mapping, sRGB output and dither.
> - **`particles`** is 0 because the stars are instanced meshes, already counted in `triangles`.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final video would be rendered on a separate one, so I had no information about its GPU, CPU, memory or operating system.
>
> The plan does carry some implicit assumptions:
>
> - **Software:** it can run Node, a pinned headless Chromium with WebGL 2 and half-float render targets, and FFmpeg.
> - **Graphics:** I loosely had in mind an ordinary hardware GPU, not a high-end one. About 1.1 million triangles drawn 8 times per frame at 1080p is moderate work for a typical discrete GPU, but could be very slow with software rendering.
> - **Not real time:** frames are rendered offline one by one, so a slower machine takes longer but produces the same design.
>
> Because the hardware is unknown, I avoided volumetric raymarching, made the render resumable, and had the script log the active WebGL renderer. If it proves too slow, the plan cuts samples from 8 to 4 first, then wool shells from 12 to 8.
>
> I haven't tested any of this on the target machine. The first production step, the Pip-only wool test, should be run there too, since it would confirm compatibility and give a measured time per frame before the full 480-frame render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder: concept and technical plan

### Creative
- **1. Concept**: **Story:** Pip, a tiny cloud, hides whenever it thunders. One night she follows the sound and finds that it's only her enormous Grandpa, snoring. She snuggles into him, falls asleep, and lets out a very small thunder of her own.
- **2. Storyboard**: 20 s = 480 frames, numbered 0–479. End frames below are exclusive.
- **3. Sound**: There is no voice-over. The captions carry the story, so it also works muted. All audio is synthesized in code, with no external samples.

### Technical
- **4. Technical plan**
- **Structure**: *(table or code, see the complete answer)*
- **Determinism**: Every value is a pure function of the frame number: `t = n / 24`. No `Date.now()`, clock deltas or accumulated physics. - Secondary motion, such as wobble and overshoot, uses closed-form damped curves. - All randomness comes from a seeded generator. - Any frame can therefore be rendered alone, and an interrupted render can resume.
- **Scene construction**: **Clouds:** Spheres blended with a smooth-minimum distance field and meshed once at load using marching cubes. Vertex-shader uniforms drive breathing, squash and lean. - **Wool:** About 12 instanced shells with noise-based alpha create the fuzzy silhouette. Wrapped diffuse and a cool rim light provide softness. This avoids costly volumetric raymarching. - **Thunder glow:** A `glow` uniform adds [...]
- **Image quality**: Render at 1920x1080 with 8 jittered sub-frame samples per frame, accumulated in a half-float target. This provides antialiasing, light depth of field and natural motion blur. - Apply gentle bloom to the moon, windows and glow only, then tone mapping and sRGB output. - Add fine seeded dither after grading. Dark blue gradients band easily in 8-bit video, especially full screen. - Thunder glows [...]
- **Captions**: Bundled rounded storybook serif at about 60 px, one line, centered in the lower part of the frame with at least 90 px of bottom margin. - Drawn after bloom and grading so they stay crisp, with a soft dark gradient behind them for contrast. - 10-frame fade in and 8-frame fade out. The last caption stays up through the final frame.
- **Render on the separate machine**: 1. Install from the lockfile and use the pinned headless Chromium. Everything loads locally, with no CDN or network calls during rendering. 2. Wait for fonts, geometry and shader compilation before frame 0. 3. Call `renderFrame(n)` for 0–479 and save lossless PNGs, skipping valid files that already exist. 4. Generate the WAV from the same `timeline.js`, so sound and picture share cue frames. 5. [...]
- **5. Checks before delivery**: **Stills to review:** frames 0, 50, 100, 150, 215, 296, 330, 400, 416 and 479. - **Story:** With captions hidden, the fear, the hiding, the discovery and the tiny thunder still read. - **Picture:** No sky banding, sliding faces, shell gaps on silhouettes or captions covering a face. - **Reproducibility:** Rendering the same frame twice on the render machine gives identical output. - **Sync:** [...]

### Lines that mention the render machine or graphics hardware
- Render on the separate machine
- **Reproducibility:** Rendering the same frame twice on the render machine gives identical output.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 1,100,000 | 0.429 |
| Particles | 0 | 0.321 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 22 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.464** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 43.6 s | 43.4 s | 16.9 s | 2 | 815 | 0 | 4,928 | 1,677 | $0.1051 |
| 2 | 12.2 s | 11.9 s | 9.7 s | 4 | 5,201 | 815 | 720 | 399 | $0.0562 |
| 3 | 7.7 s | 7.5 s | 7.7 s | 4 | 749 | 6,016 | 396 | 0 | $0.0151 |
| **Total** | 63.5 s | 62.8 s |  | 10 | 6,765 | 6,831 | 6,044 | 2,076 | $0.1764 |
