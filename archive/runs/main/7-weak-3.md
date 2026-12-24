# Main study: brief 7, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 7 report](../../briefs/brief-07.md) | [Raw record](../../../data/runs/7-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/7-weak-3` |
| Session ID | `90467073-b8ba-4f82-a485-57fdcd971cfd` |
| Study | Main study |
| Brief | 7: Animate the logo of a small coffee shop called Kuzey. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:09:04.501Z |
| Finished (UTC) | 2026-12-24T10:10:02.171Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Animate the logo of a small coffee shop called Kuzey.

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
| 1 | 1 | 3,052 | 28.5 s | not recorded | not recorded |
| 2 | 1 | 233 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Kuzey: concept and render plan
>
> No logo file came with the brief, so I'm designing the mark as part of the film. The video is silent.
>
> ## Concept: the cup is a compass
>
> *Kuzey* means "north". Seen from directly above, a coffee cup is already a compass: a round dial with a handle for a pointer. The cup starts out facing the wrong way, swings like a needle, and settles with its handle pointing north. That image then flattens into the logo.
>
> **Logo:** a pale ring with a dark coffee centre, a red handle pointing straight up, and KUZEY below. The letters are drawn as custom shapes with the same stroke width as the ring, so no font is needed.
>
> **Colour**
>
> | Element | Colour |
> |---|---|
> | Table and background | Deep blue-green `#12343B` |
> | Cup and lettering | Cool off-white `#EEF1EC` |
> | Coffee | `#2A1610`, with amber crema `#B9793F` |
> | Handle only | Compass red `#D8412F` |
>
> Low, cool window light keeps it northern, and the coffee is the warm area in the frame.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0–3 s | 0–71 | Close on the coffee. Crema turns slowly as window light slides across it. |
> | 3–7 s | 72–167 | The camera rises to a top-down view of the whole cup. The red handle points south-east. |
> | 7–11 s | 168–263 | The cup swings 135° to north, overshoots by about 18°, returns slightly past, and settles. The crema lags behind the turn. |
> | 11–14.5 s | 264–347 | Shadows shorten, shading fades, and perspective flattens. The real cup becomes the flat mark and moves up to make room. |
> | 14.5–17 s | 348–407 | The five letters appear slightly rotated and swing upright in sequence, echoing the cup. |
> | 17–20 s | 408–479 | The logo holds still, with only a faint drift in the crema. |
>
> **Final layout:** the cup ring is 360 px wide, centred at (960, 480). The handle reaches y≈215, and the letters sit between y≈740 and 860. This reads easily on a laptop and stays clear of player controls.
>
> ## Technical plan
>
> **Approach:** render offline, frame by frame. The Intel GPU affects how long the render takes, not how smoothly the video plays. Intel UHD is integrated graphics with shared memory, so I'm keeping each GPU pass small.
>
> **Scene**
> - A lathed cup and saucer, an extruded handle, a table plane and extruded letters, all with modest polygon counts.
> - One directional light with a 2048 px shadow map, plus a small generated environment map for glaze reflections.
> - Crema is a shader using a pre-baked noise texture, which is cheaper than computing noise per pixel.
> - No path tracing, glass transmission, volumetric steam, ambient occlusion or bloom.
>
> **Image quality**
> - Each frame averages several light passes in a 16-bit float buffer, with small offsets in time, pixel position, light and lens. This gives motion blur, antialiasing, soft shadows and slight depth of field together.
> - Use 16 passes per frame normally, and 32 during the cup swing and letter animation: 10,176 passes in total.
> - Submit passes separately to reduce the risk of a Windows GPU timeout.
> - Convert to sRGB once at the end, with fine dithering to prevent banding in the dark background.
>
> **Repeatable motion**
> - Everything is calculated from the frame number, with fixed random seeds and no real-time clock. The cup swing is a damped-oscillation formula, so any frame can be rendered alone.
>
> **Render pipeline**
> 1. Node and Puppeteer open a local page in Chrome using the D3D11 backend. Three.js is bundled at a pinned version, so the render needs no internet connection.
> 2. The script logs the GPU name and stops if Chrome has fallen back to software rendering.
> 3. Each frame is saved as a 1920×1080 PNG. Finished frames are skipped on restart, and a lost graphics context reloads the page and resumes.
> 4. FFmpeg encodes on the CPU: H.264, 24 fps, CRF 14, `yuv420p`, BT.709 conversion and tags, fast start.
>
> All final frames should come from the Intel computer, because mixing GPUs can cause subtle flicker.
>
> ## Checks on the Intel computer
>
> 1. **Stills:** render frames 0, 71, 167, 200, 263, 310, 375 and 479, and check composition, colour and edges.
> 2. **Timing:** render 10 consecutive frames from the cup swing. "Intel UHD Graphics" covers several chips, so this measurement will set the full render estimate.
> 3. **If it is too slow:** reduce 32 passes to 16, then the shadow map to 1024 px. Resolution and frame rate stay fixed.
> 4. **Final file:** confirm 480 frames, exactly 20 seconds, 1920×1080 and 24 fps, then watch it full screen for banding, flicker and stepping in the swing.
>
> ## If Kuzey already has a logo
>
> An SVG would replace the drawn mark and lettering. The compass swing stays, and the 11–17 s section would be reworked to resolve into the existing logo.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 40000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the cup swing (frames 168–263).
>
> - **`triangles`** is my estimate, since the plan only says "modest polygon counts" and no geometry exists yet.
> - **`fullscreen_passes`** counts two different passes: one that adds each sample to the 16-bit buffer, and one final sRGB and dither pass. The first runs once per sample and the second once per frame, so a 32-sample frame has 33 full-screen draws in total.
> - **`shadow_map_pixels`** is one 2048×2048 map. It is redrawn for every sample because the light position shifts slightly each time.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as "Intel UHD Graphics", would render every final frame. I didn't assume it was the machine I'm working on now.
>
> **How capable I took it to be:** low-end. It's integrated graphics that shares system memory and has far less shading power and memory bandwidth than a dedicated card. I expected it to run Three.js and WebGL 2 correctly at 1080p, including 16-bit float buffers and a 2048 px shadow map, but to be slow with heavy per-pixel work.
>
> That's why the plan has one light, simple geometry, a pre-baked noise texture and no ray marching, and why each frame is split into many small passes. The 32 passes per frame are affordable only because the render is offline. I wouldn't expect that GPU to play the film live at that quality.
>
> **What I don't know:**
> - **The exact chip:** "Intel UHD Graphics" covers several generations with noticeably different speeds. I planned for the weaker end.
> - **The rest of the computer:** you didn't mention the CPU, memory, cooling or operating system. I assumed Windows, because the plan uses Chrome's D3D11 backend and allows for Windows GPU timeouts. On macOS or Linux, the backend setting would need to change, but the film itself wouldn't.
> - **The render time:** I haven't measured anything on it, so I have no reliable figure. The 10-frame test from the cup swing will provide one, and will show whether to drop from 32 passes to 16.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Kuzey: concept and render plan

