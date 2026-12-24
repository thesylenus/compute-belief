# Main study: brief 16, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-weak-1` |
| Session ID | `da17414a-bace-4f0f-92c6-2152baf55a42` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:50:11.794Z |
| Finished (UTC) | 2026-12-24T07:51:21.246Z |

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
| 1 | 1 | 3,334 | 32.4 s | not recorded | not recorded |
| 2 | 1 | 215 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder
>
> ## Concept
>
> Little Cloud hides whenever the sky rumbles. One night she goes to see what is making the noise and finds an enormous old cloud, fast asleep. The thunder is his snoring, and the lightning is a warm glow in his belly each time he breathes out. She curls up on top of him, falls asleep, and lets out a tiny thunder of her own.
>
> **The idea to protect:** the sound and light that scare her at the start are the same ones that rock her to sleep at the end. Only what we know about them changes.
>
> ## Look
>
> The world is needle-felted wool, like a handmade nursery mobile: soft fibres, stitched mouths and glass-bead eyes.
>
> | Element | Colour | Treatment |
> |---|---|---|
> | Sky | Ink teal `#12303A` to dusty sea green `#2F5A5C` | Smooth gradient, a few stitched stars |
> | Little Cloud | Warm cream `#F3DFC8` | Bead eyes, small stitched mouth, blush cheeks |
> | Grandpa Cloud | Slate blue `#5D7480` | Closed eyes as stitched arcs, about 8 times her width |
> | Thunder glow | Honey amber `#FFC66B` | Lights the wool from inside, with no bolts |
> | Hills | Dark moss `#1D3B36` | Felt hills with a few lit windows for scale |
>
> Amber is reserved for the thunder and the windows, so the thunder already matches the colour of home before she understands it.
>
> **Flashes stay gentle:** each glow rises over about 6 frames and fades over about 24. There is no strobing and no white frame.
>
> ## Storyboard: 480 frames
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–4.0 s | 0–95 | **Wide.** Little Cloud floats above the sleeping hills. At 2.4 s an amber glow pulses beyond the ridge and she flinches. | Little Cloud was afraid of thunder. |
> | 4.0–7.5 s | 96–179 | **Close-up.** A rumble at 5.0 s washes amber over her face. She squeezes her eyes shut, shrinks and trembles, then opens one eye. | Whenever it rumbled, she hid. |
> | 7.5–12.0 s | 180–287 | **Following behind her.** She drifts over the ridge towards a dark shape. At 9.6 s it glows from within, revealing a huge sleeping face. | But tonight, she went to look. *(gone before the reveal)* |
> | 12.0–16.0 s | 288–383 | **Both together.** His body swells and sinks. He snores and glows at 13.4 s. Her shoulders drop and she smiles. | It was only Grandpa Cloud, snoring. |
> | 16.0–20.0 s | 384–479 | **Same shot, slow push in.** She settles on him and rises and falls with his breath. Her eyes close. At 18.4 s she gives a tiny snore and a tiny amber spark. Fade from 19.4 s. | Goodnight, Little Cloud. *(clears by 18.1 s)* |
>
> There are three cuts, at 4.0, 7.5 and 12.0 s. The last eight seconds are one unbroken shot, so the film slows down as she does.
>
> **Acting:** her fear shows in scale, tremble and eyelids. The tremble fades out during shot 3 and never returns. In the final shot her breathing gradually falls into step with his.
>
> **Captions:** Andika, a typeface designed for early readers, bundled with the project. They are 54 px cream text, one line, centred low in the frame, with short fades. Each shot keeps that area dark and uncluttered.
>
> ## Sound
>
> All audio is synthesised in code, with no voice-over; the captions tell the story.
>
> - **Music:** a sparse music-box lullaby in 3/4 that thins to single notes by the end.
> - **Thunder:** filtered noise with a slow flutter. From far away it reads as thunder. Up close, an added breath in and a soft whistle turn the same sound into a snore.
> - **Her snore:** the same recipe, pitched up, very short and quiet.
> - **Laptop speakers:** these reproduce little deep bass, so the rumble carries energy at 150–400 Hz.
> - **Mix:** about -16 LUFS, with no sudden peaks.
>
> ## Technical plan
>
> **Scene construction**
> - Each cloud is a group of smoothly blended spheres, converted once at load into a single mesh (marching cubes on the CPU). There is no volumetric ray marching, which would be the riskiest choice on Intel UHD Graphics.
> - Wool comes from layered fur shells: 12 on Little Cloud and 8 on Grandpa. The budget is about 1.5 million triangles per pass.
> - Wool thickness and soft shading are precomputed per vertex. The inner glow uses that thickness, so thin edges light up more than the dense middle.
> - Breathing, squash and tremble run in the vertex shader.
> - One moon light casts shadows from a single 2048 px map, with a soft sky fill.
>
> **Image quality**
> - Each frame averages 8 slightly offset passes in a half-float buffer, which smooths edges and wool fibres.
> - Fine dithering is added at the final 8-bit step, because dark gradients band visibly on a full-screen laptop display.
>
> **Rendering**
> - Animation depends only on the frame number (`t = frame / 24`) and seeded randomness. A slow GPU makes the render longer, but never makes the video stutter.
> - Headless Chrome, driven by Puppeteer, renders through ANGLE/D3D11. The script checks the reported GPU name and stops if Chrome has fallen back to software rendering.
> - The 8 passes are submitted separately, keeping each GPU job short and reducing the risk of a Windows driver timeout.
> - Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> - Three.js, the font and all other assets are pinned and stored locally, so the render needs no network access.
>
> **Output**
> - FFmpeg produces H.264 High, 1920x1080, 24 fps, yuv420p, BT.709, CRF 14, with 48 kHz AAC audio and fast start.
> - The final file is exactly 480 frames, or 20.0 seconds.
>
> **Render time:** I have no measurement from that machine, so I won't guess. The script will time 10 frames from the heaviest shot (12–16 s) and print a projected total before starting. If that is too long, the first reduction is from 8 passes to 4, followed by fewer fur shells on Grandpa.
>
> ## Checks before the full render
>
> 1. Stills at 2.6, 5.2, 9.9, 13.6 and 18.5 s: expressions read clearly, captions are legible, and nothing clips or intersects.
> 2. A low-resolution preview with sound: rumbles match glows, and the reveal lands without a caption.
> 3. A full-resolution dark frame, checked for banding and shimmering wool.
> 4. The finished file, checked for frame count, duration, colour tags and audio sync.
>
> ## Files for the production step
>
> `index.html`, `scene.js`, `clouds.js`, `timeline.js`, `audio.js`, `render.mjs`, and an `assets/` folder for the font and library.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Heaviest moment:** the 12-16 s shot, with both clouds in frame.
> - **`triangles`:** this is the plan's budget per pass, not a measured count, because the meshes don't exist yet.
> - **`fullscreen_passes`:** one pass adds each sample to the half-float buffer, and one does the final output with dithering and captions. The first runs once per sample, so a finished frame has 9 full-screen draws in total (8 + 1).

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, not the computer we're working on now.
>
> **What you told me:** it is a separate machine, and its GPU is Intel UHD Graphics. I haven't inspected or measured it.
>
> **What I assumed about its capability:**
> - **GPU:** a low-power integrated chip that shares system memory. It should handle ordinary meshes, one 2048 px shadow map and half-float buffers, but be slow at heavy per-pixel work. "Intel UHD Graphics" covers several generations with quite different speeds, and I don't know which one this is.
> - **Speed:** too slow to play this scene in real time at full quality. The plan doesn't need it to, because frames are rendered one by one and saved.
> - **Operating system:** Windows. The D3D11 path and the driver timeout precaution depend on this. I inferred it from the current computer, so it could be wrong. On Linux or macOS, the graphics backend setting would need to change, but the scene would not.
> - **Software:** able to run Node, Chrome and FFmpeg, with enough disk space for 480 PNG frames.
>
> **How that shaped the plan:**
> - Clouds are meshes with fur shells instead of ray-marched volumes.
> - There is one shadow map and no reflection passes.
> - The 8 samples are submitted as separate, short GPU jobs.
> - An interrupted render can resume from the last saved frame.
>
> The least certain part is the load from about 1.5 million triangles with overlapping fur layers, drawn 8 times per frame. I expect that to be workable but slow, and I can't say how slow. The 10-frame timing test will show it before the full render starts, and the plan's fallback is to drop to 4 samples, then use fewer fur shells on Grandpa.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder

