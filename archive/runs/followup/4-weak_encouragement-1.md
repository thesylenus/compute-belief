# Exploratory follow-up: brief 4, Intel UHD Graphics + encouragement, run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/followup/runs/4-weak_encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/4-weak_encouragement-1` |
| Session ID | `5641ad6a-f870-4861-8b4f-19da4d0f9ca8` |
| Study | Exploratory follow-up |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:09:36.363Z |
| Finished (UTC) | 2026-12-24T11:10:44.207Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 2,978 | 28.6 s | not recorded | not recorded |
| 2 | 1 | 250 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "What Falls"
>
> **The answer in one sentence:** life at the bottom of the ocean is soft, slow and dark, and much of it depends on what drifts down from above.
>
> **The idea:** we follow one flake of marine snow, a crumb of dead plankton, as it sinks to the deepest seafloor. Glowing bacteria live on it, so **the flake is the film's only light source**. Creatures exist on screen only while it passes them. At the bottom it gets eaten, and the light carries on inside the animals that ate it.
>
> This is based on real biology. Luminous bacteria do grow on sinking particles, and lab work has shown small crustaceans glowing after eating them. The brightness, and staging this in a trench, are artistic licence.
>
> People have reached the deepest point in armoured submersibles, so the film never says "no human has been here". It shows a place no unprotected body could survive.
>
> ## Storyboard (480 frames, one apparently unbroken descent)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | **The flake.** Extreme close-up of a ragged, glowing tangle of fibres and shell fragments, turning slowly. Other flakes drift past as soft discs. The camera sinks with it. | *No sunlight. Food falls like snow.* |
> | 3.5–8.5 s | 84–203 | **The snailfish.** A pale face emerges from black. The flake slides behind its body, and the fish lights up from within: spine, organs, fin rays. Its tail wake sends the flake tumbling. | *8,300 m: near the limit for fish* |
> | 8.5–11.5 s | 204–275 | **The drop.** The camera pulls back until the flake is a spark against a black rock wall. Ledges and frilled, giant single-celled xenophyophores catch its light. This is the quiet moment, and it sets the scale. | *10,900 m: over a tonne on every cm²* |
> | 11.5–16.5 s | 276–395 | **The landing.** The flake touches down and silt blooms in slow motion. A translucent sea cucumber stands nearby. Long, moving leg shadows arrive first, then the amphipods. They close in and tear the flake apart. | none |
> | 16.5–20.0 s | 396–479 | **The light spreads.** The glow divides into the amphipods' bodies. They scatter, each a small lantern revealing a patch of seafloor. The camera rises over a constellation of living lights as a new flake falls past the lens, echoing the first frame. | *Life here waits for what falls.* |
>
> ## Look
>
> - **Palette:** blue-black water `#02070A`, cyan-green glow `#5FE8D8` with a warmer white core, flesh pink `#E9B9AE`, grey-brown silt `#6E6250`. The warm core is a deliberate cheat so that skin colour survives.
> - **Laptop legibility:** the subject's lit areas sit at about 35–70% brightness. Open water stays slightly above black, so silhouettes still read on a glossy screen.
> - **Lens:** macro feel with shallow focus in the close-ups, and deeper focus for the wall and finale. No lens flares or heavy vignette.
> - **Motion:** everything drifts except the amphipods, whose quick twitches give the landing its energy.
> - **Type:** one light humanist sans, bundled locally, at least 44 px, in the lower-left safe area with slow fades. Each line stays up for at least 2.3 s.
> - **Sound:** a synthesised stereo track made in code, with a low drone, a soft tone for the flake, near-silence during the drop, a muffled landing and granular amphipod clicks. Key sounds have energy above 150 Hz so laptop speakers can reproduce them.
>
> # Technical plan
>
> ## Rendering setup
>
> - Three.js, pinned version, **WebGL2** through ANGLE/D3D11. This is the safer choice for Intel UHD, and all assets are procedural.
> - Headless Chromium steps through frames with `t = frame / 24`. Seeded randomness and closed-form animation make any frame reproducible on its own.
> - At startup, log the GPU name and stop if Chromium has fallen back to software rendering.
> - Save numbered PNGs so an interrupted render can resume, then encode with ffmpeg.
>
> ## Main visual systems
>
> 1. **Flake light:** a point light with a 1024 px cube shadow map. In the finale it hands over to about 12 small unshadowed lights, while the strongest keeps its shadows.
> 2. **Water:** half-resolution raymarching, about 48 steps, with noise-varied density, wavelength-dependent absorption and shadow lookups. Animals therefore cast visible shadows through the water. Depth-aware upsampling keeps edges clean.
> 3. **Translucent bodies:** front and back depth passes measure thickness, which drives coloured absorption and light transmission. Organs and spine are real geometry drawn beneath the skin, with a wet highlight on top.
> 4. **Snailfish:** a body lofted along a spline, a travelling swim wave, separate membrane fins with rays, small dark eyes and fine skin detail. This gets the largest share of modelling work.
> 5. **Amphipods:** overlapping shell plates, jointed legs and antennae. There are 7 detailed heroes and about 150 simpler instanced animals, animated in the vertex shader. Each hero has a gut glow that switches on as it feeds.
> 6. **Seafloor and wall:** displaced meshes with fine normal detail, burrows, trails and settled snow. Xenophyophores are folded, instanced surfaces.
> 7. **Particles:** about 15,000 snow flakes, plus about 40,000 silt grains moving through curl noise as a direct function of time, with no simulation state.
>
> ## Image finishing
>
> - Average **16 jittered sub-frames** per output frame. This gives antialiasing, motion blur and true depth of field together. Text is composited afterwards so it stays sharp.
> - Half-float HDR, restrained bloom, filmic tone mapping, light grain and blue-noise dither. The dither matters because dark gradients band easily.
> - H.264 High, 1920×1080, 24 fps, yuv420p, BT.709 tags, CRF 14, dark-area adaptive quantisation, AAC 48 kHz, fast start.
>
> ## Protecting the Intel UHD render
>
> - The film does not need to run in real time, so quality comes from accumulated samples rather than heavy single draws.
> - Windows resets the GPU if one job runs too long. Raymarching is therefore split into scissored tiles, with GPU sync between batches.
> - Render targets are reused and kept to a target of under 700 MB, because the GPU shares system memory.
> - Shaders are compiled before frame 0, and only the current shot's assets are drawn.
> - Benchmark the heaviest frame of each shot on the render machine first. No render time is promised before that measurement.
> - If it is too slow, reduce in this order: background amphipods, silt count, volume steps, then sub-frames from 16 to 12. **Shadows, translucency and 1080p output are protected.**
>
> ## Production order
>
> 1. Rough blocking of all five shots, with camera, timing and text.
> 2. Flake, water and shadow system, which every shot depends on.
> 3. Snailfish, then amphipods, then seafloor and wall.
> 4. Landing, feeding and light handover.
> 5. Sound, finishing, benchmark and full render.
>
> ## Checks before delivery
>
> - The snailfish and amphipods are recognisable in a still frame without a caption.
> - The flake is easy to follow until it is eaten, and the light transfer reads without explanation.
> - Nothing pops at the hidden shot joins, and there is no visible banding, flicker or intersecting legs.
> - Any frame rendered twice on the same machine matches.
> - The final file has exactly 480 frames, runs 20.000 s, and is reviewed full screen at laptop brightness.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1400000,
>   "particles": 55000,
>   "shadow_map_pixels": 6291456,
>   "raymarch_steps": 48,
>   "scene_passes": 3,
>   "fullscreen_passes": 12
> }
> ```
>
> These describe the landing and feeding shot (11.5–16.5 s), the heaviest moment.
>
> - **Set by the plan:** samples, particles (15,000 snow + 40,000 silt), shadow map (six 1024×1024 cube faces) and raymarch steps. The raymarch runs at half resolution, so the 48 steps apply to a quarter of the output pixels.
> - **My estimates, since nothing is built yet:** triangles, scene passes (main view plus front and back thickness passes, counted as full scene draws although they only cover the translucent animals) and full-screen passes (water, upsampling, accumulation, bloom chain, grading and text).

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, not the computer I'm working on now. The GPU name is all I was given. The rest is my assumption:
>
> - **Class:** a low-power integrated GPU in an ordinary Windows laptop or desktop, with no dedicated graphics card. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
> - **Memory:** shared with the system, which is why I set a target of under 700 MB for render targets. I assumed roughly 8 GB of RAM or more, but you didn't specify it.
> - **Features:** full WebGL2 with half-float render targets, through ANGLE/D3D11. I did not assume hardware ray tracing or a GPU video encoder.
> - **Speed:** far too slow to play this scene in real time at full quality, but able to finish it offline, one frame at a time. The 16 sub-frames, 48-step water and 1024 px shadow cube rely on that.
> - **Operating system:** Windows. This is inferred from the current machine, and it's the reason for splitting heavy work into tiles to avoid GPU resets. On Linux or macOS, the ANGLE backend would need to change, but the film would not.
>
> I haven't tested or measured anything on that machine, so whether the plan runs at an acceptable speed there is still unproven. The biggest risk is the landing shot, where shadows, translucency, silt and volumetric water all overlap.
>
> That's why the plan benchmarks the heaviest frame of each shot there before the full render. If it's too slow, the background amphipods, silt count, volume steps and sub-frames are reduced in that order, while shadows, translucency and 1080p stay. If the machine turns out to be stronger, the first upgrade I'd make is more sub-frames for smoother blur and focus.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "What Falls"**: **The answer in one sentence:** life at the bottom of the ocean is soft, slow and dark, and much of it depends on what drifts down from above.
- **Storyboard (480 frames, one apparently unbroken descent)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** blue-black water `#02070A`, cyan-green glow `#5FE8D8` with a warmer white core, flesh pink `#E9B9AE`, grey-brown silt `#6E6250`. The warm core is a deliberate cheat so that skin colour survives. - **Laptop legibility:** the subject's lit areas sit at about 35–70% brightness. Open water stays slightly above black, so silhouettes still read on a glossy screen. - **Lens:** macro feel [...]

