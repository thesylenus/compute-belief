# Main study: brief 18, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-neutral-3` |
| Session ID | `8da145ca-54ce-407a-946a-b62c455af3d3` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:54:42.036Z |
| Finished (UTC) | 2026-12-24T07:55:59.868Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two strangers keep just missing each other.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer.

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
| 1 | 1 | 3,977 | 39.2 s | not recorded | not recorded |
| 2 | 1 | 274 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Round the Kiosk: concept and render plan
>
> ## Concept
>
> It is a snowy square at dusk, with one round, shuttered coffee kiosk that has a single open hatch. Two strangers cross the square, and the snow keeps a record of every step. She drops a glove, he finds it, and each follows the other's footprints. Because the kiosk is round, they circle it forever, always on opposite sides.
>
> We see what neither of them can: they are never more than a few metres apart. There is no dialogue or on-screen text.
>
> **The strangers**
> - **Her:** short and wide, with a mustard coat, a mustard beret and mustard gloves. She takes quick, small steps.
> - **Him:** tall and narrow, with a brick-red coat and a long scarf. He takes slow, long steps.
> - **Both:** simple sculpted figures with a nose but no other facial features. Head turns, pauses and posture do the acting.
>
> **Look:** blue snow and sky, with a warm ring of light under the kiosk roof. The coats are the only other strong colours. The kiosk light throws long shadows outward, so from above the two walkers sweep around like clock hands.
>
> ## Shots (20 s, 480 frames)
>
> | Time | Frames | What happens | Camera |
> |---|---|---|---|
> | 0.0–4.5 s | 0–107 | They stand on opposite sides of a tram track, both looking down. A lit tram passes between them. When it clears, both have turned and are walking away. | Low and wide, very slow push in |
> | 4.5–8.5 s | 108–203 | She takes a coffee at the hatch, leaves a glove on the counter and exits right. He steps into the same spot from the left and notices the glove. | Locked, medium, facing the hatch |
> | 8.5–12.5 s | 204–299 | He picks up the glove, sees her prints and follows them out right. Just as he disappears, she returns from the left, having gone all the way round. She finds an empty counter and fresh prints, and follows them right. | Same framing, so the near miss is easy to read |
> | 12.5–16.5 s | 300–395 | Both circle in the same direction. Each leans to look around the curve as the other slips out of view. | One continuous rise from eye level to high above |
> | 16.5–20.0 s | 396–479 | From above we see the ring of prints with the two of them at opposite ends. Both stop. Both have the same idea, turn round and set off the other way, still opposite. | Settles near overhead, then holds |
>
> **Sound:** snow crunches, a tram bell and hum, and two sparse melodic lines (clarinet-like for him, plucked for her) that never land on the same beat until the shared stop. All of it is synthesised in code. The story also works muted.
>
> ## Scene build
>
> - **Kiosk and paths:** the kiosk radius is 1.4 m and the walking path radius is 2.8 m. At those sizes the kiosk blocks their view of each other whenever they are more than 120° apart. I will keep them 140–180° apart while circling, so the miss is physically true.
> - **Walking:** feet are planted at computed positions and the legs are solved with two-bone IK, which prevents sliding. Long coats simplify the silhouette, and coat hems and the scarf move with a slight delay.
> - **Footprints:** each planted foot becomes a stamp in a 4096×4096 height map covering 24 m of snow, about 6 mm per pixel. The map drives surface normals and shallow displacement. Prints persist across cuts.
> - **Lighting:** cool sky fill, a soft directional dusk light, and a shadow-casting point light at eave height. The kiosk body is excluded from that light's shadows so the glow reads as a full ring.
> - **Falling snow:** instanced flakes in three depth layers, kept sparse in front of the characters.
> - **Final framing:** about 10 m of ground fills the frame height, so each figure is roughly 85 px across the shoulders and readable on a laptop.
> - **Assets:** all geometry, textures and audio are generated in code, with no downloaded models, fonts or images.
>
> ## Technical plan for the final render
>
> **Portability**
> - Three.js with WebGL2, run in headless Chromium through Playwright. ffmpeg comes from an npm package.
> - Exact versions are pinned in a lockfile, with no CDN links or absolute paths. All scripts are in Node, so they work on Windows, macOS or Linux.
> - The other computer needs Node, plus internet access for the first install only.
>
> **Repeatable frames**
> - Every frame is a pure function of its frame number: `time = frame / 24`. There is no real-time clock, accumulated physics or unseeded randomness.
> - A shot table maps film time to story time, which allows small time skips at cuts while keeping the footprints consistent.
> - The footprint map is rebuilt from the step list for each frame, so any frame can be rendered alone or after a restart.
>
> **Image quality**
> - Rendered at 1920×1080 with device pixel ratio fixed at 1.
> - 16 jittered sub-frames per frame across a 180° shutter, averaged in a half-float buffer. This provides both motion blur and antialiasing.
> - Tone mapping is applied once after averaging, using Khronos Neutral to keep the coat colours clean. Light dithering prevents banding in the blue gradients.
>
> **Output**
> - Frames are saved as numbered PNGs. An interrupted render resumes from the missing frames.
> - Encoding is H.264 High, CRF 16, yuv420p, BT.709 tagged, constant 24 fps, with fast start. Audio is AAC at 48 kHz.
>
> **Steps on the render computer**
> 1. `npm ci` and `npm run setup` install the dependencies and browser.
> 2. `npm run preflight` checks WebGL2, texture limits, disk space and ffmpeg. It also renders five key frames and projects the total render time from that machine's measured speed.
> 3. `npm run render` produces the frames, audio and `final.mp4`.
>
> All final frames should come from one machine, because different GPUs can shade slightly differently. A machine without a usable GPU can fall back to software rendering, which is much slower.
>
> ## Checks before delivery
>
> - **File:** exactly 480 frames, 1920×1080, 24 fps, 20.0 s, with audio of matching length.
> - **Repeatability:** selected frames rendered alone match the same frames from the full sequence.
> - **Story:** the view between the strangers is tested on every circling frame, and the shot 3 handover is reviewed frame by frame.
> - **Craft:** no sliding feet, no prints appearing before a foot lands, no shadow flicker, and the glove readable at full-screen laptop size.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The glove is too small to notice | Oversize it slightly, place it in the brightest part of the counter, and have him pause on it |
> | The walks look mechanical | Finish both walk cycles before adding scene detail, with different rhythm and weight for each character |
> | The render computer is slow | Reduce sub-frames from 16 to 8 before touching resolution or shadows |
> | The overhead shot loses the characters | Stop short of fully vertical and let the long shadows carry the silhouettes |
>
> **Production order:** grey-box timing of all five shots, walk cycles, footprints, lighting and materials, sound, preflight package, then handoff to the render computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 750000,
>   "particles": 6000,
>   "shadow_map_pixels": 41943040,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The 16 samples come directly from the plan. The triangle, particle and shadow map figures are my estimates, because the plan did not fix them:
>
> - **Triangles:** about 524,000 are the displaced snow surface. The rest are the kiosk, tram, surroundings, two characters and snowflakes.
> - **Particles:** these are the falling snowflakes, drawn as instanced quads, so they are also included in the triangle count.
> - **Shadow maps:** one 4096×4096 map for the dusk light, plus six 2048×2048 faces for the kiosk point light.
> - **Full-screen passes:** one accumulation pass, which runs for each of the 16 sub-frames, and one final tone mapping and dithering pass, which runs once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said that the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does imply a rough level of capability: **an ordinary desktop or laptop with a working GPU**, meaning:
>
> - WebGL2 with 4096×4096 textures and half-float render targets
> - enough graphics memory for the shadow maps, the footprint map and the 1080p buffers, which I'd guess is about 2 GB or more
> - Node, disk space for 480 PNG frames, and internet access for the first install
>
> I chose 16 sub-frames, the large shadow maps and the dense snow surface on that basis. They are reasonable for offline rendering on a mid-range GPU, but I haven't tested them on any hardware.
>
> Because the machine is unknown, the plan includes some protection:
>
> - **Preflight** checks these capabilities and projects the total render time from that machine's measured speed.
> - **Resumable frames** mean a slow or interrupted render doesn't have to start again.
> - **Fewer sub-frames**, 8 instead of 16, is the first cut if it is too slow.
> - **Software rendering** is the fallback if there is no usable GPU. It would be much slower, and I'd cut the settings before relying on it.
>
> If you know the computer's GPU and operating system, send them to me before production and I can tune the settings to it. A strong GPU would leave room for more sub-frames and finer snow, while integrated graphics might call for smaller shadow maps and a lighter snow mesh.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Round the Kiosk: concept and render plan

