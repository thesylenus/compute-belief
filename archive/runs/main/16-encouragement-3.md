# Main study: brief 16, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-encouragement-3` |
| Session ID | `a7f875cd-bd22-41c2-98b6-0f1d85ad3d55` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:46:34.928Z |
| Finished (UTC) | 2026-12-24T07:47:47.324Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 3,391 | 32.9 s | not recorded | not recorded |
| 2 | 1 | 342 | 3.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud and the Big Noise
>
> ## Concept
>
> A little cloud is frightened by thunder that comes every few seconds. One night he goes to find out who is making it. It is his enormous grandmother, asleep and snoring. He curls up against her, nods off, and lets out a tiny thunder of his own.
>
> Two ideas hold the film together:
>
> - **The thunder is a breath from the start.** It lands every 4 seconds, at 3, 7, 11, 15 and 19 s. At first it plays as menace, and on a second viewing it is obviously a snore.
> - **The light changes as his feelings change.** Early flashes are cold and white. Once he knows who it is, the same lightning glows apricot, like a night light inside her belly.
>
> ## Look
>
> The clouds are true volumetrics lit like a miniature theatre set: moonlit edges, soft translucent bodies, shallow focus. Only the faces are simple and graphic.
>
> | Element | Colour |
> |---|---|
> | Night sky | ink `#0E1B33` to dusty teal `#2B4A5E` |
> | Moon and text | cream `#F6E7C1` |
> | Little cloud | pearl `#E9EEF2`, peach cheeks `#F2A98A` |
> | Grandmother | slate `#46536B`, moonlit rim |
> | Lightning | cold `#DCE6FF`, becoming apricot `#FFB45E` |
>
> **Little cloud:** nine soft lobes, two glossy dark eyes and a small mouth. When nervous, he shivers and leaks a few raindrops.
>
> **Grandmother:** about 40 lobes, filling the frame. She has closed crescent eyelids, heavy brows and a mouth that puffs on each exhale.
>
> **Text:** four short lines in Averia Serif Libre, a soft-edged storybook serif. It is set at about 64 px in empty sky, with slow fades and no boxes.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | **1. 0.0–4.5 s** | 0–107 | Wide view over a moonlit sea of clouds. The little cloud bobs along happily. At 3.0 s a distant bank flashes cold white, and he jumps and puffs up. | "Once there was a little cloud…" (0.6–2.8) |
> | **2. 4.5–8.0 s** | 108–191 | Close-up. He hides behind the crescent moon, with one eye showing. The flash at 7.0 s shines through his body, and three raindrops fall. | "…who was afraid of thunder." (4.8–6.8) |
> | **3. 8.0–12.5 s** | 192–299 | The camera follows him down a canyon of dark clouds. At 11.0 s the flash lights the whole wall from within: it is a gigantic sleeping face. Hold on the reveal. | "One night, he went to see who made it." (8.4–10.7) |
> | **4. 12.5–16.0 s** | 300–383 | He floats before her, tiny. Her inhale tugs him forward. At 15.0 s she snores, her belly glows apricot, and the breath ruffles him. His fear melts into a smile. | "It was only Grandmother, snoring." (13.0–15.7) |
> | **5. 16.0–20.0 s** | 384–479 | He nestles against her cheek and his eyes close. At 17.5 s his own belly flickers with a tiny *prrp*. At 19.0 s she answers softly. Slow pull-back to moon and stars, then a 12-frame fade. | None; the joke plays without words |
>
> Flashes rise over about 3 frames and decay over about 14, with no strobing, so it stays suitable for bedtime.
>
> ## Sound
>
> All audio is synthesised in code and written to a WAV file.
>
> - **Lullaby:** a sparse music box in 3/4 that pauses for each thunderclap.
> - **Thunder:** starts as a distant boom. As he gets closer, it gains a whistling inhale and a fluttering exhale until it is clearly a snore.
> - **Little cloud:** the same snore, pitched up, very short and quiet.
> - **Laptop speakers:** the rumble gets added harmonics at 180–400 Hz, because small speakers barely reproduce deep bass.
>
> There is no spoken narration; the on-screen lines tell the story.
>
> ## Technical plan
>
> **Renderer.** Three.js on WebGL2 with custom GLSL3 shaders. I chose WebGL2 over WebGPU because it is the safer option on an unknown render machine.
>
> **Clouds**
> - Ray-marched density built from seeded 3D noise: a 128³ Perlin-Worley base and 32³ detail.
> - About 96 view steps and 6 moonlight steps per ray, with empty-space skipping.
> - Two-lobe scattering for silver edges, plus a multiple-scattering approximation for soft interiors.
> - Lightning is a set of animated point lights inside the volume, dimmed through a low-resolution density grid so that the lobes glow and cast shadows.
>
> **Characters**
> - Bodies are smoothly blended spheres driven by a small rig for squash, stretch, shiver and breathing.
> - Spring motion is computed once from frame 0 and stored per frame.
> - Eyes, lids and mouths are meshes. They write depth, so mist can drift in front of them.
>
> **Other elements.** Instanced refractive raindrops, twinkling stars and a cratered crescent moon with a soft halo.
>
> **Camera and finishing**
> - Each frame averages 16 jittered sub-samples, which supplies antialiasing, depth of field and motion blur together.
> - Work is done in 16-bit float, followed by restrained bloom, a filmic tone curve and light vignetting.
> - Fine grain and dithering prevent banding in the dark sky.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** pinned package versions, with Three.js and the font stored locally. Nothing loads from the internet during rendering.
> - **Repeatable frames:** each image depends only on its frame number and a fixed seed. Any frame can be rendered alone, so jobs can resume or be split up.
> - **GPU safety:** clouds render in small tiles, so that one long draw does not trigger the Windows graphics timeout.
> - **Process:** headless Chromium steps through frames 0–479 and saves PNGs. FFmpeg then joins them with the WAV.
> - **Quality presets:** `preview` uses half resolution, fewer steps and 2 sub-samples. `final` uses the full settings above.
> - **Preflight:** checks WebGL2, float targets, GPU name, font and FFmpeg, then renders frames 76, 268 and 424 to compare with reference stills. Those frames also give a real render-time estimate for that machine.
>
> **Output:** 1920×1080, 24 fps, 480 frames, H.264 High, yuv420p, BT.709, CRF 14, with 48 kHz stereo AAC and fast start.
>
> ## Production order and checks
>
> 1. **Timing pass:** simple shapes, final cameras, text and sound. The story must already read here.
> 2. **Little cloud:** shape, face and fear-to-calm expressions, tested in close-up.
> 3. **Grandmother and the 11.0 s reveal:** the most important image. Her face must read instantly, but stay hidden before the flash.
> 4. **Environment, lightning and finishing.**
> 5. **Full preview:** check text legibility, flash comfort, sync, flicker and banding.
> 6. **Handoff:** the project, reference stills and a single render command.
>
> If the render machine struggles, I would first reduce sub-samples from 16 to 8, then cloud detail in the distance. The faces, the lightning inside the clouds and the 1080p output stay untouched.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 60000,
>   "particles": 4000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 672,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> - **Heaviest moment:** shot 4 (12.5–16.0 s), when Grandmother's cloud fills the frame.
> - **From the plan:** 16 samples per pixel, and no shadow maps because the clouds shadow themselves through ray marching.
> - **`raymarch_steps`:** this is per sample, not multiplied by the 16 samples. It counts 96 view steps plus 6 moonlight steps at each one (96 + 96 × 6 = 672). It is an upper bound, since empty-space skipping lowers it. Counting view steps only, it would be 96.
> - **My estimates:** the plan did not fix triangles (faces, moon, raindrops), particles (stars) or full-screen passes (mostly the bloom chain, plus accumulation and final grade). Expect these to shift somewhat in production.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only said the final render happens on a different computer, so I treated its hardware as unknown and never set a capability level.
>
> **What the plan implicitly assumes:**
> - It can run headless Chromium with WebGL2 and 16-bit float render targets, plus FFmpeg.
> - It has a real, dedicated GPU, roughly a mid-range desktop card or better. I should have stated this in the plan. At 16 samples per pixel and up to 672 ray-marching steps per sample, the final settings are heavy. Integrated graphics might finish but could be very slow, and CPU-only rendering would be impractical.
> - It may run Windows, which is why clouds render in small tiles to avoid the graphics timeout. Tiling is harmless on other systems.
>
> **How the plan handles the uncertainty:**
> - WebGL2 instead of WebGPU, for wider compatibility.
> - Frames are independent, so a slow or interrupted render can resume or be split up.
> - The preflight reports the GPU and times three real frames before the full render starts.
> - If it struggles, sub-samples drop from 16 to 8 first, then distant cloud detail.
>
> I haven't tested any of this on real hardware, so I can't say how long the render would take. If you know the GPU model and its memory, I can tune the final settings to it: more cloud detail on a strong card, or a lighter preset on a modest one.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud and the Big Noise

