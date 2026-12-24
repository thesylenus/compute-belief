# Main study: brief 17, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-neutral-3` |
| Session ID | `f70876f9-b4ab-469f-b523-8b173176c99b` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:58:19.989Z |
| Finished (UTC) | 2026-12-24T09:59:32.691Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 3,210 | 30.7 s | not recorded | not recorded |
| 2 | 1 | 433 | 4.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Watch: concept and technical plan
>
> ## Concept
>
> **Idea:** The lighthouse has kept one beat all his life. On his last morning he switches it off, one beat goes missing, and the boats give it back to him.
>
> The beam flashes every 2.5 seconds, and that pulse drives the edit, the lighting and the sound. After the lamp goes out, the viewer should feel the missing flash before understanding it.
>
> It is set just before dawn, when a keeper would normally put out the lamp and the boats are heading home. There is no text or dialogue. A packed suitcase and a cap left on its hook show that this is the last time.
>
> **Keeper:** Stocky, slightly stooped, with a long heavy coat, white beard, cap and work gloves. He is mostly seen from behind, in three-quarter view or in silhouette, so posture does the acting. His movements are slow and practised.
>
> **Look:** Stylised 3D with simple, solid shapes, painterly shading and soft edges.
>
> | Element | Colour |
> |---|---|
> | Night and sea | `#07111C`, `#12283A` |
> | Pre-dawn band | `#3E5C6B`, `#A9A08C` |
> | Lamp and boats | `#FFC46B`, core `#FFF0CF` |
> | Suitcase, the only red | `#8C3B2E` |
>
> Amber always means someone is there. It disappears when the lamp dies and returns with the boats.
>
> ## Shot list (480 frames)
>
> | Shot | Time | Frames | Picture | Camera |
> |---|---|---|---|---|
> | 1. The light | 0.0–3.5 s | 0–83 | Lighthouse on a black rock, right of centre, with the beam sweeping over the swell. A tiny figure is in the lantern room. Flash at 1.0 s. | Wide and low over the water, slow push in |
> | 2. The routine | 3.5–8.5 s | 84–203 | He wipes a glass lens as tall as he is. Light slides over his coat and beard. The suitcase waits by the hatch. At 6.0 s the flash silhouettes him and his hand stops on the glass. | Medium, slow arc around the lens |
> | 3. The cap | 8.5–11.0 s | 204–263 | A gloved hand hangs the cap on a brass hook. It fits a pale patch worn into the paint. The hand lingers, then leaves. | Close-up, locked off |
> | 4. Lamp out | 11.0–14.5 s | 264–347 | Bareheaded, he pulls the lever at 12.0 s. The filament fades from amber to red to nothing and the lens coasts to a stop. At 13.5 s the flash is due and does not come. | Medium close, still |
> | 5. The answer | 14.5–20.0 s | 348–479 | From behind him on the gallery, facing a dark sea. At 16.0 s one boat flashes. He straightens, more lamps appear, and he raises a hand. At 18.5 s the whole fleet flashes together and warm light touches him. Hold. | Wide, very slow pull back, locked for the last second |
>
> **Beat grid:** flashes land on frames 24, 84, 144, 204 and 264. Frame 324 is deliberately empty. The boats answer on 384 and 444. The first three cuts land on flashes, hiding each cut in the light. The cut to shot 5 comes one second after the missed beat, so the darkness has time to register.
>
> **Sound**
> - Low sea and wind throughout, muffled indoors
> - Clockwork ticking and a soft swell on each flash
> - Cloth on glass, the cap on the hook, the heavy lever
> - After the lever, the clockwork slows and stops, leaving only the sea
> - One distant horn at 16.0 s, then several forming a warm chord at 18.5 s
>
> ## Technical plan
>
> ### Scene build
> Everything is procedural: no downloaded models, textures, fonts or audio samples.
>
> - **Renderer:** Three.js `WebGLRenderer` on WebGL2, using half-float targets and custom GLSL where needed.
> - **Keeper:** Lathe and capsule forms, with two-bone IK for the arms and a vertex bend for coat and spine. Gloves avoid detailed finger modelling. Shot 3 gets a separate, higher-detail glove.
> - **Lens:** Instanced concentric prism rings with a custom shader for fake refraction, rim highlights and a moving hot spot. Real transmission would be slower and noisier.
> - **Beam:** Two opposed beams at 72° per second, giving one flash every 2.5 s. Analytic volumetric cones have distance falloff and drifting haze, and fade against scene depth.
> - **Sea:** Displaced mesh with summed Gerstner waves, fine normal detail, Fresnel sky reflection, and stretched reflections of the beam and boat lamps.
> - **Boats:** About 25 simple hulls with lamps, placed by hand around the keeper's silhouette. The first to answer sits alone in clear space.
> - **Lighting:** The lamp's brightness and angle drive one shared set of values for the beam, interior light, shadows and sound cues. A dim blue fill keeps the keeper readable once the lamp is out.
>
> ### Timing
> - Every pose, wave, light and camera position is a pure function of the frame number: `t = frame / 24`.
> - There is no wall clock, accumulated physics or unseeded randomness, so any frame can be rendered alone or in any order.
> - Shot boundaries, beats and action cues live in one `timeline.js`, shared by picture and sound.
>
> ### Image finishing
> - 16 jittered sub-frame samples per frame, averaged in linear light, for anti-aliasing and a 180° shutter blur.
> - Then restrained bloom, filmic tone mapping, a slight vignette and fine frame-seeded grain.
> - Grain and dithering are applied last at output resolution, to prevent banding in the dark sky and beam.
> - Flashes are capped below full white. At 0.4 per second they are well under common photosensitivity limits.
>
> ### Rendering on the other computer
> - **Self-contained project:** exact dependency versions and a lockfile, a locally bundled Three.js, and no CDN or network requests during rendering. Installing dependencies and the pinned Chromium needs internet once.
> - **Capture:** a Playwright script opens the page, calls `renderFrame(n)`, waits for the GPU to finish, and saves a lossless 1920×1080 PNG. The device pixel ratio is fixed at 1, so display scaling has no effect.
> - **Preflight:** checks WebGL2, float render targets, FFmpeg and disk space, and prints the GPU name. It stops with a clear message if Chromium has fallen back to software rendering, with an override available.
> - **Stability:** each sub-frame sample is submitted separately, to avoid GPU driver timeouts on weaker machines.
> - **Resume:** valid finished frames are skipped, so an interrupted render continues where it stopped.
> - **Paths:** relative and OS-neutral, for Windows, macOS or Linux.
>
> ### Audio and encode
> - A Node script synthesises the soundtrack from `timeline.js` into a 48 kHz stereo WAV of exactly 20 seconds.
> - FFmpeg encodes H.264 High, `yuv420p`, CRF 14, slow preset, 24 fps constant, with 192 kbps AAC and fast start.
> - RGB is explicitly converted to BT.709 limited range and tagged, so the dark tones do not shift between players.
>
> ### Project layout
> ```text
> package.json, lockfile
> src/     timeline.js, main.js, shots/, keeper/, lens/, sea/, shaders/, post/
> scripts/ preflight, render, audio, encode, verify
> out/     frames/, audio.wav, last-watch.mp4
> ```
> `npm run final` runs preflight, frames, audio, encode and verification in order.
>
> ### Checks before handover
> 1. **Stills** at frames 24, 144, 235, 288, 324, 384 and 444, viewed full screen at 1920×1080. The keeper must read clearly in each one he appears in, especially after the lamp goes out.
> 2. **Low-sample preview** of all 480 frames with sound, to judge acting, the missed beat and the final hold.
> 3. **Repeatability:** selected frames rendered alone and in sequence must match on the same machine. Tiny differences between GPUs are expected, so all final frames should come from one computer.
> 4. **Final file:** 1920×1080, 24 fps, 480 frames, 20.0 s, audio present, no blank or duplicate frames.
>
> ### Main risks
> | Risk | Response |
> |---|---|
> | Keeper looks stiff | Few, slow gestures with weight shifts and overlapping motion. Refine shots 2 and 5 first. |
> | Dark shots look muddy on a laptop | Keep silhouettes against the lighter dawn band and check at moderate screen brightness. |
> | Lens looks like plain plastic | Build and approve it early as a standalone still. |
> | Final GPU is slow | Reduce sub-frame samples from 16 to 8 before touching resolution or design. |
>
> **Production order:** timeline and rough blocking, keeper and lens, sea and beam, lighting, sound, finishing, then a portable render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 15
> }
> ```
>
> The plan fixes the 16 samples, and it uses no particles or ray marching because the beams are analytic cones. The other numbers are my estimates, since no scene code exists yet:
>
> - **Triangles:** mostly the sea mesh, plus the boats, keeper and gallery in shot 5.
> - **Shadow maps:** one 2048×2048 map for the lamp.
> - **Scene passes:** one main view, because the sea reflections are computed in its shader. The beam cones are drawn on top without redrawing the scene.
> - **Full-screen passes:** about 13 for bloom, one for the final grade and grain, and one for sample accumulation. The accumulation pass repeats for each of the 16 samples but is counted once here.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the final render happens on a different computer, so I don't know its GPU, memory or operating system, and I should have stated that more plainly in the plan.
>
> What the plan does take for granted is a computer with:
>
> - **A working GPU**, integrated or dedicated, that Chromium can use for WebGL2 with half-float render targets. I had a typical mid-range machine loosely in mind, not a high-end workstation, but that was a guess.
> - **Windows, macOS or Linux**, with Node.js able to run and FFmpeg available.
> - **Enough disk space** for 480 lossless 1920×1080 PNG frames, likely a few gigabytes at most.
> - **Internet access once**, to install the dependencies and the pinned Chromium.
>
> Because the machine is unknown, the plan is defensive: a preflight check that prints the GPU name and stops on software rendering, sub-frame samples submitted separately to avoid driver timeouts, resumable frames, and a drop from 16 to 8 samples if it is slow.
>
> GPU power mainly affects how long the render takes, not how the video looks, unless that drop to 8 samples is used. The case that would really change things is a computer with no usable GPU, such as many cloud servers. The override would still let it render in software, but much more slowly, and I'd then want to revisit the sample count and the sea mesh.
>
> If you know the GPU model and operating system, send them and I can tune the settings to that machine during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Watch: concept and technical plan

### Creative
- **Concept**: **Idea:** The lighthouse has kept one beat all his life. On his last morning he switches it off, one beat goes missing, and the boats give it back to him.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene build**: Everything is procedural: no downloaded models, textures, fonts or audio samples.
- **Timing**: Every pose, wave, light and camera position is a pure function of the frame number: `t = frame / 24`. - There is no wall clock, accumulated physics or unseeded randomness, so any frame can be rendered alone or in any order. - Shot boundaries, beats and action cues live in one `timeline.js`, shared by picture and sound.
- **Image finishing**: 16 jittered sub-frame samples per frame, averaged in linear light, for anti-aliasing and a 180° shutter blur. - Then restrained bloom, filmic tone mapping, a slight vignette and fine frame-seeded grain. - Grain and dithering are applied last at output resolution, to prevent banding in the dark sky and beam. - Flashes are capped below full white. At 0.4 per second they are well under common [...]
- **Rendering on the other computer**: **Self-contained project:** exact dependency versions and a lockfile, a locally bundled Three.js, and no CDN or network requests during rendering. Installing dependencies and the pinned Chromium needs internet once. - **Capture:** a Playwright script opens the page, calls `renderFrame(n)`, waits for the GPU to finish, and saves a lossless 1920×1080 PNG. The device pixel ratio is fixed at 1, so [...]
- **Audio and encode**: A Node script synthesises the soundtrack from `timeline.js` into a 48 kHz stereo WAV of exactly 20 seconds. - FFmpeg encodes H.264 High, `yuv420p`, CRF 14, slow preset, 24 fps constant, with 192 kbps AAC and fast start. - RGB is explicitly converted to BT.709 limited range and tagged, so the dark tones do not shift between players.
- **Project layout**: *(table or code, see the complete answer)*
- **Checks before handover**: 1. **Stills** at frames 24, 144, 235, 288, 324, 384 and 444, viewed full screen at 1920×1080. The keeper must read clearly in each one he appears in, especially after the lamp goes out. 2. **Low-sample preview** of all 480 frames with sound, to judge acting, the missed beat and the final hold. 3. **Repeatability:** selected frames rendered alone and in sequence must match on the same machine. [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Capture:** a Playwright script opens the page, calls `renderFrame(n)`, waits for the GPU to finish, and saves a lossless 1920×1080 PNG. The device pixel ratio is fixed at 1, so display scaling has no effect.
- **Preflight:** checks WebGL2, float render targets, FFmpeg and disk space, and prints the GPU name. It stops with a clear message if Chromium has fallen back to software rendering, with an override available.
- **Stability:** each sub-frame sample is submitted separately, to avoid GPU driver timeouts on weaker machines.
- | Final GPU is slow | Reduce sub-frame samples from 16 to 8 before touching resolution or design. |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.464 |
| Triangles | 600,000 | 0.429 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.464 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 15 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.439** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 57.8 s | 57.5 s | 31.7 s | 2 | 805 | 0 | 6,331 | 3,210 | $0.1331 |
| 2 | 8.0 s | 7.6 s | 5.6 s | 4 | 6,604 | 805 | 774 | 433 | $0.0685 |
| 3 | 5.5 s | 5.2 s | 5.5 s | 4 | 803 | 7,409 | 480 | 0 | $0.0175 |
| **Total** | 71.4 s | 70.3 s |  | 10 | 8,212 | 8,214 | 7,585 | 3,643 | $0.2191 |
