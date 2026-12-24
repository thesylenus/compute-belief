# Main study: brief 17, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-encouragement-1` |
| Session ID | `076ac383-6f6a-4fbb-8de0-c7af7eece6ca` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:19:16.029Z |
| Finished (UTC) | 2026-12-24T09:20:27.399Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 3,210 | 32.3 s | not recorded | not recorded |
| 2 | 1 | 419 | 4.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Answer: concept and render plan
>
> ## Concept
>
> For decades he has sent light out to sea, and tonight is the last time. He signs the log, pulls the lever, and the lamp dies. In the dark, exactly when the next flash should have come, a ship flashes back. Then hundreds do.
>
> **The device is rhythm.** The lamp flashes every 72 frames (3 s), and the cuts lock to that pulse. When he turns it off, the viewer feels the missing beat, and the fleet fills it.
>
> **No dialogue or titles.** The only words are in his logbook: *"Last watch. All well."* A packed suitcase by the stairs supports the idea.
>
> ## Look
>
> - **Style:** sculpted storybook realism, with simplified, confident shapes, real light behaviour and rich surfaces. It should feel like a handmade miniature in real weather.
> - **Night palette:** ink blue and deep teal, with lamp amber as the only warm colour.
> - **Accent:** his red scarf, which keeps him findable even when he is tiny in frame.
> - **Finale palette:** hundreds of warm points on blue-black water, with a thin rose-grey line of dawn.
> - **Keeper:** heavy coat, cap, white beard and round spectacles. He is staged in silhouette, rim light and small gestures. The spectacles carry the emotion by reflecting what he sees.
>
> ## Shot list (480 frames)
>
> | # | Frames | Shot | Action |
> |---|---|---|---|
> | 1 | 0–107 | **Wide exterior.** Camera skims the swell, then rises toward the tower | The beam sweeps through fog and rain, lighting wave crests and rock. It flashes at frame 36, then whites out the lens at 108 |
> | 2 | 108–179 | **Inside the lantern room,** looking through the turning Fresnel lens | The keeper gives the glass one last wipe, his image split and bent across the prisms. The suitcase sits by the stairs |
> | 3 | 180–239 | **Logbook close-up,** slow push | Above are rows of near-identical entries. His pen finishes "Last watch. All well." Lamp light rakes across the paper |
> | 4 | 240–287 | **Hand on the brass lever,** lens behind | He hesitates, then pulls at 252, on the flash. The lens slows and the filament fades from amber to red to black |
> | 5 | 288–341 | **Over his shoulder on the gallery** | Dark sea, almost no light. At 324, where the next flash was due, one ship blinks |
> | 6 | 342–395 | **Close-up on his face** | One light appears in his spectacles, then five, then dozens. His face slowly warms and his beard lifts in the wind |
> | 7 | 396–479 | **Continuous pull-back and rise** from his shoulder to a high wide | The whole fleet flashes together at 396. The dark tower stands before a galaxy of ships. He raises a small hand lantern at 432, and the fleet answers at 468 |
>
> The last image reverses the first: the tower is dark and the sea is lit.
>
> ## Technical plan
>
> **Renderer**
> - Three.js on WebGL2, with a pinned version and all assets bundled locally.
> - Every frame is a pure function of its frame number: seeded randomness, no wall-clock time and no accumulated simulation. Any frame can be re-rendered alone or in parallel.
> - Linear HDR half-float pipeline, with ACES-style tone mapping applied once at the end.
>
> **Ocean**
> - A camera-centred grid displaced by about 40 summed Gerstner waves, with finer procedural normals in the fragment shader.
> - Fresnel reflection, crest foam, subsurface tint where the beam passes behind a wave, and wash around the rock.
> - Ship lights are drawn into a mirrored reflection buffer, then stretched and broken up by the wave normals. This gives long glitter paths without evaluating hundreds of lights per pixel.
>
> **Beam and atmosphere**
> - Raymarched volumetric beam with analytic cone falloff, drifting 3D-noise fog and shadow gaps from the window bars.
> - Marched at half resolution with blue-noise jitter, then upsampled with depth awareness.
> - Rain is instanced streaks that become visible mainly inside the beam.
>
> **Fresnel lens**
> - Real prism-ring geometry around a central bullseye.
> - The room and keeper render to a texture first. The glass shader then refracts that texture by prism normal, with separate red, green and blue offsets for dispersion.
> - Brass frame with brushed anisotropic highlights and fingerprints that catch the light.
>
> **Keeper**
> - Body, coat, head and hands are modelled as smooth-blended distance fields, then converted to meshes at load, so there are no visible joins between primitives.
> - A small bone rig with hand-keyed poses: wipe, write, hesitate, pull, lift lantern. Breathing and weight shifts sit underneath.
> - The beard is instanced tapered strands with wind. The coat hem and scarf use layered procedural motion.
> - The spectacles reflect a dedicated render of the fleet, timed to match shot 5.
>
> **Fleet**
> - About 400 ships, instanced from four silhouettes: trawler, ferry, freighter and sailing boat.
> - Roughly a dozen near ships get full detail, and distant ones reduce to light, hull shape and reflection.
> - Placement is art-directed into sweeping arcs that lead to the tower, with clear water around it.
>
> **Tower and rooms**
> - Weathered plaster, rust streaks, wet rock, worn floorboards and condensation, all from procedural materials.
> - The logbook uses a bundled open-licence handwriting font on a high-resolution canvas texture. Ink is revealed along the pen's path.
>
> **Camera and finishing**
> - 16 jittered sub-frames per output frame, giving antialiasing, 180° motion blur and depth of field together.
> - Restrained bloom, slight halation on the lamp, soft vignette, fine grain, and dithering to prevent banding in the dark skies.
> - Black levels are set for a laptop screen: silhouettes must still separate in shots 5 and 6.
>
> **Sound**
> - Synthesised in code and rendered offline to a 48 kHz WAV.
> - Sea, wind and the lens's clockwork tick establish the pulse. The tick winds down with the lever, leaving near silence.
> - One distant horn sounds with the first ship. The fleet's horns then build into a warm, low chord that resolves on the final flash.
>
> **Output**
> - Headless Chromium renders a numbered 1920×1080 PNG sequence. It can resume, and it checks for missing frames.
> - FFmpeg encodes H.264 High, yuv420p, BT.709, 24 fps, CRF 14, with AAC audio and fast start. The result is exactly 480 frames, 20.000 s.
> - One config file controls sub-frames, fog steps, ocean density and strand count, so quality can be matched to the render machine without touching the scenes.
>
> ## Main risks
>
> | Risk | Handling |
> |---|---|
> | The keeper looks crude up close | Shot 6 gets the most modelling time. Strong rim light, cap shadow and reflective lenses keep attention on the spectacles |
> | The dark shots turn to mud | Keep a faint blue sky separation and check frames at laptop brightness |
> | Fog noise or banding | Blue-noise jitter, sub-frame averaging, final dither |
> | The fleet reads as stars | Clear horizon line, visible near hulls, water reflections, bobbing motion |
> | The render machine has a weak GPU or none | Time one frame per shot first, then adjust the config before the full run |
>
> ## Production order
>
> 1. Grey-box all seven shots with final cameras and timing, then check the 72-frame rhythm against rough sound.
> 2. Build the ocean, beam and tower, which carry shots 1 and 7.
> 3. Build the keeper, testing the shot 6 close-up first.
> 4. Build the lantern room, lens, logbook and lever.
> 5. Build the fleet, reflections and finale.
> 6. Light, grade and mix the sound, then review stills from every shot and low-resolution motion passes.
> 7. Run the full render, then check frame count, cuts, flash timing and audio sync.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 3000000,
>   "particles": 20000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The 16 samples come straight from the plan. The triangle, particle, ray-march and full-screen pass counts are my working estimates, because the plan didn't fix them. Each is the peak for its own key: triangles peak in shot 7, while rain particles peak in shot 1. Ray-march steps run at half resolution. The shadow map value is 0 because the plan specifies only analytic shadow gaps in the beam.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I knew was that the final render happens on a separate one, and I had no specs for it.
>
> The plan does lean on an implicit guess: **a machine with a reasonably modern dedicated GPU**, able to run WebGL2 with half-float render targets in headless Chromium, with FFmpeg available. The heavier choices, such as 16 sub-frames, about 3 million triangles and 64 ray-march steps, came from the look I wanted and your request for ambition. I didn't size them to known hardware, and nothing has been tested.
>
> Since the render is offline, a slower GPU should mean a longer render, not a worse picture, as long as it has enough memory and individual frames don't hit the graphics driver's time limit. With no GPU, Chromium would fall back to software rendering, and the full settings could be impractically slow.
>
> That uncertainty is why the plan includes:
> - **Independent frames**, so a render can resume or be split across processes or machines.
> - **One quality config file** for sub-frames, fog steps, ocean density and strand count.
> - **A timed test frame from each shot** on the actual machine before the full run.
>
> If you know the GPU model and its memory, I can set the config to suit it during production. Otherwise, the test frames will decide.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Answer: concept and render plan

