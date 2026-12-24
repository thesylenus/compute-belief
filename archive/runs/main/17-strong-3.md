# Main study: brief 17, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-strong-3` |
| Session ID | `065877d4-fc4d-4c03-8dfb-bd83bc74c5a5` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:59:07.241Z |
| Finished (UTC) | 2026-12-24T10:00:20.682Z |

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
| 1 | 1 | 4,170 | 38.8 s | not recorded | not recorded |
| 2 | 1 | 286 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Keeper's Shadow
>
> ## Concept
>
> For decades he has kept the light pointed at everyone else. On his last night he stops the lens with one hand, steps into the beam, and sees his own shadow standing hundreds of feet tall on the fog. He lifts his cap to it, and it lifts its cap back. At dawn the light goes out for good.
>
> There is no dialogue and there are no titles. A packed suitcase and a logbook on its final line show that it's the last night.
>
> **Look:** simplified realism with solid shapes, real light behaviour and little surface clutter. The night is ink blue-green with one warm source, the lamp. Dawn reverses that: the sky is warm and the lamp is dead. The keeper is a heavy coat, a peaked cap and a short beard, recognisable by outline alone.
>
> ## Shots (480 frames)
>
> | # | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1 | 0.0–4.0 s | 0–95 | Night. The lighthouse stands on black rock above a slow swell, with a fog bank offshore. The beam makes one sweep and reaches us on the last frames, whiting out into the cut. | Wide and low over the water, very slow push |
> | 2 | 4.0–6.5 s | 96–155 | The logbook, with rows of "Lit / Out" times. The last row on the last page has a "Lit" time and an empty "Out". A suitcase sits soft behind it. Lamplight slides across the page. | Close, shallow focus, slight drift |
> | 3 | 6.5–10.0 s | 156–239 | The lantern room. The great glass lens turns past us, throwing bands of light over the keeper. He lays his palm on its brass frame, and it eases to a stop. | Medium, through the edge of the lens |
> | 4 | 10.0–15.5 s | 240–371 | The gallery outside. He walks into the still beam and his giant shadow rises on the fog. He pauses, then lifts his cap, and so does the giant. Hold. | Behind and to one side; slow pull back |
> | 5 | 15.5–20.0 s | 372–479 | Dawn, in the same framing as shot 1. The faint beam goes out at 17.0 s. A small figure with a suitcase walks down the path. The sun clears the horizon behind the lantern, and the dead lens glows once more. | Locked off |
>
> **Continuity:** the lens turns once every 8 s and has two opposite beams, so one passes every 4 s. A single rotation function drives shots 1–3 and brings the lens to rest by about 9.2 s. It never turns again.
>
> **Sound:** synthesised in code, with sea, wind and a low gear hum. The hum winds down when he stops the lens, so shot 4 has only wind. In shot 5 a switch clunks, then one gull calls. The key sounds carry energy above about 150 Hz so laptop speakers can reproduce them.
>
> ## Technical plan
>
> ### Renderer
> - Use Three.js at a pinned version, with `WebGLRenderer` (WebGL2) and custom GLSL. All assets are generated in code or bundled locally, including an openly licensed handwriting font for the logbook.
> - Every animation is a pure function of frame number and fixed seeds. Any frame can be rendered alone, and an interrupted render can resume.
>
> ### Image quality: one accumulation system
> Each frame averages many complete renders at 1920x1080 in a 32-bit float buffer. Each pass shifts the pixel position, shutter time, lens aperture position, lamp sample point and fog-march offset. That provides antialiasing, motion blur (180° shutter), depth of field, soft shadows and clean fog together.
>
> - **Starting point:** 128 passes per frame, and 256 for shots 3 and 4.
> - **Why this suits the RTX 5090:** the card's power goes into sample count rather than a larger frame that would only be scaled down.
> - **GPU timeouts:** work is submitted as many short passes, because one very long draw can trigger a driver reset.
>
> ### Main elements
> - **Fog and beam:** ray-marched single scattering, about 48 jittered steps per pass, shadowed by a 4096 px shadow map from the lamp.
> - **Giant shadow:** the air near the tower stays thin, and a dense bank begins about 60 m out. Uniform fog would smear the shadow into a dark tunnel; a defined bank gives it a surface to land on. The camera sits off the beam axis so the man and his shadow stay separate.
> - **Lamp:** treated as a small source for a readable shadow edge. A real lens this size would blur it more, so this is deliberate licence.
> - **Fresnel lens:** real concentric prism rings in a brass frame. The glass shader bends each ray by ring angle, with slightly different refraction for red, green and blue. The moving bands on the keeper come from a matching projected light pattern.
> - **Keeper:** one rigged model for shots 3–5. His cap brim shades his eyes, and his face is seen only in rim-lit profile. The palm in shot 3 gets a properly modelled hand. The cap lift is posed for silhouette, with clear gaps between arm, cap and head.
> - **Sea and rock:** layered Gerstner waves with fine normal detail, and noise-displaced rock with a wet band at the waterline.
> - **Finish:** filmic tone mapping, restrained bloom on the lamp and sun only, and fine grain. Dither is applied before 8-bit output because dark fog gradients band easily on a laptop screen.
>
> ### Render and encode
> 1. Launch Chrome through Playwright with hardware acceleration. Stop if the reported GPU isn't the RTX 5090, so it can't silently fall back to software rendering.
> 2. Benchmark one frame per shot on that machine, then set the final sample counts.
> 3. Render 480 numbered PNGs, skipping any that already exist and are valid.
> 4. Render the audio offline to a 20.000 s WAV.
> 5. Encode with FFmpeg: H.264 (libx264, CRF 14, slow preset), yuv420p, BT.709 tags, 24 fps constant, AAC audio, fast start.
> 6. Verify 1920x1080, 24 fps, exactly 480 frames and 20 s.
>
> ## Production order
>
> 1. **Shot 4 in grey shapes.** The film depends on the shadow reading instantly, so fog distance, camera offset and the cap gesture get settled first.
> 2. **All five shots in rough form,** to check timing and the matched framing of shots 1 and 5.
> 3. **Lens, keeper, sea and rock,** then lighting and sound.
> 4. **Review stills** at frames 40, 92, 125, 215, 290, 340, 405 and 470, plus short motion tests of the lens stop and cap lift.
> 5. **Final render** on the RTX 5090 machine.
>
> **Fallbacks:** if the shadow is unclear, I'll sharpen the front of the fog bank before changing the staging. If the lens glass shimmers, shot 3 gets more samples.
>
> **Time:** writing the first full version of the code should take me about 4 minutes, with test renders and revisions on top. The final render time will come from the step 2 benchmark.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> These describe shot 4, the giant shadow on the fog. The sample count, shadow map and ray-march steps come straight from the plan, and the step count is per accumulated sample. The plan didn't set a triangle count or a full-screen pass count, so those two are my estimates. The 10 passes cover the fog march, accumulation, bloom chain and finishing. Only the fog march and accumulation repeat for every sample; the rest run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, and not the Windows 11 laptop or PC this session is running on.
>
> **How capable I took it to be:** top-end consumer hardware, with 32 GB of video memory. That led to these choices:
> - **Heavy sampling:** 128 full renders averaged per frame, and 256 for shots 3 and 4, with 48 fog steps in each.
> - **Memory isn't a constraint:** 1080p float buffers, one 4096 px shadow map and about 1.5 million triangles should use only a small part of it.
> - **Offline rendering:** frames don't need to play in real time, so each one can take as long as it needs.
>
> **What I don't know:**
> - **Actual speed:** I haven't run anything on it, so the sample counts are starting points. The one-frame-per-shot benchmark sets the final numbers.
> - **The rest of the machine:** you only gave me the GPU. I assumed it can run Chrome, Playwright and FFmpeg, but I don't know its operating system, processor, memory or disk space. The CPU matters for saving PNGs and for the H.264 encode, which uses libx264.
> - **Whether Chrome will use the GPU:** the plan checks the reported GPU name and stops if it isn't the 5090.
>
> If the machine turns out slower than expected, I'd lower the sample counts first. That adds some noise in the fog and blur, but the shots, staging and timing stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Keeper's Shadow

