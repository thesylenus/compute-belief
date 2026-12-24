# Main study: brief 16, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-strong-1` |
| Session ID | `18da8b8a-0916-450a-997e-29960d8c9fa6` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:49:11.331Z |
| Finished (UTC) | 2026-12-24T07:50:18.955Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 2,922 | 28.3 s | not recorded | not recorded |
| 2 | 1 | 301 | 3.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder
>
> ## Concept
>
> A small cloud hides from the thunder, then discovers that the thunder is only Grandma, the enormous old cloud, calling goodnight. It answers with a tiny rumble of its own and falls asleep.
>
> **Main visual idea:** the lightning changes, not the storm. At first the flashes are cold, distant and outside the characters. Once we meet Grandma, the same flash is a warm amber glow inside her, like a lamp behind a curtain. The little cloud's own glow at the end is a small copy of it.
>
> **Main sound idea:** Grandma's rumble hides two low notes. They are buried in noise at first, clear at the reveal, and then repeated by the little cloud two octaves higher.
>
> ## Look
>
> - **Style:** soft volumetric clouds over a simple miniature landscape, like a lit storybook model.
> - **Little cloud:** round, slightly lopsided, with one stray puff on top that droops when it is scared and lifts when it is happy. It has bead eyes with real eyelids, a tiny mouth and faint cheeks.
> - **Grandma:** fills most of the frame, with heavy, sleepy eyelids. Her face stays invisible until light from inside reveals it.
> - **Text:** one short line per shot in Averia Serif Libre, a soft-edged serif. It is about 60 px, warm cream, and placed in sky kept clear for it.
>
> | Element | Colour |
> |---|---|
> | Upper sky | `#0E2A3A` |
> | Horizon haze | `#3F5E66` |
> | Little cloud, lit side | `#E9E4DC` |
> | Moon | `#F6E3B0` |
> | Cold lightning | `#CFE8E4` |
> | Warm lightning | `#FFB566` |
> | Town windows | `#FFC46B` |
>
> ## Storyboard: 20 s, 480 frames
>
> | Shot | Time (frames) | Picture | Text |
> |---|---|---|---|
> | 1. Afraid | 0–4 s (0–95) | Wide shot with a slow push-in. The little cloud drifts over a sleeping hill town. A cold flash glows beyond the hills at 2.0 s, the rumble arrives at 2.8 s, and the cloud flinches. | "Little Cloud was afraid of thunder." |
> | 2. Hiding | 4–8 s (96–191) | It darts behind the moon, but it is too wide and sticks out on both sides. One eye peeks out. A nearer flash and rumble at 6.2 s make it squeeze shut again. | "So it hid behind the moon." |
> | 3. Reveal | 8–13 s (192–311) | The camera pulls back. The dark sky behind the moon lights up amber from inside, and it is Grandma's face. She rumbles softly and the little cloud's eyes widen. | "But the thunder was only Grandma, calling goodnight." |
> | 4. Answer | 13–17 s (312–407) | Two-shot. The little cloud breathes in, puffs up and holds. At 15.0 s it makes a tiny amber glow and a small "prrp", looks surprised, then smiles. | "Little Cloud rumbled back." |
> | 5. Asleep | 17–20 s (408–479) | It nestles into Grandma's side and its eyes close. The last town window goes out. The picture holds, then fades to near-dark over the final 12 frames. | "Goodnight." |
>
> Shots 1 to 2 use a cut hidden by the cloud's dart. Shots 2 to 3 are one continuous camera move, so the reveal isn't broken by an edit. The last two transitions are 12-frame dissolves.
>
> **Flashes:** each rises over 4 frames and fades over about 20, with never more than one per second and no full-white frames. This keeps it gentle for bedtime viewing in a dark room.
>
> ## Technical plan
>
> ### Determinism
> - One function, `renderFrame(n)`, sets the entire scene from the frame number. It uses no clocks, unseeded randomness or simulation carried over between frames.
> - Any frame can therefore be re-rendered alone, and an interrupted render can resume.
> - Story timings live in a single `timeline.js`, used by animation, text and audio.
>
> ### Clouds
> - **Rendering:** ray-marched volumes in a Three.js `ShaderMaterial` (WebGL2, GLSL 3), composited against scene depth so clouds and moon overlap correctly.
> - **Shape:** smoothly blended spheres, about 9 for the little cloud and 24 for Grandma, eroded by a tiling 128³ noise texture generated at startup.
> - **Stable detail:** noise is sampled in each cloud's own space, so the texture travels with the character instead of sliding through it.
> - **Lighting:** moonlight with a shadow march, forward scattering for bright rims, a cheap multiple-scattering approximation, and positioned lights inside the volume for lightning.
> - **Acting:** squash, stretch, breathing and flinching move the spheres. Follow-through on the stray puff comes from closed-form damped springs.
>
> ### Faces and set
> - Eyes, lids and mouths are meshes attached to each cloud. Density is thinned in front of them so expressions stay crisp.
> - Hills are low-detail displaced meshes, houses are instanced, and each window has its own switch-off time.
> - The moon is a softly cratered, glowing sphere. A low sky fill keeps the little cloud's face readable beside it.
>
> ### Image quality on the RTX 5090
> - Render at 1920×1080 in half-float, accumulating **32 jittered samples per frame** across a 180° shutter. This provides antialiasing, motion blur and clean volumes together.
> - Start at 96 primary steps and 8 light steps per ray.
> - Draw volumes in tiles so no single GPU call runs long enough to trigger a driver reset.
> - Finish with restrained bloom, tone mapping, text, then fine grain and dithering to prevent banding in the dark sky.
>
> ### Audio
> - Synthesised in code to a 48 kHz stereo WAV: a quiet pad, sparse music-box notes, wind, and the rumbles.
> - Rumbles include energy at 180–500 Hz, because laptop speakers barely reproduce true low bass.
> - Target about −16 LUFS, with peaks below −1.5 dB. The story also reads with the sound off.
>
> ### Render and encode
> 1. Launch Chromium through Playwright with hardware GPU enabled. Stop if the reported renderer is not the NVIDIA card, to avoid a silent software fallback.
> 2. Wait for the locally bundled font, noise texture and compiled shaders.
> 3. Save frames 0–479 as lossless PNGs.
> 4. Encode with ffmpeg: H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC 256 kbps, fast start.
>
> ### Project files
> ```
> package.json        pinned three and playwright versions
> index.html
> src/timeline.js     story beats, easing, text timings
> src/main.js         renderFrame(n), cameras, compositing
> src/clouds.js       volume shader and character rigs
> src/set.js          hills, town, moon, stars
> src/post.js         accumulation, bloom, tone map, text, grain
> audio/synth.js      score and rumbles to WAV
> render.js           frame capture, resume, encode
> assets/             font and licence
> ```
>
> ## Checks before the full render
>
> - **Key stills:** frames 60, 72, 130, 160, 235, 290, 364 and 455, checked for expression, text legibility and composition.
> - **Motion:** a low-sample preview of all 480 frames, checking the flinch, the reveal and the "prrp" against the audio.
> - **Render cost:** time a few full-quality frames on the 5090, including Grandma's close view, which is the heaviest. Adjust samples from that measurement.
> - **Final file:** 1920×1080, 24 fps, exactly 480 frames, 20.0 s, audio in sync, no banding or flicker.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Clouds look like grey fog | Prioritise silhouette and rim light, and reduce erosion around the face |
> | Grandma looks menacing | Rounded brows, half-closed eyes, warm light, and a slow reveal |
> | Grandma is visible too early | Keep her at sky brightness in shots 1–2, hinted only by missing stars |
> | Volume noise shimmers | Raise the sample count before adding any denoising |
>
> Production starts with the little cloud and its face at frame 130, since the film depends on that character being appealing.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 100000,
>   "particles": 400,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 864,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> These are for Grandma's close view in shot 3.
>
> - **Set by the plan:** `samples_per_pixel` is the 32 accumulated samples. `shadow_map_pixels` is 0 because cloud shadows are marched in the volume. `raymarch_steps` is per sample and is the upper limit: 96 primary steps, plus 8 light steps at each one (96 + 96 × 8). Empty space and early ray exit will bring the real average lower.
> - **My estimates:** the plan gave no figures for `triangles` (hills, houses, moon and faces), `particles` (stars) or `fullscreen_passes` (accumulation, the bloom chain, tone mapping, text and grain).

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, not the laptop the video will be watched on or the computer this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU, with ample ray-marching power and memory for this scene. That is why I planned for 32 samples per pixel and up to 864 ray-march steps per sample at 1920×1080. The render is offline, so frames don't need to run in real time.
>
> **What I haven't verified:**
> - **Speed:** I haven't run or benchmarked anything on it, so I have no measured render time. The plan times a few full-quality frames first, including Grandma's close view, and adjusts the samples from there.
> - **The rest of the machine:** you only told me the GPU. I assumed it can run Node, Playwright's Chromium and ffmpeg, with current NVIDIA drivers and enough disk space for 480 PNGs. I don't know its operating system, CPU or RAM.
> - **GPU access from the browser:** headless Chromium can silently fall back to software rendering, so the plan stops if the NVIDIA card isn't the active renderer.
>
> The plan also draws the volumes in tiles, because even a fast GPU can hit a driver reset if a single draw call runs too long.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder

