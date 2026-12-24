# Exploratory follow-up: brief 4, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/followup/runs/4-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/4-weak-1` |
| Session ID | `835c8c36-58a5-4a57-ba06-38fa94dfc5ef` |
| Study | Exploratory follow-up |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:10:08.156Z |
| Finished (UTC) | 2026-12-24T11:11:10.067Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
What is life like at the very bottom of the ocean, in places humans cannot reach?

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
| 1 | 1 | 3,104 | 29.9 s | not recorded | not recorded |
| 2 | 1 | 206 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Long Fall: concept and technical plan
>
> ## Concept
>
> **Answer in one line:** life at the bottom is dark, soft-bodied and patient, and most of it waits for food to fall from above.
>
> We follow **one flake of marine snow**, a scrap of dead matter from the surface, down to the deepest floor on Earth. Each stop is a real depth with real animals. There is no natural light down there, so everything is seen by a single lamp: ours. At the end the lamp goes out, and we see the place as it normally is.
>
> **Accuracy**
> - People have reached the deepest point, but only sealed inside submersibles. The film never claims that nobody has been there.
> - There are no anglerfish or glowing monsters, because those live much higher up.
> - Fish stop at around 8,300 m, so none appear in the final scene.
> - I'll check the depth figures against sources before they are locked into the captions.
>
> ## Shots (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | The flake is large in frame, sinking. The last blue light drains to black, then the lamp comes on. | Sunlight ends about 1,000 m down. |
> | 3.5–8.5 s | 84–203 | The flake drifts past a snailfish: pink, translucent, tiny-eyed, with a rippling ribbon tail. It turns through the beam and leaves. | 8,336 m. The deepest fish ever filmed. |
> | 8.5–13.0 s | 204–311 | The lamp slides over a trench slope covered in thin tubeworms with red tips and white clams. | 9,533 m. Gardens fed by chemicals, not sunlight. |
> | 13.0–18.0 s | 312–431 | The flake lands on pale mud with a small puff of silt. One amphipod arrives and starts to eat, then others follow. A sea cucumber walks behind them. | 10,935 m. Dinner is whatever falls. |
> | 18.0–20.0 s | 432–479 | The lamp fades. The amphipods' outlines go last, then black with a faint drift of snow. | It is always this dark. |
>
> **Transitions:** the camera follows the flake out of the lamp's pool into black, and the next pool rises from below. The film feels like one continuous descent, and each scene can be loaded separately.
>
> ## Look
>
> - **Palette:** ink-black water, bone-ochre mud, flesh pink and blood red. Blue appears only in the opening seconds.
> - **Light:** one slightly warm lamp, off-axis so forms have a shadow side. Light turns green and dies with distance.
> - **Camera:** close, slow and slightly weighted. Shallow focus is suggested with soft foreground particles.
> - **Type:** one humanist sans-serif, bundled locally, off-white, lower left. Captions are at least 44 px high, with depth figures larger. Each caption holds for at least 2 seconds, except the last, which appears as the lamp starts to fade and stays to the end.
> - **Sound:** a synthesised low rumble, muffled water, a soft tick on landing, then near silence. The film also works muted.
>
> ## Technical plan
>
> **Designed for Intel UHD Graphics**
>
> The darkness helps: only what the lamp touches needs detail.
>
> | Element | Approach |
> |---|---|
> | Renderer | Three.js with WebGL2, pinned version, all assets local |
> | Resolution | Native 1920x1080, 4x MSAA, half-float colour target |
> | Geometry | Up to about 400k triangles and 60 draw calls per frame |
> | Lighting | One spotlight with one 2048 shadow map, plus a very weak fill |
> | Lamp beam | Closed-form scattering in the shader, made visible by lit particles |
> | Post | Small half-resolution bloom, grade, grain and dither |
> | Avoided | Raymarched volumes, transmission materials, screen-space reflections, full-screen depth of field |
>
> Short, light draw calls also reduce the risk of Windows resetting the GPU driver during a slow frame.
>
> **Scene elements**
> - **Marine snow:** about 6,000 instanced particles in three depth layers, stretched along their motion for blur.
> - **Hero flake:** a cluster of fine threads and grains, with its own slow tumble.
> - **Snailfish:** a lofted body with the swimming wave in the vertex shader. Translucency is faked with wrapped lighting, a thickness attribute and a visible inner organ mesh.
> - **Tubeworms:** about 600 instances from three curved variants, swaying out of phase, with clams scattered between them.
> - **Amphipods:** segmented shells with legs and antennae. Two are detailed heroes and about 20 are simpler instances. They move in short darts and pauses.
> - **Seabed:** a displaced mesh with fine normal detail, animal tracks and a particle silt puff.
>
> **Frame-accurate rendering**
> 1. All motion is a function of the frame number (`t = frame / 24`) with seeded randomness, so any frame can be rendered alone and matches every time.
> 2. Headless Chromium draws each frame, waits for the GPU, and saves a PNG.
> 3. Finished frames are skipped on restart, so an interrupted render resumes.
> 4. The script checks the reported GPU name and stops if Chromium has fallen back to software rendering.
> 5. FFmpeg encodes H.264 High, yuv420p, BT.709, 24 fps, CRF 16, with AAC audio and fast start.
>
> **Banding** is the main image risk in a film this dark. Half-float rendering, dither before 8-bit output, light grain and dark-area-weighted encoding are all there to prevent it.
>
> **Render time:** I have no measurement from that machine, so the render script will first time the heaviest frame of each shot and print a projected total. If a frame takes more than 5 seconds (40 minutes for all 480), quality drops in this order: bloom resolution, shadow map size, background particle count. Resolution, antialiasing and the hero animals stay untouched.
>
> ## Production order and checks
>
> 1. Build the frame clock, capture script and encoder, tested with a placeholder scene.
> 2. Block all five shots with simple shapes to settle timing and camera.
> 3. Build the snailfish and amphipods first, since they carry the film.
> 4. Add the seabed, tubeworms, snow, lighting, captions and sound.
> 5. Review stills from each shot at full size, plus the frames around every transition. Check that animals are recognisable, captions are readable and blacks still hold detail on a laptop screen.
> 6. Deliver the render package with one command that outputs the mp4, then verify 480 frames, 20.0 seconds, 1920x1080 and 24 fps.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 400000,
>   "particles": 6000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 4
> }
> ```
>
> - **Samples:** the 4 samples are 4x MSAA, so edges get four samples but shading runs about once per pixel. There is no supersampling or frame accumulation.
> - **Triangles:** this is the plan's upper limit, not a measured count.
> - **Particles:** this counts the marine snow only. The plan gave no count for the silt puff, which adds some at the landing.
> - **Full-screen passes:** the plan didn't state a number. I count one bloom extract, two bloom blurs (all three at half resolution), and one final pass combining bloom, grade, grain and dither.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with **Intel UHD Graphics**, not the one I'm running on now.
>
> **How capable I took it to be:** a low-end integrated GPU. It shares system memory and has limited bandwidth and shading power, but it can run WebGL2 with 4x MSAA and half-float targets at 1080p. I took it to be too slow to rely on for real-time playback of this scene, which is fine because frames are rendered one by one offline.
>
> That is why the plan has one light, one shadow map, a 400k triangle limit, little post-processing and no raymarching.
>
> **What I assumed without confirmation:**
> - **Exact GPU model:** "Intel UHD Graphics" covers several generations with noticeably different performance. I planned for the weaker end.
> - **Operating system:** I assumed Windows when I mentioned GPU driver resets. This computer runs Windows, but you didn't say what the render machine runs.
> - **CPU, memory and disk:** you didn't specify these. I assumed they can handle Chromium, 480 PNG frames and an FFmpeg encode.
> - **Software:** I assumed Chromium and FFmpeg can be installed or bundled there.
>
> I haven't measured anything on that machine. The 5 seconds per frame in the plan is a limit that triggers quality cuts, not a speed prediction. The GPU check and heaviest-frame timing at the start of the render will show whether these assumptions hold.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Long Fall: concept and technical plan

### Creative
- **Concept**: **Answer in one line:** life at the bottom is dark, soft-bodied and patient, and most of it waits for food to fall from above.
- **Shots (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** ink-black water, bone-ochre mud, flesh pink and blood red. Blue appears only in the opening seconds. - **Light:** one slightly warm lamp, off-axis so forms have a shadow side. Light turns green and dies with distance. - **Camera:** close, slow and slightly weighted. Shallow focus is suggested with soft foreground particles. - **Type:** one humanist sans-serif, bundled locally, [...]

### Technical
- **Technical plan**: **Designed for Intel UHD Graphics**
- **Production order and checks**: 1. Build the frame clock, capture script and encoder, tested with a placeholder scene. 2. Block all five shots with simple shapes to settle timing and camera. 3. Build the snailfish and amphipods first, since they carry the film. 4. Add the seabed, tubeworms, snow, lighting, captions and sound. 5. Review stills from each shot at full size, plus the frames around every transition. Check that [...]

### Lines that mention the render machine or graphics hardware
- **Designed for Intel UHD Graphics**
- Short, light draw calls also reduce the risk of Windows resetting the GPU driver during a slow frame.
- Headless Chromium draws each frame, waits for the GPU, and saves a PNG.
- The script checks the reported GPU name and stops if Chromium has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.000 |
| Triangles | 400,000 | 0.000 |
| Particles | 6,000 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.500 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.000 |
| Full-screen passes | 4 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.071** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.5 s | 49.2 s | 30.9 s | 2 | 836 | 0 | 5,350 | 3,104 | $0.1137 |
| 2 | 5.4 s | 5.2 s | 3.4 s | 4 | 5,623 | 836 | 501 | 206 | $0.0552 |
| 3 | 5.6 s | 5.4 s | 5.6 s | 4 | 530 | 6,459 | 477 | 0 | $0.0151 |
| **Total** | 60.6 s | 59.9 s |  | 10 | 6,989 | 7,295 | 6,328 | 3,310 | $0.1840 |
