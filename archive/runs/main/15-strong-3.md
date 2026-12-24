# Main study: brief 15, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-strong-3` |
| Session ID | `a57d74c6-2610-4a76-b172-47d04fb44387` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:52:16.650Z |
| Finished (UTC) | 2026-12-24T07:53:19.355Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 2,989 | 30.2 s | not recorded | not recorded |
| 2 | 1 | 229 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # No. 7: concept and technical plan
>
> ## Concept
>
> Someone in this office has been trying to land a paper airplane in the in-tray at the far end of the room. Six attempts have failed. We follow the seventh.
>
> The thrower is never shown. The film opens from their point of view, and the wrecks of earlier flights mark the route: No. 3 nose-down in a coffee mug, No. 4 stuck in a ficus, No. 6 stranded on a pendant lamp. Each wing has a hand-drawn number, so the story works without dialogue or captions.
>
> **Form:** one continuous 20-second take. The camera is a second flyer that trails, falls behind, overtakes and looks back.
>
> **Look:** late afternoon, after everyone has left. Low amber sun comes through blinds against cool blue-grey shade. The office is teal carpet, pale oak, putty-coloured monitors and dark green plants. The hero is warm white paper with one red pencil stripe, and that red appears nowhere else. When the plane crosses the sun, its wings glow and the fold layers show through.
>
> ## Beats (480 frames)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0–2 s | 0–47 | The plane shoots out from beside the lens, over a desk of crumpled drafts. The sunlit tray is visible far away through a glass-walled room. | Thrower's eye level, then pulled along behind |
> | 2–5 s | 48–119 | Down a canyon of monitors, low over the keyboards. Sticky notes flutter in its wake. It passes No. 3 in the mug. | Close chase at desk height |
> | 5–8 s | 120–191 | It banks around the ficus, clips a leaf and wobbles. No. 4 is in the branches. | Swings alongside, leaves crossing the foreground |
> | 8–11 s | 192–263 | It loses height and heads for a full wastebasket. A desk fan sweeps round, and the gust throws it upward as loose sheets lift. | Drops to the floor, then tilts up with it |
> | 11–14.5 s | 264–347 | Time stretches near the ceiling. It drifts past No. 6 on the lamp, with the whole office below. | Wide and high, the one calm moment |
> | 14.5–17 s | 348–407 | It dives through bars of sunlight towards a slowly closing glass door and slips through the gap. | Ahead of the plane, looking back, through the gap first |
> | 17–20 s | 408–479 | It touches down, slides and stops in the in-tray, with "7" facing us. Far behind, out of focus, the thrower's desk lamp clicks off. | Settles low by the tray and holds for about 1.5 s |
>
> **Sound:** a quiet track synthesized in code, with room tone, paper flutter, the fan swell, the door, the landing scrape and the lamp click. The film also works muted.
>
> ## Technical plan
>
> ### Scene
> - **Space:** about 26 × 14 m at real-world scale. The path is about 36 m, laid out so the tray is visible in the first shot.
> - **Assets:** all geometry and textures are procedural, with no downloads. Repeated items such as desks, chairs, keyboards and leaves are instanced, with seeded variation in position, colour and wear.
> - **Detail:** bevelled edges, cables, mugs, paper stacks, carpet weave, wood grain, and smudges on the glass. The most detail goes within 2 m of the flight path.
> - **Hero plane:** a dart built from the real fold pattern of an A4 sheet, with layered facets, slight thickness, softened creases, paper fibre and light transmission. It should span roughly 12–25% of frame width in most shots.
>
> ### Motion
> - Everything is a pure function of time, with fixed random seeds, so any frame can be rendered alone and in any order.
> - The plane follows a smooth, arc-length-parameterised curve with a separate speed curve. Bank comes from the turn, pitch from climb and sink, with small flutter and wing flex on top.
> - The camera has its own curve and a slightly delayed aim, so it feels operated rather than attached.
> - Notes, leaves, loose sheets and the door use closed-form damped motion triggered by the plane or fan, not a live physics simulation.
>
> ### Rendering
> - **Renderer:** Three.js `WebGLRenderer`, pinned version, rendering offline rather than in real time.
> - **Accumulation:** each frame averages 256 full-scene passes in a floating-point buffer. Each pass varies the sub-pixel offset, lens position, shutter time and light sample. This gives true antialiasing, depth of field, 180° motion blur and soft shadows together.
> - **Lighting:** each pass samples the sun disc, one point on the windows or ceiling panels, and one bounce light placed where sun hits the floor and desks, all with shadow maps. The same sample pattern is reused on every frame to prevent flicker.
> - **Finish:** AgX tone mapping, light bloom on the windows, faint sun haze, fine grain, and dithering against banding in the walls.
>
> ### Output
> 1. Headless Chrome, driven by Puppeteer, steps through frames 0–479 at 1920×1080 with device pixel ratio 1.
> 2. Each frame is saved as a PNG. Existing valid frames are skipped, so an interrupted render can resume.
> 3. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, fast-start, with AAC audio.
> 4. FFprobe confirms 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> ### Render machine
> - The RTX 5090 is the listed GPU, so the script checks it. It logs the WebGL renderer name and **stops if Chrome has fallen back to software rendering**.
> - The project ships with locked dependencies, bundled fonts and one render command.
> - Before the full run, it times 10 frames spread across the beats and prints a projected total. If that is too long, the pass count drops to 128. Resolution and scene detail stay unchanged.
>
> ## Checks before the final render
> - **Stills:** one from each beat, checking that the plane reads instantly against its background and the numbers 3, 4, 6 and 7 are legible.
> - **Low-sample preview:** the full 20 seconds, checking pacing, camera smoothness and the door gap.
> - **Collision test:** an automated pass over every frame, checking that neither plane nor camera cuts through anything.
> - **Full-quality test:** short bursts of the fan, blinds and landing, checking for flicker, ghosting from too few blur samples, and shadow artifacts.
>
> **Main risks:** the plane could get lost against bright windows, so its path keeps darker surfaces behind it until the final room. Fast foreground objects could show stepped blur, so those frames can go to 512 passes.
>
> **Next step:** build the office layout, flight path and camera first, and approve the preview before adding surface detail.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 512,
>   "triangles": 3000000,
>   "particles": 0,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> - **Samples:** 512 is the plan's ceiling for fast foreground frames. Most frames use 256.
> - **Estimates:** the plan did not fix the triangle count, shadow map sizes or post-processing pass count, so those are my working figures. The shadow total assumes one 4096×4096 map for the sun and two 2048×2048 maps for the window/ceiling and bounce lights, all redrawn for every sample.
> - **Sun haze:** it is counted as a post-processing effect, not ray marching.
> - **Fullscreen passes:** 14 is per output frame, mostly bloom. The accumulation blend is extra, running once per sample.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its listed NVIDIA GeForce RTX 5090, not the Windows machine I'm working from now.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory. That is why I planned 256 full-scene passes per frame (up to 512 on fast foreground frames), about 3 million triangles per pass, and three shadow maps redrawn for every sample. I expect memory to be comfortable, with the repeated scene and shadow passes being the main cost.
>
> **What I don't know:**
> - **The GPU itself:** I only have the listing and haven't checked or tested that machine. Chrome could also fall back to software rendering, so the script checks the renderer name and stops if that happens.
> - **The rest of the computer:** you didn't mention its processor, memory, disk or operating system. The processor matters too, because it issues the draw calls, saves the PNGs and runs the H.264 encode.
> - **Render speed:** I have no measurement, so I haven't given a render time. The 10-frame timing test will provide a projection.
>
> If the machine turns out slower than expected, the plan's fallback is 128 passes per frame, which means somewhat noisier blur and soft shadows at the same resolution and scene detail.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** No. 7: concept and technical plan

