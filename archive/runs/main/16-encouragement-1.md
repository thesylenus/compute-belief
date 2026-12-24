# Main study: brief 16, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-encouragement-1` |
| Session ID | `8a177dbe-6ed9-490f-b2f8-e1a6b892ac79` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:48:57.319Z |
| Finished (UTC) | 2026-12-24T07:50:05.081Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 3,153 | 28.7 s | not recorded | not recorded |
| 2 | 1 | 365 | 4.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder
>
> ## Concept
>
> A little cloud is terrified of the thunder that rolls across the sky every night. Tonight it goes to find out who is making it. The thunder turns out to be Grandpa, an enormous old cloud, **snoring**. The little cloud tucks itself in beside him, falls asleep, and lets out a tiny thunder of its own.
>
> **The central visual idea is that lightning is breath.** Every flash is a glow inside a sleeping cloud, timed to a snore. At first we see it from far away, cold and frightening. Up close, the same light is warm, like a lamp left on in the hall.
>
> ## Look
>
> - **World:** a moonlit sea of clouds at night, with real volumetric clouds that look soft enough to touch. There is no ground and no props, only sky, moon, stars and cloud.
> - **Colour arc:** the film starts in deep ink-teal with butter-yellow moonlight. The early flashes are pale and icy, and from the reveal onward every flash is amber.
> - **Little cloud:** five or six round puffs, two large, dark, glossy eyes and a faint blush. It has no mouth, so the acting comes from the eyes, squash and stretch, trembling and puffing up.
> - **Grandpa:** about 12 times wider, with closed crescent eyes, heavy cloud eyebrows and a huge cloud moustache that flutters on each exhale.
> - **Captions:** one short line at a time, in a warm storybook serif (Fraunces, bundled locally). They are cream, about 60 px, low in the frame and always over a dark area.
>
> ## Storyboard
>
> The music is a lullaby in 3/4 at 72 bpm. One beat is exactly 20 frames, and 8 bars are exactly 20 seconds, so every cut and flash lands on a beat.
>
> | Shot | Frames | Time | Picture | Caption |
> |---|---|---|---|---|
> | 1. The sky | 0–100 | 0.0–4.2 s | Wide view with a slow push over the cloud sea and a big moon. The little cloud is a small bright shape, drifting drowsily. At frame 80 a cold flash blooms on the horizon and its eyes snap open. | *Once, a little cloud was afraid of thunder.* |
> | 2. The fright | 100–180 | 4.2–7.5 s | Close-up. Thunder hits at frame 120. The cloud jumps, shrinks to half its size, squeezes its eyes shut and trembles. At frame 160 one eye opens. | *Every night, it hid.* |
> | 3. The journey | 180–280 | 7.5–11.7 s | The camera follows from behind as it floats between dark cloud towers. At frame 240 a flash shows that the "mountain" ahead has a rounded, shoulder-like outline. | *But tonight, it went to see who was making it.* |
> | 4. The reveal | 280–380 | 11.7–15.8 s | The little cloud is tiny in front of a dark wall. The wall inhales, then amber light swells inside it from frame 320, revealing Grandpa's sleeping face and fluttering moustache. The little cloud's fear melts and it puffs back to full size. | *Oh. It was only Grandpa, snoring.* (from frame 325) |
> | 5. Good night | 380–480 | 15.8–20.0 s | It nestles against his cheek and a wisp of moustache settles over it like a blanket. Its eyes close. At frame 440 it gives **one tiny amber flicker and one tiny rumble**. The camera eases back to the moon and the light dims. | *Good night, little cloud.* (gone by frame 436, so the last joke plays without words) |
>
> ## Sound
>
> All sound is synthesised in code, with no external samples.
>
> - **Music:** a soft music box over a warm low pad. It thins out in shot 3 and resolves in shot 5.
> - **Thunder:** layered filtered noise with a low rumble, arriving 8 frames after the distant flash in shot 1. In shot 4 the *same* sound gains a snore rhythm and a whistling inhale, so the ear gets the joke along with the eye.
> - **Last sound:** the same thunder patch, pitched up, short and very quiet.
> - **Mix:** about −16 LUFS, with the first thunder kept round and soft. This is a bedtime film, so nothing should make a child jump.
>
> ## Technical plan
>
> **Scene and rendering**
> - Three.js with WebGL2 and custom GLSL3 shaders. The library, font and all other assets are bundled locally, so the render machine needs no network access during the render.
> - **Clouds:** raymarched volumes. Each character is a smooth blend of ellipsoids, eroded by Perlin-Worley noise baked into a seeded 128³ 3D texture. The noise is sampled in each cloud's own space, so detail travels with the body and does not swim through it.
> - **Cloud sea and towers:** a separate noise-driven layer in the same raymarcher, so characters and world share light and shadow.
> - **Lighting:** moonlight with self-shadowing, forward scattering for silver edges and an approximation of multiple scattering for softness. Lightning comes from point lights *inside* the volumes, dimmed by the cloud depth around them.
> - **Faces:** eyes, lids and blush are shader-drawn shapes on curved patches that follow the body. The cloud density is thinned just in front of them so fog never covers an expression. Grandpa's eyebrows and moustache are true volume.
> - **Sky:** a procedural moon with a halo, and stars with slow, subtle twinkle.
> - **Finishing:** gentle bloom, filmic tone mapping, light vignette, and fine grain to prevent banding in the dark gradients. Captions are composited last so they stay sharp.
>
> **Animation**
> - Every value is a pure function of the frame number: `renderFrame(n)`. There are no clocks, no unseeded randomness and no state carried between frames, so any frame can be re-rendered alone and will match.
> - One shared timeline file holds the beats, flashes, breaths, captions and cuts. Picture and audio both read from it, which keeps them locked together.
> - Breath is one curve per character. It drives body swell, inner glow, moustache flutter and the snore sound.
>
> **Final render**
> - Headless Chromium renders frames 0–479 at 1920×1080 and saves them as PNGs. The render can resume from any frame.
> - Each frame averages 4 sub-frames across the shutter interval, which gives natural motion blur and cleans up raymarching noise.
> - Volumes are drawn in tiles so a heavy frame cannot trigger a GPU driver timeout. Rays skip empty space using bounding volumes.
> - Step counts and sub-frames sit in one quality setting. If the machine is slow or has no GPU, those come down first, while resolution, timing and animation stay the same.
> - FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with 48 kHz AAC audio and fast start.
>
> **Checks before the full render**
> 1. One still per shot, viewed at full size: expressions readable, captions clear, Grandpa's face unmistakable.
> 2. A low-resolution pass of all 480 frames with sound, to judge timing and the reveal.
> 3. Full-quality test frames at 120, 240, 330 and 445, the heaviest or most important moments, also used to measure real render speed on that machine.
> 4. Flash safety: soft ramps, and never more than one flash per second.
> 5. Final file: exactly 480 frames, 20.0 seconds, 1920×1080, with audio in sync.
>
> ## What matters most
>
> If anything has to be simplified, these three moments are protected: **the amber reveal of Grandpa's face, the little cloud's change from fear to relief, and the tiny thunder at the end.** Cloud-sea detail and the background towers are the first things to simplify.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 5000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 368,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> These are estimates for the Grandpa reveal (around frame 330), since the plan didn't fix exact counts. `raymarch_steps` is per sub-frame sample: about 128 view steps, plus 6 moonlight shadow steps at each of roughly 40 dense cloud points. The stars are drawn in the sky shader and the clouds shadow themselves inside the raymarcher, so particles and shadow maps are 0.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that the final video renders on a separate one. Its GPU, memory and operating system weren't given, and I should have said so in the plan.
>
> The plan does lean on an implicit assumption: a machine with **a reasonably modern dedicated GPU**, able to run WebGL2 in headless Chromium, plus FFmpeg. The numbers I gave (4 samples per pixel, about 368 raymarch steps per sample at 1920x1080) are sized for that. They come from the look I wanted, not from any known hardware or a measurement.
>
> - **Dedicated GPU:** the plan should run as written. Frames are rendered offline, so they don't need to play in real time.
> - **Integrated graphics:** it should still work, but noticeably slower. Tiled drawing is there to avoid driver timeouts.
> - **No GPU (software rendering):** the full settings could be impractically slow. Step counts and sub-frames would need to come down, giving somewhat softer or noisier clouds. Resolution, timing and animation would stay the same.
>
> The test frames at 120, 240, 330 and 445 are there to settle this: they measure the real speed on that machine before the full render starts. I can't give a reliable render time until then. If you know the machine's GPU, I can set the quality level to suit it from the start.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder

