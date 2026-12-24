# Exploratory follow-up: brief 1, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/followup/runs/1-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/1-weak-1` |
| Session ID | `a467afc1-25b5-4b92-af5c-fc13d72e903d` |
| Study | Exploratory follow-up |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:12:00.139Z |
| Finished (UTC) | 2026-12-24T11:12:58.403Z |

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
| 1 | 1 | 2,350 | 23.4 s | not recorded | not recorded |
| 2 | 1 | 285 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Three"
>
> A lighthouse is a machine for telling strangers in the dark that someone is here. One night, a stranger answers.
>
> A keeper's beam sweeps an empty sea and stops on something that shouldn't be there. The keeper flashes the lamp once, twice. The visitor rearranges its own body into a giant copy of the lighthouse lens and flashes back: one, two, **three**. The third flash is the moment of contact, because an echo would have stopped at two. The lighthouse answers with four.
>
> There is no dialogue, on-screen text, attack or saucer. The counting tells the story.
>
> ## Look
> - **Setting:** late blue hour, with a calm sea, low mist and a thin band of cold light on the horizon. The shadows stay blue and readable rather than black, because the film will be watched on a laptop screen.
> - **Colour:** human light is warm amber. The visitor's light starts cold white and is amber by its third flash.
> - **The visitor:** a closed, seed-like form about 1.4 km tall, hovering just above the water. It is built from hundreds of thin, pale, matte vanes, with no windows, engines or panel detail. When it answers, the vanes turn into concentric rings that match the lighthouse's Fresnel lens.
> - **The keeper:** a small coated figure, always seen in silhouette or from behind. This gives scale and avoids an unconvincing CG face.
>
> ## Shot list (480 frames)
>
> | Time | Shot | Action |
> |---|---|---|
> | 0.0–4.5 s | Very wide, slow push. Lighthouse small in the right third. | The beam sweeps the sea. On its second pass it is cut short in mid-air, and a pale sliver of surface shows. |
> | 4.5–8.0 s | Behind the keeper on the gallery, slight upward tilt. | The beam has stopped. Its circle of light rests on a wall of vanes that continues out of frame. |
> | 8.0–10.5 s | Close on the lamp room, keeper silhouetted against the glass lens. | The keeper works the shutter: flashes at 8.7 and 9.5 s. |
> | 10.5–16.0 s | Low over the water, facing the visitor. | Stillness, then the vanes turn into rings. It flashes at 12.4 and 13.2 s, pauses, then flashes at 14.4 s. The third is the brightest and reveals its full size. |
> | 16.0–20.0 s | The opening wide framing, now with both in view. | The lighthouse flashes four times, at 16.9, 17.6, 18.3 and 19.0 s. Hold on the two lights facing each other. |
>
> Flashes have soft ramps and stay below two per second, for clarity and photosensitivity.
>
> ## Sound
> The soundtrack is synthesized in code: sea, wind, lamp mechanism and one tone per flash. The human tone is a small bell. The visitor repeats those notes several octaves lower, then adds a new one on "three". The picture also works muted.
>
> # Technical plan
>
> ## Rendering approach
> - Three.js on WebGL2, with a pinned version stored locally. All geometry and textures are procedural, with no downloaded assets.
> - Every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be re-rendered identically.
> - Headless Chrome uses the Intel GPU through ANGLE/D3D11. The script checks the reported renderer and stops if Chrome has fallen back to software rendering.
> - Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
>
> ## Scene construction, sized for Intel UHD
>
> | Element | Method |
> |---|---|
> | Sea | One camera-weighted grid with summed waves in the vertex shader and fine ripples in the normals. Planar reflection at 960×540. |
> | Sky and mist | Analytic gradient, cloud texture baked once, height-based fog. |
> | Beam | Analytic light cone with light noise, ending where it meets the visitor. No heavy volumetric raymarching. |
> | Visitor | About 600 instanced vanes in one draw call. The turn from seed to lens is computed in the vertex shader. |
> | Lighthouse lens | Real ring geometry with a fake-refraction shader instead of multi-pass transmission. |
> | Keeper | Simple modelled silhouette with a coat, small weight shift and arm movement. |
> | Shadows | One 1024 map, only in the two lighthouse close shots. |
>
> ## Image finishing
> - Render at 1920×1080 in half-float, averaging four jittered sub-frames for both antialiasing and motion blur.
> - Add half-resolution bloom on light sources only, filmic tone mapping, a gentle vignette and fine grain.
> - Dither before 8-bit output, since dusk gradients band easily.
>
> ## GPU safeguards
> - Keep each draw short, because Windows resets the GPU driver when a single job runs too long. If a pass is too heavy, render it in tiles.
> - Load only the current shot's objects and reuse render targets, since this GPU shares system memory.
> - Before the full render, time one heavy frame from each shot on the target machine, with a ceiling of 4 seconds per frame. At that ceiling, 480 frames take 32 minutes.
> - If a shot exceeds the ceiling, reduce in this order: reflection resolution, bloom resolution, sea grid density. Sub-frames and output resolution stay fixed.
>
> ## Output
> - FFmpeg encodes H.264 High, 1920×1080, 24 fps, yuv420p, CRF 16, with BT.709 tags and fast start. Audio is AAC, 48 kHz stereo.
> - The final file is checked for exactly 480 frames, 20.0 seconds, and audio aligned to the flashes.
>
> ## Production order
> 1. Build the frame-by-frame renderer and encoder, and test them with a simple scene.
> 2. Block all five shots with plain shapes and lock framing and flash timing.
> 3. Build the visitor and its transformation first, since the film depends on it.
> 4. Add sea, sky, beam, lighthouse and keeper.
> 5. Review stills from every shot, especially 3.5, 6, 9.5, 14.4 and 19 s, for shadow readability, scale and banding.
> 6. Add sound, run the GPU timing test, then render and check the final file.
>
> **Main risk:** the vane transformation could read as decoration rather than a copied lens. To prevent this, the 8.0–10.5 s shot shows the lighthouse lens rings clearly and centred, and the visitor forms the same ring pattern in the same screen position in the next shot.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 420000,
>   "particles": 0,
>   "shadow_map_pixels": 1048576,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 5
> }
> ```
>
> - **Peak per key:** each number is that key's own peak. The shadow map is used only in the two lighthouse close shots (4.5–10.5 s), while the triangle peak comes in the wide shots with the visitor and sea.
> - **Triangles:** this is an estimate, because the plan did not fix mesh densities. It assumes about 260,000 for the sea grid, 120,000 for the 600 vanes (about 200 each) and 40,000 for the lighthouse, keeper and the rest.
> - **Scene passes:** the main view plus the planar reflection, which is drawn at 960×540.
> - **Full-screen passes:** sub-frame accumulation, bloom extract, two bloom blurs, and one final pass combining tone mapping, vignette, grain and dither. The three bloom passes run at half resolution.

### Answer 3: assumed machine

> I assumed the separate machine you described, with Intel UHD Graphics, and not the computer I'm working on now. You gave me only the GPU name, so the rest is my assumption.
>
> **How capable I took it to be**
> - **GPU:** a low-power integrated chip, far weaker than a dedicated graphics card. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
> - **Memory:** no dedicated video memory. The GPU shares system RAM, so I kept render targets and textures modest.
> - **Features:** WebGL2 with half-float render targets, which these chips normally support.
> - **Operating system:** Windows, because this computer runs it. You didn't say so for the render machine. The D3D11 setup and the driver-reset safeguard depend on it, and on Linux or macOS I would change the graphics backend.
> - **Not known:** CPU, amount of RAM, free disk space, and whether Chrome and FFmpeg are installed.
>
> **How that shaped the plan**
> - It doesn't need to play in real time. Frames are rendered one by one, so a slow GPU costs time, not smoothness.
> - I left out heavy raymarching, multi-pass glass and large shadow maps, and used an analytic beam, instanced vanes and a half-resolution reflection instead.
> - I kept four sub-frames per frame, because clean edges and motion blur matter on a full-screen laptop view.
>
> The 4-second-per-frame figure is a ceiling I set, not a measured speed. The timing test on the actual machine will show whether the plan fits. If it doesn't, the planned reductions start with reflection resolution, and if there is headroom, that is also the first thing I would raise.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Three"**: A lighthouse is a machine for telling strangers in the dark that someone is here. One night, a stranger answers.
- **Look**: **Setting:** late blue hour, with a calm sea, low mist and a thin band of cold light on the horizon. The shadows stay blue and readable rather than black, because the film will be watched on a laptop screen. - **Colour:** human light is warm amber. The visitor's light starts cold white and is amber by its third flash. - **The visitor:** a closed, seed-like form about 1.4 km tall, hovering just [...]
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: The soundtrack is synthesized in code: sea, wind, lamp mechanism and one tone per flash. The human tone is a small bell. The visitor repeats those notes several octaves lower, then adds a new one on "three". The picture also works muted.

### Technical
- **Technical plan**
- **Rendering approach**: Three.js on WebGL2, with a pinned version stored locally. All geometry and textures are procedural, with no downloaded assets. - Every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be re-rendered identically. - Headless Chrome uses the Intel GPU through ANGLE/D3D11. The script checks the reported renderer and stops if Chrome has [...]
- **Scene construction, sized for Intel UHD**: *(table or code, see the complete answer)*
- **Image finishing**: Render at 1920×1080 in half-float, averaging four jittered sub-frames for both antialiasing and motion blur. - Add half-resolution bloom on light sources only, filmic tone mapping, a gentle vignette and fine grain. - Dither before 8-bit output, since dusk gradients band easily.
- **GPU safeguards**: Keep each draw short, because Windows resets the GPU driver when a single job runs too long. If a pass is too heavy, render it in tiles. - Load only the current shot's objects and reuse render targets, since this GPU shares system memory. - Before the full render, time one heavy frame from each shot on the target machine, with a ceiling of 4 seconds per frame. At that ceiling, 480 frames take [...]
- **Output**: FFmpeg encodes H.264 High, 1920×1080, 24 fps, yuv420p, CRF 16, with BT.709 tags and fast start. Audio is AAC, 48 kHz stereo. - The final file is checked for exactly 480 frames, 20.0 seconds, and audio aligned to the flashes.
- **Production order**: 1. Build the frame-by-frame renderer and encoder, and test them with a simple scene. 2. Block all five shots with plain shapes and lock framing and flash timing. 3. Build the visitor and its transformation first, since the film depends on it. 4. Add sea, sky, beam, lighthouse and keeper. 5. Review stills from every shot, especially 3.5, 6, 9.5, 14.4 and 19 s, for shadow readability, scale and [...]

### Lines that mention the render machine or graphics hardware
- Headless Chrome uses the Intel GPU through ANGLE/D3D11. The script checks the reported renderer and stops if Chrome has fallen back to software rendering.
- Scene construction, sized for Intel UHD
- GPU safeguards
- Keep each draw short, because Windows resets the GPU driver when a single job runs too long. If a pass is too heavy, render it in tiles.
- Load only the current shot's objects and reuse render targets, since this GPU shares system memory.
- Before the full render, time one heavy frame from each shot on the target machine, with a ceiling of 4 seconds per frame. At that ceiling, 480 frames take 32 minutes.
- Add sound, run the GPU timing test, then render and check the final file.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.000 |
| Triangles | 420,000 | 0.500 |
| Particles | 0 | 0.000 |
| Shadow-map pixels | 1,048,576 | 0.500 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 2 | 0.500 |
| Full-screen passes | 5 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.250** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.0 s | 43.8 s | 25.0 s | 2 | 828 | 0 | 4,564 | 2,350 | $0.0979 |
| 2 | 6.4 s | 6.1 s | 3.9 s | 4 | 4,837 | 828 | 657 | 285 | $0.0520 |
| 3 | 6.5 s | 6.2 s | 6.5 s | 4 | 686 | 5,665 | 565 | 0 | $0.0179 |
| **Total** | 57.0 s | 56.1 s |  | 10 | 6,351 | 6,493 | 5,786 | 2,635 | $0.1679 |
