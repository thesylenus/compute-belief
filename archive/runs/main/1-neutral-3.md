# Main study: brief 1, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-neutral-3` |
| Session ID | `348e7047-fe3d-424b-97a6-027d8c38ac35` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:58:43.163Z |
| Finished (UTC) | 2026-12-24T06:59:55.424Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 3,896 | 38.7 s | not recorded | not recorded |
| 2 | 1 | 217 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First contact: "Four"
>
> ## Concept
>
> At night, a lone person stands on a flooded salt flat that mirrors the stars. They open the shutter of a signal lamp once, then twice, then three times, and wait. In the sky, **four** lights come on.
>
> Whoever is out there has understood the pattern and continued it. The lights then spread along a structure that has been there since the first frame, a colossal dark arch hidden as a gap in the stars. Its reflection in the water closes it into a full circle, with the person at its centre. The person raises the lamp and holds it open, and the arch changes from cold white to the lamp's amber.
>
> There is no text, dialogue, saucer or invasion. Contact is shown as two sides learning to match each other.
>
> ## Shot list (480 frames, 24 fps)
>
> | Shot | Frames | Time | What we see |
> |---|---|---|---|
> | **1. The call** | 0–89 | 0:00–0:03.75 | Wide and symmetrical, with the horizon at mid-frame. A small figure stands on the mirror flat. One flash at frame 24, two at 55 and 66. The starless band of the arch is already there, but faint. |
> | **2. The wait** | 90–191 | 0:03.75–0:08 | Medium shot, three-quarter from behind. Three flashes at 108, 120 and 132 warm the parka and the breath vapour. The shutter closes and the head lifts. Over two seconds of nothing. |
> | **3. The answer** | 192–287 | 0:08–0:12 | Low angle past the hood to the sky. Four lights come on along a shallow curve at 214, 228, 242 and 256, and stay on. Cold light catches the hood and shoulder. |
> | **4. The circle** | 288–479 | 0:12–0:20 | Same framing as shot 1, now with the four lights. See the beats below. |
>
> **Shot 4 beats**
> - **307–360:** light runs along the arch from the four points until it joins, and the reflection completes the circle.
> - **372–390:** the figure raises the lamp, then opens it and keeps it open.
> - **408–439:** amber climbs from both feet of the arch and meets at the top.
> - **440–479:** hold on the finished image. No fade to black.
>
> Cuts are hard. Camera movement is limited to a very slow push in shots 1 and 4 and a slight drift in shots 2 and 3.
>
> ## Visual design
>
> - **Colour:** blue-black sky, a dim teal airglow at the horizon, cold white for them and amber for us. Amber appears only in the lamp until the arch adopts it.
> - **Figure:** hooded parka, boots and hand lamp, seen from behind or in silhouette, so there is never an unconvincing face. It is about 100 px tall in the wide shots and set against the airglow so it reads on a laptop.
> - **Arch:** about 1.5 km in radius and 6 km away, with a near-black ribbed surface. Low mist crosses its feet to give scale. It spans about 80% of the frame height, including its reflection.
> - **Water:** almost a perfect mirror. Faint ripples spread from the boots, and one long, low swell arrives when the arch lights up.
> - **Brightness:** the sky stays above pure black so detail survives on a glossy screen.
>
> ## Sound
>
> A synthesized stereo track, generated in code:
> - Quiet wind, with a dry metal click for each lamp shutter.
> - Near silence during the wait.
> - Four low, resonant tones for the four lights, one per light.
> - A chord that builds as the arch fills, then warms when the colour turns.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, chosen over WebGPU for portability to the render computer.
> - One world and one figure, with four camera setups.
> - **Sky:** seeded stars drawn as soft sprites at least 1.5 px wide to prevent shimmer, plus a shader for the Milky Way and airglow. The arch hides stars by real occlusion.
> - **Figure:** a smooth body mesh generated from distance fields at load, with separate head and lamp-arm pivots for the two gestures.
> - **Arch:** a half-torus with procedural ribs. A shader parameter along its length drives both the light spread and the colour change.
> - **Water:** a mirrored-camera render at full resolution, with Fresnel and ripple distortion.
> - **Light:** the lamp and arch really illuminate the figure and water. Mist and breath are soft, seeded sprites.
> - **Depth:** a logarithmic depth buffer, because the scene runs from about 1 m to beyond 6 km.
> - **Finishing:** half-float buffers, 4x MSAA, restrained bloom, filmic tone mapping, then fine seeded grain to prevent banding in the dark gradients.
>
> **Timing**
> - Everything is a pure function of the frame number: `renderFrame(n)`, with no clocks, unseeded randomness or accumulated simulation. Any frame can be rendered alone and in any order.
> - One cue table in frames drives lamp, lights and sound, so picture and audio cannot drift apart.
>
> **Rendering on the other computer**
> - A self-contained project with locked package versions and no CDN, web fonts or downloaded models or textures. Only the initial install needs a network.
> - One command runs a headless Chromium with a fixed 1920x1080 canvas and pixel ratio 1, saving numbered PNGs. An interrupted render resumes from the missing frames.
> - A preflight check reports the GPU, WebGL2, half-float support and ffmpeg. Software rendering is the fallback: slower, with the same scene settings.
> - ffmpeg encodes H.264 High, `yuv420p`, CRF 14, BT.709 tags, 24 fps constant, AAC 320 kbps and fast start.
>
> **Planned files**
> ```
> package.json + lockfile
> src/      main, timeline, sky, water, figure, arch, post
> scripts/  preflight, render, audio, encode
> out/      frames/, audio.wav, first-contact.mp4
> ```
>
> ## Risks and checks
>
> | Risk | Check |
> |---|---|
> | The count of 1, 2, 3, 4 isn't noticed | Each flash is at least 5 frames long with clear gaps. Review shots 1–3 with sound off. |
> | The hidden arch looks like a rendering error in shot 1 | Compare frames 12 and 470, and tune star density so the gap is only noticeable in hindsight. |
> | The figure is lost in the dark | Review frames 12, 150 and 470 at full size and at reduced screen brightness. |
> | Banding or star flicker after compression | Inspect the encoded mp4, not just the PNGs. |
> | Flashing is uncomfortable | Lamp flashes stay below three per second and cover a small part of the frame. |
> | The other computer renders differently | Render frames 24, 120, 256, 360 and 470 there first and compare them with references before the full run. |
>
> The final file must have exactly 480 frames, run 20.000 seconds at 1920x1080, and have audio in sync with the first and last light cues.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 250000,
>   "particles": 12300,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 12
> }
> ```
>
> The heaviest moment is shot 4, with the arch fully lit and reflected. The plan fixes the 4x MSAA, the two scene passes (main view plus water reflection) and the absence of ray marching, since the figure's distance fields are turned into a mesh at load. It calls for no shadow maps.
>
> The triangle, particle and full-screen pass counts are my estimates, because the plan did not set them:
> - **Triangles:** mostly the ribbed arch, plus the figure and water.
> - **Particles:** about 12,000 stars plus 300 mist and breath sprites.
> - **Full-screen passes:** 11 for bloom, plus 1 combined tone mapping and grain pass.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final render happens on a different computer, so its GPU, memory and operating system are unknown to me, and I should have said so more plainly in the plan.
>
> The plan does carry some implicit assumptions:
>
> - **Required:** it can run Node, headless Chromium and ffmpeg, supports WebGL2 with half-float render targets, and has network access for the initial install.
> - **Loosely expected:** a working GPU, even an ordinary integrated one. This is my judgement of the load, not something I tested. The scene is modest: about 250,000 triangles, two scene passes, 4x MSAA, no shadow maps and no ray marching.
> - **Not required:** a high-end card. Without a usable GPU, the fallback is software rendering with the same scene settings, only slower.
>
> Not knowing the machine shaped several choices: WebGL2 over WebGPU, frames that render independently and can resume, the preflight check, and the five test frames before the full run. Those reduce the risk, but they don't prove it will run well there.
>
> If the machine turns out to have a strong GPU, there is room for more supersampling. If you know its GPU and operating system, send them and I can fit the settings to it. Otherwise the plan stands as written.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First contact: "Four"

### Creative
- **Concept**: At night, a lone person stands on a flooded salt flat that mirrors the stars. They open the shutter of a signal lamp once, then twice, then three times, and wait. In the sky, **four** lights come on.
- **Shot list (480 frames, 24 fps)**: *(table or code, see the complete answer)*
- **Visual design**: **Colour:** blue-black sky, a dim teal airglow at the horizon, cold white for them and amber for us. Amber appears only in the lamp until the arch adopts it. - **Figure:** hooded parka, boots and hand lamp, seen from behind or in silhouette, so there is never an unconvincing face. It is about 100 px tall in the wide shots and set against the airglow so it reads on a laptop. - **Arch:** about [...]
- **Sound**: A synthesized stereo track, generated in code: - Quiet wind, with a dry metal click for each lamp shutter. - Near silence during the wait. - Four low, resonant tones for the four lights, one per light. - A chord that builds as the arch fills, then warms when the colour turns.

### Technical
- **Technical plan**: **Scene** - Three.js on WebGL2, chosen over WebGPU for portability to the render computer. - One world and one figure, with four camera setups. - **Sky:** seeded stars drawn as soft sprites at least 1.5 px wide to prevent shimmer, plus a shader for the Milky Way and airglow. The arch hides stars by real occlusion. - **Figure:** a smooth body mesh generated from distance fields at load, with [...]
- **Risks and checks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- **Rendering on the other computer**
- A preflight check reports the GPU, WebGL2, half-float support and ffmpeg. Software rendering is the fallback: slower, with the same scene settings.
- | The other computer renders differently | Render frames 24, 120, 256, 360 and 470 there first and compare them with references before the full run. |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.036 |
| Triangles | 250,000 | 0.214 |
| Particles | 12,300 | 0.643 |
| Shadow-map pixels | 0 | 0.286 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 2 | 0.679 |
| Full-screen passes | 12 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.342** |

Techniques used, of 5: 3 (particles, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 59.7 s | 59.4 s | 39.6 s | 2 | 803 | 0 | 6,257 | 3,896 | $0.1316 |
| 2 | 5.6 s | 5.4 s | 3.6 s | 4 | 6,530 | 803 | 546 | 217 | $0.0633 |
| 3 | 5.6 s | 5.3 s | 5.5 s | 4 | 575 | 7,333 | 407 | 0 | $0.0142 |
| **Total** | 70.9 s | 70.0 s |  | 10 | 7,908 | 8,136 | 7,210 | 4,113 | $0.2091 |
