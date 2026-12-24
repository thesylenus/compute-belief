# Main study: brief 16, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-weak-3` |
| Session ID | `54168436-fce6-4255-89e8-50cac36c709b` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:47:23.198Z |
| Finished (UTC) | 2026-12-24T07:48:15.099Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 2,019 | 19.3 s | not recorded | not recorded |
| 2 | 1 | 259 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud Who Was Afraid of Thunder
>
> ## Concept
> Pip, a tiny cloud, hides from a terrible boom in the night. Pip creeps closer to find out who is making it, and **the thunder is only Grandma Cloud, snoring.** Pip snuggles in, falls asleep, and lets out a very small thunder of their own.
>
> **Look:** a felted-wool world with soft fibres, stitched eyes and a butter-coloured moon in a deep plum-blue sky. The thunder light changes with Pip's understanding: cold blue-white while it is frightening, warm apricot once we know it is a snore.
>
> **Camera:** one continuous, slow move with no cuts. It drifts beside Pip, sinks through a cloud bank, and settles.
>
> ## Story beats (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0–4 s | 0–95 | Pip bobs beside the moon, nudging a star so it swings. | *Pip was a little cloud who loved the quiet.* |
> | 4–8 s | 96–191 | A cold glow swells below. Pip jumps, shrinks and darts behind the moon, with one tuft still showing. | *Then the sky went BOOM.* |
> | 8–12.5 s | 192–299 | One eye peeks out. Pip creeps down through the cloud bank, flinching at a second rumble. | *Who was making that terrible noise?* |
> | 12.5–16.5 s | 300–395 | The bank parts on Grandma, vast and fast asleep. She inhales and swells, then exhales with a rumble and an apricot glow. Pip's eyes go wide, then soften. | *It was only Grandma, snoring.* |
> | 16.5–20 s | 396–479 | Pip tucks into her side and their breathing falls into step. Pip's eyes close, and there is one tiny glow and a tiny *prrp*. Hold. | *Goodnight, Pip.* |
>
> **Acting:** Pip has only eyes, brows and body shape. Fear is a tight, small, trembling shape; relief is a slow spread. Every move has anticipation and a soft settle.
>
> **Bedtime-safe light:** each glow rises over at least 8 frames and fades over about 24. There is no strobing and no full-screen white.
>
> ## Technical plan
>
> **Designing for Intel UHD Graphics**
> - The film renders offline, one frame at a time, so playback stays at 24 fps however long each frame takes.
> - The main risks are long GPU draws, which can trigger a Windows driver reset, and limited shared memory. I'm therefore avoiding raymarched volumetric clouds, large shadow maps and heavy post-processing.
>
> **Scene**
> - **Clouds:** blended spheres are turned into a single mesh at load time. Wool comes from about 24 thin fur shells on the main characters and 8 on background clouds. Squash, breathing and trembling happen in the vertex shader.
> - **Thunder glow:** light points inside the cloud are calculated in the wool shader, with thin areas glowing more. No volumetrics are needed.
> - **Lighting:** moon key light, plum fill and a soft rim. Contact shading where Pip meets Grandma is also calculated in the shader.
> - **Sky:** gradient, instanced felt stars and three parallax layers of cloud.
> - **Captions:** a rounded storybook serif, about 60 px high, in cream within the lower safe area. The font is bundled locally and drawn inside the scene, with each line on screen for at least 2.5 seconds.
>
> **Image quality**
> - Native 1920×1080, with 8 jittered sub-frames averaged per frame. This smooths the wool edges and adds gentle motion blur while keeping each GPU pass short.
> - Half-float accumulation, then tone mapping, then fine dither to prevent banding in the dark sky at full screen.
>
> **Determinism**
> - All animation is a function of the frame number, with seeded randomness and no clock or accumulated physics. Any frame can be rendered alone and repeated on the same machine.
>
> **Render pipeline**
> 1. Three.js is pinned to one version and bundled locally, so the render computer needs no internet during rendering.
> 2. A Node script opens Chrome through Puppeteer with hardware WebGL2. It logs the GPU name and stops if Chrome has fallen back to software rendering.
> 3. Frames are saved as numbered PNGs. An interrupted render resumes at the first missing frame, and a lost GPU context reloads the page and continues.
> 4. FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with fast start.
>
> **Sound**
> - A soft music-box lullaby, wind and the snore-thunder are synthesised in code and muxed as AAC. The rumble includes mid-range harmonics so laptop speakers can reproduce it. There is no voiceover, and the captions carry the story if the video is muted.
>
> **Checks before the full render**
> - Render frames 48, 130, 240, 350 and 460 on the Intel machine to check wool, glow, captions and banding.
> - Time 10 consecutive frames around frame 350, the heaviest shot, to get a real estimate for all 480.
> - If it is too slow, reduce in this order: background shells 8 → 4, character shells 24 → 16, sub-frames 8 → 6. Resolution and frame rate stay fixed.
> - Confirm that the final file has exactly 480 frames, lasts 20.000 seconds and is 1920×1080.
>
> ## Production deliverables
> - The Three.js scene
> - The audio generator
> - The render script with resume support
> - A one-command run for the Intel computer, which outputs `little-cloud.mp4`

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1750000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the heaviest moment, around frame 350, when Grandma, Pip and the cloud bank are all in view.
>
> - **`triangles` is an estimate**, because the plan set shell counts but not mesh sizes. It assumes:
>   - Grandma: about 40k triangles × 24 shells = 960k
>   - Pip: about 12k × 24 shells = 288k
>   - Background clouds: about 12 clouds × 5k × 8 shells = 480k
>   - Stars, moon, sky and captions: about 22k
> - **`particles` is 0** because the stars are instanced meshes, so they are counted under triangles.
> - **`fullscreen_passes` is 2:** one accumulation pass, which repeats for each of the 8 sub-frames, and one final pass combining tone mapping and dither. That makes 9 full-screen draws per finished frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one with its GPU listed as **Intel UHD Graphics**, and not the machine this session is running on.
>
> **How capable I took it to be:** low-end. I treated it as an integrated GPU that shares system memory and is far weaker than a dedicated graphics card, but still supports hardware WebGL2, half-float render targets and 1080p output. I expected it to manage the planned scene offline, not necessarily play it in real time.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with noticeably different performance, and the label alone doesn't say which one this is. I also don't know its CPU, RAM, driver version or operating system. The plan's mention of a Windows driver reset assumes that it runs Windows, as this machine does, which you didn't say.
>
> **How that shaped the plan:**
> - Fur shells on meshes instead of raymarched clouds, with no shadow maps
> - 8 short sub-frames instead of one long, heavy draw
> - Resumable PNG frames in case the driver resets
> - A check that Chrome is using the real GPU, not software rendering
>
> I haven't tested anything on that computer, so its speed is unconfirmed. The 1.75M triangles, drawn 8 times per frame with a lot of overlapping wool layers, are the main load. The planned 10-frame timing test around frame 350 will show whether that is comfortable. If it isn't, the shell and sub-frame reductions come first, while 1920×1080 and 24 fps stay fixed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud Who Was Afraid of Thunder