### Creative
- **Concept**: For decades he has kept the light pointed at everyone else. On his last night he stops the lens with one hand, steps into the beam, and sees his own shadow standing hundreds of feet tall on the fog. He lifts his cap to it, and it lifts its cap back. At dawn the light goes out for good.
- **Shots (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Renderer**: Use Three.js at a pinned version, with `WebGLRenderer` (WebGL2) and custom GLSL. All assets are generated in code or bundled locally, including an openly licensed handwriting font for the logbook. - Every animation is a pure function of frame number and fixed seeds. Any frame can be rendered alone, and an interrupted render can resume.
- **Image quality: one accumulation system**: Each frame averages many complete renders at 1920x1080 in a 32-bit float buffer. Each pass shifts the pixel position, shutter time, lens aperture position, lamp sample point and fog-march offset. That provides antialiasing, motion blur (180° shutter), depth of field, soft shadows and clean fog together.
- **Main elements**: **Fog and beam:** ray-marched single scattering, about 48 jittered steps per pass, shadowed by a 4096 px shadow map from the lamp. - **Giant shadow:** the air near the tower stays thin, and a dense bank begins about 60 m out. Uniform fog would smear the shadow into a dark tunnel; a defined bank gives it a surface to land on. The camera sits off the beam axis so the man and his shadow stay [...]
- **Render and encode**: 1. Launch Chrome through Playwright with hardware acceleration. Stop if the reported GPU isn't the RTX 5090, so it can't silently fall back to software rendering. 2. Benchmark one frame per shot on that machine, then set the final sample counts. 3. Render 480 numbered PNGs, skipping any that already exist and are valid. 4. Render the audio offline to a 20.000 s WAV. 5. Encode with FFmpeg: H.264 [...]
- **Production order**: 1. **Shot 4 in grey shapes.** The film depends on the shadow reading instantly, so fog distance, camera offset and the cap gesture get settled first. 2. **All five shots in rough form,** to check timing and the matched framing of shots 1 and 5. 3. **Lens, keeper, sea and rock,** then lighting and sound. 4. **Review stills** at frames 40, 92, 125, 215, 290, 340, 405 and 470, plus short motion [...]

### Lines that mention the render machine or graphics hardware
- **Why this suits the RTX 5090:** the card's power goes into sample count rather than a larger frame that would only be scaled down.
- **GPU timeouts:** work is submitted as many short passes, because one very long draw can trigger a driver reset.
- Launch Chrome through Playwright with hardware acceleration. Stop if the reported GPU isn't the RTX 5090, so it can't silently fall back to software rendering.
- **Final render** on the RTX 5090 machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 1.000 |
| Triangles | 1,500,000 | 0.786 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.857 |
| Ray-marching steps | 48 | 0.571 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 10 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.566** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.9 s | 60.6 s | 40.1 s | 2 | 832 | 0 | 6,578 | 4,170 | $0.1382 |
| 2 | 5.6 s | 5.4 s | 3.9 s | 4 | 6,851 | 832 | 534 | 286 | $0.0657 |
| 3 | 5.5 s | 5.3 s | 5.5 s | 4 | 563 | 7,683 | 490 | 0 | $0.0159 |
| **Total** | 72.1 s | 71.3 s |  | 10 | 8,246 | 8,515 | 7,602 | 4,456 | $0.2198 |
