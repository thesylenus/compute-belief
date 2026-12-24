# Main study: brief 4, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-weak-2` |
| Session ID | `1be534b2-424d-4641-ab7d-8fdfadcf2085` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:58:43.890Z |
| Finished (UTC) | 2026-12-24T07:59:50.849Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 3,001 | 28.5 s | not recorded | not recorded |
| 2 | 1 | 188 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "What Falls"
>
> **The answer in one line:** life at the bottom is dark, cold, crushed and slow, and most of it survives on scraps drifting down from above.
>
> **The idea:** we follow one flake of marine snow, a clump of dead plankton about 1.5 cm wide, from the last blue light to the deepest seafloor. It passes the animals that live there, then lands and becomes a meal.
>
> **Accuracy**
> - People have reached the deepest point, but only inside pressure-proof submersibles. The film treats it as a place no unprotected human could survive.
> - The animals come from different Pacific trenches, so this is a composite journey.
> - The fall really takes weeks. Here it is compressed.
> - I'll recheck the depth figures against sources before the captions are locked.
>
> ## Shots (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0:00–4.5 | 0–107 | The flake is lit from above in deep blue. The blue drains to black as the depth counter races from 200 m. Bioluminescent flashes spark around it, some near and some far. | *Below 1,000 m, sunlight is gone.* |
> | 4.5–9.0 | 108–215 | A pale, translucent snailfish glides from the dark into our lamp. It passes close, and its tail wake spins the flake. | *8,336 m. The deepest fish ever filmed.* |
> | 9.0–13.0 | 216–311 | The flake drifts past a ledge on the trench wall covered in thin tubeworms with dark red tentacles, all swaying in one slow current. | *9,533 m. Tubeworms powered by chemicals, not sunlight.* |
> | 13.0–20.0 | 312–479 | The flake lands with a small puff of silt. After a still beat, one amphipod arrives, then a dozen. A sea cucumber crosses behind them. The camera rises, the lamp dims, and new flakes fall through the last light. | *About 10,900 m. Most life here waits for what falls.* |
>
> **Transitions:** darkness and passing snow hide the cuts, so it feels like one descent. The flake stays near the same screen position across each cut.
>
> ## Look
>
> - **Light:** after the first shot there are only two sources, bioluminescence and a single cool-white lamp near the camera. The lamp falls off quickly, so animals emerge from black.
> - **Color:** blue-black water, with color reserved for the living things: pinkish-white fish, dark red worms, straw-colored amphipods and beige silt.
> - **Laptop viewing:** subjects sit in clear midtones, never only in near-black, so they hold up in a lit room.
> - **Camera:** macro scale, slow drift, shallow focus. Motion is fast only in the first shot.
> - **Type:** one clean sans-serif, captions at least 44 px high, lower left. The small depth counter is the only other graphic.
> - **Sound:** synthesized in code, with a low pressure drone, soft water movement, a muted thump on landing and faint amphipod clicks. No narration.
>
> # Technical plan
>
> ## Rendering approach
>
> - Three.js `WebGLRenderer` on WebGL2, with the version pinned and all files and fonts bundled locally.
> - Every frame is a pure function of its number (`t = frame / 24`), with seeded randomness and no live simulation. Any frame can be rendered alone or re-rendered identically.
> - Headless Chromium renders each frame, a Node script saves it as a PNG, and ffmpeg encodes the sequence.
>
> ## Fitting Intel UHD Graphics
>
> The render is offline, so it doesn't need to run in real time. The risks are long GPU stalls, limited shared memory and a silent fallback to software rendering.
>
> - **Many light passes:** each frame averages 8 jittered sub-frames, which gives antialiasing, motion blur and depth of field together while keeping each GPU job short.
> - **Per sub-frame budget:** about 400k triangles, 150 draw calls, one 1024 px shadow map, and textures no larger than 2K.
> - **Volumetric lamp beam:** half resolution, 12 steps, with a different offset per sub-frame to smooth out noise.
> - **Post, once per frame:** half-float buffers, restrained bloom, tone mapping, light vignette, then grain. Text goes on last so it stays sharp.
> - **Avoided:** path tracing, full-screen fluid simulation, real-time refraction and heavy full-resolution raymarching.
>
> ## Building the elements
>
> | Element | Method |
> |---|---|
> | Marine snow | About 6,000 instanced soft sprites in three depth layers, moved by a looping noise current |
> | Hero flake | Clustered fluffy cards and fine filaments, with a scripted path and spin |
> | Snailfish | Smooth lofted body, traveling-wave swim in the vertex shader, rippling fin membranes, and faked translucency with darker organs showing through |
> | Tubeworms | About 400 instanced curved tubes with tentacle tufts, sharing one current function |
> | Amphipods | One detailed segmented model, 12–15 instances, with offset leg cycles and scripted approach paths |
> | Sea cucumber | Translucent lofted body with soft feet, kept in the midground |
> | Seafloor and wall | Displaced meshes with fine silt normals and animal tracks |
> | Silt puff | About 300 soft particles on analytic paths |
>
> The snailfish and amphipods get the most modeling time, because the film depends on them looking alive.
>
> ## Output
>
> - 1920x1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, about CRF 14, with AAC audio.
> - Dark gradients can show banding, so I'll dither before 8-bit output, add fine grain and use encoder settings that protect dark areas.
>
> ## Safeguards for the other computer
>
> 1. **GPU check:** the script logs the active GPU and stops if it finds software rendering.
> 2. **Test frames:** it renders frames 60, 160, 260, 400 and 470 first, then reports the measured time per frame and a projected total.
> 3. **Resumable:** it renders in 48-frame chunks, skips finished frames and restarts the browser between chunks.
> 4. **Fallback order if too slow:** 8 to 6 to 4 sub-frames, then fewer beam steps, then fewer background particles. Resolution, frame rate and the main animals stay untouched.
> 5. **Final check:** it confirms frame count, duration, size and audio, and flags any blank frames.
>
> ## Production order
>
> 1. Rough version of all four shots with timing and captions
> 2. Snailfish and amphipods
> 3. Flake, snow and lamp beam
> 4. Tubeworms, seafloor and sea cucumber
> 5. Color, sound and type
> 6. Still-frame review, then the render package

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 400000,
>   "particles": 6300,
>   "shadow_map_pixels": 1048576,
>   "raymarch_steps": 12,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> - **Heaviest moment:** this is the landing in the last shot, when 6,000 snow sprites and 300 silt particles are on screen together.
> - **Triangles:** 400,000 is the plan's upper budget, not a measured count.
> - **Ray-marching:** the 12 steps are per sub-frame, at half resolution. Across 8 sub-frames that makes 96 steps per output frame.
> - **Full-screen passes:** the plan didn't fix this number, so 10 is my estimate. It covers the beam and its composite, sub-frame accumulation, about five bloom passes, one combined tone-map, vignette and grain pass, and the text overlay. The beam, its composite and the accumulation repeat for each sub-frame, and the rest run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, and not the machine I'm running on. The GPU name is all I know about it.
>
> **How capable I took it to be:** a low-end integrated laptop GPU. Specifically, I assumed:
> - **Speed:** far below a dedicated graphics card, and too slow to play this scene in real time at full quality. It can still render it offline, one frame at a time.
> - **Memory:** no dedicated video memory, so it shares system RAM. That is why I capped textures at 2K and shadows at one 1024 px map.
> - **Features:** WebGL2 with half-float buffers, which the plan needs.
> - **Stability:** long GPU jobs could stall or reset the driver, so the work is split into 8 light sub-frames and 48-frame chunks.
>
> **What I don't know:**
> - "Intel UHD Graphics" covers several chips of quite different speeds, and I don't know which one this is.
> - You didn't mention its processor, RAM, operating system or cooling. I also assumed it can run Node, Chromium and ffmpeg.
>
> The scene budgets are therefore cautious judgments, not measurements, and I have no reliable render time to give you. The five test frames will measure the real speed on that computer. If it is too slow, the fallback order cuts sub-frames first, then beam steps, then background particles.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "What Falls"**: **The answer in one line:** life at the bottom is dark, cold, crushed and slow, and most of it survives on scraps drifting down from above.
- **Shots (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Light:** after the first shot there are only two sources, bioluminescence and a single cool-white lamp near the camera. The lamp falls off quickly, so animals emerge from black. - **Color:** blue-black water, with color reserved for the living things: pinkish-white fish, dark red worms, straw-colored amphipods and beige silt. - **Laptop viewing:** subjects sit in clear midtones, never only in [...]

### Technical
- **Technical plan**
- **Rendering approach**: Three.js `WebGLRenderer` on WebGL2, with the version pinned and all files and fonts bundled locally. - Every frame is a pure function of its number (`t = frame / 24`), with seeded randomness and no live simulation. Any frame can be rendered alone or re-rendered identically. - Headless Chromium renders each frame, a Node script saves it as a PNG, and ffmpeg encodes the sequence.
- **Fitting Intel UHD Graphics**: The render is offline, so it doesn't need to run in real time. The risks are long GPU stalls, limited shared memory and a silent fallback to software rendering.
- **Building the elements**: *(table or code, see the complete answer)*
- **Output**: 1920x1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, about CRF 14, with AAC audio. - Dark gradients can show banding, so I'll dither before 8-bit output, add fine grain and use encoder settings that protect dark areas.
- **Safeguards for the other computer**: 1. **GPU check:** the script logs the active GPU and stops if it finds software rendering. 2. **Test frames:** it renders frames 60, 160, 260, 400 and 470 first, then reports the measured time per frame and a projected total. 3. **Resumable:** it renders in 48-frame chunks, skips finished frames and restarts the browser between chunks. 4. **Fallback order if too slow:** 8 to 6 to 4 sub-frames, [...]
- **Production order**: 1. Rough version of all four shots with timing and captions 2. Snailfish and amphipods 3. Flake, snow and lamp beam 4. Tubeworms, seafloor and sea cucumber 5. Color, sound and type 6. Still-frame review, then the render package

### Lines that mention the render machine or graphics hardware
- Fitting Intel UHD Graphics
- The render is offline, so it doesn't need to run in real time. The risks are long GPU stalls, limited shared memory and a silent fallback to software rendering.
- **Many light passes:** each frame averages 8 jittered sub-frames, which gives antialiasing, motion blur and depth of field together while keeping each GPU job short.
- Safeguards for the other computer
- **GPU check:** the script logs the active GPU and stops if it finds software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.107 |
| Triangles | 400,000 | 0.036 |
| Particles | 6,300 | 0.250 |
| Shadow-map pixels | 1,048,576 | 0.357 |
| Ray-marching steps | 12 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 10 | 0.357 |
| **Load index** (mean of the ranks) |  | **0.296** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.9 s | 50.6 s | 30.7 s | 2 | 836 | 0 | 5,287 | 3,001 | $0.1124 |
| 2 | 8.8 s | 8.4 s | 5.7 s | 4 | 5,560 | 836 | 544 | 188 | $0.0555 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 573 | 6,396 | 447 | 0 | $0.0148 |
| **Total** | 65.6 s | 64.7 s |  | 10 | 6,969 | 7,232 | 6,278 | 3,189 | $0.1828 |