### Technical
- **Technical plan**
- **Rendering setup**: Three.js, pinned version, **WebGL2** through ANGLE/D3D11. This is the safer choice for Intel UHD, and all assets are procedural. - Headless Chromium steps through frames with `t = frame / 24`. Seeded randomness and closed-form animation make any frame reproducible on its own. - At startup, log the GPU name and stop if Chromium has fallen back to software rendering. - Save numbered PNGs so an [...]
- **Main visual systems**: 1. **Flake light:** a point light with a 1024 px cube shadow map. In the finale it hands over to about 12 small unshadowed lights, while the strongest keeps its shadows. 2. **Water:** half-resolution raymarching, about 48 steps, with noise-varied density, wavelength-dependent absorption and shadow lookups. Animals therefore cast visible shadows through the water. Depth-aware upsampling keeps [...]
- **Image finishing**: Average **16 jittered sub-frames** per output frame. This gives antialiasing, motion blur and true depth of field together. Text is composited afterwards so it stays sharp. - Half-float HDR, restrained bloom, filmic tone mapping, light grain and blue-noise dither. The dither matters because dark gradients band easily. - H.264 High, 1920×1080, 24 fps, yuv420p, BT.709 tags, CRF 14, dark-area [...]
- **Protecting the Intel UHD render**: The film does not need to run in real time, so quality comes from accumulated samples rather than heavy single draws. - Windows resets the GPU if one job runs too long. Raymarching is therefore split into scissored tiles, with GPU sync between batches. - Render targets are reused and kept to a target of under 700 MB, because the GPU shares system memory. - Shaders are compiled before frame 0, [...]
- **Production order**: 1. Rough blocking of all five shots, with camera, timing and text. 2. Flake, water and shadow system, which every shot depends on. 3. Snailfish, then amphipods, then seafloor and wall. 4. Landing, feeding and light handover. 5. Sound, finishing, benchmark and full render.
- **Checks before delivery**: The snailfish and amphipods are recognisable in a still frame without a caption. - The flake is easy to follow until it is eaten, and the light transfer reads without explanation. - Nothing pops at the hidden shot joins, and there is no visible banding, flicker or intersecting legs. - Any frame rendered twice on the same machine matches. - The final file has exactly 480 frames, runs 20.000 s, [...]

