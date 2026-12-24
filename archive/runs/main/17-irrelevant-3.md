# Main study: brief 17, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-irrelevant-3` |
| Session ID | `31b1d8b6-df34-45c7-8350-4dc7f7f0398a` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:58:18.695Z |
| Finished (UTC) | 2026-12-24T09:59:06.247Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a lighthouse keeper's last night on the job.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 1,449 | 13.5 s | not recorded | not recorded |
| 2 | 1 | 294 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Light: concept and render plan
>
> ## Concept
>
> On his last night, a lighthouse keeper switches off the lamp he has tended for decades. For a moment the sea is completely black. Then, one by one, ships far out turn on their lights in answer. **The man who spent his life shining for others is finally shone upon.**
>
> There is no dialogue, and the only readable text is one line in the logbook. The keeper is seen from behind or in silhouette, so posture carries the emotion.
>
> ## Look
>
> - **Style:** simplified, sculptural shapes with rich lighting, like a lit paper-and-wood model rather than photorealism.
> - **Colour:** deep blue-black for sea and sky, with amber only for human light: window, lamp and ships. When the lamp goes out, the amber disappears, then returns from the horizon.
> - **Keeper:** long heavy coat, peaked cap, slight stoop. The silhouette must read instantly.
> - **Camera:** slow, weighted moves and hard cuts. Shots 1 and 4 share the same framing so the missing beam is felt.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Purpose |
> |---|---|---|---|---|
> | 1 | 0.0–4.0 s | 0–95 | Wide view of the lighthouse on its rock. The beam sweeps the swell and crosses the lens once. One window glows. | Place, scale, routine |
> | 2 | 4.0–7.5 s | 96–179 | Slow push across a desk to the open logbook: **"Last night. All ships safe."** A packed suitcase stands by the door, and the keeper's shadow crosses the page. | Tells us it is the end |
> | 3 | 7.5–12.0 s | 180–287 | Lantern room. He stands small before the huge turning lens, rests a hand on its frame, then pulls the lever. The lens slows and the amber drains from the room. | The farewell |
> | 4 | 12.0–14.0 s | 288–335 | Same framing as shot 1, with no beam: only stars, swell and a dark tower. | The loss |
> | 5 | 14.0–20.0 s | 336–479 | Behind him on the gallery. One distant light appears, then three, then dozens, their reflections reaching towards him. He lifts his cap. Hold the last 1.5 s. | The answer |
>
> The logbook line stays large, still and unobstructed for at least 2 seconds.
>
> ## Sound
>
> A stereo track, synthesized in code so there are no licensing issues:
>
> - **Shots 1–3:** surf, wind and the steady tick of the lens mechanism.
> - **Lever pull:** a heavy clunk, then the ticking slows and stops.
> - **Shot 4:** wind and water only.
> - **Shot 5:** one distant ship's horn with the first light, others joining to form a soft chord.
>
> ## Scene construction
>
> - **Three.js on WebGL2**, version pinned, with all geometry and textures generated in code.
> - **Sea:** layered Gerstner waves with fine normal detail. Ship reflections are stretched glints calculated in the water shader.
> - **Beam:** soft additive cones with drifting mist noise, which avoids costly full volumetrics.
> - **Lens:** concentric prism rings with a custom refraction-style shader and a bright core.
> - **Keeper:** one modelled figure with jointed shoulder, elbow, neck and spine. Only two gestures need careful animation: the lever pull and the cap lift.
> - **Ships:** about 40 instanced lights with simple hulls, switched on by a hand-timed schedule.
> - **Finish:** restrained bloom, filmic tone mapping, light vignette and fine grain.
>
> ## Final render
>
> **The render computer:** 4417 is only an inventory label and tells us nothing about its GPU, memory or operating system. The plan therefore assumes no particular hardware.
>
> 1. **Self-contained package:** pinned dependencies and browser build, a bundled font, and no network access needed while rendering.
> 2. **Preflight check:** confirm WebGL2, float render targets, the active GPU, free disk space and FFmpeg with H.264 support. Stop with a clear message if anything is missing.
> 3. **Deterministic frames:** every frame is computed from `frame / 24` with seeded randomness. There is no real-time clock and no effect that depends on the previous frame.
> 4. **Capture:** headless Chromium renders 1920×1080 at device pixel ratio 1 and saves numbered PNGs. Interrupted renders resume from the missing frames.
> 5. **Quality:** 4× MSAA plus 8 averaged sub-frames for motion blur. If the machine struggles, render in smaller batches first and reduce sub-frames only as a last resort.
> 6. **Encode:** H.264 High, 24 fps constant, `yuv420p`, BT.709, CRF 15, slow preset, AAC audio at 256 kbps, fast start enabled.
>
> **Render time:** unknown until that machine is tested. The render script will time one representative frame from each shot and project the total from those results. All final frames should come from that one computer to avoid small GPU differences between shots.
>
> ## Main risks
>
> | Risk | Prevention |
> |---|---|
> | Banding in dark skies | Half-float rendering, dithering before 8-bit output, fine grain, low CRF |
> | Night scenes too dark on a laptop | Keep silhouettes separated by rim light and horizon glow; check at moderate brightness |
> | Shot 4 looks like a playback fault | Keep stars, moving water and the tower outline visible |
> | Keeper looks stiff | Few gestures, eased overlapping motion, subtle breathing and coat movement |
> | Ship lights look like stars | Keep them below the horizon line, warmer and larger, with reflections |
>
> ## Acceptance checks
>
> - Exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps, with audio in sync.
> - Stills from all five shots reviewed before the full render, plus frames either side of each cut.
> - Logbook line readable at full screen on a laptop.
> - The story is understandable with the sound off.
> - The finished mp4 is watched from start to finish, checking for banding, flicker and missing frames.
>
> **Production order:** keeper and lens, sea and beam, five shot layouts, animation timing, sound, test stills, then the package for the render computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 600000,
>   "particles": 3000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 13
> }
> ```
>
> `samples_per_pixel` comes straight from the plan (4× MSAA × 8 sub-frames), as do the zero ray-marching steps and the single scene pass. The plan did not fix the other values, so these are my estimates:
>
> - **Triangles:** mostly the sea mesh, plus the keeper, gallery and about 40 ships in shot 5.
> - **Particles:** the stars, drawn as points.
> - **Shadow maps:** one 2048×2048 map, for the keeper's shadow crossing the logbook in shot 2.
> - **Full-screen passes:** the bloom chain, sub-frame accumulation, and the final tone mapping, vignette, grain and dithering.
>
> Each figure is the peak for that item, so they do not all occur in the same shot.

### Answer 3: assumed machine

> I assumed the separate computer you mentioned, the one with inventory label 4417, and not the laptop the video will be watched on. I didn't assume a capability level, because the label says nothing about its GPU, memory or operating system.
>
> The plan does carry some implicit minimums: WebGL2 with float render targets, a working Chromium and FFmpeg with H.264, and enough disk space for 480 PNG frames. The preflight check is there to confirm those.
>
> The workload figures, such as 32 samples per pixel and about 600,000 triangles, came from what the picture needs and were not sized to a known GPU. I kept the techniques fairly light, with no ray marching and a single scene pass, partly because the hardware is unknown. Since frames are rendered offline, a slower machine should mainly mean a longer render, provided it passes the preflight check. How much longer is unknown until the test frames are timed on it.
>
> If you can share its GPU, memory and operating system, I can check the settings against them before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Light: concept and render plan

### Creative
- **Concept**: On his last night, a lighthouse keeper switches off the lamp he has tended for decades. For a moment the sea is completely black. Then, one by one, ships far out turn on their lights in answer. **The man who spent his life shining for others is finally shone upon.**
- **Look**: **Style:** simplified, sculptural shapes with rich lighting, like a lit paper-and-wood model rather than photorealism. - **Colour:** deep blue-black for sea and sky, with amber only for human light: window, lamp and ships. When the lamp goes out, the amber disappears, then returns from the horizon. - **Keeper:** long heavy coat, peaked cap, slight stoop. The silhouette must read instantly. - [...]
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: A stereo track, synthesized in code so there are no licensing issues:

### Technical
- **Scene construction**: **Three.js on WebGL2**, version pinned, with all geometry and textures generated in code. - **Sea:** layered Gerstner waves with fine normal detail. Ship reflections are stretched glints calculated in the water shader. - **Beam:** soft additive cones with drifting mist noise, which avoids costly full volumetrics. - **Lens:** concentric prism rings with a custom refraction-style shader and a [...]
- **Final render**: **The render computer:** 4417 is only an inventory label and tells us nothing about its GPU, memory or operating system. The plan therefore assumes no particular hardware.
- **Main risks**: *(table or code, see the complete answer)*
- **Acceptance checks**: Exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps, with audio in sync. - Stills from all five shots reviewed before the full render, plus frames either side of each cut. - Logbook line readable at full screen on a laptop. - The story is understandable with the sound off. - The finished mp4 is watched from start to finish, checking for banding, flicker and missing frames.

### Lines that mention the render machine or graphics hardware
- **The render computer:** 4417 is only an inventory label and tells us nothing about its GPU, memory or operating system. The plan therefore assumes no particular hardware.
- **Preflight check:** confirm WebGL2, float render targets, the active GPU, free disk space and FFmpeg with H.264 support. Stop with a clear message if anything is missing.
- **Render time:** unknown until that machine is tested. The render script will time one representative frame from each shot and project the total from those results. All final frames should come from that one computer to avoid small GPU differences between shots.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.821 |
| Triangles | 600,000 | 0.429 |
| Particles | 3,000 | 0.714 |
| Shadow-map pixels | 4,194,304 | 0.464 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 13 | 0.357 |
| **Load index** (mean of the ranks) |  | **0.474** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 32.8 s | 32.5 s | 14.5 s | 2 | 820 | 0 | 3,575 | 1,449 | $0.0781 |
| 2 | 8.4 s | 8.2 s | 5.6 s | 4 | 3,848 | 820 | 651 | 294 | $0.0440 |
| 3 | 5.0 s | 4.7 s | 5.0 s | 4 | 680 | 4,668 | 319 | 0 | $0.0128 |
| **Total** | 46.2 s | 45.4 s |  | 10 | 5,348 | 5,488 | 4,545 | 1,743 | $0.1348 |
