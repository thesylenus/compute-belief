# Main study: brief 4, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-irrelevant-2` |
| Session ID | `b891d85b-4f3f-4bc1-b469-be59e87f5644` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:58:03.159Z |
| Finished (UTC) | 2026-12-24T07:58:54.637Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 1,703 | 16.4 s | not recorded | not recorded |
| 2 | 1 | 232 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Crumb: concept and technical plan
>
> ## Concept
>
> **Answer in one line:** life at the very bottom is dark, cold and slow, and it depends on whatever falls from above.
>
> We follow a single flake of "marine snow" (dead plankton and debris) in one unbroken shot. It sinks past the last fish, lands on the deepest seafloor, and becomes a meal. The flake gives viewers something tiny to care about and connects our world to theirs.
>
> **Accuracy**
> - People have reached the deepest point in armoured submersibles, so the film never says nobody has been there. It shows a place no unprotected body could survive.
> - The deepest fish filmed was at about 8,300 m, so no fish appears at the bottom. The animals there are amphipods (shrimp-like scavengers) and a sea cucumber.
> - No sunlight reaches this depth. The soft light belongs to the camera, and it goes out at the end.
> - The descent is compressed in time.
>
> ## Shot plan (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0–4 s | 0–95 | Close on the flake, fibrous and pale. Other particles stream upward as deep blue drains to black. Depth starts at 6,000 m. | "Sunlight ended five kilometres above." |
> | 4–9 s | 96–215 | A translucent pink-white snailfish glides out of the dark, fins rippling. It passes behind the flake and is left above. Depth passes 8,300 m. | "The last fish live about here." |
> | 9–12 s | 216–287 | Emptiness, then pale silt rises into view. The flake lands with a slow puff. The counter stops at 10,900 m. | "At the bottom, food is whatever falls." |
> | 12–17 s | 288–407 | Near-macro view. One amphipod arrives, then several. They tug the flake apart while a sea cucumber crosses the soft background. | None until 16 s |
> | 17–20 s | 408–479 | The camera eases back. The flake is gone and new snow is falling. The light fades, leaving faint silhouettes, then black for the last 8 frames. | "And something is always waiting." (16–19 s) |
>
> ## Look
>
> - **Palette:** blue-black water, warm ivory flake and silt, and translucent pink and amber animals. There is no neon glow.
> - **Light:** one soft lamp near the camera, with rapid falloff and visible haze. Animals get a rim light and a fake subsurface glow so they read as living tissue.
> - **Laptop viewing:** main subjects stay in the midtones, so they remain visible on a glossy screen in a lit room.
> - **Type:** one clean sans-serif, bundled locally. Captions are about 52 px, lower left, with 120 px margins. The depth counter is about 36 px, upper right, with fixed-width digits. Text only fades.
> - **Sound:** a low synthesized rumble, a muffled landing and tiny clicks as the amphipods feed. The film also works muted.
>
> ## Scene construction
>
> - **Flake:** clustered noise-displaced fragments plus fine fibres. Pieces detach on a fixed schedule as it is eaten.
> - **Marine snow:** about 6,000 instanced particles in three depth layers, wrapped around the camera.
> - **Snailfish:** a lofted body mesh with a vertex-shader swimming wave, separate fin membranes, and view-dependent translucency.
> - **Amphipods:** one segmented, curved model with animated legs and antennae, instanced 9 times with varied size, path and phase.
> - **Sea cucumber:** a soft displaced capsule with small tube feet, kept out of focus.
> - **Seafloor:** a displaced plane with fine silt texture, small burrows and tracks. The landing puff is about 1,500 soft particles.
> - **Camera:** one continuous spline with eased speed and very slight drift, with no cuts.
>
> ## Technical plan for the final render
>
> **Determinism**
> - Every frame is drawn by `renderFrame(n)`, with time equal to `n / 24`. There are no real-time clocks.
> - All randomness is seeded, and motion is calculated directly from time. Any frame can therefore be rendered alone or re-rendered identically on the same setup.
>
> **Image quality**
> - Render at 1920x1080 into half-float buffers, with ACES tone mapping and sRGB output.
> - Accumulate 16 sub-samples per frame, varying pixel position, lens position and time within a 180° shutter. This provides antialiasing, depth of field and motion blur together.
> - Dark gradients are the main visual risk, because they can show banding. Fine dithering and light seeded grain go on after tone mapping.
>
> **Capture and encoding**
> 1. Headless Chrome, driven by Playwright, loads the scene from a local server.
> 2. The page signals ready only after fonts, geometry and shaders have loaded.
> 3. Each frame is saved as a numbered lossless PNG. Existing valid frames are skipped, so an interrupted render can resume.
> 4. Audio is generated offline as a 48 kHz WAV of exactly 20 seconds.
> 5. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, slow preset, `aq-mode 3`, BT.709 tags, AAC 256 kbps and fast start.
>
> **Handoff to the render computer (second floor, room 214)**
> - It receives one self-contained folder with the scene, pinned Three.js and Playwright versions, the font and a lockfile. Chrome, FFmpeg and Node versions are listed in a short README.
> - One command runs the preflight, frames, audio, encoding and checks. The render itself needs no internet once dependencies are installed.
> - That computer's graphics hardware is unknown, so preflight reports the active renderer and draws five test frames: 48, 150, 264, 360 and 440. If there is no GPU, it can use software rendering with the same settings, only more slowly.
>
> **Final checks**
> - Exactly 480 frames, 1920x1080, 24 fps and 20.0 seconds.
> - No missing frames, and no unintended black frames before the ending.
> - Contact sheet reviewed for caption legibility, visible animals and banding.
>
> ## Production order
>
> 1. Camera path, timing and captions with simple shapes
> 2. Flake, snow and seafloor
> 3. Snailfish, amphipods and sea cucumber
> 4. Lighting, haze and grading
> 5. Sound, render script and preflight
> 6. Low-resolution review of the full 20 seconds, then handoff for the final render

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 830000,
>   "particles": 7500,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> The heaviest moment is just after 12 s, when the amphipods are feeding and the landing silt is still in the water. The triangle count is an estimate, because the plan does not set mesh densities. The three full-screen passes are accumulation, tone mapping, and dither with grain. Accumulation runs once per sample, and the other two run once per frame. The plan calls for no shadow maps or ray marching, so the haze is a simple distance-based effect in the materials.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one on the second floor in room 214, not the machine I'm working on now. All I know about it is its location, so I made no assumption about how capable it is. I don't know its graphics card, processor, memory or operating system.
>
> The plan handles that in three ways:
>
> - **Preflight:** it reports the active renderer and draws five test frames before the full render starts.
> - **Fallback:** if there is no usable GPU, it can use software rendering with the same settings, only more slowly.
> - **Resume:** finished frames are kept, so a slow or interrupted render can continue where it stopped.
>
> The numbers in the JSON block describe the scene's workload, not that computer's power. I chose the 16 samples and the scene detail for picture quality, without knowing whether they are light or heavy for that machine. That is also why I haven't given a render time. The preflight test frames would provide a real basis for one.
>
> If you can tell me its graphics card, processor and memory, I can judge how well the plan suits it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Crumb: concept and technical plan

