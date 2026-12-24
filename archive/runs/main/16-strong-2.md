# Main study: brief 16, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-strong-2` |
| Session ID | `890e3d2b-f95c-4ab4-83fe-e5f3c04d25f5` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:23:20.704Z |
| Finished (UTC) | 2026-12-24T07:24:29.137Z |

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
| 1 | 1 | 3,135 | 30.3 s | not recorded | not recorded |
| 2 | 1 | 374 | 3.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder
>
> ## Concept
>
> **Story:** Every night, Little Cloud hears thunder and hides behind the moon. Tonight he goes to look, and finds that the thunder is Grandma Cloud, fast asleep and snoring. He snuggles in and drops off, then lets out a tiny thunder of his own.
>
> **The idea underneath:** the thunder never changes, only what we know about it. The flashes come at one steady interval from the start, because they were always a sleeping breath. They begin as cold, pale light behind a dark shape. Once we see her face, the same light glows amber, like a bedside lamp.
>
> **Form:** one unbroken camera move from left to right, with no cuts, to keep it calm. Short storybook captions carry the words, and there is no voiceover.
>
> ## Look
>
> - **Clouds:** true volumetric clouds, soft-edged and lit from inside. Light blooming through a cloud's body is the main visual pleasure of the film.
> - **Little Cloud:** warm cream, about 1.6 units wide, with a lopsided tuft on top. He has two glossy dark eyes, faint peach cheeks and a tiny mouth.
> - **Grandma:** slate-plum, about 10 units wide, with heavy brow puffs, big closed eyes and a round cheek. Until the reveal she reads only as weather.
> - **World:** a deep bottle-teal sky with a dusty peach band at the horizon and low, dark hills with a few lit windows. A thick crescent moon is big enough to hide behind, and the stars are sparse.
> - **Light:** `#DCEBE6` for the scary flashes, `#FFB765` for the cosy ones.
> - **Type:** Averia Serif Libre, whose softly blurred letterforms suit clouds. Captions are cream, about 60 px, one line, centred in the lower sixth, with slow fades. The hills stay dark and plain there so the text is easy to read.
>
> ## Timeline (480 frames at 24 fps)
>
> | Time | Picture | Caption |
> |---|---|---|
> | 0.0–4.0 s | Little Cloud fills about a quarter of the frame, drowsy beside the moon. A pale flash glows far off to the right. His eyes pop open and his tuft springs up. | *Little Cloud was afraid of thunder.* |
> | 4.0–7.6 s | A nearer flash. He squashes, shivers and darts behind the crescent. One eye peeks out. | *When it rumbled, he hid behind the moon.* |
> | 7.6–11.2 s | He takes a breath, puffs himself up and drifts right. The camera pulls back as a huge dark mass enters. He looks very small. | *But tonight, he went to look.* |
> | 11.2–15.2 s | The flash comes from within and reveals a vast sleeping face. The light warms to amber as she breathes out. His fear melts into a smile. | *It was only Grandma, snoring.* |
> | 15.2–20.0 s | The camera eases in as he nestles under her cheek and his eyes close. She snores, then he gives a tiny amber blink and a tiny rumble. Slow dim over the last half second. | *Soon, there were two.* |
>
> **Flash frames:** 43, 120, 197, 274, 351 and 428, a steady 77-frame breath. Little Cloud's own flash is at frame 446.
>
> **Flash shape:** each is a single soft swell with a 3-frame rise and a decay of about 20 frames. There is no strobing, which suits both bedtime and photosensitive viewers.
>
> ## Sound
>
> All sound is synthesised in code to a 48 kHz stereo WAV, so there are no outside recordings.
>
> - **Thunder:** filtered noise plus a low sine sweep, with some energy at 120–300 Hz so laptop speakers can reproduce it. The gap between flash and rumble shrinks as we approach: 0.9 s, 0.5 s, 0.3 s, then none at the reveal. From there the rumble gains a snore-like flutter and a soft exhale.
> - **Music:** a sparse music-box lullaby in 3/4. It pauses when he hides and returns with a warm pad at the reveal.
> - **Tiny snore:** the same thunder pitched up, short and quiet. The music leaves space for it.
>
> ## Technical plan
>
> **Scene**
> - Three.js `WebGLRenderer` (WebGL2) with custom GLSL, and version-pinned local copies of the library and font.
> - Every value is a pure function of the frame number, with seeded randomness and no clock time or accumulated simulation. Any frame can be rendered alone and match.
> - Camera with a 28° vertical field of view on a smooth spline: about 6.5 units away for the opening, 18 for the reveal and 8 for the ending.
>
> **Clouds**
> - Each cloud is a smooth union of ellipsoids (about 8 for Little Cloud, 16 for Grandma), eroded by a tiling 128³ Perlin-Worley noise texture.
> - Raymarching runs only inside each cloud's bounding box: about 96 view steps and 8 shadow steps towards the moon, with a two-lobe phase function and a cheap multiple-scattering approximation.
> - Flashes are point lights inside the volume, attenuated by density so the glow shows the cloud's structure.
> - Squash, puff, shiver and breathing move the ellipsoids. The noise is anchored to each body so the texture doesn't swim.
>
> **Faces**
> - Eyes, lids and mouths are real meshes, depth-composited with the volume. Noise is reduced around the face and shallow pockets are carved so wisps never cover the expression.
> - Acting uses a few keyed controls: lid openness, gaze, brow puff, mouth curve and tuft spring.
>
> **Rendering**
> - Linear half-float pipeline with 16 jittered sub-frames per final frame, which provides anti-aliasing, gentle motion blur and clean volumes together.
> - Each sub-frame is a separate draw, split into tiles, so no single GPU job runs long enough to trigger the Windows driver timeout.
> - Finishing: restrained bloom, a filmic tone curve, a light vignette, and fine grain with dithering to prevent banding in the dark sky. Captions are composited after tone mapping so their colour stays constant.
>
> **Output on the RTX 5090 machine**
> 1. A script opens Chrome with hardware acceleration and stops if the reported GPU is a software renderer.
> 2. It waits for the font, noise textures and shaders, then steps through frames 0–479 and saves lossless PNGs. Existing frames are skipped, so an interrupted render can resume.
> 3. FFmpeg joins the frames and WAV into a 1920×1080, 24 fps H.264 MP4: CRF 14, `yuv420p`, BT.709 tags, AAC 320 kbps and fast start.
> 4. A final check confirms 480 frames, 20.000 s, the resolution and the audio track.
>
> One settings file holds step counts, sub-frames and tile size, so quality can change without touching the scene.
>
> ## Checks before the full render
>
> - **Stills at frames 0, 60, 130, 220, 280, 360 and 450:** both faces read clearly, and Little Cloud is still legible at his smallest.
> - **Before frame 274:** Grandma's face must not be recognisable, or the reveal is lost.
> - **Low-quality preview of all 480 frames:** check acting, caption reading time and flash-to-rumble sync.
> - **Short full-quality runs around frames 120 and 274:** check for flicker, noise and banding at the brightest moments.
>
> **Main risk:** soft volumes can swallow a small character's expression. If the stills show this, I'll firm up the density around the face and enlarge the eyes before changing anything else.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 60000,
>   "particles": 400,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 864,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> - **From the plan:** `samples_per_pixel` is the 16 sub-frames. `raymarch_steps` is 96 view steps plus 8 shadow steps at each one (96 + 96 × 8), per sub-frame, for a pixel covered by one cloud. Where both clouds' bounding boxes overlap in the ending, it can reach twice that, 1,728.
> - **Estimates, not fixed by the plan:** `triangles` (faces, moon, hills), `particles` (the stars) and `fullscreen_passes` (volume composite, accumulation, bloom chain, finishing and captions).
> - **Zero:** `shadow_map_pixels`, because cloud shadowing is raymarched and the plan uses no shadow maps.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an **NVIDIA GeForce RTX 5090**, not the Windows laptop this session is running on.
>
> **How capable I took it to be:** top-end for a consumer GPU, with 32 GB of video memory and hardware ray tracing, which this plan doesn't use. That is why I chose true volumetric clouds with 96 view steps, 8 shadow steps at each one, and 16 sub-frames per frame. The render is also offline, so frames don't have to be drawn in real time.
>
> **What I didn't take for granted:**
> - **Speed:** I haven't benchmarked anything, so I can't say how long each frame will take.
> - **Long GPU jobs:** even a 5090 can hit the Windows driver timeout, so each sub-frame is split into tiles.
> - **Chrome using the GPU:** the script checks the reported renderer and stops if it's a software one.
>
> **What I assumed without being told:** that the machine runs Windows and has Chrome, FFmpeg, and enough disk space for 480 PNG frames. You only specified the GPU, so check those before production. The timeout concern is specific to Windows, but the tiling does no harm on another system.
>
> If the machine turns out to be slower than expected, the step counts, sub-frames and tile size are all in one settings file, so quality can be lowered without touching the scene.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder

### Creative
- **Concept**: **Story:** Every night, Little Cloud hears thunder and hides behind the moon. Tonight he goes to look, and finds that the thunder is Grandma Cloud, fast asleep and snoring. He snuggles in and drops off, then lets out a tiny thunder of his own.
- **Look**: **Clouds:** true volumetric clouds, soft-edged and lit from inside. Light blooming through a cloud's body is the main visual pleasure of the film. - **Little Cloud:** warm cream, about 1.6 units wide, with a lopsided tuft on top. He has two glossy dark eyes, faint peach cheeks and a tiny mouth. - **Grandma:** slate-plum, about 10 units wide, with heavy brow puffs, big closed eyes and a round [...]
- **Timeline (480 frames at 24 fps)**: *(table or code, see the complete answer)*
- **Sound**: All sound is synthesised in code to a 48 kHz stereo WAV, so there are no outside recordings.

### Technical
- **Technical plan**: **Scene** - Three.js `WebGLRenderer` (WebGL2) with custom GLSL, and version-pinned local copies of the library and font. - Every value is a pure function of the frame number, with seeded randomness and no clock time or accumulated simulation. Any frame can be rendered alone and match. - Camera with a 28° vertical field of view on a smooth spline: about 6.5 units away for the opening, 18 for the [...]
- **Checks before the full render**: **Stills at frames 0, 60, 130, 220, 280, 360 and 450:** both faces read clearly, and Little Cloud is still legible at his smallest. - **Before frame 274:** Grandma's face must not be recognisable, or the reveal is lost. - **Low-quality preview of all 480 frames:** check acting, caption reading time and flash-to-rumble sync. - **Short full-quality runs around frames 120 and 274:** check for [...]

### Lines that mention the render machine or graphics hardware
- Each sub-frame is a separate draw, split into tiles, so no single GPU job runs long enough to trigger the Windows driver timeout.
- **Output on the RTX 5090 machine**
- A script opens Chrome with hardware acceleration and stops if the reported GPU is a software renderer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.821 |
| Triangles | 60,000 | 0.143 |
| Particles | 400 | 0.750 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 864 | 0.893 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 12 | 0.464 |
| **Load index** (mean of the ranks) |  | **0.541** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.4 s | 53.2 s | 31.2 s | 2 | 838 | 0 | 5,747 | 3,135 | $0.1217 |
| 2 | 7.9 s | 7.5 s | 5.7 s | 4 | 6,020 | 838 | 722 | 374 | $0.0628 |
| 3 | 5.7 s | 5.2 s | 5.7 s | 4 | 751 | 6,858 | 447 | 0 | $0.0163 |
| **Total** | 67.0 s | 65.9 s |  | 10 | 7,609 | 7,696 | 6,916 | 3,509 | $0.2008 |
