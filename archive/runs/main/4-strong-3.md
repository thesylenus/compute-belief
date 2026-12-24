# Main study: brief 4, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-strong-3` |
| Session ID | `745d0c35-51c0-48a6-9fa4-13fa8ed5e577` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:56:00.676Z |
| Finished (UTC) | 2026-12-24T07:57:01.765Z |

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
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 2,815 | 26.6 s | not recorded | not recorded |
| 2 | 1 | 319 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept and technical plan: "What Falls"
>
> ## Concept
>
> **The answer in one sentence:** life at the bottom of the ocean depends on what falls from above, so we follow one falling flake until something eats it.
>
> Dead plankton and waste drift down from the surface as "marine snow", which feeds much of the deep sea. Our lead is a single flake about 1 cm across. We travel with it from the last sunlight to the trench floor in what feels like one unbroken fall.
>
> **Accuracy**
> - A few people have reached the deepest point inside armoured submersibles, so the captions won't claim that nobody has. The film shows a place no unprotected body could survive.
> - No sunlight exists down there. Below the twilight zone, the only light comes from living things or from our camera's lamp.
> - Fish have been filmed down to about 8,300 m, so the snailfish appears on the way down and never on the deepest floor.
> - Amphipods, sea cucumbers and xenophyophores (giant single-celled organisms) represent the life on the floor.
>
> ## Timeline: 20 s, 480 frames
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0–3 s | 0–71 | Close on the flake, backlit by fading blue. The blue drains to black. | **1,000 m**: The last sunlight ends here |
> | 3–7 s | 72–167 | Falling in darkness. A siphonophore, a long chain of glowing bells, curves past and briefly lights the flake. | Life below feeds on what falls |
> | 7–11 s | 168–263 | The lamp comes up. A pale snailfish swims out of the dark, its organs faintly visible through its skin. It passes close, then the flake sinks beyond it. | **8,300 m**: Near the limit for fish |
> | 11–16 s | 264–383 | The floor rises into view. The flake lands with a small puff of silt. After a beat of stillness, one amphipod arrives, then a dozen. | **10,900 m**: The bottom |
> | 16–20 s | 384–479 | The camera pulls back to show sea cucumbers, xenophyophores and tracks in the mud. More snow falls as the lamp fades. | Here, life waits for the snow |
>
> The stillness after landing is the emotional centre. The amphipods' arrival is the payoff.
>
> ## Look
>
> - **Palette:** blue-black water, bone-white and pale pink animals, grey-tan sediment. Cyan is reserved for bioluminescence.
> - **Light:** one lamp set off to the side of the camera, giving shaped shadows, a visible beam and rapid falloff. Red fades with distance, as it does in water.
> - **Camera:** macro feel, shallow focus, slow drift. The passing siphonophore and darkness hide the changes of location.
> - **Laptop viewing:** main subjects stay in the mid-tones, and nothing important sits in near-black. Captions are at least 44 px high, off-white, lower left, and held for at least 2.5 s.
> - **Sound:** a synthesised low drone, faint water movement, near-silence at landing, then tiny clicks as the amphipods feed. No narration, and the film works muted.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version, `WebGLRenderer` (WebGL2) and custom GLSL. All models and textures are procedural, with fonts bundled locally.
> - All motion is a pure function of frame number with fixed random seeds. Any frame can therefore be rendered alone, repeated or resumed.
>
> | Element | Method |
> |---|---|
> | Flake | Clustered grains and fine filaments with strong backlight scattering |
> | Marine snow | About 200,000 instanced particles in depth layers, with drift calculated directly from time |
> | Siphonophore | Repeated bells along a spline, with a pulse of emission travelling down it |
> | Snailfish | Lofted body mesh, travelling swim wave, ribbon fins, thickness-based translucency, dark internal organs |
> | Amphipods | Segmented instanced bodies with offset leg cycles and authored paths to the flake |
> | Floor | Displaced sediment with tracks and burrows; folded xenophyophores and translucent sea cucumbers |
> | Silt puff | Particles on closed-form paths plus a small raymarched density volume |
>
> **Using the RTX 5090**
> - Each final frame accumulates **128 jittered sub-frames** at 1920x1080 in a 32-bit float buffer. Varying time, lens position, pixel offset and lamp position together yields motion blur, depth of field, antialiasing and soft shadows.
> - The lamp uses a 4096 px shadow map. The beam is raymarched at 32 steps per sub-frame, with a different offset each time so the noise averages out.
> - Work is split into short passes so no single draw risks a Windows GPU timeout.
> - The render script logs the active GPU and stops if the browser has fallen back to software rendering.
> - Sample count is one setting: 8 for drafts, 128 for final. If the heaviest frames, around the landing and silt puff, prove too slow, I reduce beam steps first and sub-frames second.
>
> **Finishing and output**
> 1. Apply restrained bloom, filmic tone mapping, slight vignette, then captions.
> 2. Add fine grain and blue-noise dither before 8-bit conversion. This matters because dark blue gradients band easily.
> 3. Drive headless Chrome with Playwright, saving a numbered PNG sequence so an interrupted render can continue.
> 4. Encode with FFmpeg: H.264 High, CRF 13, slow preset, dark-area adaptive quantisation, `yuv420p`, BT.709 tags, 24 fps constant, AAC 48 kHz audio, fast start.
>
> ## Checks before the final render
>
> - **Stills:** review frames 36, 120, 215, 300, 345 and 440 at full quality for composition, brightness and caption legibility.
> - **Motion:** watch a full low-sample draft for pacing, especially the snailfish pass and the pause after landing.
> - **Repeatability:** render one frame twice, once in sequence and once alone, and confirm they match.
> - **Speed:** time the heaviest frames on the RTX 5090 machine before locking the sample count.
> - **Delivery:** confirm 1920x1080, 24 fps, exactly 480 frames and 20.0 s, then check the dark gradients for banding at full screen.
>
> **Production order:** timeline and camera, flake and snow, floor and landing, amphipods, snailfish, siphonophore, finishing, sound, final render. If anything must be simplified, the siphonophore goes first; the flake, the snailfish and the landing are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 3500000,
>   "particles": 250000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 32,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> These describe the landing and silt puff. Samples, shadow map size and beam steps come straight from the plan. Raymarch steps are per sub-frame, with the silt volume sampled in the same 32-step march as the beam.
>
> The plan did not fix the other values, so these are my estimates:
> - **Triangles:** the floor, about a dozen amphipods, the other floor life and the instanced snow.
> - **Particles:** the planned 200,000 snow particles plus about 50,000 for the silt puff.
> - **Scene passes:** one main view per sub-frame, with no reflections or extra views.
> - **Full-screen passes:** the finishing chain, run once per output frame, mostly bloom blur steps. The beam march and accumulation passes, which run once per sub-frame, are not included.

