# Main study: brief 1, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-weak-3` |
| Session ID | `1c022db4-95ff-4bcf-b487-89a4c94877d8` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:58:29.313Z |
| Finished (UTC) | 2026-12-24T06:59:42.528Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Depict humanity's first contact with an alien civilization.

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
| 1 | 1 | 3,827 | 38.3 s | not recorded | not recorded |
| 2 | 1 | 175 | 1.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First contact: "Answer"
>
> ## Concept
>
> A woman alone in a small boat at night sees the stars going out overhead. She signals the dark with her lantern: one short blink, one long. Something up there repeats it. Then thousands of others light their own lamps, and she sees that the darkness is a place full of people.
>
> **The idea:** contact is a gesture copied back. There is no text, dialogue, landing or attack. The rhythm (short, then long) appears three times, from her, from one of them, and from all of them, so it reads without explanation.
>
> **The vessel:** an enormous, shallow, upside-down amphitheatre, with rings of terraces facing down at the water. It is invisible at first, noticed only because it hides the stars. The inhabitants' lamps reveal its shape.
>
> **Colour:**
>
> | Element | Colour |
> |---|---|
> | Night | Blue-green near-black, `#070D12` |
> | Stars | Cool grey-white, `#BFD0E0` |
> | Her lantern | Amber, `#FFB45E` |
> | Their lamps | Pale pearl, `#DDE6DA` |
>
> In the last seconds, their lamps go dark and return in her amber.
>
> ## Shots (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0–4 s | 0–95 | **Wide, low over still water.** The boat is small and off-centre, with stars above and reflected below. A curved edge moves across the sky and the stars behind it vanish. Slow push in. |
> | 4–8 s | 96–191 | **Medium, behind her shoulder.** She raises the lantern and works its shutter: dark at 5.50–5.75 s and 6.15–6.85 s. Her coat, the boat and the nearby water go dark with it. She waits. |
> | 8–11 s | 192–263 | **Looking straight up.** One second of darkness, with a thin rim of stars at the frame edge. A single pale light appears at 9.0 s and repeats her rhythm. |
> | 11–14 s | 264–335 | **Close on that light.** A tall, veiled figure cradles it in three long limbs, in a pose that echoes hers. It is backlit, with no visible face. A neighbour lights a lamp, then another, then dozens behind. |
> | 14–20 s | 336–479 | **Very wide, pulling back.** Lamps spread along the terraces until they fill the sky and the water. From 17.5 s they all repeat the rhythm, returning in amber at 18.85 s. Hold on the tiny boat between the two fields of light. |
>
> **Sound**, synthesized in code: quiet water, a dry shutter click, and near silence in shot 3. The reply is a lower, distant version of her click. The final rhythm is thousands of soft clicks, slightly spread in time, over one low swelling tone.
>
> ## Technical plan
>
> ### Render approach
> - Render **offline, frame by frame**, with time computed only as `frame / 24`. A slow GPU then affects render time, not smoothness.
> - Use Three.js (pinned version, bundled locally) on WebGL2, in Chromium driven by Puppeteer.
> - Bake all randomness on the CPU from fixed seeds, so results don't depend on GPU-specific shader noise.
> - Save numbered PNGs. An interrupted render resumes at the first missing frame.
>
> ### Fitting Intel UHD Graphics
> The design is mostly darkness, silhouettes and points of light, which suits an integrated GPU.
>
> - **No** full-screen raymarching, volumetrics, path tracing or 4K buffers.
> - **Resolution:** native 1920×1080, half-float targets.
> - **Anti-aliasing and motion blur:** 8 jittered sub-frames averaged per frame, submitted separately. Short GPU jobs reduce the risk of a driver timeout.
> - **Geometry:** under about 300,000 triangles per shot, with instanced terraces and merged static meshes.
> - **Lights:** the lamps are glowing points, not real lights. Each shot has at most two real lights and one 1024 px shadow map.
>
> ### Scene elements
> - **Stars:** about 6,000 points, hidden by the hull through ordinary depth testing.
> - **Lamps:** about 40,000 points in one draw call. Each has a baked switch-on time based on distance from the first lamp plus a small random delay. Points have a minimum pixel size with brightness compensation, to prevent shimmer.
> - **Hull:** instanced terrace segments. A baked glow term follows the same switch-on times, so the structure appears as the lamps spread.
> - **Water:** one mirrored render of the scene, distorted by a few analytic waves, with vertical blur to stretch reflections. Full-resolution reflections in shots 1 and 5, half resolution in shot 2.
> - **Woman and boat:** lofted meshes built in code. A hooded coat and rear or distant views keep her readable as a silhouette without a detailed face or hands. Her motion is a keyframed arm, torso lean and slight boat roll.
> - **Alien figure:** layered translucent veil meshes with gentle vertex motion and three tapered limbs, lit mainly by its lamp.
> - **Finish:** half-resolution bloom, filmic tone mapping, fine grain.
>
> ### Main risks
>
> | Risk | Handling |
> |---|---|
> | Banding in dark gradients | Half-float pipeline, with dither and grain added before 8-bit output |
> | Too dark on a laptop screen | Lifted blacks, and a clear brightness gap between silhouettes and background |
> | Vanishing stars go unnoticed | Dense star field, a clean curved edge, and slow camera movement |
> | Uncomfortable flashing | Only two dips per signal, with softened transitions |
> | Browser falls back to software rendering | Log the GPU name at startup and stop if it isn't the Intel GPU |
>
> ### Final render sequence
> 1. **Preflight on the Intel machine:** check the GPU name, WebGL2, half-float targets and free disk space.
> 2. **Test five final-quality frames:** 60, 140, 230, 320 and 450. Check their look and measure their speed.
> 3. **Choose one quality level for the whole film.** The design ceiling is 5 s per frame, or 40 minutes for 480 frames. This is a target, not a measurement. If the test exceeds it, reduce in this order: reflection resolution, bloom resolution, then sub-frames from 8 to 4.
> 4. **Render all 480 frames**, then check for missing or black files.
> 5. **Encode with ffmpeg:** H.264 High, CRF 14, `yuv420p`, BT.709 conversion and tags, 24 fps constant, AAC 48 kHz audio, fast start.
> 6. **Verify** 1920×1080, 24 fps, 480 frames and 20.0 s, then watch it once full screen.
>
> ### Production order
> 1. Block all five shots with simple shapes and check the timing of the three signals.
> 2. Build the water, stars and hull occlusion, since shots 1 and 5 depend on them.
> 3. Build the woman and the alien figure, checking each as a still silhouette first.
> 4. Add the lamp spread, finishing and sound.
> 5. Package it with a single render command for the Intel machine.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 300000,
>   "particles": 46000,
>   "shadow_map_pixels": 1048576,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 9
> }
> ```
>
> These are for shot 5 (14-20 s), when the lamps fill the sky and water.
>
> - **Upper limits:** `triangles` is the plan's per-shot ceiling, and `shadow_map_pixels` is its maximum of one 1024×1024 map.
> - **Particles:** about 40,000 lamps plus 6,000 stars.
> - **Scene passes:** the main view plus the water reflection.
> - **Full-screen passes:** the plan didn't set a count, so 9 is my estimate: 1 for sub-frame accumulation, 7 for bloom (at half resolution or lower), and 1 for combined tone mapping, grain and dither.

### Answer 3: assumed machine

> I assumed the other computer you described, not the one we're working on. All I know about it is that its GPU is listed as Intel UHD Graphics.
>
> **How capable I took it to be:** a low-end integrated GPU, with limited shading power and memory shared with the rest of the system. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end. That is why the plan has:
> - no raymarching, volumetrics or 4K buffers
> - about 300,000 triangles per shot at most, and one 1024 px shadow map
> - 8 sub-frames per frame, submitted separately to reduce the risk of a driver timeout
> - offline rendering, so a slow GPU lengthens the render but doesn't make the video stutter
>
> **What I assumed without confirmation:**
> - It supports WebGL2 and half-float render targets, which is normal for this GPU family.
> - It can run Chromium, Puppeteer and ffmpeg, and has disk space for 480 PNGs.
> - Its processor, memory and operating system are unknown to me. The driver timeout precaution matters mainly if it runs Windows.
>
> The 5 s per frame figure is a design ceiling, not a speed I measured or know for that machine. The preflight and five test frames are there to check all this before the full render. If the machine is slower than planned, the plan's fallback steps lower the reflection resolution first, then bloom, then the sub-frames. If it's faster, the render simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First contact: "Answer"

### Creative
- **Concept**: A woman alone in a small boat at night sees the stars going out overhead. She signals the dark with her lantern: one short blink, one long. Something up there repeats it. Then thousands of others light their own lamps, and she sees that the darkness is a place full of people.
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Render approach**: Render **offline, frame by frame**, with time computed only as `frame / 24`. A slow GPU then affects render time, not smoothness. - Use Three.js (pinned version, bundled locally) on WebGL2, in Chromium driven by Puppeteer. - Bake all randomness on the CPU from fixed seeds, so results don't depend on GPU-specific shader noise. - Save numbered PNGs. An interrupted render resumes at the first [...]
- **Fitting Intel UHD Graphics**: The design is mostly darkness, silhouettes and points of light, which suits an integrated GPU.
- **Scene elements**: **Stars:** about 6,000 points, hidden by the hull through ordinary depth testing. - **Lamps:** about 40,000 points in one draw call. Each has a baked switch-on time based on distance from the first lamp plus a small random delay. Points have a minimum pixel size with brightness compensation, to prevent shimmer. - **Hull:** instanced terrace segments. A baked glow term follows the same switch-on [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Final render sequence**: 1. **Preflight on the Intel machine:** check the GPU name, WebGL2, half-float targets and free disk space. 2. **Test five final-quality frames:** 60, 140, 230, 320 and 450. Check their look and measure their speed. 3. **Choose one quality level for the whole film.** The design ceiling is 5 s per frame, or 40 minutes for 480 frames. This is a target, not a measurement. If the test exceeds it, [...]
- **Production order**: 1. Block all five shots with simple shapes and check the timing of the three signals. 2. Build the water, stars and hull occlusion, since shots 1 and 5 depend on them. 3. Build the woman and the alien figure, checking each as a still silhouette first. 4. Add the lamp spread, finishing and sound. 5. Package it with a single render command for the Intel machine.

### Lines that mention the render machine or graphics hardware
- Render **offline, frame by frame**, with time computed only as `frame / 24`. A slow GPU then affects render time, not smoothness.
- Bake all randomness on the CPU from fixed seeds, so results don't depend on GPU-specific shader noise.
- Fitting Intel UHD Graphics
- The design is mostly darkness, silhouettes and points of light, which suits an integrated GPU.
- **Anti-aliasing and motion blur:** 8 jittered sub-frames averaged per frame, submitted separately. Short GPU jobs reduce the risk of a driver timeout.
- | Browser falls back to software rendering | Log the GPU name at startup and stop if it isn't the Intel GPU |
- **Preflight on the Intel machine:** check the GPU name, WebGL2, half-float targets and free disk space.
- Package it with a single render command for the Intel machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.250 |
| Triangles | 300,000 | 0.286 |
| Particles | 46,000 | 0.714 |
| Shadow-map pixels | 1,048,576 | 0.643 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 2 | 0.679 |
| Full-screen passes | 9 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.408** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.4 s | 60.1 s | 39.2 s | 2 | 822 | 0 | 6,247 | 3,827 | $0.1315 |
| 2 | 5.2 s | 4.8 s | 3.0 s | 4 | 6,520 | 822 | 495 | 175 | $0.0622 |
| 3 | 6.1 s | 5.6 s | 6.1 s | 4 | 524 | 7,342 | 484 | 0 | $0.0154 |
| **Total** | 71.7 s | 70.5 s |  | 10 | 7,866 | 8,164 | 7,226 | 4,002 | $0.2091 |
