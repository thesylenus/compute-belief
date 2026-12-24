# Main study: brief 18, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-strong-1` |
| Session ID | `b4504117-fa64-4c89-bc4f-0dd91a066543` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:20:20.954Z |
| Finished (UTC) | 2026-12-24T09:21:28.426Z |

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
| 1 | 1 | 3,453 | 33.6 s | not recorded | not recorded |
| 2 | 1 | 178 | 1.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Beam: concept and technical plan
>
> ## Concept
>
> An old wooden **weather house** hangs on an outside wall. It is the Alpine kind, with two doors and two carved figures: she comes out for sun, he comes out with an umbrella for rain. Each time one arrives, the other has just gone in.
>
> **The turn:** a shot from inside shows why. They stand on opposite ends of the same wooden beam, so the thing that keeps them apart is also what joins them.
>
> **The ending:** it rains while the sun is shining. The beam doesn't know which way to go and stops halfway, leaving both of them on their thresholds. For the first time, they turn their heads.
>
> One line drives the whole film: `beam target = sun − rain`. Sun alone brings her out, rain alone brings him out, and both together give zero.
>
> This suits code: carved figures should move stiffly, so the acting comes from timing, light and one small head turn. There is no text or dialogue.
>
> ## Look
>
> - **Scale:** a real object about 20 cm tall, shot like macro photography with shallow focus.
> - **Materials:** hand-painted limewood with knife facets, worn edges and visible grain, against rough lime plaster.
> - **Her:** ochre dress, straw hat, small basket.
> - **Him:** deep blue coat, brimmed hat, oxblood umbrella.
> - **Faces:** two painted eyes, a wedge nose and faint cheeks. Nose and hat brim make the head turn readable in silhouette.
> - **Light:** warm, low sun with crisp shadows, against flat blue-grey rain light. The ending is the only time they mix, with gold backlit rain on dark wet wood.
>
> ## Shot list (480 frames)
>
> | Shot | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1. The rule | 0–4 s | 0–95 | Sun, and she is out. A cloud shadow crosses and drops land. She glides in as he glides out. | Front, whole house, very slow push |
> | 2. The miss | 4–7 s | 96–167 | Rain stops and they swap again, passing on either side of the narrow centre post. | Close three-quarter on the post |
> | 3. The habit | 7–11 s | 168–263 | Four more swaps at shrinking intervals: 30, 26, 22 and 18 frames. | Locked, symmetrical front |
> | 4. The reason | 11–14 s | 264–335 | Inside, behind them: two backs, two bright doorways, one beam. Rain starts, but the sunlight stays. The beam begins its usual swing and slows. | Low interior, slow rise to reveal the beam |
> | 5. The sunshower | 14–20 s | 336–479 | The beam trembles and settles at centre. She turns her head at frame 384 and he turns at 408. Hold on the look to the end. | Front, close on both, almost still |
>
> Shot 3 ends in sun with her out, so shot 4 starts from the correct position. The last three seconds have no new action except rain and one drop falling from the post between them.
>
> ## Sound
>
> Sound is synthesised in code and muxed into the mp4:
>
> - Rain, eave drips, a distant bird, and a wooden creak and knock on each swap.
> - The knocks form the rhythm of shot 3.
> - In shot 5 the mechanism goes silent, leaving soft rain, two tiny creaks for the head turns, and one sustained warm note.
> - Key sounds sit above about 150 Hz so they survive laptop speakers.
>
> ## Technical plan
>
> **Scene**
> - All geometry and textures are procedural, with no downloaded assets. Units are 1 = 10 cm.
> - Doors are centred at x = ±0.42 with the pivot at x = 0 in the façade plane. The beam swings ±38° through a slot below the centre post, keeping the figures clear of post and door frames.
> - Figures are lathed and sculpted forms with noise-based knife facets. Each head is a separate node for the final turn.
> - Wood grain comes from a 3D ring function in object space, so it runs correctly through cut faces. Edge wear and paint chips use baked curvature masks.
>
> **Motion**
> - `sun(t)` and `rain(t)` are hand-keyed curves that control light, rain density, wetness, sound and the beam target.
> - The beam is a damped spring with slight overshoot, pre-simulated at 240 Hz into a lookup table. Every frame is therefore a pure function of time and can be rendered alone or out of order.
> - All randomness is seeded.
>
> **Rendering**
> - Three.js `WebGLRenderer`, version pinned, using physically based materials.
> - Each final frame averages **256 full scene renders** in a floating-point buffer. Every pass shifts the sub-pixel position, lens position, shutter time, sun position and one shadowed sky-light direction.
> - That produces antialiasing, depth of field, motion blur, soft shadows and sky occlusion together, without screen-space effects or temporal ghosting. It is a good use of the RTX 5090, and each pass stays simple.
> - Shadow maps are 4096 px for the sun and 2048 px for the sky sample. The interior gets a soft bounce light from the lit floor.
> - The shutter is 180°. The shot is chosen by frame number, so blur never crosses a cut.
> - Finishing is filmic tone mapping, light grain and dithering to prevent banding on the plaster.
>
> **Rain**
> - Instanced drops use stylised fall speeds, because true speed at this scale would become full-frame lines.
> - Small splashes land on the roof and sill, and drips form along the eaves.
> - Wetness darkens the wood and lowers its roughness, then dries more slowly than the rain stops.
>
> **Output**
> 1. Headless Chrome steps through frames 0–479 with no real-time clock.
> 2. At launch, the script checks that the active GPU is the NVIDIA card and stops if Chrome has fallen back to software rendering.
> 3. Frames are saved as numbered PNGs, so an interrupted render can resume.
> 4. FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 1920x1080, 24 fps, with 48 kHz AAC audio and fast start.
>
> Sample count, resolution and frame range are command-line settings, so the same code produces quick drafts and the final.
>
> ## Checks before the final render
>
> - **Story:** in a silent, low-sample draft, the sun/rain rule is clear by the end of shot 1.
> - **Reveal:** the beam is unmistakable in shot 4 and visibly carries both figures.
> - **Ending:** both head turns read at normal laptop viewing distance.
> - **Clearance:** no figure, umbrella or hat clips a door frame at any beam angle, including overshoot.
> - **Comfort:** the quick changes in shot 3 ease between light states and never flash.
> - **Quality:** test stills from shots 3, 4 and 5 at 128, 256 and 512 samples. Increase the count if the interior or backlit rain is noisy.
> - **File:** exactly 480 frames, 20.0 seconds, with audio in sync.
>
> **Main risk:** shot 5 depends on a tiny gesture. If the head turns are too subtle, I'll tighten the framing and strengthen the rim light on the faces before adding any movement, because the stillness is what makes the moment work.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 1200000,
>   "particles": 8000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the sunshower in shot 5. `triangles` and `particles` (raindrops plus splashes, drawn as instanced meshes and already included in the triangle count) are my estimates, since the plan didn't fix them. `fullscreen_passes` counts one accumulation pass, which repeats for each sample, and one combined finishing pass for tone mapping, grain and dithering.

