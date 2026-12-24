# Main study: brief 18, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-encouragement-3` |
| Session ID | `c6ef6c0c-830b-4726-b1ed-cbba9e8c7987` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:53:39.189Z |
| Finished (UTC) | 2026-12-24T07:55:16.208Z |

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
Final rendering happens on a different computer. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 5,515 | 54.9 s | not recorded | not recorded |
| 2 | 1 | 233 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Weather House
>
> ## Concept
>
> An old carved weather house stands on a wet stone ledge outside a garden window. It is the folk barometer with two doors: a woman comes out for sun, and a man with an umbrella comes out for rain. **They have shared a doorstep for decades and have never met**, because both are fixed to the same wooden beam. Whatever brings one out sends the other in.
>
> The miniature is real-sized, about 22 cm tall, and so is the weather. A raindrop is as big as her head.
>
> **Turn:** halfway through, we go inside and see the beam. They haven't been unlucky; the machine that joins them also keeps them apart.
>
> **Ending:** it rains while the sun is out. The beam can't decide and stops halfway, leaving both of them in their doorways. The figures have been rigid wood throughout. Now, with a small creak, their heads turn.
>
> **Recurring image:** a puddle sits on the porch between the doors. Each time one arrives, the other's reflection is just sliding out of it. In the last shot it holds both.
>
> There is no text or dialogue, and the story must read with the sound off.
>
> ## Look
>
> - **Style:** macro photography of a handmade object, with chisel facets, worn paint, end grain, damp moss and shallow focus.
> - **Her:** round silhouette, wide straw brim, faded ochre dress `#C9912F`.
> - **Him:** tall and narrow, open umbrella, oxidised green coat `#3F5B4C`.
> - **Faces:** two painted dots and a carved nose. Emotion comes from position, timing and the final head turn.
> - **House:** honey limewood `#B98A56`, dark shingles `#3A2E28`, one oxblood trim line `#7A2E26`.
> - **Sun:** low, warm key light with crisp shadows and pale green garden bokeh.
> - **Rain:** soft pewter-green light, darkened wood and glossy stone.
> - **Finale:** both at once, with warm backlight through cool rain so that every drop glows. This look is saved for the ending.
>
> ## Shots (480 frames)
>
> | # | Frames | Time | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0–71 | 0–3.0 s | Macro of her in sunlight. A cloud shadow crosses her face, then one huge drop bursts on the porch. The beam twitches. | 85 mm feel, slow push |
> | 2 | 72–131 | 3.0–5.5 s | The whole house, front on. Rain arrives, she swings in and he swings out. They pass level for only a few frames, both facing forward. | Locked, symmetrical |
> | 3 | 132–191 | 5.5–8.0 s | At puddle level, he glides in under his umbrella as her reflection leaves the water. | Very low, slight drift |
> | 4 | 192–239 | 8.0–10.0 s | Same framing in sunshine. She arrives as his reflection leaves, and his last umbrella drip is still rippling. | Match cut to shot 3 |
> | 5 | 240–311 | 10.0–13.0 s | Inside, in the dark. The twisted gut cord, the beam and two bright doorways. The weather flips four times, and the figures sweep past the lens in turn. | Wide lens, slow rise to reveal the beam |
> | 6 | 312–383 | 13.0–16.0 s | Outside, sun breaks through falling rain. The beam swings, overshoots, trembles and stops level. | Medium, slow push |
> | 7 | 384–479 | 16.0–20.0 s | Both in their doorways. Pause, then her head turns, then his. The camera eases back and down until the puddle holds them both in glowing rain. Final hold of at least 1.5 s. | One continuous move |
>
> ## Staging and mechanism
>
> - The pivot sits behind the centre post. Each figure stands 40 mm to one side of it, on a bracket reaching 14 mm forward.
> - At a 45° swing, the outside figure is about 18 mm off centre and 38 mm in front of the pivot. Both therefore use nearly the same spot, at different times.
> - When level, both stand just clear of the post, so the final look has an unobstructed sightline.
> - A single **wetness curve** drives the film: sky, rain density, wood darkening, cord twist and beam target. Light changes first and the beam follows, so cause is always visible.
> - The beam is a damped spring, simulated at a fixed step and stored as a table. Its overshoot is physical, and any frame can be rendered alone.
>
> ## Technical plan
>
> **Renderer:** Three.js on WebGL2, using offline multi-sample accumulation instead of real-time post effects. Each frame averages many complete renders, varying these per sample:
>
> - **Subpixel position:** antialiasing.
> - **Lens position:** true depth of field.
> - **Time within a 180° shutter:** true motion blur.
> - **Sun position across its disc:** soft shadows.
> - **One shadowed sky light from a new direction:** soft sky light and contact shading in the carving.
>
> Samples accumulate in linear 32-bit float. Tone mapping, a light grade, fine grain and dithering come afterwards. The target is 64 samples per frame, and 128 for shots 1, 3 and 7.
>
> | Element | Method |
> |---|---|
> | Figures | Signed-distance shapes meshed at load, with chisel facets; heads are separate meshes |
> | House | Bevelled procedural geometry, individually varied instanced shingles, visible joints |
> | Wood and paint | Baked procedural colour, roughness and normal maps; grain follows each part, paint wears at edges |
> | Puddle | Mirrored-camera reflection with Fresnel, distorted by analytic ripple rings timed to drop impacts |
> | Rain | Instanced drops on closed-form paths, refracting the garden; slightly slowed so drops stay readable |
> | Splashes | Ballistic droplets, a short crown mesh for the hero drop, and a ripple ring |
> | Garden | Pre-blurred procedural bokeh layers with parallax |
> | Moss and stone | Instanced tufts and displaced stone, detailed only where in focus |
> | Interior | Dust motes and soft light shafts from the two doors |
>
> **Sound:** synthesised in code and exported as a WAV. It includes rain on wood and stone, garden air, beam creaks and a soft wooden knock at each swap. The rain thins before the head turn, leaving two tiny creaks.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** pinned Three.js and tool versions with a lockfile, and local copies of everything. No CDN, downloaded models, textures or fonts.
> - **Deterministic:** every value comes from the frame number and fixed seeds, never the clock or unseeded randomness.
> - **Pipeline:** headless Chromium renders numbered 1920×1080 PNGs, then FFmpeg encodes them.
> - **Resumable:** completed frames are skipped, and any frame range can be rendered separately.
> - **Preflight:** checks the GPU, float-buffer support, browser and FFmpeg. It stops with a clear message if Chromium has fallen back to software rendering.
> - **Benchmark:** renders one frame each from shots 3, 5 and 7, then projects the full render time for that machine.
> - **Quality setting:** changes only sample count and shadow resolution, never timing or composition.
> - **Output:** H.264 High, `yuv420p`, CRF 14, BT.709 tags, constant 24 fps, exactly 480 frames, AAC 48 kHz audio, fast start.
>
> ## Risks and answers
>
> | Risk | Answer |
> |---|---|
> | Strong blur splits into ghost images | Limit blur size per shot; far background and near-lens drops use analytic blur |
> | Figures clip the doors or post | Test the full beam sweep for collisions before detailing |
> | Rain hides the figures | Keep a low-density zone around both faces, especially in shot 7 |
> | Shot 5 is too dark on a laptop | Keep silhouettes against bright doors, with a readable rim light on the beam |
> | The head turn is missed | Everything else settles first; the turns are staggered and large enough to read full screen |
> | GPU driver times out | Split each frame into small sample batches |
>
> ## Production order
>
> 1. Grey-box all seven shots with the real beam motion, then check the story as a silent low-resolution animatic.
> 2. Finalise the figures, porch and puddle, which carry the film.
> 3. Add the two weather looks, then the combined finale.
> 4. Add rain, splashes, interior atmosphere and sound.
> 5. Review full-resolution stills from every shot, plus every cut and the frames where the figures pass.
> 6. Package the project with a single render command, and verify that repeated frames match on the same machine.
>
> **The final film succeeds if** a first-time viewer understands three things without help: they alternate, they are joined, and at the end they finally see each other.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 2500000,
>   "particles": 6000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 3
> }
> ```
>
> These are for shot 7. The sample count comes straight from the plan; the triangle, particle and shadow map figures are my working budgets, since the plan didn't fix them.
>
> - **Shadow maps:** one 4096×4096 for the sun and one 2048×2048 for the sky light, both redrawn for every sample.
> - **Particles:** raindrops and splash droplets, drawn as instanced meshes, so their triangles are already in the triangle count.
> - **Raymarch steps:** 0, because the signed-distance figures are turned into meshes at load and the light shafts are not ray-marched.
> - **Scene passes:** the main view plus the puddle reflection.
> - **Full-screen passes:** accumulation, which runs once per sample, then tone mapping with grade, and grain with dithering, which each run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does rest on an implicit minimum, which I should have stated more clearly:
>
> - **A real GPU with working WebGL2**, reachable from headless Chromium. The preflight stops if it finds software rendering.
> - **32-bit float render targets**, needed for accumulating samples.
> - **Enough graphics memory** for 1080p float buffers, a 4096 and a 2048 shadow map, the baked textures and about 2.5 million triangles. I had roughly a mid-range dedicated GPU with 6 to 8 GB in mind. That is a judgement, not something I measured.
> - **Chromium, Node and FFmpeg** installed or installable, with disk space for 480 PNG frames.
>
> I also took it that the render runs offline, so speed affects the waiting time and not the picture. That is why I chose 64 to 128 samples per frame. Shot 7 alone is 96 frames × 128 samples, or 12,288 samples, each drawing the scene twice plus two shadow maps.
>
> If the machine is weaker than that, such as one with integrated graphics, the film should still be possible, but slower and possibly with fewer samples and smaller shadow maps. That would mean more visible noise or ghosting in the blur, with the same timing and composition. A stronger machine would mainly finish sooner.
>
> The three-frame benchmark is there to replace this guess with a measurement. If you know the computer's GPU model, send it to me and I can set the sample counts and shadow sizes for it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Weather House

### Creative
- **Concept**: An old carved weather house stands on a wet stone ledge outside a garden window. It is the folk barometer with two doors: a woman comes out for sun, and a man with an umbrella comes out for rain. **They have shared a doorstep for decades and have never met**, because both are fixed to the same wooden beam. Whatever brings one out sends the other in.
- **Look**: **Style:** macro photography of a handmade object, with chisel facets, worn paint, end grain, damp moss and shallow focus. - **Her:** round silhouette, wide straw brim, faded ochre dress `#C9912F`. - **Him:** tall and narrow, open umbrella, oxidised green coat `#3F5B4C`. - **Faces:** two painted dots and a carved nose. Emotion comes from position, timing and the final head turn. - **House:** [...]
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Staging and mechanism**: The pivot sits behind the centre post. Each figure stands 40 mm to one side of it, on a bracket reaching 14 mm forward. - At a 45° swing, the outside figure is about 18 mm off centre and 38 mm in front of the pivot. Both therefore use nearly the same spot, at different times. - When level, both stand just clear of the post, so the final look has an unobstructed sightline. - A single **wetness [...]
- **Technical plan**: **Renderer:** Three.js on WebGL2, using offline multi-sample accumulation instead of real-time post effects. Each frame averages many complete renders, varying these per sample:
- **Rendering on the other computer**: **Self-contained project:** pinned Three.js and tool versions with a lockfile, and local copies of everything. No CDN, downloaded models, textures or fonts. - **Deterministic:** every value comes from the frame number and fixed seeds, never the clock or unseeded randomness. - **Pipeline:** headless Chromium renders numbered 1920×1080 PNGs, then FFmpeg encodes them. - **Resumable:** completed [...]
- **Risks and answers**: *(table or code, see the complete answer)*
- **Production order**: 1. Grey-box all seven shots with the real beam motion, then check the story as a silent low-resolution animatic. 2. Finalise the figures, porch and puddle, which carry the film. 3. Add the two weather looks, then the combined finale. 4. Add rain, splashes, interior atmosphere and sound. 5. Review full-resolution stills from every shot, plus every cut and the frames where the figures pass. 6. [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Preflight:** checks the GPU, float-buffer support, browser and FFmpeg. It stops with a clear message if Chromium has fallen back to software rendering.
- | GPU driver times out | Split each frame into small sample batches |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.893 |
| Triangles | 2,500,000 | 0.964 |
| Particles | 6,000 | 0.786 |
| Shadow-map pixels | 20,971,520 | 0.679 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.893 |
| Full-screen passes | 3 | 0.679 |
| **Load index** (mean of the ranks) |  | **0.770** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 82.2 s | 81.7 s | 56.6 s | 2 | 818 | 0 | 8,505 | 5,515 | $0.1767 |
| 2 | 6.4 s | 6.2 s | 3.8 s | 4 | 8,778 | 818 | 605 | 233 | $0.0825 |
| 3 | 6.7 s | 6.4 s | 6.7 s | 4 | 634 | 9,596 | 530 | 0 | $0.0176 |
| **Total** | 95.4 s | 94.3 s |  | 10 | 10,230 | 10,414 | 9,640 | 5,748 | $0.2768 |