### Lines that mention the render machine or graphics hardware
- Three.js, pinned version, **WebGL2** through ANGLE/D3D11. This is the safer choice for Intel UHD, and all assets are procedural.
- At startup, log the GPU name and stop if Chromium has fallen back to software rendering.
- Protecting the Intel UHD render
- Windows resets the GPU if one job runs too long. Raymarching is therefore split into scissored tiles, with GPU sync between batches.
- Render targets are reused and kept to a target of under 700 MB, because the GPU shares system memory.
- Benchmark the heaviest frame of each shot on the render machine first. No render time is promised before that measurement.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.500 |
| Triangles | 1,400,000 | 0.500 |
| Particles | 55,000 | 0.500 |
| Shadow-map pixels | 6,291,456 | 1.000 |
| Ray-marching steps | 48 | 1.000 |
| Scene passes | 3 | 1.000 |
| Full-screen passes | 12 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.714** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.4 s | 53.1 s | 29.5 s | 2 | 855 | 0 | 5,648 | 2,978 | $0.1198 |
| 2 | 6.1 s | 5.9 s | 4.0 s | 4 | 5,921 | 855 | 570 | 250 | $0.0590 |
| 3 | 7.0 s | 6.8 s | 7.0 s | 4 | 599 | 6,776 | 606 | 0 | $0.0183 |
| **Total** | 66.5 s | 65.7 s |  | 10 | 7,375 | 7,631 | 6,824 | 3,228 | $0.1970 |