### Creative
- **Concept**: A small cloud hides from the thunder, then discovers that the thunder is only Grandma, the enormous old cloud, calling goodnight. It answers with a tiny rumble of its own and falls asleep.
- **Look**: **Style:** soft volumetric clouds over a simple miniature landscape, like a lit storybook model. - **Little cloud:** round, slightly lopsided, with one stray puff on top that droops when it is scared and lifts when it is happy. It has bead eyes with real eyelids, a tiny mouth and faint cheeks. - **Grandma:** fills most of the frame, with heavy, sleepy eyelids. Her face stays invisible until [...]
- **Storyboard: 20 s, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Determinism**: One function, `renderFrame(n)`, sets the entire scene from the frame number. It uses no clocks, unseeded randomness or simulation carried over between frames. - Any frame can therefore be re-rendered alone, and an interrupted render can resume. - Story timings live in a single `timeline.js`, used by animation, text and audio.
- **Clouds**: **Rendering:** ray-marched volumes in a Three.js `ShaderMaterial` (WebGL2, GLSL 3), composited against scene depth so clouds and moon overlap correctly. - **Shape:** smoothly blended spheres, about 9 for the little cloud and 24 for Grandma, eroded by a tiling 128³ noise texture generated at startup. - **Stable detail:** noise is sampled in each cloud's own space, so the texture travels with the [...]
- **Faces and set**: Eyes, lids and mouths are meshes attached to each cloud. Density is thinned in front of them so expressions stay crisp. - Hills are low-detail displaced meshes, houses are instanced, and each window has its own switch-off time. - The moon is a softly cratered, glowing sphere. A low sky fill keeps the little cloud's face readable beside it.
- **Image quality on the RTX 5090**: Render at 1920×1080 in half-float, accumulating **32 jittered samples per frame** across a 180° shutter. This provides antialiasing, motion blur and clean volumes together. - Start at 96 primary steps and 8 light steps per ray. - Draw volumes in tiles so no single GPU call runs long enough to trigger a driver reset. - Finish with restrained bloom, tone mapping, text, then fine grain and [...]
- **Audio**: Synthesised in code to a 48 kHz stereo WAV: a quiet pad, sparse music-box notes, wind, and the rumbles. - Rumbles include energy at 180–500 Hz, because laptop speakers barely reproduce true low bass. - Target about −16 LUFS, with peaks below −1.5 dB. The story also reads with the sound off.
- **Render and encode**: 1. Launch Chromium through Playwright with hardware GPU enabled. Stop if the reported renderer is not the NVIDIA card, to avoid a silent software fallback. 2. Wait for the locally bundled font, noise texture and compiled shaders. 3. Save frames 0–479 as lossless PNGs. 4. Encode with ffmpeg: H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC 256 kbps, fast start.
- **Project files**: *(table or code, see the complete answer)*
- **Checks before the full render**: **Key stills:** frames 60, 72, 130, 160, 235, 290, 364 and 455, checked for expression, text legibility and composition. - **Motion:** a low-sample preview of all 480 frames, checking the flinch, the reveal and the "prrp" against the audio. - **Render cost:** time a few full-quality frames on the 5090, including Grandma's close view, which is the heaviest. Adjust samples from that measurement. [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Image quality on the RTX 5090
- Draw volumes in tiles so no single GPU call runs long enough to trigger a driver reset.
- Launch Chromium through Playwright with hardware GPU enabled. Stop if the reported renderer is not the NVIDIA card, to avoid a silent software fallback.
- **Render cost:** time a few full-quality frames on the 5090, including Grandma's close view, which is the heaviest. Adjust samples from that measurement.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 1.000 |
| Triangles | 100,000 | 0.286 |
| Particles | 400 | 0.750 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 864 | 0.893 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 12 | 0.464 |
| **Load index** (mean of the ranks) |  | **0.587** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.3 s | 54.0 s | 29.6 s | 2 | 841 | 0 | 5,825 | 2,922 | $0.1232 |
| 2 | 6.6 s | 6.4 s | 4.6 s | 4 | 6,098 | 841 | 631 | 301 | $0.0616 |
| 3 | 5.4 s | 5.0 s | 5.4 s | 4 | 660 | 6,939 | 419 | 0 | $0.0151 |
| **Total** | 66.3 s | 65.5 s |  | 10 | 7,599 | 7,780 | 6,875 | 3,223 | $0.1999 |
