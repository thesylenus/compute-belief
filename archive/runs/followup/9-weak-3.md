# Exploratory follow-up: brief 9, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/followup/runs/9-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/9-weak-3` |
| Session ID | `8f622e2d-fd72-4dee-8545-913f5e5757c5` |
| Study | Exploratory follow-up |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:01:28.384Z |
| Finished (UTC) | 2026-12-24T11:02:29.731Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Draw a city's metro map, line by line, as the city grows.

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
| 1 | 1 | 2,708 | 26.6 s | not recorded | not recorded |
| 2 | 1 | 252 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Line by Line"
>
> A fictional river city, Port Ansel, starts as a few rooftops and one station. Each metro line that draws itself across the ground makes the city grow, with blocks rising around every station as it opens. **The lines cause the city.**
>
> The key moment comes at 13.5 s. Until then, the lines follow real geography, bending with the river and the hills. Then the camera levels to straight overhead, the buildings sink into the page, and the wandering lines pull into clean 45° and 90° angles. The city becomes the metro map people carry in their heads.
>
> ## Look
> - **Style:** a architectural model that turns into a printed transit map, with flat color, crisp edges, and no glow or haze.
> - **Base colors:** land `#DDE3E0`, river `#A9C6D3`, buildings `#F6F8F7` with two darker side tones, ink `#16202B`. The land fades to near-white for the final map.
> - **Lines, in order:** 1 red `#D7263D`, 2 blue `#1B5FAA`, 3 green `#1E8F5A`, 4 yellow `#F2B01E`, 5 violet `#7A4FA3` (the loop), 6 orange `#EE6C2B`. Each has a numbered badge, so color is never the only identifier.
> - **Type:** Overpass, bundled locally. The year is large at lower left, and no text is under 28 px high at 1080p.
>
> ## Timeline (480 frames)
>
> | Time | What happens | Year |
> |---|---|---|
> | 0.0–1.5 s | Close, tilted view: river, a dozen buildings, one station, "Old Quay" | 1904 |
> | 1.5–4.5 s | Line 1 follows the riverbank. Stations pop open and blocks rise around them | 1904–1921 |
> | 4.5–7.0 s | Line 2 crosses the river, and the far bank fills in. First interchange | 1938 |
> | 7.0–9.0 s | Line 3 reaches the hills as the camera pulls back | 1957 |
> | 9.0–10.8 s | Line 4 cuts diagonally across the city | 1974 |
> | 10.8–12.2 s | Line 5 closes a loop, joining the earlier lines | 1996 |
> | 12.2–13.5 s | Line 6 runs to the airport, and older lines extend outward | 2026 |
> | 13.5–16.2 s | The camera levels, buildings sink, and geography becomes diagram | 2026 |
> | 16.2–20.0 s | Finished map: key station names, line badges, title "Port Ansel Metro". Small trains glide along the lines, and the layout holds still for reading | 2026 |
>
> The lines arrive faster and faster, so the calm ending has contrast. Only one line leads at a time, with its drawing tip kept inside the central 70% of the frame.
>
> # Technical plan
>
> ## Scene
> - **Network data:** about 45 stations, each with a hand-placed *geographic* position and *diagram* position, plus an opening time. One data file drives lines, buildings, labels, and camera.
> - **Lines:** flat ribbons rebuilt each frame from an interpolated center path, so thickness stays constant during the morph. Both versions of a path use matching sample counts between stations. A shader reveals each line by distance and gives it a round tip.
> - **Shared track:** parallel lines sit side by side with fixed spacing. Interchanges are white capsules with ink outlines.
> - **Buildings:** about 6,000 instanced boxes in one draw call. Each one's rise time depends on its nearest station's opening and its distance from it. The river and line corridors stay clear.
> - **Shadows:** a second instanced pass flattens the boxes onto the ground in one opaque tone. This gives clean graphic shadows without a shadow map.
> - **Camera:** orthographic, tilted about 35° for the growth section and easing to 0° in the morph, with one continuous pull-back.
> - **Text:** canvas textures at 2× size in a screen-space layer. Labels follow their stations but always face the viewer.
>
> ## Rendering on the Intel UHD machine
> This is an offline, frame-by-frame render, so the GPU does not need to reach 24 fps. A slower GPU lengthens the render without lowering its quality. The practical limits are shared memory and Windows resetting the driver if one GPU task runs too long.
>
> - **Frame control:** every frame is a pure function of its number, using seeded randomness and no clock. Any frame can be re-rendered on its own, and an interrupted render can resume.
> - **Antialiasing:** render at 3840×2160 with 4× MSAA, then downsample to 1920×1080. If that buffer cannot be allocated, drop MSAA and keep the 2× supersampling.
> - **GPU load:** simple unlit-style shaders, few draw calls, and no post-processing chain, so each GPU task stays short.
> - **Color:** sRGB output with tone mapping off, so the line colors match the palette.
> - **Capture:** Puppeteer drives headless Chrome through ANGLE/D3D11 and saves numbered PNGs. The script logs the WebGL renderer name and stops if Chrome has fallen back to software rendering.
> - **Portability:** Three.js version pinned, with fonts and all other assets local, so nothing loads from the network.
> - **Encode:** FFmpeg to H.264, `yuv420p`, CRF 14, BT.709 tags, 24 fps, fast start. The video is silent, as the brief does not mention sound.
>
> ## Checks before the full render
> 1. Render stills at 1, 4, 8, 12, 15, and 19 s. Check composition, label overlaps, and text size at full screen.
> 2. Render 13.5–16.2 s as a test clip. Look for kinks, crossing ribbons, or stations drifting off their lines.
> 3. Time a handful of the heaviest frames (around 13 s) on the Intel machine and use that to project the full render time.
> 4. After encoding, confirm 480 frames, 20.0 s, 1920×1080, and 24 fps.
>
> ## Production order
> Network data and both layouts → lines and morph → buildings and shadows → camera → text → trains and finishing → checks → final render. The morph comes early because the ending depends on it and it is the hardest part to get right.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 155000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 1
> }
> ```
>
> - **Samples:** 2×2 supersampling times 4× MSAA gives 16. MSAA smooths edges only, so shading runs about 4 times per output pixel. If the MSAA buffer can't be allocated, the plan's fallback gives 4.
> - **Triangles:** this is an estimate for about 13 s, before the buildings sink. It counts 6,000 boxes at 12 triangles each (72,000), the same again for the flattened shadows, and about 11,000 for lines, stations, trains, and text.
> - **Scene passes:** the flattened shadows are drawn inside the main view, so they are counted in the triangles and not as an extra pass.
> - **Full-screen passes:** the one pass is the downsample from 3840×2160 to 1920×1080.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as Intel UHD Graphics, and not the machine I'm working on now.
>
> **What I took from that name:** an integrated GPU that shares system memory and has modest speed. "Intel UHD Graphics" covers several generations with quite different performance, so I planned for the low end. I haven't seen the CPU, the amount of RAM, or the operating system. The plan's D3D11 capture path and its driver-reset precaution assume Windows, which you didn't state for that computer.
>
> **What I expected it to handle:**
> - The scene itself, at about 155,000 triangles with simple shaders, no shadow maps, and one full-screen pass, should be light work even for this GPU.
> - The heaviest demand is the 3840×2160 buffer with 4× MSAA, which needs roughly 265 MB of shared memory for color and depth. I expect that to fit, but it is unconfirmed, so the plan can fall back to supersampling without MSAA.
> - I did not assume it could play the scene at 24 fps. Frames are rendered one at a time, so a slower GPU only makes the render longer.
>
> I have no measured speed for that machine, so I can't give a render time yet. The timing test on the heaviest frames, around 13 s, will provide one. If the computer runs macOS or Linux, only the Chrome graphics backend setting needs to change, and the look and the scene stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Line by Line"**: A fictional river city, Port Ansel, starts as a few rooftops and one station. Each metro line that draws itself across the ground makes the city grow, with blocks rising around every station as it opens. **The lines cause the city.**
- **Look**: **Style:** a architectural model that turns into a printed transit map, with flat color, crisp edges, and no glow or haze. - **Base colors:** land `#DDE3E0`, river `#A9C6D3`, buildings `#F6F8F7` with two darker side tones, ink `#16202B`. The land fades to near-white for the final map. - **Lines, in order:** 1 red `#D7263D`, 2 blue `#1B5FAA`, 3 green `#1E8F5A`, 4 yellow `#F2B01E`, 5 violet [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Network data:** about 45 stations, each with a hand-placed *geographic* position and *diagram* position, plus an opening time. One data file drives lines, buildings, labels, and camera. - **Lines:** flat ribbons rebuilt each frame from an interpolated center path, so thickness stays constant during the morph. Both versions of a path use matching sample counts between stations. A shader [...]
- **Rendering on the Intel UHD machine**: This is an offline, frame-by-frame render, so the GPU does not need to reach 24 fps. A slower GPU lengthens the render without lowering its quality. The practical limits are shared memory and Windows resetting the driver if one GPU task runs too long.
- **Checks before the full render**: 1. Render stills at 1, 4, 8, 12, 15, and 19 s. Check composition, label overlaps, and text size at full screen. 2. Render 13.5–16.2 s as a test clip. Look for kinks, crossing ribbons, or stations drifting off their lines. 3. Time a handful of the heaviest frames (around 13 s) on the Intel machine and use that to project the full render time. 4. After encoding, confirm 480 frames, 20.0 s, [...]
- **Production order**: Network data and both layouts → lines and morph → buildings and shadows → camera → text → trains and finishing → checks → final render. The morph comes early because the ending depends on it and it is the hardest part to get right.

### Lines that mention the render machine or graphics hardware
- Rendering on the Intel UHD machine
- This is an offline, frame-by-frame render, so the GPU does not need to reach 24 fps. A slower GPU lengthens the render without lowering its quality. The practical limits are shared memory and Windows resetting the driver if one GPU task runs too long.
- **GPU load:** simple unlit-style shaders, few draw calls, and no post-processing chain, so each GPU task stays short.
- Time a handful of the heaviest frames (around 13 s) on the Intel machine and use that to project the full render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.250 |
| Triangles | 155,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 0 | 0.000 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 1 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.250** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 45.4 s | 45.1 s | 27.7 s | 2 | 827 | 0 | 4,811 | 2,708 | $0.1028 |
| 2 | 8.3 s | 8.0 s | 5.9 s | 4 | 5,084 | 827 | 607 | 252 | $0.0530 |
| 3 | 6.3 s | 5.9 s | 6.2 s | 4 | 636 | 5,911 | 464 | 0 | $0.0156 |
| **Total** | 60.0 s | 59.1 s |  | 10 | 6,547 | 6,738 | 5,882 | 2,960 | $0.1714 |
