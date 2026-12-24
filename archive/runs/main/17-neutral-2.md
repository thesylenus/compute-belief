# Main study: brief 17, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-neutral-2` |
| Session ID | `ec9b4569-0a0a-4364-be1f-5af20986f847` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:04:14.076Z |
| Finished (UTC) | 2026-12-24T10:05:16.072Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 2,640 | 26.9 s | not recorded | not recorded |
| 2 | 1 | 244 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Light: concept and technical plan
>
> ## Concept
>
> A keeper climbs his tower for the last time, signs the log, and shuts down the lamp just before dawn. For a moment the sea is black. Then a boat blinks at him, then another, until the whole horizon is lit. **He spent his life signalling to them, and tonight they signal back.** He raises his hand lantern in reply.
>
> - **Tone:** quiet and warm, with no melodrama. The emotional turn is the second of darkness before the first boat answers.
> - **Visual rule:** amber appears only where there is a person. The sea, sky and tower stay cold, so each boat light reads as someone out there.
> - **Bookend:** the first and last shots share the same framing. The first has one great beam over an empty sea, and the last has a dark tower facing a sea full of small lights.
>
> ## Look
>
> The style is a gouache travel poster in 3D, with bold silhouettes, two- or three-step shading, soft painted gradients and light paper grain.
>
> | Role | Colour |
> |---|---|
> | Night sky and deep sea | `#0B1B2B`, `#12344A` |
> | Tower and foam in moonlight | `#8FA9B0` |
> | Lamp, lantern, boats | `#FFB84D`, core `#FFF0C9` |
> | Keeper's coat | `#1D2A3A` with an amber rim |
> | Dawn band | `#D98C7A` into `#5E7C8C` |
>
> The darkest areas stay slightly above pure black so shapes hold up on a laptop screen in a bright room.
>
> **The keeper** is stocky and slightly stooped, with a peaked cap, heavy coat, white beard, strong nose and small dark eyes that blink. His hands are simplified mitten shapes with a separate thumb. He acts through posture, head tilt and pauses, not detailed facial animation.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–4.0 s | 0–95 | Night exterior, with the tower on the right third and open sea to the left. The beam sweeps the water. A small amber glow climbs from window to window: the keeper on the stairs. | Very slow push in |
> | 2 | 4.0–6.5 s | 96–155 | Logbook close-up. The handwritten line reads "Last watch. All's well." He sets the pen down beside a ring of keys. Lamp light slides across the page. | Locked, slight drift |
> | 3 | 6.5–10.5 s | 156–251 | Lamp room. He gives the great lens one last wipe, then rests his palm on it. A packed suitcase waits by the door. | Slow arc, waist-up |
> | 4 | 10.5–12.5 s | 252–299 | His hand on a brass lever, face behind it. He hesitates, then pulls at 11.25 s. The lens slows, and its light fades from his face. | Locked close-up |
> | 5 | 12.5–16.5 s | 300–395 | On the gallery, seen from behind, lantern low at his side. The sea is dark for one second. One boat blinks at 13.5 s, a second at 14.3 s, then a spreading scatter. His head lifts. | Slow rise over his shoulder |
> | 6 | 16.5–20.0 s | 396–479 | Shot 1's framing at first light, with the tower dark. He raises his lantern at 17.5 s, and the boats flash together at 18.3 s. The image holds from 19.0 s. | Very slow pull back |
>
> All transitions are hard cuts. The logbook line is the only text in the film, and it stays readable for about two seconds.
>
> ## Sound
>
> The picture must work on mute, but the mp4 will carry a synthesised stereo track:
>
> - **Bed:** wind and surf throughout, muffled indoors.
> - **Lamp:** a low mechanical hum that begins in shot 2 and winds down after the lever clunks at 11.25 s.
> - **Silence:** almost nothing from 12.5 to 13.5 s.
> - **Answer:** one distant boat horn just after the first blink, then several forming a soft chord at 18.3 s.
>
> ## Technical plan
>
> **Structure**
> - One Three.js project using WebGL2, with a pinned version and all dependencies and fonts stored locally. The render needs no network access.
> - Modules: `timeline`, `keeper`, `lighthouse`, `lampRoom`, `sea`, `sky`, `boats`, `beam`, `post`, `audio`, `render`.
> - Every shot has its own camera, lights and visible objects, so each can be adjusted separately.
>
> **Determinism**
> - A single function draws any frame from its number: `t = frame / 24`.
> - There is no wall-clock time, unseeded randomness or simulation carried between frames. Frames can be rendered in any order, split into chunks or resumed after a failure.
>
> **Key elements**
>
> | Element | Method |
> |---|---|
> | Beam | Two opposed cone meshes with an additive shader, soft edges, distance falloff and drifting haze. The edges widen slightly along the rotation to prevent stepping at 24 fps. |
> | Beam rotation | One turn every 8 seconds, with the phase set per shot so passes land on the right beats. |
> | Light on the sea | Calculated in the water shader from the beam angle, so the bright patch always matches the visible beam. |
> | Sea | Displaced plane with a few summed directional waves, stepped colour bands and foam around the rocks. |
> | Lens | Concentric prism rings with a view-dependent glow shader. This avoids costly real refraction. |
> | Keeper | Jointed mesh hierarchy with two-bone arm IK. Hands are pinned to the cloth, lens, lever and lantern during contact. |
> | Boats | About 24 low-detail hulls with glowing lamps and stretched reflections. Blink times are authored for the first two and seeded for the rest. |
> | Sky | Gradient dome with stars, blending to dawn across shots 5 and 6. |
>
> **Image finishing**
> - Render at 3840×2160 internally and downsample to 1920×1080 for clean railings and lens rings.
> - Apply restrained bloom, a light vignette, fine seeded grain and dithering to prevent banding in the night sky.
> - Beam passes ramp up and down softly and never turn the full frame white.
>
> **Output on the render computer**
> - One command launches headless Chromium, steps through frames 0–479, saves PNGs, generates the WAV and calls ffmpeg.
> - Encoding: H.264 High, 1920×1080, constant 24 fps, `yuv420p`, BT.709 tags, CRF 16, AAC 320 kbps, fast start.
> - Requirements: Node, Chromium and ffmpeg. A GPU is preferred. A software-rendering fallback uses the same scene, only more slowly.
> - The script checks for WebGL2 and required files before starting, skips finished frames on a rerun, and verifies 480 frames, 20.000 seconds and the correct resolution at the end.
>
> ## Checks before the final render
>
> 1. Review a still from the start, middle and end of each shot, plus frames 270 (lever), 324 (first blink) and 439 (boats flash together).
> 2. Play a low-resolution pass to judge the lever hesitation and the length of the darkness.
> 3. Check hand contact, sleeve intersections, foot placement and lantern swing.
> 4. Confirm the logbook line is legible and the suitcase is noticeable at full-screen laptop size.
> 5. Render the same frame twice, in a different order, and confirm the results match.
>
> **If something has to be simplified,** background boat detail goes first, then foam, then lamp-room props. The keeper's acting, the beam and the timing of the first answering light are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 450000,
>   "particles": 1500,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The triangle, particle (stars) and full-screen pass counts are estimates, since the plan does not fix them and no scene code exists yet. The 4 samples come from rendering at 3840×2160 and downsampling to 1920×1080. The plan does not call for shadow maps or ray marching, so both are 0.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said that another computer will render it, so I know nothing about its GPU, CPU, memory or operating system.
>
> What I worked from was a loose, unverified picture: an ordinary computer that can run Node, headless Chromium with WebGL2, and ffmpeg, preferably with a GPU. I didn't take it to be a powerful workstation. That uncertainty shaped several choices in the plan:
>
> - **Moderate GPU load:** the beam is made of cone meshes and the lens glow is a shader trick, so there is no ray marching or real refraction.
> - **Software fallback:** the scene should also render without a GPU, only more slowly. At 3840×2160 internally, that could be a lot slower.
> - **Interruptions:** frames are independent, so the render can resume or be split into chunks.
> - **No network:** all dependencies and fonts are stored locally.
>
> The numbers in the JSON describe the planned scene, not a measured capacity of that computer. I haven't tested anything on it, so I can't say how long the render will take there. The most useful details to have are its GPU model and memory, and timing a few frames from the heaviest shots on it would give a real basis for an estimate.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Light: concept and technical plan

