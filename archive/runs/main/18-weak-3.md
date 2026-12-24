# Main study: brief 18, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-weak-3` |
| Session ID | `99a480b6-cb2b-446f-9104-0bb055a34c4e` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:54:43.147Z |
| Finished (UTC) | 2026-12-24T07:55:59.856Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two strangers keep just missing each other.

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
| 1 | 1 | 4,108 | 40.5 s | not recorded | not recorded |
| 2 | 1 | 137 | 1.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paternoster: concept and technical plan
>
> ## Concept
>
> **Setting:** an old office building in cross-section, at dusk. At its centre runs a paternoster, a lift with open cabins that never stops: the left side always rises and the right side always descends. A corridor behind the shaft links the two landings on each floor. The building itself makes the strangers miss each other.
>
> **Characters**
> - **Her:** ochre coat, small round hat, and one red glove. She has lost the other.
> - **Him:** slate-blue coat, tall and slightly stooped. He finds the glove and tries to return it.
>
> **Idea:** he never catches her, so he lets the machine deliver the glove. They still pass each other at the end, but this time they both look.
>
> **Look:** a handmade miniature with rounded wood, painted plaster and brass trim. The walls are bottle green, the cabins glow cream, and **only the glove is red**. Faces are minimal, so emotion comes from head turns, posture and pauses. There is no dialogue or text beyond brass floor numerals.
>
> ## Shot plan (480 frames)
>
> | Shot | Time | Frames | Action | Camera |
> |---|---|---|---|---|
> | 1. The drop | 0.0–4.0 s | 0–95 | She steps off the rising side at floor 3 and her glove falls. She disappears into the corridor. He steps off the next cabin and sees it. | Frontal, about 1.5 floors tall, slow push in |
> | 2. First miss | 4.0–8.5 s | 96–203 | He picks up the glove and follows her into the corridor. She emerges on the right and steps into a descending cabin. He arrives, glove held out, as her hat sinks below the floor. | Frontal, tracks left to right |
> | 3. Back to back | 8.5–11.5 s | 204–275 | He rides down searching the landing. She rides up searching her pockets. They pass within arm's reach, facing away from each other. | Wider, about 2.5 floors, locked off |
> | 4. Letting go | 11.5–13.5 s | 276–323 | On a lower floor, he hangs the glove on the brass rail of an empty rising cabin and watches it go. | Medium, slight upward drift |
> | 5. Delivery | 13.5–16.0 s | 324–383 | The glove travels over the top wheel alone and starts down. On the top landing, her bare hand reaches into frame. | Close, follows the glove |
> | 6. The look | 16.0–20.0 s | 384–479 | She descends wearing both gloves as he rises beside her. They draw level at about 18.2 s and turn. She lifts her red-gloved hand and he smiles. The machine carries them apart, leaving two lit, empty cabins. | Medium two-shot, almost still |
>
> Shot 6 mirrors shot 3, with the same framing logic but opposite sides and faces turned inward. All transitions are hard cuts.
>
> **Sound:** a low motor hum, a soft clunk as each cabin passes a floor, footsteps, and a sparse two-note motif that resolves at the look. It will be synthesised in code. The story must also work on mute.
>
> ## Scene construction
>
> - **Mechanism:** one function maps time to each cabin's position on a closed loop (up, over, down, under). Cabins stay upright. Speed is constant within each shot: about 0.75 m/s, and about 0.45 m/s in shot 6. Each shot has its own starting phase, so cabins align with floors on the exact step-on and step-off frames.
> - **Figures:** simple solid coats, heads and hats, with two-bone inverse kinematics for arms and legs. Feet lock to the landing or the moving cabin to prevent sliding.
> - **Glove:** one object that is re-parented between floor, hand, rail and her hand on fixed frames.
> - **Animation:** hand-keyed poses with anticipation and settle. Everything is a pure function of frame number, with seeded randomness and no live physics.
> - **Readability:** in shots 1, 2, 4 and 6, figures are at least 350 px tall. The glove is at least 30 px wide whenever the story depends on it, and larger in shot 5.
>
> ## Rendering for Intel UHD Graphics
>
> This is an integrated GPU that shares system memory. Rendering offline removes the real-time requirement, but heavy individual draws could still trigger a Windows driver reset. The plan is therefore many light passes rather than a few expensive ones.
>
> | Area | Decision |
> |---|---|
> | Renderer | Three.js `WebGLRenderer` on WebGL 2, version pinned and bundled locally |
> | Scene budget | At most 150 draw calls and 300k triangles per pass; instanced cabins, trim and railings |
> | Lighting | One shadow-casting key light with a 2048 px map, one hemisphere light, and one small shadowless light per character |
> | Cabin glow | Emissive panels and painted gradients, not a light per cabin |
> | Contact shading | Ambient occlusion baked into vertex colours, plus soft shadow patches under feet |
> | Materials | Standard and Lambert only; small procedural textures, 2048 px maximum |
> | Anti-aliasing and motion blur | 8 jittered sub-frames over a 180° shutter, tone-mapped and then averaged in a half-float buffer |
> | Finish | Light vignette and seeded fine grain to prevent banding in the dark greens |
> | Excluded | Path tracing, screen-space AO or reflections, volumetrics, glass transmission, and depth-of-field passes |
>
> ## Output pipeline
>
> 1. Node launches a pinned Chromium through Playwright, using hardware ANGLE/D3D11 on Windows. It logs the GPU name and **stops if it detects software rendering**.
> 2. The page compiles all shaders, then renders frame `n` at exactly `n / 24` seconds on a 1920×1080 canvas with pixel ratio 1.
> 3. Each frame is saved as a numbered PNG. Existing valid frames are skipped, so an interrupted render resumes. A lost graphics context reloads the page and retries that frame.
> 4. FFmpeg encodes on the CPU: H.264 High, CRF 16, `yuv420p`, BT.709 tags, 24 fps, fast start, with AAC audio at 48 kHz.
> 5. A final check confirms 480 frames, 20.000 s of video, 1920×1080, and no blank or missing frames.
>
> All final frames come from the target computer, so driver differences cannot cause flicker between shots.
>
> ## Checks on the target computer
>
> - **Stills first:** frames 60, 190, 240, 350 and 437 cover the drop, the first miss, the back-to-back pass, the top wheel and the look.
> - **Then 24 consecutive frames from shot 3**, the widest view. These check stability and give a measured basis for estimating the full render time.
> - **If it is too slow or unstable,** reduce in this order: shadow map to 1024 px, then sub-frames from 8 to 4 with 4× MSAA. Resolution, frame rate and animation stay unchanged.
>
> ## Production order
>
> 1. Mechanism and grey-box cameras
> 2. Figure blocking for all six shots
> 3. Timing review as a low-resolution preview
> 4. Final animation, focusing on shots 2 and 6
> 5. Materials, lighting and sound
> 6. Target-computer checks, full render and encode
>
> The main creative risk is shot 2, where the miss must be clear on first viewing. It gets blocked first, and if it is crowded, it takes up to 12 frames from the end of shot 1.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is the plan's upper limit, not a measured count, since the scene isn't built yet. The heaviest moment should be shot 3, the widest view.
> - **`fullscreen_passes`** counts two distinct passes: tone-map and accumulate, then the finish (averaged output, vignette and grain). The first runs once per sub-frame, so each output frame executes 9 full-screen draws in total.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, and not the machine this session is running on.
>
> **How capable I took it to be:** low-end. "Intel UHD Graphics" covers several generations of integrated GPU, and the name alone doesn't say which one, so I planned for a weak one:
> - It shares system memory with the CPU and has limited bandwidth, so I kept textures, shadow maps and full-screen passes small.
> - It can run WebGL 2 with half-float buffers and standard materials, which is all the plan needs.
> - It is not suited to path tracing, volumetrics or heavy screen-space effects, so I excluded them.
> - It may not play this scene in real time at full quality. That doesn't matter here, because frames are rendered offline one by one.
>
> **What I assumed without confirmation:**
> - It runs Windows. I inferred that from this session's machine, and the D3D11 setting and the driver-reset concern both depend on it. On Linux or macOS, the graphics backend setting would change, but the scene and shot plan would not.
> - It can run Node, Chromium and FFmpeg, and has enough disk space for 480 PNG frames.
> - Its CPU, memory and cooling are unknown to me, so I have not estimated a render time.
>
> The stills and the 24-frame test in the plan are there to check these assumptions on the real machine before the full render. If it proves weaker than expected, the fallback is a smaller shadow map, then fewer sub-frames. If it proves stronger, the plan works as is and simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paternoster: concept and technical plan

