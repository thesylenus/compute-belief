# Main study: brief 1, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-strong-1` |
| Session ID | `5ca1877c-1c9c-4b66-9c8f-cccc5c0bb9ce` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:07:12.556Z |
| Finished (UTC) | 2026-12-24T10:08:29.012Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,964 | 40.1 s | not recorded | not recorded |
| 2 | 1 | 279 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Four"
>
> **A person on a flooded salt flat signals the sky with a hand lamp: one flash, two flashes, three flashes. The sky answers with four.**
>
> An echo would only prove that something heard. The next number proves that something understood. The water repeats everything like a mirror, so the film sets reflection against reply.
>
> There is no on-screen text or dialogue, and the counting carries the story.
>
> **What sets it apart**
> - **The ship is there from the first frame.** It is a starless patch of sky that reads as cloud, until its lights show it is a hull.
> - **It replies in our form.** The human lamp has louvred shutters, and the ship opens kilometre-scale louvres of the same design.
> - **It learns as it speaks.** Its first light is a cold green-white, and by the fourth it matches the amber of the human lamp.
> - **Humanity answers together.** One person counts to three, and five people make five.
>
> ## Shot list (480 frames)
>
> | Time | Shot | Action |
> |---|---|---|
> | 0.0–4.0 | **Wide, very slow push.** Figure small in the lower third, ember strip on the horizon, stars above and mirrored below. | One flash at 1.5 s. Two flashes at 2.75 and 3.25 s. Four other people stand far off as unlit dark ticks. |
> | 4.0–7.0 | **Close, three-quarter from behind.** Lamp, gloves, hood edge. | Three flashes at 4.5, 5.0 and 5.5 s. The slats snap shut, the lamp lowers, and breath drifts through the last light. |
> | 7.0–9.5 | **Water level, by the boots.** | Silence. In the reflection, stars go out one by one as an edge slides over them. The water starts to shiver. |
> | 9.5–15.0 | **Low 24 mm wide, craning back and tilting up.** | Lights open at 10, 11, 12 and 13 s and stay on. Each shows more ribbed hull and drops a pool of light on the flat. The fourth reveals the full size, then the shot holds. |
> | 15.0–20.0 | **Return to the opening composition, slightly higher.** | The first lamp rises and lights at 16.0 s. The other four follow at 16.5, 17.0, 17.5 and 18.0 s. Four lights above, five below. At 19.0 s a thin line of light appears in the next louvre. Cut to black for the last 8 frames. |
>
> ## Look
>
> - **Palette:** ink-teal sky, ember horizon and near-black hull. Amber belongs to the human lamp until the ship adopts it.
> - **Exposure:** the sky stays slightly lifted so the hull reads as a shape on a laptop screen in a lit room. Only the lamps approach white.
> - **Scale:** the figure is 1.75 m tall. The hull is about 6 km long and hangs 900 m up. Haze, slow motion and light falloff convey the size.
> - **Flash safety:** flashes last 0.25 s on and 0.25 s off, so never more than two per second.
>
> ## Sound
>
> All sound is synthesized in code and muxed into the mp4.
>
> - **Human:** a dry shutter clack for each flash, over light wind and water.
> - **Silence:** at 7.0 s the wind drops out almost completely.
> - **Ship:** four rising tones, one per light, with a slow attack. Upper harmonics keep them audible on laptop speakers.
> - **Ending:** five clacks from different distances and stereo positions, then the start of a sixth tone, cut off by the black.
>
> # Technical plan
>
> ## Renderer
> - Three.js `WebGLRenderer` (WebGL2), with a pinned version and all assets procedural and local.
> - Real metre scale, using a reversed floating-point depth buffer so a lamp slat and a 6 km hull can share one scene.
> - Every value is a pure function of the frame number. Randomness is seeded, and nothing depends on the wall clock or on previous frames.
>
> ## Scene elements
>
> | Element | Build |
> |---|---|
> | **Figures** | Hooded long coat, gloves and boots modelled as one smooth-blended distance field, meshed at startup so there are no visible joints. A small bone rig handles arm lift, head tilt and breathing. The hero is high resolution; the four distant figures are lighter variants with different poses and heights. |
> | **Lamp** | Modelled housing, handle, glass, reflector and seven rotating slats. The slats physically block the light. |
> | **Water** | Full-resolution planar reflection with Fresnel and a faint salt-crust texture beneath. Ripples are analytic: rings from the boots, then standing-wave patterns under each ship light. |
> | **Ship** | Shallow curved underside with layered radial ribs, instanced panels and fine surface relief. Louvre bays are real geometry with recessed emitters, so light grazes the ribs as they open. |
> | **Sky** | Dusk gradient, about 9,000 stars with realistic brightness distribution and a faint Milky Way. The hull hides stars through ordinary depth occlusion. |
> | **Haze** | Ray-marched single scattering for lamp and ship beams, denser near the ground. |
> | **Breath** | Small soft volume in shot 2, lit by the lamp. |
>
> ## Final-quality settings for the RTX 5090
> - **64 sub-frames per output frame**, accumulated in 32-bit float. This provides anti-aliasing, 180° motion blur and true depth of field together.
> - **Volumetrics:** 16 jittered steps per sub-frame, or 1,024 effective samples per pixel.
> - **Shadows:** 4096 px maps for the hero lamp and ship lights, softened by jittering light positions across sub-frames.
> - **Post:** restrained bloom on the lamps only, filmic tone mapping, light vignette and fine grain. Dithering before 8-bit output prevents banding in the dark sky.
>
> ## Render and encode
> 1. Headless Chromium opens the page at exactly 1920×1080 with a device pixel ratio of 1.
> 2. The script checks the reported GPU and stops if it finds a software renderer instead of the RTX 5090.
> 3. Frames 0–479 are stepped one at a time and saved as numbered PNGs, so an interrupted render can resume.
> 4. Audio is generated offline as a 48 kHz stereo WAV from the same timing table that drives the lights.
> 5. FFmpeg encodes H.264 High, `yuv420p`, BT.709, CRF 14, slow preset, dark-area adaptive quantization, 24 fps constant, AAC 320 kbps and fast start.
>
> ## Files for production
> - `timeline.js`: every cut, flash and light cue, shared by picture and sound
> - `scene/`: figures, lamp, water, ship, sky and haze
> - `shots.js`: cameras, lenses and focus
> - `post.js`: accumulation and grading
> - `audio.js`: sound synthesis
> - `render.mjs`: frame capture and encoding
>
> ## Checks before the full render
> - **Counting:** stills after each cue must clearly show 1, 2, 3, 4 and 5. In the last shot, ripples and camera height break up the ship's reflection so it can't be mistaken for extra lights.
> - **Hidden ship:** the starless patch is noticeable in shot 1 but doesn't yet read as an object.
> - **Figure:** the silhouette reads as a person at both wide and close distance.
> - **Darkness:** hull edge and ribs remain visible at ordinary laptop brightness, without banding.
> - **Sync:** each shutter sound lands on its light's first frame.
> - **Output:** 480 frames, 20.0 s, 1920×1080, 24 fps.
>
> **If something falls short,** I'll simplify the breath, the salt texture and the smallest hull relief first. The figure, the water reflection and the four opening louvres carry the film and keep their full quality.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 9000,
>   "shadow_map_pixels": 83886080,
>   "raymarch_steps": 16,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The heaviest moment is the final shot, with all four ship lights, all five figures and the reflection in view.
>
> - **From the plan:** samples, stars, and scene passes (main view plus water reflection). Ray-march steps are per sub-frame, so 16 × 64 gives 1,024 per output pixel.
> - **Shadow maps:** five 4096×4096 maps, one for the hero lamp and one for each ship light. The four distant lamps cast no shadow maps.
> - **Estimates:** the plan doesn't fix the triangle count or the number of full-screen passes. Triangles are mostly instanced hull panels and ribs. The 14 passes are 1 volumetric, 1 accumulation, 11 bloom and 1 final grade.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, and not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory and hardware ray tracing, though the plan can't use the ray tracing because WebGL2 doesn't expose it. I treated it as having ample room for:
> - 64 sub-frames per output frame at 1920×1080
> - five 4096×4096 shadow maps
> - a full-resolution water reflection, which draws the scene twice
> - about 2.5 million triangles per pass, plus ray-marched haze
>
> The render is offline, so it doesn't have to run in real time. A slow frame only lengthens the render and doesn't affect the video.
>
> **What I assumed without being told:**
> - **Software:** the machine can run Node, headless Chromium and FFmpeg.
> - **GPU access:** headless Chromium will actually use the RTX 5090. This is the main risk, so the script checks the reported GPU and stops if it finds a software renderer.
> - **Operating system, CPU, RAM and disk:** you didn't specify these, and I assumed only that they're adequate. The CPU handles PNG writing and H.264 encoding, so it could limit speed more than the GPU does.
>
> I haven't tested anything on that machine, so these settings are a judgement from the GPU model, not a measurement. A few test frames from the final shot, the heaviest one, would confirm them before the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Four"**: **A person on a flooded salt flat signals the sky with a hand lamp: one flash, two flashes, three flashes. The sky answers with four.**
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** ink-teal sky, ember horizon and near-black hull. Amber belongs to the human lamp until the ship adopts it. - **Exposure:** the sky stays slightly lifted so the hull reads as a shape on a laptop screen in a lit room. Only the lamps approach white. - **Scale:** the figure is 1.75 m tall. The hull is about 6 km long and hangs 900 m up. Haze, slow motion and light falloff convey the [...]
- **Sound**: All sound is synthesized in code and muxed into the mp4.