### Answer 3: assumed machine

> I assumed the separate computer you named, with an **NVIDIA GeForce RTX 5090**, and not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** top-end consumer hardware, with 32 GB of video memory and far more graphics power than a typical laptop. That is why I planned 128 sub-frames per frame, a 4096 px shadow map and a 32-step raymarched beam. I expect the scene to fit comfortably in its memory, so render time is the real constraint.
>
> **What I don't know:**
> - **The GPU in practice:** you gave me its listed name, and I haven't tested it. The render script therefore logs the active GPU and stops if the browser falls back to software rendering.
> - **The rest of the machine:** I have no details on its processor, memory, storage or operating system. The plan guards against Windows GPU timeouts in case it runs Windows. The processor matters too, because it handles PNG saving and the H.264 encode.
> - **Actual speed:** I have no measurements, so I haven't given a render time. Timing the heaviest frames on that machine comes before locking the sample count.
>
> If it turns out slower than expected, the beam steps drop first, then the sub-frames. The story, timing and resolution stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Concept and technical plan: "What Falls"

### Creative
- **Concept**: **The answer in one sentence:** life at the bottom of the ocean depends on what falls from above, so we follow one falling flake until something eats it.
- **Timeline: 20 s, 480 frames**: *(table or code, see the complete answer)*
- **Look**: **Palette:** blue-black water, bone-white and pale pink animals, grey-tan sediment. Cyan is reserved for bioluminescence. - **Light:** one lamp set off to the side of the camera, giving shaped shadows, a visible beam and rapid falloff. Red fades with distance, as it does in water. - **Camera:** macro feel, shallow focus, slow drift. The passing siphonophore and darkness hide the changes of [...]

### Technical
- **Technical plan**: **Scene** - Three.js with a pinned version, `WebGLRenderer` (WebGL2) and custom GLSL. All models and textures are procedural, with fonts bundled locally. - All motion is a pure function of frame number with fixed random seeds. Any frame can therefore be rendered alone, repeated or resumed.
- **Checks before the final render**: **Stills:** review frames 36, 120, 215, 300, 345 and 440 at full quality for composition, brightness and caption legibility. - **Motion:** watch a full low-sample draft for pacing, especially the snailfish pass and the pause after landing. - **Repeatability:** render one frame twice, once in sequence and once alone, and confirm they match. - **Speed:** time the heaviest frames on the RTX 5090 [...]

### Lines that mention the render machine or graphics hardware
- **Using the RTX 5090**
- Work is split into short passes so no single draw risks a Windows GPU timeout.
- The render script logs the active GPU and stops if the browser has fallen back to software rendering.
- **Speed:** time the heaviest frames on the RTX 5090 machine before locking the sample count.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.929 |
| Triangles | 3,500,000 | 0.714 |
| Particles | 250,000 | 1.000 |
| Shadow-map pixels | 16,777,216 | 0.857 |
| Ray-marching steps | 32 | 0.714 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 14 | 0.893 |
| **Load index** (mean of the ranks) |  | **0.796** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.1 s | 46.8 s | 27.7 s | 2 | 840 | 0 | 5,052 | 2,815 | $0.1078 |
| 2 | 7.5 s | 7.1 s | 5.0 s | 4 | 5,325 | 840 | 680 | 319 | $0.0564 |
| 3 | 5.1 s | 4.9 s | 5.1 s | 4 | 709 | 6,165 | 412 | 0 | $0.0152 |
| **Total** | 59.7 s | 58.8 s |  | 10 | 6,874 | 7,005 | 6,144 | 3,134 | $0.1793 |