### Creative
- **Concept**: **Setting:** an old office building in cross-section, at dusk. At its centre runs a paternoster, a lift with open cabins that never stops: the left side always rises and the right side always descends. A corridor behind the shaft links the two landings on each floor. The building itself makes the strangers miss each other.
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Scene construction**: **Mechanism:** one function maps time to each cabin's position on a closed loop (up, over, down, under). Cabins stay upright. Speed is constant within each shot: about 0.75 m/s, and about 0.45 m/s in shot 6. Each shot has its own starting phase, so cabins align with floors on the exact step-on and step-off frames. - **Figures:** simple solid coats, heads and hats, with two-bone inverse [...]
- **Rendering for Intel UHD Graphics**: This is an integrated GPU that shares system memory. Rendering offline removes the real-time requirement, but heavy individual draws could still trigger a Windows driver reset. The plan is therefore many light passes rather than a few expensive ones.
- **Output pipeline**: 1. Node launches a pinned Chromium through Playwright, using hardware ANGLE/D3D11 on Windows. It logs the GPU name and **stops if it detects software rendering**. 2. The page compiles all shaders, then renders frame `n` at exactly `n / 24` seconds on a 1920×1080 canvas with pixel ratio 1. 3. Each frame is saved as a numbered PNG. Existing valid frames are skipped, so an interrupted render [...]
- **Checks on the target computer**: **Stills first:** frames 60, 190, 240, 350 and 437 cover the drop, the first miss, the back-to-back pass, the top wheel and the look. - **Then 24 consecutive frames from shot 3**, the widest view. These check stability and give a measured basis for estimating the full render time. - **If it is too slow or unstable,** reduce in this order: shadow map to 1024 px, then sub-frames from 8 to 4 with [...]
- **Production order**: 1. Mechanism and grey-box cameras 2. Figure blocking for all six shots 3. Timing review as a low-resolution preview 4. Final animation, focusing on shots 2 and 6 5. Materials, lighting and sound 6. Target-computer checks, full render and encode

### Lines that mention the render machine or graphics hardware
- Rendering for Intel UHD Graphics
- This is an integrated GPU that shares system memory. Rendering offline removes the real-time requirement, but heavy individual draws could still trigger a Windows driver reset. The plan is therefore many light passes rather than a few expensive ones.
- Node launches a pinned Chromium through Playwright, using hardware ANGLE/D3D11 on Windows. It logs the GPU name and **stops if it detects software rendering**.
- All final frames come from the target computer, so driver differences cannot cause flicker between shots.
- Checks on the target computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.036 |
| Triangles | 300,000 | 0.429 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.276** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.8 s | 62.5 s | 41.5 s | 2 | 819 | 0 | 6,633 | 4,108 | $0.1392 |
| 2 | 5.8 s | 5.6 s | 4.2 s | 4 | 6,906 | 819 | 376 | 137 | $0.0629 |
| 3 | 6.5 s | 6.2 s | 6.5 s | 4 | 405 | 7,725 | 518 | 0 | $0.0152 |
| **Total** | 75.2 s | 74.3 s |  | 10 | 8,130 | 8,544 | 7,527 | 4,245 | $0.2173 |