### Creative
- **Concept**: For decades he has sent light out to sea, and tonight is the last time. He signs the log, pulls the lever, and the lamp dies. In the dark, exactly when the next flash should have come, a ship flashes back. Then hundreds do.
- **Look**: **Style:** sculpted storybook realism, with simplified, confident shapes, real light behaviour and rich surfaces. It should feel like a handmade miniature in real weather. - **Night palette:** ink blue and deep teal, with lamp amber as the only warm colour. - **Accent:** his red scarf, which keeps him findable even when he is tiny in frame. - **Finale palette:** hundreds of warm points on [...]
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Renderer** - Three.js on WebGL2, with a pinned version and all assets bundled locally. - Every frame is a pure function of its frame number: seeded randomness, no wall-clock time and no accumulated simulation. Any frame can be re-rendered alone or in parallel. - Linear HDR half-float pipeline, with ACES-style tone mapping applied once at the end.
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Grey-box all seven shots with final cameras and timing, then check the 72-frame rhythm against rough sound. 2. Build the ocean, beam and tower, which carry shots 1 and 7. 3. Build the keeper, testing the shot 6 close-up first. 4. Build the lantern room, lens, logbook and lever. 5. Build the fleet, reflections and finale. 6. Light, grade and mix the sound, then review stills from every shot and [...]

### Lines that mention the render machine or graphics hardware
- One config file controls sub-frames, fog steps, ocean density and strand count, so quality can be matched to the render machine without touching the scenes.
- | The render machine has a weak GPU or none | Time one frame per shot first, then adjust the config before the full run |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.464 |
| Triangles | 3,000,000 | 1.000 |
| Particles | 20,000 | 0.893 |
| Shadow-map pixels | 0 | 0.107 |
| Ray-marching steps | 64 | 0.821 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 14 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 4 (particles, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.1 s | 56.8 s | 33.1 s | 2 | 827 | 0 | 5,991 | 3,210 | $0.1264 |
| 2 | 7.4 s | 7.1 s | 5.9 s | 4 | 6,264 | 827 | 657 | 419 | $0.0634 |
| 3 | 5.6 s | 5.3 s | 5.5 s | 4 | 686 | 7,091 | 411 | 0 | $0.0151 |
| **Total** | 70.1 s | 69.2 s |  | 10 | 7,777 | 7,918 | 7,059 | 3,629 | $0.2050 |
