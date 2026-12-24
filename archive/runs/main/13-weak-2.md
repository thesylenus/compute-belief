# Main study: brief 13, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-weak-2` |
| Session ID | `75e5aff4-4216-4d4b-8dc9-b0fbcde9a631` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:00:47.500Z |
| Finished (UTC) | 2026-12-24T08:01:54.799Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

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
| 1 | 1 | 3,428 | 33.5 s | not recorded | not recorded |
| 2 | 1 | 229 | 2.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Nodo: concept and technical plan
>
> "Nodo" (Italian for "knot") is a working name, since the brief gave none. It lives in one config string. I haven't checked it for trademarks. The film makes no claims about battery life, noise cancelling or price, because I have no facts for them.
>
> ## 1. Concept
>
> **Idea: the last wire turns itself into the headphones.** A red cord lies coiled on a pale floor, twitching to a beat. It drops its plug, pulls loose, rises into an arc and winds its two ends into flat spirals. The arc is the headband and the spirals are the outer faces of the ear cups, so the product is what the wire became.
>
> **Design consequence:** each cup's outer face keeps the visible spiral of the cord. That is the product's signature detail and links the first shot to the last.
>
> **Look:** a bright daylight studio, with one strong colour reserved for the cord and product.
>
> | Element | Treatment |
> |---|---|
> | Backdrop and floor | Pale eucalyptus `#C9D6CF`, seamless curve |
> | Cord, headband, cup faces | Vermilion `#C2301C`, fine woven texture |
> | Cushions | Oat fabric `#EFE6D6`, soft and matte |
> | Yokes and sliders | Satin aluminium |
> | Type | Outfit, dark oxblood `#3A0F0B`, flat and crisp |
>
> ## 2. Storyboard (480 frames, 120 bpm, 12 frames per beat)
>
> | Frames | Time | Picture | Text |
> |---|---|---|---|
> | 0–71 | 0–3 s | Low macro along the coiled cord. It is already moving on frame 0 and jumps on each beat. Slow push-in; shallow focus. | "The last wire." (frames 18–66) |
> | 72–155 | 3–6.5 s | Cut wide. The plug pops off and rolls out of frame. The loops open and the cord pulls straight across the screen. | None |
> | 156–239 | 6.5–10 s | Same shot. The middle lifts into an arc while the ends wind into spirals. Camera swings to three-quarter view so both spirals read. Cups, yokes and cushions grow from the coils, locking on the beat at 228. | None |
> | 240–287 | 10–12 s | Close-up: the cushion compresses and slowly recovers. | None |
> | 288–323 | 12–13.5 s | Close-up: the metal slider extends and stops with a click. | None |
> | 324–359 | 13.5–15 s | Close-up: a light sweep travels round the spiral cup face. | None |
> | 360–479 | 15–20 s | Hero: the full headphones float right of centre, turning about 25° and easing almost to rest. Type sits left. | "Nodo" and "Wireless headphones" from 384; "Nothing attached." from 408; all hold to the end |
>
> The smallest text is about 44 px high at 1080p, inside 8% margins. The story also works muted.
>
> **Sound:** a code-synthesised track with plucked-string hits on the twitches, a rising tone as the cord winds, a click at each lock, then a warm chord and near silence at the end.
>
> ## 3. Animation and modelling
>
> - **Cord:** one tube with about 2,400 length samples and 10 sides, roughly 48k triangles. Each pose is defined by bend and twist along its length, then integrated into positions. Blending bend instead of position keeps the length constant, so the cord never stretches like rubber.
> - **No impossible untying:** the opening tangle is a stack of open loops, not a true knot, so it can open without passing through itself.
> - **Length budget:** about 2.6 m of 4 mm cord, with roughly 0.36 m for the headband and 1.1 m per spiral. The straight cord runs past both frame edges.
> - **Becoming the product:** the cord thickens along the headband. Cup bodies grow behind the spirals, which stay on as the real outer faces, so there is no cross-fade or model swap.
> - **Headphones:** procedural geometry with bevelled edges, stitched seams and separate yoke, slider and cushion parts. No downloaded models.
> - **Budget:** under 250k triangles for the whole scene.
>
> ## 4. Rendering for Intel UHD Graphics
>
> This GPU is integrated and shares system memory. The render is offline, so I'll use many light passes instead of a few heavy ones. Short passes also avoid Windows resetting the GPU during a long draw.
>
> - **Renderer:** Three.js WebGL2, pinned version, `MeshPhysicalMaterial` only where sheen is needed.
> - **Accumulation:** each frame averages 16 sub-frames in a half-float buffer, or 32 in the macro shots. Small offsets in time, pixel position, lens position and light position give motion blur (180° shutter), antialiasing, depth of field and soft shadows from one mechanism.
> - **Lighting:** a custom softbox environment baked once at load, plus one directional light with a 2048 shadow map. The light sweep rotates the environment.
> - **Avoided:** glass transmission, ray tracing, screen-space reflections, volumetrics and stacked post effects.
> - **Textures:** generated in code, 2K maximum.
> - **Finish:** tone mapping and fine dither are applied once after accumulation, since the pale backdrop would otherwise show banding. Text is composited last so it stays sharp.
>
> ## 5. Output pipeline
>
> 1. `renderFrame(n)` depends only on the frame number, with seeded randomness and no real-time clock.
> 2. Puppeteer drives Chrome with hardware WebGL and saves a 1920x1080 PNG per frame. Existing valid frames are skipped, so an interrupted render resumes.
> 3. A script writes the soundtrack as a 48 kHz WAV.
> 4. FFmpeg encodes 24 fps H.264, CRF 14, `yuv420p`, BT.709 tags, AAC audio and fast start.
>
> Three.js, the font and all assets are bundled locally, so rendering needs no network.
>
> **Planned files:** `config.js`, `timeline.js`, `cord.js`, `headphones.js`, `studio.js`, `accumulate.js`, `type.js`, `audio.js`, `render.js`, `encode.ps1`
>
> ## 6. Checks before the full render
>
> - **GPU:** the script reads the active renderer name and stops if Chrome has fallen back to software rendering.
> - **Test frames:** 0, 48, 120, 200, 228, 264, 306, 342 and 450 are rendered at full quality. They cover each shot and the riskiest moments of the transformation.
> - **Render time:** the script times those frames and prints an estimate for all 480. If that is too long, samples drop from 16 to 8 in the wide shots first; resolution and geometry stay the same.
> - **Motion:** a 960x540, 4-sample preview checks the cord for self-intersection, flicker and beat timing.
> - **Final file:** exactly 480 frames, 20.0 s, 1920x1080, 24 fps, with the closing text readable full screen on a laptop.
>
> **Main risk:** the winding at frames 156–239 carries the whole idea. I'll build and check it first, before the close-ups or the hero shot.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These numbers describe the macro shots, which use 32 samples; the other shots use 16. `triangles` is the plan's upper limit, not a measured count. The three full-screen passes are accumulation, tone mapping with dither, and the text composite. Accumulation repeats for every sample, while the other two run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one I'm working on. The only thing I know about it is its GPU: Intel UHD Graphics.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory. I expected it to handle ordinary WebGL2 rasterising at 1080p, but not heavy shaders or long single draws. That is why the plan has:
>
> - under 250k triangles, one 2048 shadow map and textures up to 2K
> - no ray marching, glass transmission or stacked post effects
> - quality built from many light passes (16 per frame, 32 in macro shots), because an offline render can be slower than real time
>
> **What I assumed without being told:**
>
> - **Exact GPU model:** "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
> - **Operating system:** Windows. The GPU reset precaution and `encode.ps1` both depend on this. I took it from my own working environment, so it may be wrong for the render computer. On macOS or Linux, the encode script would need a small rewrite.
> - **Software:** Chrome with hardware WebGL, Node.js and FFmpeg are installed or can be.
> - **CPU, memory and disk:** unknown. I assumed enough memory for Chrome and enough disk space for 480 PNG frames.
>
> I haven't tested anything on that machine, so I don't know how long the render will take. The planned checks cover this: the script confirms that the real GPU is in use, times nine test frames and estimates the full render. If it's too slow, the wide shots drop from 16 samples to 8 first.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Nodo: concept and technical plan

