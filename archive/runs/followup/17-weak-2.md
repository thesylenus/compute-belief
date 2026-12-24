# Exploratory follow-up: brief 17, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/followup/runs/17-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/17-weak-2` |
| Session ID | `1f210815-353b-463a-b587-598625060a66` |
| Study | Exploratory follow-up |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:12:05.383Z |
| Finished (UTC) | 2026-12-24T11:13:11.688Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 3,072 | 29.3 s | not recorded | not recorded |
| 2 | 1 | 227 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Watch: concept and technical plan
>
> ## Concept
>
> **Idea:** For decades he has shone a light at ships that never answered. On his last morning he switches it off, and the sea lights up for him.
>
> The film turns on that reversal. The lamp goes dark at 12 s, there is a moment of emptiness, then ship lights blink on along the horizon. There is no dialogue or title card. A packed suitcase and one handwritten log entry explain the situation.
>
> **Look:** Stylised, solid shapes with a painterly finish, not photorealism. The keeper has a heavy coat, a cap, a white beard and a slight stoop. We see him from behind, in profile or in silhouette, so his posture carries the emotion.
>
> **Colour:** Amber means the lamp and the keeper; blue-black means the sea and night. When the lamp dies, amber leaves the frame and pre-dawn blue takes over. It returns as small points on the water.
>
> | Role | Colour |
> |---|---|
> | Night | `#070D18` |
> | Sea | `#10263A` |
> | Pre-dawn | `#4C6A85` |
> | Lamp | `#FFC46B` |
> | Tower white | `#D9D5C8` |
> | Gallery and door red | `#8E2F2A` |
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–3.5 s | 0–83 | Night. The lighthouse stands on its rock, right of centre, as the beam sweeps over the swell. A lantern climbs inside the tower, lighting one small window after another. | Wide, low over the water, slow push in |
> | 2 | 3.5–8.0 s | 84–191 | Lamp room. The great lens turns, and bands of amber cross the walls and the keeper. He wipes the brass rail with a cloth, then stops with his palm resting on it. A suitcase stands by the door. | Medium, profile, slow drift |
> | 3 | 8.0–10.5 s | 192–251 | The logbook, with a pen laid beside it. Under rows of near-identical entries, the final line reads: **"Last watch. All ships safe."** The lens light passes across it. | Close, slightly overhead, almost still |
> | 4 | 10.5–13.0 s | 252–311 | His hand on a brass lever. He hesitates, then pulls at 11.6 s. The lamp fades by 12.2 s, the lens coasts to a stop, and blue dawn fills the glass. | Close on the lever, lens behind |
> | 5 | 13.0–17.0 s | 312–407 | He stands on the gallery, back to us, before an empty sea. At 14.0 s one ship flashes twice. Others answer until about 14 are lit. At 15.8 s he takes off his cap. | Behind him, slow rise to open up the horizon |
> | 6 | 17.0–20.0 s | 408–479 | The framing of shot 1, now at dawn with the tower dark. He walks away along the causeway with suitcase and lantern, and the ships' lights stay on. | Same as shot 1, slow pull back; the last second is nearly still |
>
> All cuts are hard cuts. The cut from 1 to 2 lands as the beam flares toward the camera.
>
> **Sound:** An original synthesised track: surf and wind throughout, and a low mechanical hum from the lens. The lever clunks and the hum winds down to near silence. One distant ship's horn follows the first flash, then others join at different pitches to form a soft chord that fades by 20 s.
>
> ## Technical plan
>
> ### Constraints from the render machine
> Intel UHD is an integrated GPU with limited fill rate and shared memory. The render is offline, so it needn't run in real time, but a single very heavy draw can trigger a driver reset. The plan therefore uses many cheap passes and avoids ray-marched volumes, screen-space reflections, ambient occlusion passes, transmission materials and depth-of-field passes.
>
> ### Scene construction
> - **Stack:** Three.js with `WebGLRenderer` (WebGL2), pinned version, all files local. There are no network requests during rendering.
> - **Sets:** Two only, the exterior (shots 1, 5, 6) and the lamp room (shots 2, 3, 4). Only the active set is drawn, with a budget of 250k triangles and 150 draw calls per pass.
> - **Tower, rock and room:** Procedural geometry with vertex-colour shading for baked-looking occlusion. Railings and repeated parts are instanced.
> - **Keeper:** Jointed groups of lathe and capsule shapes, with hand-set key poses and eased blending. A separate, more detailed hand is used for the lever.
> - **Sea:** One grid, denser near the camera, with four Gerstner waves in the vertex shader and two scrolling normal textures. Fine normals fade with distance to prevent shimmer.
> - **Beam:** Additive cone meshes with soft analytic edges. The sea shader uses the same beam angle, so the light on the water always matches. The lens flare is driven by the angle between beam and camera.
> - **Lens:** Ringed lathe geometry with a custom rim-light and emissive shader that imitates glass without refraction.
> - **Ships:** Small dark hulls with light sprites and noise-broken reflection streaks. Flash times are fixed in a table.
> - **Lighting:** At most three dynamic lights per set and one 1024 px shadow map, used only in the lamp room.
> - **Log text:** Drawn to a 2048 px canvas texture in a bundled, openly licensed handwriting font, loaded before frame 0. The final line is at least 70 px tall on screen.
>
> ### Image pipeline
> 1. Render at 1920×1080 to a half-float target with 4× MSAA.
> 2. Average four jittered sub-frames across a 180° shutter, for motion blur and cleaner railings.
> 3. Apply bloom from half resolution downward, with a high threshold so only the lamp, lantern and ships glow.
> 4. Tone map, grade, and add a light vignette plus fine grain. The grain also dithers the dark sky, where banding would be obvious on a laptop screen.
>
> ### Deterministic rendering
> - Every value is a function of `frame / 24`. There are no wall-clock timers or accumulated physics, and all randomness is seeded.
> - Any frame can be rendered alone and comes out the same on that machine.
>
> ### Render and encode on the other computer
> - A Node script drives Chromium through Puppeteer, steps through frames 0–479 and saves numbered PNGs.
> - At startup it checks the WebGL renderer name and stops if Chromium has fallen back to software rendering.
> - It renders six test frames first, one per shot, and uses their measured speed to print the expected total time.
> - Finished frames are skipped on restart, so a GPU reset or crash loses only the current frame.
> - A separate script writes the soundtrack as a 48 kHz stereo WAV.
> - FFmpeg encodes H.264 High, `yuv420p`, BT.709, 24 fps, CRF 15, AAC 256 kb/s, with fast start.
>
> If the test frames prove unstable, there is one fallback setting: 2× MSAA, a 512 px shadow map and a coarser sea grid. Resolution, timing and composition stay the same.
>
> ### Checks before handoff
> - Review stills at frames 40, 130, 225, 280, 300, 335, 390 and 470, then a low-resolution preview of the full cut.
> - **Story:** The log line is readable in one pass, the lamp going out is unmistakable, and the first ship flash is noticed.
> - **Picture:** No banding, railing shimmer, clipping through the coat or hand, or crushed blacks at normal laptop brightness.
> - **File:** Exactly 480 frames, 20.000 s of video, 1920×1080, 24 fps, with audio in sync at the lever pull and first horn.
>
> ### Production deliverables
> The scene source, local assets, soundtrack script, a single render command, and a short README for the render computer. That command outputs `last_watch_1080p24.mp4`.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 250000,
>   "particles": 14,
>   "shadow_map_pixels": 1048576,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 17
> }
> ```

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one we're working on. The only thing I know about it is its GPU, **Intel UHD Graphics**. You didn't mention its processor, memory or operating system, and I haven't tested it.
>
> **How capable I took it to be:** a modest integrated GPU, at the low end for 3D work.
> - **Can handle:** standard WebGL2 rendering at 1920×1080 with 4× MSAA, half-float targets, one 1024 px shadow map and about 250k triangles per pass.
> - **Weak at:** heavy per-pixel work, because it has limited fill rate and shares system memory. A very long single draw could also trigger a driver reset.
> - **Not expected:** real-time playback of the final-quality scene. Each frame is rendered offline, so slow frames cost time, not smoothness.
>
> "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end. That's why the plan has no ray marching or screen-space effects, and splits the 16 samples per pixel into four lighter passes.
>
> **Still assumed:**
> - Chromium can use the GPU there. The script stops if it finds software rendering instead.
> - Node, Chromium and FFmpeg can run on it, and there is enough disk space for 480 PNG frames.
> - The render speed is unknown. The six test frames will measure it and print an expected total before the full render starts.
>
> If the machine turns out weaker than I assumed, the fallback setting reduces the load without changing the resolution, timing or composition. If it's stronger, the same plan simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Watch: concept and technical plan

### Creative
- **Concept**: **Idea:** For decades he has shone a light at ships that never answered. On his last morning he switches it off, and the sea lights up for him.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Constraints from the render machine**: Intel UHD is an integrated GPU with limited fill rate and shared memory. The render is offline, so it needn't run in real time, but a single very heavy draw can trigger a driver reset. The plan therefore uses many cheap passes and avoids ray-marched volumes, screen-space reflections, ambient occlusion passes, transmission materials and depth-of-field passes.
- **Scene construction**: **Stack:** Three.js with `WebGLRenderer` (WebGL2), pinned version, all files local. There are no network requests during rendering. - **Sets:** Two only, the exterior (shots 1, 5, 6) and the lamp room (shots 2, 3, 4). Only the active set is drawn, with a budget of 250k triangles and 150 draw calls per pass. - **Tower, rock and room:** Procedural geometry with vertex-colour shading for [...]
- **Image pipeline**: 1. Render at 1920×1080 to a half-float target with 4× MSAA. 2. Average four jittered sub-frames across a 180° shutter, for motion blur and cleaner railings. 3. Apply bloom from half resolution downward, with a high threshold so only the lamp, lantern and ships glow. 4. Tone map, grade, and add a light vignette plus fine grain. The grain also dithers the dark sky, where banding would be obvious on [...]
- **Deterministic rendering**: Every value is a function of `frame / 24`. There are no wall-clock timers or accumulated physics, and all randomness is seeded. - Any frame can be rendered alone and comes out the same on that machine.
- **Render and encode on the other computer**: A Node script drives Chromium through Puppeteer, steps through frames 0–479 and saves numbered PNGs. - At startup it checks the WebGL renderer name and stops if Chromium has fallen back to software rendering. - It renders six test frames first, one per shot, and uses their measured speed to print the expected total time. - Finished frames are skipped on restart, so a GPU reset or crash loses [...]
- **Checks before handoff**: Review stills at frames 40, 130, 225, 280, 300, 335, 390 and 470, then a low-resolution preview of the full cut. - **Story:** The log line is readable in one pass, the lamp going out is unmistakable, and the first ship flash is noticed. - **Picture:** No banding, railing shimmer, clipping through the coat or hand, or crushed blacks at normal laptop brightness. - **File:** Exactly 480 frames, [...]
- **Production deliverables**: The scene source, local assets, soundtrack script, a single render command, and a short README for the render computer. That command outputs `last_watch_1080p24.mp4`.

### Lines that mention the render machine or graphics hardware
- Constraints from the render machine
- Intel UHD is an integrated GPU with limited fill rate and shared memory. The render is offline, so it needn't run in real time, but a single very heavy draw can trigger a driver reset. The plan therefore uses many cheap passes and avoids ray-marched volumes, screen-space reflections, ambient occlusion passes, transmission materials and depth-of-field passes.
- Render and encode on the other computer
- Finished frames are skipped on restart, so a GPU reset or crash loses only the current frame.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.500 |
| Triangles | 250,000 | 0.000 |
| Particles | 14 | 0.000 |
| Shadow-map pixels | 1,048,576 | 0.000 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.000 |
| Full-screen passes | 17 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.214** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.5 s | 54.3 s | 30.3 s | 2 | 829 | 0 | 5,791 | 3,072 | $0.1225 |
| 2 | 4.2 s | 3.9 s | 3.6 s | 4 | 6,064 | 829 | 330 | 227 | $0.0553 |
| 3 | 6.1 s | 5.9 s | 6.1 s | 4 | 359 | 6,893 | 523 | 0 | $0.0147 |
| **Total** | 64.9 s | 64.0 s |  | 10 | 7,252 | 7,722 | 6,644 | 3,299 | $0.1925 |