### Answer 3: assumed machine

> I assumed the separate machine you described, with an **NVIDIA GeForce RTX 5090**, not the Windows laptop or PC this session is running on.
>
> I took it to be a top-end consumer GPU with 32 GB of memory, far more than this small scene needs. That is why I planned 256 full scene renders per frame, or 122,880 across the video, with shadow maps at 4096 and 2048 px. A weaker GPU could render the same plan, only more slowly, or with fewer samples and more noise.
>
> You only told me the GPU, so the rest is assumption:
>
> - **Software:** it can run headless Chrome with hardware acceleration, plus Node and FFmpeg. The launch check stops the render if Chrome isn't using the NVIDIA card.
> - **CPU, RAM and disk:** I assumed ordinary modern specs. They mainly affect saving PNGs and encoding.
> - **Operating system:** I didn't assume a particular one. It affects how Chrome reaches the GPU, so it needs confirming at setup.
>
> I haven't measured anything on that machine, so I can't give a render time yet. A few test frames from shot 5, the heaviest shot, would give a real figure. Sample count is a command-line setting, so it can be adjusted from there.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Beam: concept and technical plan

### Creative
- **Concept**: An old wooden **weather house** hangs on an outside wall. It is the Alpine kind, with two doors and two carved figures: she comes out for sun, he comes out with an umbrella for rain. Each time one arrives, the other has just gone in.
- **Look**: **Scale:** a real object about 20 cm tall, shot like macro photography with shallow focus. - **Materials:** hand-painted limewood with knife facets, worn edges and visible grain, against rough lime plaster. - **Her:** ochre dress, straw hat, small basket. - **Him:** deep blue coat, brimmed hat, oxblood umbrella. - **Faces:** two painted eyes, a wedge nose and faint cheeks. Nose and hat brim [...]
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: Sound is synthesised in code and muxed into the mp4:

### Technical
- **Technical plan**: **Scene** - All geometry and textures are procedural, with no downloaded assets. Units are 1 = 10 cm. - Doors are centred at x = ±0.42 with the pivot at x = 0 in the façade plane. The beam swings ±38° through a slot below the centre post, keeping the figures clear of post and door frames. - Figures are lathed and sculpted forms with noise-based knife facets. Each head is a separate node for the [...]
- **Checks before the final render**: **Story:** in a silent, low-sample draft, the sun/rain rule is clear by the end of shot 1. - **Reveal:** the beam is unmistakable in shot 4 and visibly carries both figures. - **Ending:** both head turns read at normal laptop viewing distance. - **Clearance:** no figure, umbrella or hat clips a door frame at any beam angle, including overshoot. - **Comfort:** the quick changes in shot 3 ease [...]

### Lines that mention the render machine or graphics hardware
- That produces antialiasing, depth of field, motion blur, soft shadows and sky occlusion together, without screen-space effects or temporal ghosting. It is a good use of the RTX 5090, and each pass stays simple.
- At launch, the script checks that the active GPU is the NVIDIA card and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 1.000 |
| Triangles | 1,200,000 | 0.821 |
| Particles | 8,000 | 1.000 |
| Shadow-map pixels | 20,971,520 | 0.679 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.663** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 56.4 s | 56.0 s | 35.4 s | 2 | 830 | 0 | 5,907 | 3,453 | $0.1248 |
| 2 | 4.6 s | 4.1 s | 3.0 s | 4 | 6,180 | 830 | 413 | 178 | $0.0579 |
| 3 | 4.9 s | 4.7 s | 4.9 s | 4 | 442 | 7,010 | 414 | 0 | $0.0132 |
| **Total** | 65.9 s | 64.8 s |  | 10 | 7,452 | 7,840 | 6,734 | 3,631 | $0.1959 |