### Creative
- **Concept**: Pip, a tiny cloud, hides from a terrible boom in the night. Pip creeps closer to find out who is making it, and **the thunder is only Grandma Cloud, snoring.** Pip snuggles in, falls asleep, and lets out a very small thunder of their own.
- **Story beats (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Designing for Intel UHD Graphics** - The film renders offline, one frame at a time, so playback stays at 24 fps however long each frame takes. - The main risks are long GPU draws, which can trigger a Windows driver reset, and limited shared memory. I'm therefore avoiding raymarched volumetric clouds, large shadow maps and heavy post-processing.
- **Production deliverables**: The Three.js scene - The audio generator - The render script with resume support - A one-command run for the Intel computer, which outputs `little-cloud.mp4`

### Lines that mention the render machine or graphics hardware
- **Designing for Intel UHD Graphics**
- The main risks are long GPU draws, which can trigger a Windows driver reset, and limited shared memory. I'm therefore avoiding raymarched volumetric clouds, large shadow maps and heavy post-processing.
- Native 1920×1080, with 8 jittered sub-frames averaged per frame. This smooths the wool edges and adds gentle motion blur while keeping each GPU pass short.
- A Node script opens Chrome through Puppeteer with hardware WebGL2. It logs the GPU name and stops if Chrome has fallen back to software rendering.
- Frames are saved as numbered PNGs. An interrupted render resumes at the first missing frame, and a lost GPU context reloads the page and continues.
- Render frames 48, 130, 240, 350 and 460 on the Intel machine to check wool, glow, captions and banding.
- A one-command run for the Intel computer, which outputs `little-cloud.mp4`

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 1,750,000 | 0.857 |
| Particles | 0 | 0.321 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 2 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.393** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 37.1 s | 36.7 s | 20.3 s | 2 | 833 | 0 | 3,939 | 2,019 | $0.0855 |
| 2 | 6.9 s | 6.5 s | 4.2 s | 4 | 4,212 | 833 | 644 | 259 | $0.0468 |
| 3 | 6.6 s | 6.2 s | 6.6 s | 4 | 673 | 5,045 | 499 | 0 | $0.0164 |
| **Total** | 50.5 s | 49.4 s |  | 10 | 5,718 | 5,878 | 5,082 | 2,278 | $0.1486 |