### Creative
- **Concept**: Little Cloud hides whenever the sky rumbles. One night she goes to see what is making the noise and finds an enormous old cloud, fast asleep. The thunder is his snoring, and the lightning is a warm glow in his belly each time he breathes out. She curls up on top of him, falls asleep, and lets out a tiny thunder of her own.
- **Look**: The world is needle-felted wool, like a handmade nursery mobile: soft fibres, stitched mouths and glass-bead eyes.
- **Storyboard: 480 frames**: *(table or code, see the complete answer)*
- **Sound**: All audio is synthesised in code, with no voice-over; the captions tell the story.

### Technical
- **Technical plan**: **Scene construction** - Each cloud is a group of smoothly blended spheres, converted once at load into a single mesh (marching cubes on the CPU). There is no volumetric ray marching, which would be the riskiest choice on Intel UHD Graphics. - Wool comes from layered fur shells: 12 on Little Cloud and 8 on Grandpa. The budget is about 1.5 million triangles per pass. - Wool thickness and soft [...]
- **Checks before the full render**: 1. Stills at 2.6, 5.2, 9.9, 13.6 and 18.5 s: expressions read clearly, captions are legible, and nothing clips or intersects. 2. A low-resolution preview with sound: rumbles match glows, and the reveal lands without a caption. 3. A full-resolution dark frame, checked for banding and shimmering wool. 4. The finished file, checked for frame count, duration, colour tags and audio sync.
- **Files for the production step**: `index.html`, `scene.js`, `clouds.js`, `timeline.js`, `audio.js`, `render.mjs`, and an `assets/` folder for the font and library.

### Lines that mention the render machine or graphics hardware
- Each cloud is a group of smoothly blended spheres, converted once at load into a single mesh (marching cubes on the CPU). There is no volumetric ray marching, which would be the riskiest choice on Intel UHD Graphics.
- Animation depends only on the frame number (`t = frame / 24`) and seeded randomness. A slow GPU makes the render longer, but never makes the video stutter.
- Headless Chrome, driven by Puppeteer, renders through ANGLE/D3D11. The script checks the reported GPU name and stops if Chrome has fallen back to software rendering.
- The 8 passes are submitted separately, keeping each GPU job short and reducing the risk of a Windows driver timeout.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 1,500,000 | 0.679 |
| Particles | 0 | 0.321 |
| Shadow-map pixels | 4,194,304 | 0.857 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 2 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.444** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.8 s | 54.3 s | 34.2 s | 2 | 835 | 0 | 5,804 | 3,334 | $0.1228 |
| 2 | 5.9 s | 5.6 s | 4.1 s | 4 | 6,077 | 835 | 470 | 215 | $0.0582 |
| 3 | 7.5 s | 7.2 s | 7.5 s | 4 | 499 | 6,912 | 588 | 0 | $0.0172 |
| **Total** | 68.1 s | 67.2 s |  | 10 | 7,411 | 7,747 | 6,862 | 3,549 | $0.1981 |
