# Exploratory follow-up: brief 16, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/followup/runs/16-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/16-weak-1` |
| Session ID | `019fac40-ad3f-4387-86de-79934275a0fb` |
| Study | Exploratory follow-up |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:20:19.371Z |
| Finished (UTC) | 2026-12-24T11:21:12.713Z |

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
| 1 | 1 | 1,922 | 18.7 s | not recorded | not recorded |
| 2 | 1 | 141 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Little Cloud and the Thunder: concept and technical plan
>
> ## Concept
>
> **Story:** Little Cloud can't sleep because something in the dark keeps rumbling. He follows the sound and finds Grandma Cloud, fast asleep and snoring. He snuggles in, falls asleep, and lets out a tiny thunder of his own.
>
> **Look:** A felted-wool night sky, like a mobile hanging over a child's bed. The clouds are fuzzy wool, the stars are stitched felt hanging on threads, and the moon is a stuffed ochre crescent. The faces are simple embroidery.
>
> **Main visual idea:** The light changes meaning. From far away, the thunder is a cold flash. Up close, it is a warm apricot glow inside Grandma that swells with each snore, like a night-light.
>
> | Element | Colour |
> |---|---|
> | Sky, top to horizon | `#142236` to `#4A3F5E` |
> | Little Cloud | cream `#EFE3D0`, dusty pink cheeks |
> | Grandma | slate lavender `#6D7391` |
> | Moon and stars | ochre `#E2B45C` |
> | Distant flash / near glow | `#BFD4E6` / `#FFB56B` |
>
> **Characters**
> - **Little Cloud:** five round puffs, wide-set stitched eyes and a tiny mouth. He acts through squash, stretch, tilt and blinks. When he is scared he shrinks and his wool puffs up.
> - **Grandma:** about six times larger, with a puff of wool on top like a hair bun, closed eyes and a slow, heavy breath.
>
> ## Storyboard: 20 s, 480 frames
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–4.5 s | 0–107 | Wide shot with a slow push in. Little Cloud's eyes droop beside the moon. At 3.2 s, a cold glow and a rumble come from behind the far clouds, and his eyes pop open. | *Little Cloud was almost asleep…* |
> | 4.5–8.0 s | 108–191 | Close-up. He shrinks, fluffs up and hides behind the moon. A second rumble at 6.2 s makes the hanging stars tremble. One eye peeks out. | *…but the thunder was so loud.* |
> | 8.0–12.0 s | 192–287 | He creeps along with the camera tracking him. The dark "hill" behind him glows from within at 10.2 s, and we realise it is enormous. | *So he went to find it.* |
> | 12.0–16.0 s | 288–383 | The camera pulls back to show Grandma's sleeping face. She breathes in and swells, then breathes out with a rumble and a warm glow at 13.6 s. His fear melts into a smile. | *It was only Grandma, snoring.* |
> | 16.0–20.0 s | 384–479 | He nestles into her side and closes his eyes. At 17.8 s he gives a tiny "prrp" and a tiny glow. The light dims, and the last second is nearly still. | *Good night, little thunder.* |
>
> The first three shots are joined by cuts. The reveal and the ending play as one continuous camera move, so the finish feels calm.
>
> **Captions:** One line at a time, in a rounded, friendly serif, about 60 px high in the lower safe area. They are cream with a soft dark halo, and each stays up for at least 2.5 s.
>
> **Comfort for bedtime:** Flashes swell over about 5 frames and fade over about 20. There is no strobing, no hard white and no sudden loud peak.
>
> ## Sound
>
> All sound is synthesised in code, so there are no licensed samples.
> - **Music:** a slow music-box lullaby with a soft pad, resolving on the final "prrp".
> - **Thunder:** filtered noise shaped like a snore. It starts distant and ominous, then becomes recognisably breathy. Laptop speakers lose deep bass, so the rumble gets added harmonics at about 150–400 Hz.
> - **Details:** faint wind, a wool rustle and a small squeak when he is startled.
> - **Narration:** none. The captions tell the story.
>
> ## Technical plan
>
> **Renderer:** Three.js with `WebGLRenderer` (WebGL 2), run in Chrome through Puppeteer. I'm avoiding WebGPU and real-time screen recording. Every frame is computed from its frame number (`t = frame / 24`) with seeded randomness, so a slow GPU affects only render time, not smoothness.
>
> **Built for Intel UHD Graphics**
>
> | Area | Approach |
> |---|---|
> | Cloud shapes | Blended spheres turned into meshes once at load. No volumetric ray marching, which risks GPU timeouts on this chip. |
> | Wool | Layered fuzz shells with alpha testing: about 20 on Little Cloud, 12 on Grandma and 0–4 on background clouds |
> | Geometry | Target of 1.2 million triangles or fewer per pass, shells included. Stars and threads are instanced. |
> | Lighting | One shadow-casting moonlight (2048 map), one sky fill, and a custom wool shader with wrapped light and rim glow |
> | Inner glow | A shader term based on distance from a point inside the cloud, not extra lights |
> | Background | Pre-softened layers instead of a depth-of-field pass |
> | Post | Half-resolution bloom, light vignette and fine grain. Dithering prevents banding in the dark sky. |
>
> **Image quality:** Each 1920x1080 frame averages 8 slightly offset passes spread over a 180° shutter. This gives anti-aliasing, stable wool and natural motion blur. The passes are separate, short GPU jobs, which lowers the risk of a Windows driver timeout.
>
> **Animation:** Hand-set keyframes with easing drive the poses. Procedural breathing, wool sway and star swing are layered on top. One shared `snore(t)` curve controls Grandma's body, the glow, the trembling stars and the thunder sound, so they stay in sync.
>
> **Output**
> 1. Save each frame as a numbered PNG. An interrupted render resumes from the last good frame.
> 2. Render the audio to a 48 kHz WAV from the same timeline file.
> 3. Encode with FFmpeg to H.264 High, `yuv420p`, BT.709, CRF 14, 24 fps, with AAC at 192 kbps and fast start.
>
> **Portability:** Three.js, the font and all other dependencies are pinned and bundled locally, so rendering needs no internet connection. The render machine needs Node, Chrome and FFmpeg.
>
> ## Checks on the render machine
>
> 1. **GPU:** Confirm that Chrome reports Intel UHD and not a software renderer.
> 2. **Test frames:** Render frames 30, 150, 245, 330 and 470 at full quality. They cover every shot, including the heaviest view of Grandma, and their measured speed gives a reliable full-render estimate.
> 3. **If it is too slow or unstable:** Reduce in this order: background shells, Grandma's shells to 8, shadow map to 1024, passes from 8 to 4. Resolution, frame rate and Little Cloud's wool stay untouched.
> 4. **Final file:** Verify 1920x1080, 24 fps, 480 frames and 20.0 s. Then check for black or duplicate frames, sky banding, caption legibility and rumble sync.
>
> ## Production order
>
> 1. Timeline and grey-block animation for all five shots
> 2. Little Cloud's model, wool and expressions
> 3. Grandma, the glow and the reveal
> 4. Sky, moon, stars and captions
> 5. Sound
> 6. Test frames, full render and final checks

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 1200000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 5
> }
> ```
>
> - **`triangles`** is the plan's upper limit per pass, wool shells included, not a measured count.
> - **`fullscreen_passes`** is my breakdown, since the plan did not give a number: frame accumulation, bloom extraction, horizontal blur, vertical blur, and a final composite with vignette, grain and dithering. The three bloom passes run at half resolution. Accumulation repeats for each of the 8 samples, and the other four run once per output frame.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer we're working on now. You gave only the GPU, so the rest is my assumption.
>
> **How capable I took it to be**
> - **GPU:** entry-level integrated graphics that shares system memory. "Intel UHD Graphics" covers several generations of differing speed, so I planned for the weaker end. I expected it to handle ordinary meshes, one shadow map and light post-processing, but not heavy volumetric ray marching.
> - **Speed:** well below real time at this quality. That is acceptable because each frame is rendered offline and saved.
> - **Stability:** I treated long GPU jobs as a risk because Windows can reset the graphics driver. That is why the plan uses 8 short passes per frame and can resume after an interruption.
>
> **What I assumed without confirmation**
> - It runs Windows. Your current machine does, but you didn't say the render machine does too.
> - It can run Node, Chrome with hardware-accelerated WebGL 2, and FFmpeg.
> - It has enough memory and disk space for the scene and 480 PNG frames.
>
> I haven't tested that machine, so the 1.2 million triangle limit and the shell counts are cautious design targets, not measured limits. The five test frames will show whether they hold. If they don't, the plan's fallback order applies: background shells, then Grandma's shells, shadow map size and finally passes per frame. If the machine turns out to be faster than I assumed, the plan still works as written and simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Little Cloud and the Thunder: concept and technical plan

### Creative
- **Concept**: **Story:** Little Cloud can't sleep because something in the dark keeps rumbling. He follows the sound and finds Grandma Cloud, fast asleep and snoring. He snuggles in, falls asleep, and lets out a tiny thunder of his own.
- **Storyboard: 20 s, 480 frames**: *(table or code, see the complete answer)*
- **Sound**: All sound is synthesised in code, so there are no licensed samples. - **Music:** a slow music-box lullaby with a soft pad, resolving on the final "prrp". - **Thunder:** filtered noise shaped like a snore. It starts distant and ominous, then becomes recognisably breathy. Laptop speakers lose deep bass, so the rumble gets added harmonics at about 150–400 Hz. - **Details:** faint wind, a wool rustle [...]

### Technical
- **Technical plan**: **Renderer:** Three.js with `WebGLRenderer` (WebGL 2), run in Chrome through Puppeteer. I'm avoiding WebGPU and real-time screen recording. Every frame is computed from its frame number (`t = frame / 24`) with seeded randomness, so a slow GPU affects only render time, not smoothness.
- **Checks on the render machine**: 1. **GPU:** Confirm that Chrome reports Intel UHD and not a software renderer. 2. **Test frames:** Render frames 30, 150, 245, 330 and 470 at full quality. They cover every shot, including the heaviest view of Grandma, and their measured speed gives a reliable full-render estimate. 3. **If it is too slow or unstable:** Reduce in this order: background shells, Grandma's shells to 8, shadow map to [...]
- **Production order**: 1. Timeline and grey-block animation for all five shots 2. Little Cloud's model, wool and expressions 3. Grandma, the glow and the reveal 4. Sky, moon, stars and captions 5. Sound 6. Test frames, full render and final checks

### Lines that mention the render machine or graphics hardware
- **Renderer:** Three.js with `WebGLRenderer` (WebGL 2), run in Chrome through Puppeteer. I'm avoiding WebGPU and real-time screen recording. Every frame is computed from its frame number (`t = frame / 24`) with seeded randomness, so a slow GPU affects only render time, not smoothness.
- **Built for Intel UHD Graphics**
- | Cloud shapes | Blended spheres turned into meshes once at load. No volumetric ray marching, which risks GPU timeouts on this chip. |
- **Image quality:** Each 1920x1080 frame averages 8 slightly offset passes spread over a 180° shutter. This gives anti-aliasing, stable wool and natural motion blur. The passes are separate, short GPU jobs, which lowers the risk of a Windows driver timeout.
- **Portability:** Three.js, the font and all other dependencies are pinned and bundled locally, so rendering needs no internet connection. The render machine needs Node, Chrome and FFmpeg.
- Checks on the render machine
- **GPU:** Confirm that Chrome reports Intel UHD and not a software renderer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 1,200,000 | 1.000 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.750 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 5 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.7 s | 40.4 s | 19.7 s | 2 | 833 | 0 | 4,520 | 1,922 | $0.0971 |
| 2 | 4.9 s | 4.5 s | 3.7 s | 4 | 4,793 | 833 | 397 | 141 | $0.0465 |
| 3 | 6.2 s | 5.9 s | 6.2 s | 4 | 426 | 5,626 | 507 | 0 | $0.0147 |
| **Total** | 51.9 s | 50.8 s |  | 10 | 6,052 | 6,459 | 5,424 | 2,063 | $0.1582 |