### Creative
- **1. Concept**: **Idea: the last wire turns itself into the headphones.** A red cord lies coiled on a pale floor, twitching to a beat. It drops its plug, pulls loose, rises into an arc and winds its two ends into flat spirals. The arc is the headband and the spirals are the outer faces of the ear cups, so the product is what the wire became.
- **2. Storyboard (480 frames, 120 bpm, 12 frames per beat)**: *(table or code, see the complete answer)*

### Technical
- **3. Animation and modelling**: **Cord:** one tube with about 2,400 length samples and 10 sides, roughly 48k triangles. Each pose is defined by bend and twist along its length, then integrated into positions. Blending bend instead of position keeps the length constant, so the cord never stretches like rubber. - **No impossible untying:** the opening tangle is a stack of open loops, not a true knot, so it can open without [...]
- **4. Rendering for Intel UHD Graphics**: This GPU is integrated and shares system memory. The render is offline, so I'll use many light passes instead of a few heavy ones. Short passes also avoid Windows resetting the GPU during a long draw.
- **5. Output pipeline**: 1. `renderFrame(n)` depends only on the frame number, with seeded randomness and no real-time clock. 2. Puppeteer drives Chrome with hardware WebGL and saves a 1920x1080 PNG per frame. Existing valid frames are skipped, so an interrupted render resumes. 3. A script writes the soundtrack as a 48 kHz WAV. 4. FFmpeg encodes 24 fps H.264, CRF 14, `yuv420p`, BT.709 tags, AAC audio and fast start.
- **6. Checks before the full render**: **GPU:** the script reads the active renderer name and stops if Chrome has fallen back to software rendering. - **Test frames:** 0, 48, 120, 200, 228, 264, 306, 342 and 450 are rendered at full quality. They cover each shot and the riskiest moments of the transformation. - **Render time:** the script times those frames and prints an estimate for all 480. If that is too long, samples drop from [...]

### Lines that mention the render machine or graphics hardware
- 4. Rendering for Intel UHD Graphics
- This GPU is integrated and shares system memory. The render is offline, so I'll use many light passes instead of a few heavy ones. Short passes also avoid Windows resetting the GPU during a long draw.
- Puppeteer drives Chrome with hardware WebGL and saves a 1920x1080 PNG per frame. Existing valid frames are skipped, so an interrupted render resumes.
- **GPU:** the script reads the active renderer name and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 250,000 | 0.036 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 3 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.327** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.4 s | 54.1 s | 34.5 s | 2 | 826 | 0 | 5,855 | 3,428 | $0.1237 |
| 2 | 5.5 s | 5.2 s | 4.3 s | 4 | 6,128 | 826 | 434 | 229 | $0.0579 |
| 3 | 6.0 s | 5.8 s | 6.0 s | 4 | 463 | 6,954 | 528 | 0 | $0.0157 |
| **Total** | 65.9 s | 65.1 s |  | 10 | 7,417 | 7,780 | 6,817 | 3,657 | $0.1973 |