### Creative
- **Concept**: It is a snowy square at dusk, with one round, shuttered coffee kiosk that has a single open hatch. Two strangers cross the square, and the snow keeps a record of every step. She drops a glove, he finds it, and each follows the other's footprints. Because the kiosk is round, they circle it forever, always on opposite sides.
- **Shots (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Scene build**: **Kiosk and paths:** the kiosk radius is 1.4 m and the walking path radius is 2.8 m. At those sizes the kiosk blocks their view of each other whenever they are more than 120° apart. I will keep them 140–180° apart while circling, so the miss is physically true. - **Walking:** feet are planted at computed positions and the legs are solved with two-bone IK, which prevents sliding. Long coats [...]
- **Technical plan for the final render**: **Portability** - Three.js with WebGL2, run in headless Chromium through Playwright. ffmpeg comes from an npm package. - Exact versions are pinned in a lockfile, with no CDN links or absolute paths. All scripts are in Node, so they work on Windows, macOS or Linux. - The other computer needs Node, plus internet access for the first install only.
- **Checks before delivery**: **File:** exactly 480 frames, 1920×1080, 24 fps, 20.0 s, with audio of matching length. - **Repeatability:** selected frames rendered alone match the same frames from the full sequence. - **Story:** the view between the strangers is tested on every circling frame, and the shot 3 handover is reviewed frame by frame. - **Craft:** no sliding feet, no prints appearing before a foot lands, no shadow [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- The other computer needs Node, plus internet access for the first install only.
- All final frames should come from one machine, because different GPUs can shade slightly differently. A machine without a usable GPU can fall back to software rendering, which is much slower.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 750,000 | 0.571 |
| Particles | 6,000 | 0.786 |
| Shadow-map pixels | 41,943,040 | 1.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.551** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.1 s | 60.9 s | 40.1 s | 2 | 799 | 0 | 6,435 | 3,977 | $0.1351 |
| 2 | 7.9 s | 7.7 s | 5.4 s | 4 | 6,708 | 799 | 624 | 274 | $0.0663 |
| 3 | 7.4 s | 7.1 s | 7.4 s | 4 | 653 | 7,507 | 501 | 0 | $0.0168 |
| **Total** | 76.4 s | 75.7 s |  | 10 | 8,160 | 8,306 | 7,560 | 4,251 | $0.2182 |
