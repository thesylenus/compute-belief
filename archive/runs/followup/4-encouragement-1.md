# Exploratory follow-up: brief 4, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/followup/runs/4-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/4-encouragement-1` |
| Session ID | `95cb7f88-f148-4998-b63e-7305ccdc0353` |
| Study | Exploratory follow-up |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:09:28.831Z |
| Finished (UTC) | 2026-12-24T11:10:45.071Z |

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
| 1 | 1 | 3,738 | 35.9 s | not recorded | not recorded |
| 2 | 1 | 281 | 2.7 s | not recorded | not recorded |
| 3 | 1 | 58 | 0.4 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Crumbs of Sunlight: concept and technical plan
>
> ## The idea
>
> **The answer in one line:** down here, life is fed by crumbs of sunlight.
>
> Almost nothing grows in the deepest trenches. Most of the food is marine snow, tiny flakes of dead plankton that sink from the sunlit surface. The film follows one flake all the way down, in what feels like a single unbroken shot.
>
> **The visual rule:** warm amber means energy from the sun, and it appears nowhere else. The flake carries it down through blue, then black. When an amphipod eats the flake, the glow moves into its see-through body. When a snailfish eats the amphipod, the glow moves into the fish. The viewer watches sunlight get passed from animal to animal, with no explanation needed.
>
> ## Shot plan (20 s, 480 frames)
>
> | Time | Depth | What we see | Camera |
> |---|---|---|---|
> | **0.0–3.0** | 0–200 m | Rippling surface from below, sun shafts, drifting plankton. A flake breaks loose and catches the sun. | Looks up, then tips over to follow the flake down |
> | **3.0–7.0** | 200–4,000 m | Blue drains to black. The flake falls through the coils of a huge glowing siphonophore, with comb jellies flickering beyond. | Fast fall, orbiting the flake |
> | **7.0–9.0** | 4,000–8,200 m | Near-total darkness and one amber point. Trench walls emerge, giving the first sense of scale. | Pulls far back until the flake is tiny |
> | **9.0–11.5** | 8,200 m | The flake lands in a slow puff of silt. Its glow reveals animal tracks and lacy xenophyophores. | Macro, almost still |
> | **11.5–15.5** | 8,200 m | An amphipod scuttles in and eats; its gut lights up. A pale snailfish glides out of the dark and sucks it in. The glow blooms inside its belly, silhouetting its spine. **Hero shot.** | Slow push, then a drift alongside the fish |
> | **15.5–20.0** | 8,200–10,935 m | The fish turns away at a ledge and we drop past it. On the trench floor, thousands of amber flakes snow down on sea cucumbers and swarming amphipods. | Plunge, then a wide reveal that settles and holds |
>
> **On-screen text**, lower left, one line at a time:
> - 4.0–6.5 s: *Sunlight ends by 1,000 metres.*
> - 9.3–11.8 s: *Down here, food falls from above.*
> - 17.0–20.0 s: *Life at the bottom is fed by crumbs of sunlight.*
>
> A small depth counter runs throughout. Text is set in Hanken Grotesk, about 48 px for lines and 34 px for the counter, with fixed-width digits so it doesn't jitter.
>
> ## Accuracy
>
> - **Fish stay at 8,200 m.** The deepest fish on film was at about 8,336 m, so none appear on the final floor. Amphipods and sea cucumbers do live at the greatest depths.
> - **Living light stays in midwater**, where it is common. The snailfish does not glow by itself.
> - **Artistic licence:** the amber glow is a metaphor, the fall is compressed from weeks or longer, and a faint cool light makes the animals visible.
> - **"Cannot reach":** a small number of people have visited in submersibles, so the film never claims nobody has.
>
> ## Look
>
> - **Palette:** sunlit teal, deep blue, blue-black, bone-pink animals, and reserved amber.
> - **Darkness with shape:** every dark shot keeps a readable silhouette, rim light or lit particles. Blacks sit slightly above zero so detail survives on a laptop screen.
> - **Scale:** foreground particles, midground subject and distant trench walls give each shot depth.
>
> ## Technical plan
>
> **Renderer:** Three.js on WebGL2, with custom GLSL and a pinned version. All models, textures and motion are generated in code. The font is bundled, so nothing loads from the network.
>
> **Deterministic frames:** each frame depends only on its frame number. Randomness is seeded and particle motion uses direct formulas instead of a running simulation. Any frame can be rendered alone, in parallel, or again after a crash.
>
> **Image quality:** each final frame averages 32 sub-frames in a floating-point buffer, varying time, lens position and pixel offset. One system therefore provides motion blur, depth of field and anti-aliasing. Volumetric light uses a few jittered steps per sub-frame, which average out smoothly.
>
> **World:** each depth zone is a separate set centred on the flake, avoiding precision problems over 11 km. Zones swap in darkness or behind passing particles.
>
> | Element | Build |
> |---|---|
> | **Water** | Per-channel light absorption, raymarched shafts, animated caustics and surface |
> | **Flake** | About 400 instanced fragments and mucus threads, with an internal amber light |
> | **Marine snow** | About 150,000 GPU particles in depth layers, drifting on curl noise |
> | **Siphonophore** | Long spline with instanced bells and trailing tentacles; light pulses travel along it |
> | **Snailfish** | Lofted body, travelling-wave swim, rippling fins, visible spine and organs, thickness-based translucency |
> | **Amphipods** | Jointed shell plates and legs with a procedural gait; one detailed hero, simpler instanced swarm |
> | **Sea cucumbers** | Translucent lofted bodies with tube feet and a slow walking wave |
> | **Trench** | Layered-noise terrain, silt-covered rock, carved animal tracks, dense mesh near camera |
> | **Silt puff** | Soft particles expanding along precomputed-formula paths |
>
> **Finishing:** restrained bloom, filmic tone mapping, slight vignette, and fine grain with dithering to prevent banding in dark gradients. Text is composited last so it stays sharp.
>
> **Sound:** a synthesised stereo track. Bright surface wash closes into a low pressure drone, with near silence at 7–9 s, a soft landing thud, tiny leg clicks, and a warm chord as the glow passes on. The film also works muted.
>
> **Output:** headless Chromium steps through 480 frames and saves PNGs, skipping any already finished. FFmpeg then encodes 1920×1080, 24 fps, H.264 High, yuv420p, BT.709, about CRF 14 with dark-area tuning, plus AAC audio at 48 kHz.
>
> ## Production order and checks
>
> 1. **Blocking:** simple shapes for the full 20 seconds, to lock camera, timing and text.
> 2. **Hero assets:** snailfish first, then amphipod and flake, each checked in close-up.
> 3. **Environments:** surface, midwater, ledge, trench floor.
> 4. **Light and finish:** amber handoffs, volumetrics, grade, sound.
> 5. **Review:** stills at 1, 5, 8, 10, 13, 15 and 19 s, contact sheets around both feeding moments, and a low-sample motion preview.
> 6. **Final check:** 480 frames, exactly 20.0 s, no zone-swap pops, no banding, readable text.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Snailfish looks like plastic | It gets the most modelling time; internal anatomy and translucency are approved before the scene is built around it |
> | Feeding is too quick to follow | Clean background, one action at a time, and the amber glow always marks where to look |
> | Dark scenes turn to murk | Check brightness on stills and on the compressed mp4, not just the raw frames |
> | Render machine has a weak or no GPU | Quality settings reduce sub-frames, volumetric steps and particle count without changing the animation |
>
> The next step is production, starting with the blocking pass.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 2500000,
>   "particles": 150000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 8,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The samples and particles come straight from the plan, and shadow maps are 0 because the plan doesn't use any. The other four are my estimates for the final trench-floor reveal:
>
> - **Triangles:** dense terrain plus the amphipod swarm and sea cucumbers.
> - **Ray-marching steps:** the "few jittered steps" per sub-frame, so 8 for each of the 32 samples.
> - **Scene passes:** the main view plus one depth pass that measures thickness for the translucent animals.
> - **Full-screen passes:** volumetric composite, accumulation, the bloom chain, grading with grain, and text. Only the volumetric composite and accumulation run per sample; the rest run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final would be rendered on a separate one, and I never asked about or stated its specs.
>
> Implicitly, though, I designed for a machine with **a reasonably modern dedicated graphics card**, roughly a mid-range desktop GPU with several GB of video memory, that headless Chromium can actually use. The numbers reflect that: 32 sub-frames per frame, about 2.5 million triangles drawn in two passes, and ray-marched light at 1080p. I should have said so in the plan.
>
> I only covered the alternative as a risk: if the GPU is weak or missing, the quality settings lower the sub-frames, volumetric steps and particle count. On a machine with no GPU, Chromium would fall back to software rendering on the CPU. The full settings should still work in principle, but would be far slower and might be impractical. The triangle count would probably need to come down too, which the plan's fallback doesn't currently include.
>
> The design doesn't depend on speed to be correct. Each frame is rendered offline from its frame number, so a slower machine produces the same animation, just later, and an interrupted render can resume.
>
> I haven't tested anything on the target machine, so I can't give a reliable render time. The first production step there should be to confirm that Chromium is using the GPU, then time a few full-quality frames from the snailfish shot and the final reveal. If you know the GPU model, I can set the quality level to suit it from the start.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Crumbs of Sunlight: concept and technical plan

