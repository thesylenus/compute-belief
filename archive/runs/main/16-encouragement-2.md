# Main study: brief 16, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-encouragement-2` |
| Session ID | `418b5c7e-9c40-4ef1-90c6-eda040738314` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:23:57.933Z |
| Finished (UTC) | 2026-12-24T07:25:11.611Z |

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
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 4,048 | 39.1 s | not recorded | not recorded |
| 2 | 1 | 222 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder
>
> ## Concept
>
> A little cloud hides from the thunder every night. One night it goes to look, and finds that the thunder is its enormous grandmother, snoring. It curls up against her, falls asleep, and makes a tiny thunder of its own.
>
> **The hidden clue:** Grandmother breathes every 4.5 seconds from the first frame. Before each boom there is a soft inhale, and the mist, treetops and little cloud all lean gently towards the horizon. It looks like wind at first, and the reveal explains it.
>
> **The distance closes:** the gap between lightning and thunder shrinks as the little cloud gets nearer: 0.5 s, 0.35 s, 0.1 s, then none.
>
> ## Look
>
> - **World:** a miniature night valley with a sea of mist, one absurdly thin mountain, and a sleeping village with a few lit windows. Everything that matters is made of real volumetric cloud.
> - **Colour:** bottle-teal night `#0E2A33`, hazy horizon `#5C7F86`, cream moonlight `#F6EBD3`, a warm-milk little cloud `#F3E9E0` and a plum-grey Grandmother `#4A4458`. Lightning is apricot `#FFB067`, so what first looks like danger later looks like a bedside lamp.
> - **Little cloud:** nine soft lobes, two glossy dark eyes, a tiny mouth and a wispy tail. It acts with its whole body: puffing up like a startled cat, flattening, trembling and sagging with sleep.
> - **Grandmother:** she fills the horizon. Her closed eyes, cheeks and mouth are folds carved into the cloud, visible only when light glows from inside.
> - **Text:** five short storybook lines in Averia Serif Libre, a soft-edged serif, at about 64 px in open sky. There is no voice-over, and the story works with the sound off.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | **A** 0.0–5.5 s | 0–131 | The little cloud bobs in moonlight, close to camera. Everything leans towards the horizon. Flash at 3.0, **boom at 3.5**. It puffs to twice its size, shrinks and bolts, leaving a wisp behind. | *There was once a little cloud who was afraid of thunder.* (0.25–3.3) |
> | **B** 5.5–9.0 s | 132–215 | It hides behind the thin mountain, bulging out on both sides. Flash at 7.65, **boom at 8.0**. It squeezes out three raindrops. | *Every night, it hid.* (5.9–7.6) |
> | **C** 9.0–15.0 s | 216–359 | One eye peeks out. The camera rises behind the cloud over the ridge towards a dark wall. A long inhale pulls the mist forward. Flash at 12.4, **boom at 12.5**: the wall lights from within and is a vast sleeping face. | *Until the night it went to look.* (9.3–11.6) <br> *It was only Grandmother, snoring.* (13.0–14.9) |
> | **D** 15.0–20.0 s | 360–479 | It tucks under her cheek and yawns. **Boom at 17.0** lifts it gently, and it doesn't flinch. Its eyes close. At 18.2 a tiny apricot flicker and a very small rumble come from inside it. Hold. | *Goodnight, little thunder.* (18.5–20.0) |
>
> **Camera:** A is a slow drift, B is locked off for the joke, C is one continuous crane move, and D is an almost still push-in.
>
> ## Technical plan
>
> **Deterministic timeline**
> - Three.js on WebGL2, with a pinned version and all assets stored locally.
> - Everything is a function of the frame number, with seeded randomness and no real-time clock.
> - Spring motion is baked into a table at load, so any frame can be rendered alone or re-rendered.
> - One timing file drives animation, text and sound.
>
> **Volumetric clouds**
> - Each character is a smooth union of animated ellipsoids, eroded by tiling 3D Perlin-Worley noise (128³ base, 32³ detail). Noise is anchored to the body so the texture doesn't swim.
> - Custom GLSL raymarching uses distance-based empty-space skipping, two-lobe scattering for silver edges, and a multiple-scattering approximation for softness.
> - Moon and lightning transmittance are baked each frame into 3D textures, giving soft self-shadowing and a believable inner glow.
> - The mist sea is a separate height-based volume, displaced by the breathing cycle and by the little cloud's wake.
>
> **Solid world**
> - Displaced terrain, instanced trees and houses, stars, moon and raindrops render to an HDR target with depth. The clouds use that depth, so the mountain properly hides the character.
> - The little cloud's eyes are real geometry in small cleared pockets of the volume, so mist never covers the expression.
>
> **Image finish**
> - Eight jittered sub-frames per frame are averaged in floating point, providing antialiasing, 180° motion blur and clean volumes.
> - Then come restrained bloom, slight depth of field, filmic tone mapping, and fine grain with dithering to prevent banding in the dark sky.
> - Text is composited after grading so it stays crisp.
>
> **Sound, synthesised in code**
> - A sparse music-box lullaby in 3/4, soft wind, and thunder made from filtered noise and low resonances.
> - All four booms share one source. The first is dark and distant, and by the third its snore is unmistakable. The last tiny rumble is the same sound pitched up and very quiet.
>
> **Render and delivery**
> - A Node script drives headless Chromium, saves numbered PNGs, skips completed frames, and calls FFmpeg.
> - Output is 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, CRF 14, BT.709 tags, AAC 48 kHz stereo, with fast start.
> - The render computer needs a hardware GPU. The script checks for one and stops with a clear message if it finds only software rendering.
>
> ## Risks and safeguards
>
> | Risk | Safeguard |
> |---|---|
> | Heavy shaders trigger a Windows GPU timeout | Draw volumes in small tiles, with tile size set by a test at startup |
> | Render takes too long on the other computer | Time one frame from each shot first. If needed, reduce sub-frames, then march steps, never resolution |
> | Grandmother's face doesn't read | Test her as a small still first. The eye and mouth folds must be clear within half a second |
> | Flashes are harsh at bedtime | Four soft flashes, at least 4 seconds apart, with a gradual fade and no full-white frame |
> | Little cloud looks like generic fog | Approve its silhouette in four poses (calm, startled, hiding, asleep) before adding detail |
>
> ## Production order
>
> 1. Timing file, simple-shape animatic and scratch sound
> 2. Little cloud: volume, face and four key poses
> 3. Grandmother and the reveal lighting
> 4. Valley, mist and thin mountain
> 5. Final animation, text and sound mix
> 6. Check stills at frames 0, 86, 192, 302, 408, 442 and 479, plus short motion tests of the startle and reveal
> 7. Hand over the project with a single render command
>
> If anything has to be simplified, the village and trees go first. The little cloud's acting and the 12.5-second reveal are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1500000,
>   "particles": 3000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 96,
>   "scene_passes": 1,
>   "fullscreen_passes": 16
> }
> ```
>
> The plan didn't fix most of these, so only `samples_per_pixel` (8 sub-frames) comes straight from it. The rest are my working estimates for the 12.5-second reveal:
>
> - **`raymarch_steps`** is the maximum per sub-frame, so up to 768 per output pixel across all 8. It excludes the per-frame bake of moon and lightning transmittance into 3D textures.
> - **`shadow_map_pixels`** is 0 because cloud shadowing uses those 3D textures, not shadow maps.
> - **`particles`** is almost entirely stars.
> - **`fullscreen_passes`** covers the cloud composite, sub-frame accumulation, bloom chain, depth of field, grading with grain, and text. The cloud raymarch itself is not included.

### Answer 3: assumed machine

> I didn't assume a specific machine, because you only told me that another computer would do the render. The plan's one firm requirement is a **hardware GPU with WebGL2**, and the script stops if it finds only software rendering.
>
> Implicitly, I had in mind something like a modern desktop with a mid-range or better dedicated graphics card and several GB of video memory. The evidence for that is in the choices I made: full-resolution volumetric clouds, up to 96 steps per sub-frame and 8 sub-frames per frame. That was a guess, and I should have stated it in the plan. I also treated the render as offline, so each frame can take as long as it needs.
>
> I planned for Windows as a possibility, which is why the volumes are drawn in small tiles to avoid GPU timeouts. This session is running on Windows, but I don't know whether the render computer is too.
>
> - **On a weaker GPU**, such as integrated laptop graphics, the plan should still work in principle, but it could be very slow. Video memory could also be tight.
> - **With no GPU**, the plan as written won't run.
>
> I haven't measured anything, so I can't give a reliable render time. The plan's first check is to time one frame from each shot on the actual machine. If that is too slow, sub-frames are reduced first, then march steps, and never the resolution.
>
> If you know the render computer's GPU model and video memory, send them and I can set the quality to match before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder

### Creative
- **Concept**: A little cloud hides from the thunder every night. One night it goes to look, and finds that the thunder is its enormous grandmother, snoring. It curls up against her, falls asleep, and makes a tiny thunder of its own.
- **Look**: **World:** a miniature night valley with a sea of mist, one absurdly thin mountain, and a sleeping village with a few lit windows. Everything that matters is made of real volumetric cloud. - **Colour:** bottle-teal night `#0E2A33`, hazy horizon `#5C7F86`, cream moonlight `#F6EBD3`, a warm-milk little cloud `#F3E9E0` and a plum-grey Grandmother `#4A4458`. Lightning is apricot `#FFB067`, so what [...]
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Deterministic timeline** - Three.js on WebGL2, with a pinned version and all assets stored locally. - Everything is a function of the frame number, with seeded randomness and no real-time clock. - Spring motion is baked into a table at load, so any frame can be rendered alone or re-rendered. - One timing file drives animation, text and sound.
- **Risks and safeguards**: *(table or code, see the complete answer)*
- **Production order**: 1. Timing file, simple-shape animatic and scratch sound 2. Little cloud: volume, face and four key poses 3. Grandmother and the reveal lighting 4. Valley, mist and thin mountain 5. Final animation, text and sound mix 6. Check stills at frames 0, 86, 192, 302, 408, 442 and 479, plus short motion tests of the startle and reveal 7. Hand over the project with a single render command

### Lines that mention the render machine or graphics hardware
- The render computer needs a hardware GPU. The script checks for one and stops with a clear message if it finds only software rendering.
- | Heavy shaders trigger a Windows GPU timeout | Draw volumes in small tiles, with tile size set by a test at startup |
- | Render takes too long on the other computer | Time one frame from each shot first. If needed, reduce sub-frames, then march steps, never resolution |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 1,500,000 | 0.679 |
| Particles | 3,000 | 0.929 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 96 | 0.643 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 16 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.612** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.8 s | 60.3 s | 40.1 s | 2 | 832 | 0 | 6,598 | 4,048 | $0.1386 |
| 2 | 6.2 s | 5.9 s | 3.5 s | 4 | 6,871 | 832 | 584 | 222 | $0.0668 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 613 | 7,703 | 455 | 0 | $0.0156 |
| **Total** | 72.3 s | 71.3 s |  | 10 | 8,316 | 8,535 | 7,637 | 4,270 | $0.2210 |