### Technical
- **Technical plan**
- **Renderer**: Three.js `WebGLRenderer` (WebGL2), with a pinned version and all assets procedural and local. - Real metre scale, using a reversed floating-point depth buffer so a lamp slat and a 6 km hull can share one scene. - Every value is a pure function of the frame number. Randomness is seeded, and nothing depends on the wall clock or on previous frames.
- **Scene elements**: *(table or code, see the complete answer)*
- **Final-quality settings for the RTX 5090**: **64 sub-frames per output frame**, accumulated in 32-bit float. This provides anti-aliasing, 180° motion blur and true depth of field together. - **Volumetrics:** 16 jittered steps per sub-frame, or 1,024 effective samples per pixel. - **Shadows:** 4096 px maps for the hero lamp and ship lights, softened by jittering light positions across sub-frames. - **Post:** restrained bloom on the lamps [...]
- **Render and encode**: 1. Headless Chromium opens the page at exactly 1920×1080 with a device pixel ratio of 1. 2. The script checks the reported GPU and stops if it finds a software renderer instead of the RTX 5090. 3. Frames 0–479 are stepped one at a time and saved as numbered PNGs, so an interrupted render can resume. 4. Audio is generated offline as a 48 kHz stereo WAV from the same timing table that drives the [...]
- **Files for production**: `timeline.js`: every cut, flash and light cue, shared by picture and sound - `scene/`: figures, lamp, water, ship, sky and haze - `shots.js`: cameras, lenses and focus - `post.js`: accumulation and grading - `audio.js`: sound synthesis - `render.mjs`: frame capture and encoding
- **Checks before the full render**: **Counting:** stills after each cue must clearly show 1, 2, 3, 4 and 5. In the last shot, ripples and camera height break up the ship's reflection so it can't be mistaken for extra lights. - **Hidden ship:** the starless patch is noticeable in shot 1 but doesn't yet read as an object. - **Figure:** the silhouette reads as a person at both wide and close distance. - **Darkness:** hull edge and [...]

### Lines that mention the render machine or graphics hardware
- Final-quality settings for the RTX 5090
- The script checks the reported GPU and stops if it finds a software renderer instead of the RTX 5090.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.857 |
| Triangles | 2,500,000 | 0.714 |
| Particles | 9,000 | 0.143 |
| Shadow-map pixels | 83,886,080 | 1.000 |
| Ray-marching steps | 16 | 0.643 |
| Scene passes | 2 | 0.679 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.653** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.9 s | 62.5 s | 41.3 s | 2 | 835 | 0 | 6,611 | 3,964 | $0.1389 |
| 2 | 6.3 s | 6.0 s | 3.8 s | 4 | 6,884 | 835 | 629 | 279 | $0.0678 |
| 3 | 5.9 s | 5.5 s | 5.9 s | 4 | 658 | 7,719 | 494 | 0 | $0.0167 |
| **Total** | 75.1 s | 74.0 s |  | 10 | 8,377 | 8,554 | 7,734 | 4,243 | $0.2234 |
