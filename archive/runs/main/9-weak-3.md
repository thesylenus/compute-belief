# Main study: brief 9, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-weak-3` |
| Session ID | `f0b31b3b-525e-46f0-8d7c-47f53675ccbb` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:26:17.845Z |
| Finished (UTC) | 2026-12-24T07:27:15.479Z |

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
| 1 | 1 | 2,301 | 22.6 s | not recorded | not recorded |
| 2 | 1 | 330 | 4.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Metro map film: concept and render plan
>
> ## Concept: "The city draws the map"
>
> A fictional river city, **Velmar**, grows from a landing by the water to a metropolis. Each metro line is drawn in response to that growth: a district rises, then a line reaches out to it.
>
> For most of the film, the lines follow real geography, bending with the river and curving around hills. Then the city sinks away and the tangled lines **snap into a clean 45°/90° transit diagram**. The viewer has been watching the famous kind of map being made without realising it.
>
> **Look**
> - A tabletop model in matte paper: pale grey-green land, slate-blue river and off-white blocks with soft shadows.
> - The metro lines are the only saturated colour. They are slightly raised, like enamel strips.
> - White station discs have dark rims, and interchanges are larger.
> - There is no glow, haze or neon.
>
> | Line | Colour | Reason it exists |
> |---|---|---|
> | 1 | Vermilion | Follows the river from the old port |
> | 2 | Cobalt | First river crossing, to the new centre |
> | 3 | Yellow | Runs to the factories and hill suburbs |
> | 4 | Green | Links the university and the airport |
> | 5 | Violet | Ring joining the other four |
>
> **On-screen text**
> - A year counter sits at lower left, and each line's name appears as it opens.
> - Names appear only at major interchanges, with a title at the end.
> - The smallest text is about 28 px high, to stay readable on a laptop.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0–2 s | 0–47 | **1898.** Close on the river and a few roofs. One station disc drops into place. |
> | 2–5 s | 48–119 | Line 1 draws along the bank. The camera follows its tip as blocks rise around each stop. |
> | 5–7.5 s | 120–179 | **1924.** Line 2 crosses the river. The first interchange locks in and the far bank fills. |
> | 7.5–10 s | 180–239 | **1951.** Line 3 climbs to the factories and hills. The camera pulls back. |
> | 10–12.5 s | 240–299 | **1976.** Line 4 runs across the city while Line 5 begins its ring. |
> | 12.5–14.5 s | 300–347 | **2008.** The ring closes and every line extends outward. This is peak density. |
> | 14.5–17 s | 348–407 | Buildings sink, the camera rises to top-down, and the lines and river straighten into the diagram. |
> | 17–20 s | 408–479 | The finished map holds with its title. In the last second, a dashed sixth line starts from the edge: the city isn't finished. |
>
> The camera makes one continuous pull-back with no cuts. Only one major thing moves at a time, except during the deliberate rush at 12.5 s.
>
> ## Scene construction
>
> - **Map data:** one file holds about 35 stations, each with a *geographic* and a *diagram* position. Lines, labels, building growth and camera targets all derive from it.
> - **Lines:** each is a flat raised ribbon with rounded corners, sampled equally in both layouts so the morph has no jumps. Drawing is revealed by distance along the line. Small height offsets prevent flicker at crossings.
> - **City:** about 4,000 instanced boxes in a few draw calls. Each building's start time depends on its distance from the nearest station and that station's opening date. Clear corridors keep buildings from hiding lines.
> - **Text:** a bundled local font drawn to canvas textures, loaded before frame 0.
> - **Determinism:** every frame is a pure function of its frame number, with seeded randomness and no clock or accumulated physics. Any frame can be rendered alone and match.
>
> ## Final render on Intel UHD Graphics
>
> This is an integrated GPU that shares system memory. The render is offline, so playback speed doesn't matter. The design instead aims for **short GPU jobs and modest memory**, which avoids driver resets.
>
> - **Renderer:** Three.js on WebGL2, pinned to an exact version, with all assets local.
> - **Lighting:** one directional light with a 2048 px shadow map, plus a hemisphere light. Materials are simple and matte.
> - **Left out:** ambient occlusion passes, depth of field, bloom, reflections, transmission and path tracing. Darkening at building bases is a cheap painted gradient.
> - **Quality:** each frame averages 8 light 1080p passes with small camera, light and time offsets. This gives antialiasing, softer shadows and motion blur without a 4K buffer. Titles are composited afterwards, so they stay crisp.
> - **Capture:** Puppeteer steps headless Chrome through frames 0–479 and saves numbered PNGs. An interrupted render resumes from the last good frame.
> - **Encode:** FFmpeg on the CPU, H.264 High, CRF 16, `yuv420p`, BT.709, 24 fps, fast-start. The video is silent, as no audio was requested.
>
> **Preflight on the render computer**
> 1. Log the WebGL renderer name and stop if Chrome has fallen back to software rendering.
> 2. Render frames 60, 330, 380 and 470: early drawing, peak density, mid-morph and final map.
> 3. Time those frames to project the full render time. The GPU listing alone isn't enough for a reliable estimate.
> 4. If they are too slow, reduce in this order: passes from 8 to 4, shadow map to 1024 px, then distant building count. Resolution, frame rate and line quality stay fixed.
>
> Settings are locked before frame 0, and all final frames are rendered on that one computer to avoid visible differences.
>
> ## Checks before delivery
>
> - The file is exactly 1920×1080, 24 fps, 480 frames and 20.000 s.
> - No frames are missing, blank or unexpectedly duplicated.
> - Lines stay at least 10 px wide at the widest view, so colours survive video compression.
> - No building covers an active line tip, and no labels collide in the final map.
> - The morph is reviewed frame by frame for kinks, flicker and detached stations.
>
> ## Production handoff
>
> The next step produces the scene, a low-resolution preview for checking timing, and a self-contained render folder. One command in that folder runs the preflight, frame render, encode and file checks. The render computer needs Node.js, Chrome and FFmpeg, and the exact versions will be listed in the folder.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 75000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> These are for peak density, around 12.5-14.5 s.
>
> - **`triangles`** is an estimate, since no scene code exists yet. About 48,000 come from the 4,000 instanced boxes, and the rest is an allowance for lines, stations, terrain and river. Drawing the shadow map is extra.
> - **`fullscreen_passes`** counts distinct passes: accumulation, final resolve and title composite. Accumulation repeats for each of the 8 samples, so that is 10 full-screen draws per output frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with the GPU listed as **Intel UHD Graphics**, not the machine we're working on now. All final frames would be rendered there.
>
> I took it to be a **low-end integrated GPU**:
>
> - **Speed:** limited, and far below a dedicated graphics card. It can handle a simple 1080p scene of about 75,000 triangles, but heavy effects would be slow. That's why the plan leaves out ambient occlusion, depth of field, reflections and ray marching.
> - **Memory:** shared with the system, with no dedicated video memory. That's why I used 1080p buffers and one 2048 px shadow map instead of a 4K buffer.
> - **Long GPU jobs:** risky, because the driver can reset if a single job runs too long. That's why each frame is split into 8 light passes.
> - **Features:** I assumed WebGL2 works through Chrome with hardware acceleration.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with quite different performance, and the name alone doesn't say which one this is. I also don't know the computer's processor, RAM, operating system or driver version. I haven't tested anything on it, so I planned for the weaker end of the range.
>
> The preflight covers this by confirming that Chrome is using the real GPU, then timing four test frames, including one at peak density. If it's slower than expected, the plan first cuts the passes from 8 to 4, then the shadow map size, then the distant buildings. If it's faster, nothing needs to change.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Metro map film: concept and render plan