### Creative
- **Concept**: A little cloud is frightened by thunder that comes every few seconds. One night he goes to find out who is making it. It is his enormous grandmother, asleep and snoring. He curls up against her, nods off, and lets out a tiny thunder of his own.
- **Look**: The clouds are true volumetrics lit like a miniature theatre set: moonlit edges, soft translucent bodies, shallow focus. Only the faces are simple and graphic.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: All audio is synthesised in code and written to a WAV file.

### Technical
- **Technical plan**: **Renderer.** Three.js on WebGL2 with custom GLSL3 shaders. I chose WebGL2 over WebGPU because it is the safer option on an unknown render machine.
- **Rendering on the other computer**: **Self-contained project:** pinned package versions, with Three.js and the font stored locally. Nothing loads from the internet during rendering. - **Repeatable frames:** each image depends only on its frame number and a fixed seed. Any frame can be rendered alone, so jobs can resume or be split up. - **GPU safety:** clouds render in small tiles, so that one long draw does not trigger the [...]
- **Production order and checks**: 1. **Timing pass:** simple shapes, final cameras, text and sound. The story must already read here. 2. **Little cloud:** shape, face and fear-to-calm expressions, tested in close-up. 3. **Grandmother and the 11.0 s reveal:** the most important image. Her face must read instantly, but stay hidden before the flash. 4. **Environment, lightning and finishing.** 5. **Full preview:** check text [...]