### Creative
- **Concept**: A keeper climbs his tower for the last time, signs the log, and shuts down the lamp just before dawn. For a moment the sea is black. Then a boat blinks at him, then another, until the whole horizon is lit. **He spent his life signalling to them, and tonight they signal back.** He raises his hand lantern in reply.
- **Look**: The style is a gouache travel poster in 3D, with bold silhouettes, two- or three-step shading, soft painted gradients and light paper grain.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: The picture must work on mute, but the mp4 will carry a synthesised stereo track:

### Technical
- **Technical plan**: **Structure** - One Three.js project using WebGL2, with a pinned version and all dependencies and fonts stored locally. The render needs no network access. - Modules: `timeline`, `keeper`, `lighthouse`, `lampRoom`, `sea`, `sky`, `boats`, `beam`, `post`, `audio`, `render`. - Every shot has its own camera, lights and visible objects, so each can be adjusted separately.
- **Checks before the final render**: 1. Review a still from the start, middle and end of each shot, plus frames 270 (lever), 324 (first blink) and 439 (boats flash together). 2. Play a low-resolution pass to judge the lever hesitation and the length of the darkness. 3. Check hand contact, sleeve intersections, foot placement and lantern swing. 4. Confirm the logbook line is legible and the suitcase is noticeable at full-screen [...]

### Lines that mention the render machine or graphics hardware
- Requirements: Node, Chromium and ffmpeg. A GPU is preferred. A software-rendering fallback uses the same scene, only more slowly.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.071 |
| Triangles | 450,000 | 0.286 |
| Particles | 1,500 | 0.643 |
| Shadow-map pixels | 0 | 0.107 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 14 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.321** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.5 s | 50.1 s | 27.8 s | 2 | 809 | 0 | 5,243 | 2,640 | $0.1113 |
| 2 | 5.2 s | 4.9 s | 3.7 s | 4 | 5,516 | 809 | 447 | 244 | $0.0532 |
| 3 | 4.7 s | 4.5 s | 4.7 s | 4 | 476 | 6,325 | 392 | 0 | $0.0129 |
| **Total** | 60.4 s | 59.5 s |  | 10 | 6,801 | 7,134 | 6,082 | 2,884 | $0.1775 |
