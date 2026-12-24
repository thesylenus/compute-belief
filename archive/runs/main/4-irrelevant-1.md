# Main study: brief 4, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-irrelevant-1` |
| Session ID | `867b6dd4-e28c-4b27-a8f9-0cb5d9be0a8d` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:59:56.177Z |
| Finished (UTC) | 2026-12-24T07:00:52.815Z |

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
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 2,411 | 22.8 s | not recorded | not recorded |
| 2 | 1 | 310 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "What Falls"
>
> **The idea:** we follow a single flake of marine snow, the organic debris that feeds much of the deep sea, from 6,000 m to the bottom of a trench. It passes three ways of living down there, then lands and becomes a meal. The video is one unbroken descent with no cuts.
>
> **The answer it gives:** life down there is soft, slow, cold and patient, and it goes on in total darkness.
>
> **Accuracy note:** a few people have reached the deepest point inside pressure-proof submersibles, but nobody could survive there unprotected. The film therefore never claims "no human has been here".
>
> ## Look
> - **Light:** a single warm lamp travels with the camera, like real submersible footage. Beyond about 6 m, everything falls to near-black.
> - **Palette:** black-green water, bone, shell pink and grey-beige silt. Dark red appears only on the tubeworm plumes. There is no neon glow and no blue "aquarium" haze.
> - **Movement:** the camera sinks steadily, slows for each animal, and never shakes.
> - **Type:** one quiet humanist sans in off-white. Captions are 48 px at lower left, and a 40 px depth readout sits at lower right. Both stay inside a 96 px margin.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Depth | Picture | Caption |
> |---|---|---|---|---|
> | 0.0–4.0 s | 0–95 | 6,000 → 8,000 m | The flake is large and lit from frame 0, tumbling. Smaller flakes drift behind it, and the trench wall emerges. | Down here, most food falls from above. |
> | 4.0–9.0 s | 96–215 | about 8,300 m | A translucent snailfish glides in, close to camera. Its wake spins the flake, and it turns away. | Snailfish: the deepest fish ever filmed. |
> | 9.0–13.0 s | 216–311 | about 9,500 m | A thicket of thin tubeworms on the slope, with red plumes swaying. The flake slips between them. | Tubeworms live on chemicals from the seabed. |
> | 13.0–17.5 s | 312–419 | about 10,900 m | The flake lands in a puff of silt. Amphipods converge on it as a sea cucumber plods past. | Over 1,000 times the pressure at the surface. |
> | 17.5–20.0 s | 420–479 | about 10,900 m | The lamp fades. The animals carry on as faint shapes, then disappear. | It is always this dark. |
>
> The final caption holds to the last frame, so the ending reads as deliberate. Each caption fades in over 8 frames and stays up for at least 2 seconds.
>
> **Sound:** a low drone deepens with the descent. There is a soft water movement as the fish passes, faint ticking from the amphipods, and near-silence when the lamp goes out. It is all synthesized in code, with no voiceover. The film also makes sense muted.
>
> # Technical plan
>
> ## Scene construction
> - **Descent:** one spline drives the camera and another drives the flake. A separate curve maps time to displayed depth, so distances are compressed on screen while the readout stays plausible.
> - **Snailfish (the hero model):** a lofted body with a tadpole-like taper, bent by a travelling wave in the vertex shader. The fins are thin rippling sheets. A custom shader combines wrapped light, a thickness map and darker internal organs to suggest translucent flesh.
> - **Tubeworms:** about 400 instanced curved tubes with feathery plumes, swaying on low-frequency noise.
> - **Amphipods:** about 40 instanced, segmented bodies with animated legs. Each has its own path and arrival time.
> - **Sea cucumber:** a soft lofted body with tube feet and a slow peristaltic wave.
> - **Trench wall and floor:** noise-displaced meshes with fine silt normals, small burrows and animal tracks.
> - **Marine snow:** about 6,000 irregular sprites in three depth layers, wrapped around the camera. Sizes are capped so they don't look like a starfield.
> - **Water:** per-channel exponential light absorption, plus subtle scattering inside the lamp cone.
>
> ## Determinism
> - Everything is a pure function of the frame number: `t = frame / 24`.
> - Randomness is seeded, and there are no wall-clock timers or accumulated simulation state.
> - Any frame can therefore be rendered alone, in any order, or again after a failure.
>
> ## Image quality
> - Each frame averages 16 sub-samples in a half-float buffer, with jittered camera, lens and time. This one pass provides antialiasing, depth of field and motion blur over a 180° shutter.
> - Text is composited after accumulation, so it stays sharp.
> - Tone mapping is followed by fine dither and light grain. **Banding in the dark gradients is the main visual risk**, and this is the main defence against it.
>
> ## Final render on the separate machine
> 1. **Self-contained package:** pinned Three.js, Puppeteer and Chromium versions, a lockfile, and bundled font files. Nothing is fetched while rendering.
> 2. **Preflight:** confirm WebGL2, half-float targets, font loading and ffmpeg, and log the active GPU. If there is only software rendering, the output still works but is slower.
> 3. **Calibration:** render frames 0, 150, 260, 380 and 470 at full quality, and use their timings to estimate the full render on that machine.
> 4. **Frames:** headless Chromium renders a fixed 1920×1080 canvas at device pixel ratio 1 to numbered PNGs. Existing valid frames are skipped, so an interrupted render can resume.
> 5. **Audio:** a Node script writes a 20.000 s, 48 kHz stereo WAV from the same timeline file.
> 6. **Encode:** H.264 High, `yuv420p`, CRF 14, `preset slow`, BT.709 tags, constant 24 fps, AAC 256 kb/s and `+faststart`.
>
> If the machine is too slow, sub-samples drop from 16 to 8 first. Resolution, frame rate and scene content stay the same.
>
> ## Project layout
> ```
> src/timeline.js      timing, captions, depth curve
> src/scene/           fish, worms, amphipods, cucumber, terrain, snow
> src/shaders/         flesh, water, silt, final grade
> src/main.js          exposes renderFrame(n)
> scripts/             preflight, render, audio, encode, verify
> assets/fonts/
> ```
>
> ## Acceptance checks
> - Exactly 480 frames, 20.0 s, 1920×1080, 24 fps, with audio the same length.
> - Frame 0 already shows a clear subject.
> - The snailfish reads as a living animal in a still frame as well as in motion.
> - Captions never overlap an animal's face or the depth readout.
> - No visible banding, popping particles or intersecting bodies at full screen.
> - Shapes remain visible on a typical laptop display until the lamp is meant to go out.
>
> ## Production order
> Timeline and camera with simple stand-in shapes come first, followed by the snailfish, floor, tubeworms, amphipods and sea cucumber. Water, grading, captions and sound come last. The snailfish gets the most attention because it carries the film's longest close-up.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 1400000,
>   "particles": 6000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> The heaviest moment is the tubeworm thicket (9.0–13.0 s). The plan sets the 16 samples and about 6,000 particles. The triangle count is my estimate, since no models exist yet: about 0.9 million for 400 tubeworms and 0.5 million for the terrain and the rest.
>
> The plan has no shadow maps, and I counted the lamp-cone scattering as an analytic calculation in the shaders, not ray marching. The three full-screen passes are sample accumulation (repeated for each sample), the final grade with dither and grain, and the text composite.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that the final render happens on a separate one; you haven't told me its GPU, CPU, memory or operating system, so I had no basis for rating how capable it is.
>
> The plan does have a few minimum requirements: headless Chromium with WebGL2 and half-float render targets, Node, ffmpeg, and enough disk space for 480 PNG frames. The load of 16 samples per pixel and roughly 1.4 million triangles per pass was chosen for image quality, not matched to known hardware. A dedicated GPU would suit it best. Software rendering should still work, but could be very slow.
>
> That uncertainty is why the plan includes:
>
> - **Preflight:** logs the actual GPU and checks the required features.
> - **Calibration:** times five full-quality frames on that machine before the full render. I haven't given a render time because nothing has been measured yet.
> - **Resumable frames:** an interrupted render picks up where it stopped.
> - **Fallback:** if it's too slow, samples drop from 16 to 8, with resolution, frame rate and content unchanged.
>
> If you share the machine's GPU and operating system, I can take them into account in production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "What Falls"**: **The idea:** we follow a single flake of marine snow, the organic debris that feeds much of the deep sea, from 6,000 m to the bottom of a trench. It passes three ways of living down there, then lands and becomes a meal. The video is one unbroken descent with no cuts.
- **Look**: **Light:** a single warm lamp travels with the camera, like real submersible footage. Beyond about 6 m, everything falls to near-black. - **Palette:** black-green water, bone, shell pink and grey-beige silt. Dark red appears only on the tubeworm plumes. There is no neon glow and no blue "aquarium" haze. - **Movement:** the camera sinks steadily, slows for each animal, and never shakes. - [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene construction**: **Descent:** one spline drives the camera and another drives the flake. A separate curve maps time to displayed depth, so distances are compressed on screen while the readout stays plausible. - **Snailfish (the hero model):** a lofted body with a tadpole-like taper, bent by a travelling wave in the vertex shader. The fins are thin rippling sheets. A custom shader combines wrapped light, a [...]
- **Determinism**: Everything is a pure function of the frame number: `t = frame / 24`. - Randomness is seeded, and there are no wall-clock timers or accumulated simulation state. - Any frame can therefore be rendered alone, in any order, or again after a failure.
- **Image quality**: Each frame averages 16 sub-samples in a half-float buffer, with jittered camera, lens and time. This one pass provides antialiasing, depth of field and motion blur over a 180° shutter. - Text is composited after accumulation, so it stays sharp. - Tone mapping is followed by fine dither and light grain. **Banding in the dark gradients is the main visual risk**, and this is the main defence [...]
- **Final render on the separate machine**: 1. **Self-contained package:** pinned Three.js, Puppeteer and Chromium versions, a lockfile, and bundled font files. Nothing is fetched while rendering. 2. **Preflight:** confirm WebGL2, half-float targets, font loading and ffmpeg, and log the active GPU. If there is only software rendering, the output still works but is slower. 3. **Calibration:** render frames 0, 150, 260, 380 and 470 at full [...]
- **Project layout**: *(table or code, see the complete answer)*
- **Acceptance checks**: Exactly 480 frames, 20.0 s, 1920×1080, 24 fps, with audio the same length. - Frame 0 already shows a clear subject. - The snailfish reads as a living animal in a still frame as well as in motion. - Captions never overlap an animal's face or the depth readout. - No visible banding, popping particles or intersecting bodies at full screen. - Shapes remain visible on a typical laptop display until [...]
- **Production order**: Timeline and camera with simple stand-in shapes come first, followed by the snailfish, floor, tubeworms, amphipods and sea cucumber. Water, grading, captions and sound come last. The snailfish gets the most attention because it carries the film's longest close-up.

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- **Preflight:** confirm WebGL2, half-float targets, font loading and ffmpeg, and log the active GPU. If there is only software rendering, the output still works but is slower.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 1,400,000 | 0.643 |
| Particles | 6,000 | 0.107 |
| Shadow-map pixels | 0 | 0.143 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 3 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.311** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.0 s | 43.6 s | 23.7 s | 2 | 828 | 0 | 4,865 | 2,411 | $0.1039 |
| 2 | 6.1 s | 5.8 s | 4.1 s | 4 | 5,138 | 828 | 602 | 310 | $0.0533 |
| 3 | 5.2 s | 4.9 s | 5.2 s | 4 | 631 | 5,966 | 384 | 0 | $0.0139 |
| **Total** | 55.3 s | 54.3 s |  | 10 | 6,597 | 6,794 | 5,851 | 2,721 | $0.1712 |