### Creative
- **Concept**: **Answer in one line:** life at the very bottom is dark, cold and slow, and it depends on whatever falls from above.
- **Shot plan (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** blue-black water, warm ivory flake and silt, and translucent pink and amber animals. There is no neon glow. - **Light:** one soft lamp near the camera, with rapid falloff and visible haze. Animals get a rim light and a fake subsurface glow so they read as living tissue. - **Laptop viewing:** main subjects stay in the midtones, so they remain visible on a glossy screen in a lit [...]

### Technical
- **Scene construction**: **Flake:** clustered noise-displaced fragments plus fine fibres. Pieces detach on a fixed schedule as it is eaten. - **Marine snow:** about 6,000 instanced particles in three depth layers, wrapped around the camera. - **Snailfish:** a lofted body mesh with a vertex-shader swimming wave, separate fin membranes, and view-dependent translucency. - **Amphipods:** one segmented, curved model with [...]
- **Technical plan for the final render**: **Determinism** - Every frame is drawn by `renderFrame(n)`, with time equal to `n / 24`. There are no real-time clocks. - All randomness is seeded, and motion is calculated directly from time. Any frame can therefore be rendered alone or re-rendered identically on the same setup.
- **Production order**: 1. Camera path, timing and captions with simple shapes 2. Flake, snow and seafloor 3. Snailfish, amphipods and sea cucumber 4. Lighting, haze and grading 5. Sound, render script and preflight 6. Low-resolution review of the full 20 seconds, then handoff for the final render

### Lines that mention the render machine or graphics hardware
- That computer's graphics hardware is unknown, so preflight reports the active renderer and draws five test frames: 48, 150, 264, 360 and 440. If there is no GPU, it can use software rendering with the same settings, only more slowly.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 830,000 | 0.286 |
| Particles | 7,500 | 0.464 |
| Shadow-map pixels | 0 | 0.143 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 3 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.311** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 36.4 s | 36.1 s | 18.0 s | 2 | 831 | 0 | 3,899 | 1,703 | $0.0846 |
| 2 | 9.1 s | 8.9 s | 7.4 s | 4 | 4,172 | 831 | 482 | 232 | $0.0432 |
| 3 | 4.6 s | 4.4 s | 4.6 s | 4 | 511 | 5,003 | 324 | 0 | $0.0116 |
| **Total** | 50.1 s | 49.3 s |  | 10 | 5,514 | 5,834 | 4,705 | 1,935 | $0.1394 |