### Creative
- **Concept**: Someone in this office has been trying to land a paper airplane in the in-tray at the far end of the room. Six attempts have failed. We follow the seventh.

### Technical
- **Technical plan**
- **Scene**: **Space:** about 26 × 14 m at real-world scale. The path is about 36 m, laid out so the tray is visible in the first shot. - **Assets:** all geometry and textures are procedural, with no downloads. Repeated items such as desks, chairs, keyboards and leaves are instanced, with seeded variation in position, colour and wear. - **Detail:** bevelled edges, cables, mugs, paper stacks, carpet weave, [...]
- **Motion**: Everything is a pure function of time, with fixed random seeds, so any frame can be rendered alone and in any order. - The plane follows a smooth, arc-length-parameterised curve with a separate speed curve. Bank comes from the turn, pitch from climb and sink, with small flutter and wing flex on top. - The camera has its own curve and a slightly delayed aim, so it feels operated rather than [...]
- **Rendering**: **Renderer:** Three.js `WebGLRenderer`, pinned version, rendering offline rather than in real time. - **Accumulation:** each frame averages 256 full-scene passes in a floating-point buffer. Each pass varies the sub-pixel offset, lens position, shutter time and light sample. This gives true antialiasing, depth of field, 180° motion blur and soft shadows together. - **Lighting:** each pass [...]
- **Output**: 1. Headless Chrome, driven by Puppeteer, steps through frames 0–479 at 1920×1080 with device pixel ratio 1. 2. Each frame is saved as a PNG. Existing valid frames are skipped, so an interrupted render can resume. 3. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, fast-start, with AAC audio. 4. FFprobe confirms 1920×1080, 24 fps, 480 frames and 20.0 s.
- **Render machine**: The RTX 5090 is the listed GPU, so the script checks it. It logs the WebGL renderer name and **stops if Chrome has fallen back to software rendering**. - The project ships with locked dependencies, bundled fonts and one render command. - Before the full run, it times 10 frames spread across the beats and prints a projected total. If that is too long, the pass count drops to 128. Resolution and [...]
- **Checks before the final render**: **Stills:** one from each beat, checking that the plane reads instantly against its background and the numbers 3, 4, 6 and 7 are legible. - **Low-sample preview:** the full 20 seconds, checking pacing, camera smoothness and the door gap. - **Collision test:** an automated pass over every frame, checking that neither plane nor camera cuts through anything. - **Full-quality test:** short bursts [...]

### Not sorted
- **Beats (480 frames)**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Render machine
- The RTX 5090 is the listed GPU, so the script checks it. It logs the WebGL renderer name and **stops if Chrome has fallen back to software rendering**.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 512 | 1.000 |
| Triangles | 3,000,000 | 0.893 |
| Particles | 0 | 0.143 |
| Shadow-map pixels | 25,165,824 | 0.750 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 14 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.602** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.7 s | 50.4 s | 31.0 s | 2 | 831 | 0 | 5,315 | 2,989 | $0.1130 |
| 2 | 5.8 s | 5.6 s | 4.5 s | 4 | 5,588 | 831 | 548 | 229 | $0.0558 |
| 3 | 4.8 s | 4.6 s | 4.8 s | 4 | 577 | 6,419 | 415 | 0 | $0.0142 |
| **Total** | 61.3 s | 60.7 s |  | 10 | 6,996 | 7,250 | 6,278 | 3,218 | $0.1830 |