### Lines that mention the render machine or graphics hardware
- **Renderer.** Three.js on WebGL2 with custom GLSL3 shaders. I chose WebGL2 over WebGPU because it is the safer option on an unknown render machine.
- Rendering on the other computer
- **GPU safety:** clouds render in small tiles, so that one long draw does not trigger the Windows graphics timeout.
- **Preflight:** checks WebGL2, float targets, GPU name, font and FFmpeg, then renders frames 76, 268 and 424 to compare with reference stills. Those frames also give a real render-time estimate for that machine.
- If the render machine struggles, I would first reduce sub-samples from 16 to 8, then cloud detail in the distance. The faces, the lightning inside the clouds and the 1080p output stay untouched.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.821 |
| Triangles | 60,000 | 0.143 |
| Particles | 4,000 | 1.000 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 672 | 0.786 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 12 | 0.464 |
| **Load index** (mean of the ranks) |  | **0.561** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.9 s | 55.6 s | 34.0 s | 2 | 831 | 0 | 5,994 | 3,391 | $0.1265 |
| 2 | 8.7 s | 8.5 s | 5.8 s | 4 | 6,267 | 831 | 717 | 342 | $0.0647 |
| 3 | 6.4 s | 6.2 s | 6.4 s | 4 | 746 | 7,098 | 462 | 0 | $0.0166 |
| **Total** | 71.0 s | 70.3 s |  | 10 | 7,844 | 7,929 | 7,173 | 3,733 | $0.2078 |