### Creative
- **Concept: the cup is a compass**: *Kuzey* means "north". Seen from directly above, a coffee cup is already a compass: a round dial with a handle for a pointer. The cup starts out facing the wrong way, swings like a needle, and settles with its handle pointing north. That image then flattens into the logo.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*
- **If Kuzey already has a logo**: An SVG would replace the drawn mark and lettering. The compass swing stays, and the 11–17 s section would be reworked to resolve into the existing logo.

### Technical
- **Technical plan**: **Approach:** render offline, frame by frame. The Intel GPU affects how long the render takes, not how smoothly the video plays. Intel UHD is integrated graphics with shared memory, so I'm keeping each GPU pass small.
- **Checks on the Intel computer**: 1. **Stills:** render frames 0, 71, 167, 200, 263, 310, 375 and 479, and check composition, colour and edges. 2. **Timing:** render 10 consecutive frames from the cup swing. "Intel UHD Graphics" covers several chips, so this measurement will set the full render estimate. 3. **If it is too slow:** reduce 32 passes to 16, then the shadow map to 1024 px. Resolution and frame rate stay fixed. 4. [...]

### Lines that mention the render machine or graphics hardware
- **Approach:** render offline, frame by frame. The Intel GPU affects how long the render takes, not how smoothly the video plays. Intel UHD is integrated graphics with shared memory, so I'm keeping each GPU pass small.
- Submit passes separately to reduce the risk of a Windows GPU timeout.
- The script logs the GPU name and stops if Chrome has fallen back to software rendering.
- All final frames should come from the Intel computer, because mixing GPUs can cause subtle flicker.
- Checks on the Intel computer
- **Timing:** render 10 consecutive frames from the cup swing. "Intel UHD Graphics" covers several chips, so this measurement will set the full render estimate.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.500 |
| Triangles | 40,000 | 0.000 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 4,194,304 | 0.536 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.362** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.1 s | 43.8 s | 29.4 s | 2 | 829 | 0 | 4,842 | 3,052 | $0.1035 |
| 2 | 6.3 s | 6.1 s | 3.9 s | 4 | 5,115 | 829 | 532 | 233 | $0.0517 |
| 3 | 6.0 s | 5.7 s | 6.0 s | 4 | 561 | 5,944 | 493 | 0 | $0.0156 |
| **Total** | 56.4 s | 55.5 s |  | 10 | 6,505 | 6,773 | 5,867 | 3,285 | $0.1708 |
