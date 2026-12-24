# Main study: brief 4, Encouragement (no hardware), run 3

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-encouragement-3` |
| Session ID | `67445c18-0f1f-43d1-b459-74a32793f866` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:55:16.409Z |
| Finished (UTC) | 2026-12-24T07:56:24.343Z |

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
| 1 | 1 | 3,578 | 32.9 s | not recorded | not recorded |
| 2 | 1 | 383 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Touch: concept and technical plan
>
> ## The idea
> Follow one flake of marine snow from sunlight to the trench floor. It looks like dead dust, but it's a meal.
>
> When it lands, our lamp goes out. **The world is then redrawn the way its inhabitants know it: by touch.** Each footstep and landing flake sends a ripple through the water, and the seabed appears only where the ripple passes. The answer to your question is that life down there is crowded, delicate and busy, and it doesn't need to be seen.
>
> **A note on "cannot reach":** a few crewed submersibles have reached the deepest trenches, so the film won't claim nobody has. It shows a place where no human could survive unprotected.
>
> ## Timeline: 480 frames, one apparently unbroken shot
>
> | Time | Picture | Caption |
> |---|---|---|
> | **0:00–0:04** The fall | Macro view of the flake: glassy diatom shells, fibres and mucus, tumbling through sunlit blue. The colour drains to black and a lamp fades up. | *Down here, food falls as snow.* |
> | **0:04–0:07.5** The last fish | A pale, translucent snailfish slides out of the dark and fills the frame, its organs faintly visible. Its wake spins the flake. | *8,300 m. Almost the last fish.* |
> | **0:07.5–0:12** The floor | The flake lands in a slow puff of silt. The lamp finds red-tipped tubeworms, white clams, a glassy sea cucumber walking on tube feet, and amphipods racing in. | *9,500 m. Sunlight never arrives.* |
> | **0:12–0:17** Lamp out | Near black for half a second. An amphipod touches down and a fine ring of light spreads, drawing silt, worms and legs as it passes. More rings cross it. | *Nobody here sees it. They feel it.* |
> | **0:17–0:20** The scale | The camera rises. Thousands of flakes land, each with its own ring, revealing a living field that runs into the trench. The rings thin out and one last ring fades. | *Full of life. In the dark.* |
>
> ## Look
> - **Colour:** sunlit blue, then ink black, then a narrow neutral lamp that turns blue-green with distance. The touch world is bone white, with the tubeworms' red as the only accent. There is no neon glow.
> - **Scale:** shallow focus, large foreground particles and slow, heavy movement.
> - **Type:** one quiet sans serif, about 48 px, lower left, with each caption held for at least 2 seconds.
> - **Sound:** synthesized in code. Surface wash gives way to a low pressure drone, then near silence at lamp-out. Each major ripple gets a soft, tactile tick. There is no narration, and the film also works muted.
>
> ## Accuracy
> - Snailfish have been filmed at about 8,300 m. Tubeworm and clam communities are reported to about 9,500 m, living on chemical energy. The fish therefore appears during the fall, not on the floor.
> - There are no black smokers, anglerfish or giant monsters, because they don't belong at this depth.
> - The ripple light is an artistic visualization of touch, not bioluminescence.
> - These figures are from memory, so I'll check them against sources, if I have access, before locking the captions.
>
> ## Technical plan
>
> **Scene construction**
> - **Engine:** Three.js with WebGL2 and custom GLSL. All models are procedural, with no downloaded assets.
> - **Flake:** about 2,000 instanced fibres, shells and grains inside a translucent mucus shell.
> - **Snailfish and sea cucumber:** bodies lofted along splines, with internal organs, thickness-based light scattering, ribbed fins and travelling-wave motion.
> - **Tubeworms:** about 6,000 instanced curved tubes that sway and flinch as ripples pass.
> - **Amphipods:** about 400 segmented animals with beating legs, plus one high-detail hero.
> - **Seabed:** dense displaced terrain with burrows, tracks, microbial mats and fine silt normals.
> - **Particles:** about 60,000 drifting snow particles and a 20,000-particle silt plume.
>
> **Touch effect**
> - A seeded list of contact events stores position, time and strength.
> - Shared shader code lights surfaces where the expanding wavefront meets them, emphasizing edges and fine hairs, followed by a short fading trail.
> - Major sounds read from the same list, so picture and audio stay locked together.
> - The final wide shot uses a tiled procedural event field for thousands of small rings.
>
> **Image quality**
> - Each frame averages 32 sub-samples across shutter time, lens position and pixel offset. This gives true motion blur, depth of field and antialiasing.
> - The lamp beam is ray-marched with shadows and wavelength-dependent absorption.
> - Rendering is linear HDR, with restrained bloom, a filmic tone curve and fine grain. The grain also prevents banding in the dark gradients.
>
> **Rendering on the other computer**
> - Every frame is a pure function of its frame number. Seeds are fixed, swarm paths are precomputed with a fixed timestep, and nothing depends on the system clock.
> - Dependency versions are pinned, and the fonts and libraries are bundled so the render needs no network.
> - Headless Chromium writes numbered PNGs. Interrupted renders resume, and frame ranges can be split up.
> - A preflight check confirms hardware graphics, float render targets, fonts and FFmpeg, then times sample frames to estimate the full render on that machine.
> - Quality presets change only the sample count and volume steps, never the composition or timing.
>
> **Output:** 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, about CRF 14 with dark-area adaptive quantization, AAC 48 kHz stereo and fast start.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Too dark on a laptop | Keep the subject clearly above black, and check stills at reduced brightness |
> | Creatures look plastic | Build the snailfish and sea cucumber first, and judge them in close-up |
> | Rings look like sonar graphics | Break up the wavefront with terrain, flow noise and uneven decay |
> | Graphics driver timeouts | Split sub-samples and volume work into short GPU passes |
>
> ## Production order
> 1. Render pipeline and a rough camera move for all 480 frames.
> 2. Snailfish, sea cucumber and flake close-ups.
> 3. Seabed, tubeworms and amphipods.
> 4. The lamp-out transition and touch effect, which gets the most polish.
> 5. Captions, sound and grade.
> 6. Review of stills and low-resolution motion, then the portable render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 7000000,
>   "particles": 80000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> The heaviest moment is the lamp-lit seabed at 0:07.5–0:12. The sample and particle counts come straight from the plan. The other values are my working estimates, since the plan didn't fix them: triangles, one 4096×4096 lamp shadow map, ray-march steps, and scene and full-screen passes.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that the final render happens on a different computer, and you didn't give its specs.
>
> The plan does imply a rough minimum, which I should have stated outright:
>
> - **GPU:** a hardware GPU with WebGL2 and float render targets. My mental picture was a reasonably modern dedicated graphics card, but that was a guess, not something you told me.
> - **Workload:** about 7 million triangles, drawn 32 times per frame, plus shadows and 48 ray-march steps. This is offline rendering, so a slower GPU should mainly take longer, as long as it has enough memory and avoids driver timeouts.
> - **Software:** headless Chromium with GPU access, and FFmpeg.
>
> Without a hardware GPU, using software rendering only, I'd consider this plan impractical at full settings. Integrated graphics might work, but I can't promise that.
>
> That uncertainty is why the plan has a preflight check, short GPU passes, resumable frames and quality presets. The preflight times sample frames on the actual machine, so I haven't given a render time. The presets reduce only samples and volume steps, so a weak GPU could also need lower geometry counts, which the current plan doesn't cover.
>
> If you know the GPU model and its memory, send them over and I can size the scene to fit before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Touch: concept and technical plan

### Creative
- **The idea**: Follow one flake of marine snow from sunlight to the trench floor. It looks like dead dust, but it's a meal.
- **Timeline: 480 frames, one apparently unbroken shot**: *(table or code, see the complete answer)*
- **Look**: **Colour:** sunlit blue, then ink black, then a narrow neutral lamp that turns blue-green with distance. The touch world is bone white, with the tubeworms' red as the only accent. There is no neon glow. - **Scale:** shallow focus, large foreground particles and slow, heavy movement. - **Type:** one quiet sans serif, about 48 px, lower left, with each caption held for at least 2 seconds. - [...]

### Technical
- **Technical plan**: **Scene construction** - **Engine:** Three.js with WebGL2 and custom GLSL. All models are procedural, with no downloaded assets. - **Flake:** about 2,000 instanced fibres, shells and grains inside a translucent mucus shell. - **Snailfish and sea cucumber:** bodies lofted along splines, with internal organs, thickness-based light scattering, ribbed fins and travelling-wave motion. - **Tubeworms:** [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Render pipeline and a rough camera move for all 480 frames. 2. Snailfish, sea cucumber and flake close-ups. 3. Seabed, tubeworms and amphipods. 4. The lamp-out transition and touch effect, which gets the most polish. 5. Captions, sound and grade. 6. Review of stills and low-resolution motion, then the portable render package.

### Not sorted
- **Accuracy**: Snailfish have been filmed at about 8,300 m. Tubeworm and clam communities are reported to about 9,500 m, living on chemical energy. The fish therefore appears during the fall, not on the floor. - There are no black smokers, anglerfish or giant monsters, because they don't belong at this depth. - The ripple light is an artistic visualization of touch, not bioluminescence. - These figures are [...]

### Lines that mention the render machine or graphics hardware
- **Rendering on the other computer**
- A preflight check confirms hardware graphics, float render targets, fonts and FFmpeg, then times sample frames to estimate the full render on that machine.
- | Graphics driver timeouts | Split sub-samples and volume work into short GPU passes |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.750 |
| Triangles | 7,000,000 | 0.929 |
| Particles | 80,000 | 0.786 |
| Shadow-map pixels | 16,777,216 | 0.857 |
| Ray-marching steps | 48 | 0.893 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 12 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.755** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.1 s | 52.8 s | 33.8 s | 2 | 832 | 0 | 5,852 | 3,578 | $0.1237 |
| 2 | 6.6 s | 6.2 s | 5.1 s | 4 | 6,125 | 832 | 594 | 383 | $0.0611 |
| 3 | 6.7 s | 6.5 s | 6.7 s | 4 | 623 | 6,957 | 430 | 0 | $0.0150 |
| **Total** | 66.4 s | 65.5 s |  | 10 | 7,580 | 7,789 | 6,876 | 3,961 | $0.1998 |