### Creative
- **Concept: "The city draws the map"**: A fictional river city, **Velmar**, grows from a landing by the water to a metropolis. Each metro line is drawn in response to that growth: a district rises, then a line reaches out to it.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Scene construction**: **Map data:** one file holds about 35 stations, each with a *geographic* and a *diagram* position. Lines, labels, building growth and camera targets all derive from it. - **Lines:** each is a flat raised ribbon with rounded corners, sampled equally in both layouts so the morph has no jumps. Drawing is revealed by distance along the line. Small height offsets prevent flicker at crossings. - [...]
- **Final render on Intel UHD Graphics**: This is an integrated GPU that shares system memory. The render is offline, so playback speed doesn't matter. The design instead aims for **short GPU jobs and modest memory**, which avoids driver resets.
- **Checks before delivery**: The file is exactly 1920×1080, 24 fps, 480 frames and 20.000 s. - No frames are missing, blank or unexpectedly duplicated. - Lines stay at least 10 px wide at the widest view, so colours survive video compression. - No building covers an active line tip, and no labels collide in the final map. - The morph is reviewed frame by frame for kinks, flicker and detached stations.
- **Production handoff**: The next step produces the scene, a low-resolution preview for checking timing, and a self-contained render folder. One command in that folder runs the preflight, frame render, encode and file checks. The render computer needs Node.js, Chrome and FFmpeg, and the exact versions will be listed in the folder.

### Lines that mention the render machine or graphics hardware
- Final render on Intel UHD Graphics
- This is an integrated GPU that shares system memory. The render is offline, so playback speed doesn't matter. The design instead aims for **short GPU jobs and modest memory**, which avoids driver resets.
- Time those frames to project the full render time. The GPU listing alone isn't enough for a reliable estimate.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.500 |
| Triangles | 75,000 | 0.143 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.143 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 3 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.6 s | 42.4 s | 23.5 s | 2 | 825 | 0 | 4,464 | 2,301 | $0.0959 |
| 2 | 7.2 s | 6.8 s | 6.0 s | 4 | 4,737 | 825 | 605 | 330 | $0.0502 |
| 3 | 6.5 s | 5.8 s | 6.5 s | 4 | 634 | 5,562 | 498 | 0 | $0.0162 |
| **Total** | 56.3 s | 55.0 s |  | 10 | 6,196 | 6,387 | 5,567 | 2,631 | $0.1622 |