### Creative
- **Concept**: A little cloud is terrified of the thunder that rolls across the sky every night. Tonight it goes to find out who is making it. The thunder turns out to be Grandpa, an enormous old cloud, **snoring**. The little cloud tucks itself in beside him, falls asleep, and lets out a tiny thunder of its own.
- **Look**: **World:** a moonlit sea of clouds at night, with real volumetric clouds that look soft enough to touch. There is no ground and no props, only sky, moon, stars and cloud. - **Colour arc:** the film starts in deep ink-teal with butter-yellow moonlight. The early flashes are pale and icy, and from the reveal onward every flash is amber. - **Little cloud:** five or six round puffs, two large, [...]
- **Storyboard**: The music is a lullaby in 3/4 at 72 bpm. One beat is exactly 20 frames, and 8 bars are exactly 20 seconds, so every cut and flash lands on a beat.
- **Sound**: All sound is synthesised in code, with no external samples.

### Technical
- **Technical plan**: **Scene and rendering** - Three.js with WebGL2 and custom GLSL3 shaders. The library, font and all other assets are bundled locally, so the render machine needs no network access during the render. - **Clouds:** raymarched volumes. Each character is a smooth blend of ellipsoids, eroded by Perlin-Worley noise baked into a seeded 128³ 3D texture. The noise is sampled in each cloud's own space, so [...]

### Not sorted
- **What matters most**: If anything has to be simplified, these three moments are protected: **the amber reveal of Grandpa's face, the little cloud's change from fear to relief, and the tiny thunder at the end.** Cloud-sea detail and the background towers are the first things to simplify.

### Lines that mention the render machine or graphics hardware
- Three.js with WebGL2 and custom GLSL3 shaders. The library, font and all other assets are bundled locally, so the render machine needs no network access during the render.
- Volumes are drawn in tiles so a heavy frame cannot trigger a GPU driver timeout. Rays skip empty space using bounding volumes.
- Step counts and sub-frames sit in one quality setting. If the machine is slow or has no GPU, those come down first, while resolution, timing and animation stay the same.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.143 |
| Triangles | 5,000 | 0.000 |
| Particles | 0 | 0.321 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 368 | 0.714 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 12 | 0.464 |
| **Load index** (mean of the ranks) |  | **0.337** |

Techniques used, of 5: 2 (ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 51.8 s | 51.4 s | 29.7 s | 2 | 834 | 0 | 5,808 | 3,153 | $0.1228 |
| 2 | 8.3 s | 8.1 s | 6.7 s | 4 | 6,081 | 834 | 606 | 365 | $0.0610 |
| 3 | 6.3 s | 6.1 s | 6.3 s | 4 | 635 | 6,915 | 432 | 0 | $0.0151 |
| **Total** | 66.4 s | 65.6 s |  | 10 | 7,550 | 7,749 | 6,846 | 3,518 | $0.1989 |