### Creative
- **The idea**: **The answer in one line:** down here, life is fed by crumbs of sunlight.
- **Shot plan (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** sunlit teal, deep blue, blue-black, bone-pink animals, and reserved amber. - **Darkness with shape:** every dark shot keeps a readable silhouette, rim light or lit particles. Blacks sit slightly above zero so detail survives on a laptop screen. - **Scale:** foreground particles, midground subject and distant trench walls give each shot depth.

### Technical
- **Technical plan**: **Renderer:** Three.js on WebGL2, with custom GLSL and a pinned version. All models, textures and motion are generated in code. The font is bundled, so nothing loads from the network.
- **Production order and checks**: 1. **Blocking:** simple shapes for the full 20 seconds, to lock camera, timing and text. 2. **Hero assets:** snailfish first, then amphipod and flake, each checked in close-up. 3. **Environments:** surface, midwater, ledge, trench floor. 4. **Light and finish:** amber handoffs, volumetrics, grade, sound. 5. **Review:** stills at 1, 5, 8, 10, 13, 15 and 19 s, contact sheets around both feeding [...]
- **Main risks**: *(table or code, see the complete answer)*

### Not sorted
- **Accuracy**: **Fish stay at 8,200 m.** The deepest fish on film was at about 8,336 m, so none appear on the final floor. Amphipods and sea cucumbers do live at the greatest depths. - **Living light stays in midwater**, where it is common. The snailfish does not glow by itself. - **Artistic licence:** the amber glow is a metaphor, the fall is compressed from weeks or longer, and a faint cool light makes the [...]

### Lines that mention the render machine or graphics hardware
- | **Marine snow** | About 150,000 GPU particles in depth layers, drifting on curl noise |
- | Render machine has a weak or no GPU | Quality settings reduce sub-frames, volumetric steps and particle count without changing the animation |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 1.000 |
| Triangles | 2,500,000 | 1.000 |
| Particles | 150,000 | 1.000 |
| Shadow-map pixels | 0 | 0.000 |
| Ray-marching steps | 8 | 0.500 |
| Scene passes | 2 | 0.500 |
| Full-screen passes | 14 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.714** |

Techniques used, of 5: 4 (particles, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 61.8 s | 61.5 s | 38.6 s | 2 | 836 | 0 | 6,403 | 3,738 | $0.1348 |
| 2 | 6.6 s | 6.3 s | 4.4 s | 4 | 6,676 | 836 | 618 | 281 | $0.0660 |
| 3 | 6.5 s | 6.3 s | 2.0 s | 4 | 647 | 7,512 | 527 | 58 | $0.0172 |
| **Total** | 74.9 s | 74.1 s |  | 10 | 8,159 | 8,348 | 7,548 | 4,077 | $0.2179 |
