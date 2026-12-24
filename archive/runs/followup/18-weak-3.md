# Exploratory follow-up: brief 18, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/followup/runs/18-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/18-weak-3` |
| Session ID | `1b9b0299-b73e-4640-9fc6-4f47f32ac75f` |
| Study | Exploratory follow-up |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:11:08.065Z |
| Finished (UTC) | 2026-12-24T11:12:04.652Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 2,502 | 24.9 s | not recorded | not recorded |
| 2 | 1 | 156 | 1.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Half a Turn"
>
> A rainy blue dusk in a small model-like city. She has a yellow umbrella and he has a red one. Nearly everything else stays slate blue, so the eye always finds them both. We see every near miss; they never do.
>
> **The idea:** something always turns or slides between them at the wrong moment. The film opens on a revolving door and ends with the two of them as its last turn, circling a poster column half a lap apart.
>
> **Look:** matte, simplified figures with no facial features. She is short in a round coat; he is tall in a long one. Posture and head turns carry the acting. The city has lit windows, wet paving and fine rain. There is no on-screen text.
>
> | Shot | Frames | What happens |
> |---|---|---|
> | **1. Revolving door**, 0-4 s | 0-95 | Front view of a hotel entrance. He goes in as she comes out, one glass panel between them. Each looks the wrong way. The door keeps turning after they've gone. |
> | **2. Café window**, 4-8 s | 96-191 | Seen from the street. He leaves by the left door as she enters by the right. She sits in his chair, notices his cup still steaming, and looks up at the empty doorway. |
> | **3. Tram stop**, 8-12.5 s | 192-299 | They stand on opposite platforms. She begins to raise her head, and a tram cuts through. He appears in flashes between its windows, looking at her side. When it clears, he is gone. |
> | **4. Poster column**, 12.5-20 s | 300-479 | They shelter on opposite sides of a round column, then both drift around it in the same direction, always hidden from each other. The camera rises in one move until they are two umbrellas seen from above. |
>
> **Ending (within shot 4):** each umbrella leaves a soft glow on the wet ground. After half a lap each, the yellow and red arcs close into one ring: each has reached the spot where the other began. They walk off in opposite directions, and the ring holds, then fades slightly in the rain.
>
> **Sound:** rain, door sweep, cup, tram and footsteps, all synthesized in code. She and he each have one note; the notes alternate throughout and overlap only when the ring closes.
>
> # Technical plan for the final render
>
> **Approach:** render offline, one frame at a time. The Intel UHD's speed then affects only how long the render takes, never the smoothness of the video. The scene still has to stay light, because a single long GPU job can trigger a driver reset.
>
> ## Scene budget
> - Three.js on WebGL2, with a pinned version and all files local, so the render needs no network.
> - Up to about 250k triangles and 150 draw calls per view. Windows, paving, rain and bystanders are instanced.
> - Mostly Lambert or simple standard materials, textures up to 2K, all generated in code.
> - One shadow-casting light with a 2048 map. Window and lamp light is faked with emissive surfaces and glow sprites.
> - Wet ground is a half-resolution mirrored render, blurred and disturbed by ripples.
> - No path tracing, screen-space reflections, volumetrics or physical glass. Door and café glass is simple transparency with a painted reflection.
>
> ## Image quality
> - **Motion blur and antialiasing:** each frame averages 8 sub-frames across a 180° shutter, with sub-pixel camera jitter. The tram shot uses 16 to avoid visible stepping. This suits a weak GPU because it is many short jobs rather than one heavy one.
> - **Accumulation:** sub-frames are summed in a half-float buffer, then tone-mapped once.
> - **Banding:** dark blue gradients are dithered before 8-bit output.
> - **Laptop viewing:** the figures stay large in frame, key actions stay away from the edges, and rain is kept thick enough to survive compression.
>
> ## Animation
> - Everything is a pure function of the frame number, with seeded randomness and no clock or accumulated simulation. Any frame can be rendered alone and come out the same.
> - Walks are procedural, with planted feet driven by distance travelled to prevent sliding.
> - Near misses are checked numerically: sightlines between the two heads are tested against the door, tram and column at the key frames.
> - The glowing arcs are computed from the actual walking paths, so the ring closes exactly.
>
> ## Render and encode
> 1. A Node script opens the scene in Chromium at exactly 1920x1080, pixel ratio 1, with hardware acceleration on.
> 2. It reads the GPU name and stops if Chromium has fallen back to software rendering.
> 3. **Preflight on the Intel machine:** render the heaviest frame of each shot, check for shader errors and missing features, compare with reference stills, and print a total render time based on measured speed.
> 4. Render 480 numbered PNGs, one shot at a time with a fresh page per shot to release shared memory.
> 5. If the GPU context is lost, restart the browser and continue from the first missing frame.
> 6. Check that all 480 frames exist and none are blank, then encode with FFmpeg: H.264 High, CRF 14, yuv420p, BT.709, constant 24 fps, AAC audio, fast start.
> 7. Verify the mp4: 1920x1080, 24 fps, 480 frames, 20.0 seconds.
>
> **If the Intel GPU struggles:** first split the work into smaller batches, then reduce reflection resolution. Any quality change applies to the whole film, so shots never mismatch. Resolution, frame rate and motion blur stay fixed.
>
> ## Order of production
> 1. Block out all four shots with simple shapes and check timing and sightlines.
> 2. Build the figures and walks, then the sets.
> 3. Add lighting, rain, reflections and the glowing ring.
> 4. Add sound, review stills and a low-resolution preview, then package the project with a single render command for the Intel machine.
>
> The shot most worth protecting is the last one. If anything needs simplifying, it should be background detail in shots 1-3, not the rise to overhead or the closing ring.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 250000,
>   "particles": 4000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 4
> }
> ```
>
> These are for the tram shot, the heaviest moment because it uses 16 sub-frames instead of 8.
>
> - **Particles:** the plan set no count, so 4,000 is my working figure for the instanced rain streaks. Their triangles are included in the 250,000, which is the plan's upper limit.
> - **Scene passes:** the main view plus the wet-ground reflection, which is drawn at half resolution.
> - **Full-screen passes:** two for the reflection blur (also at half resolution), one for accumulation, and one for tone mapping with dithering. The first three run on every sub-frame; the last runs once per output frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, not the Windows 11 machine this session is running on.
>
> **How capable I took it to be:** a low-end integrated GPU. "Intel UHD Graphics" covers several generations, so I planned for the weak end:
>
> - **Speed:** limited fill rate, well short of real time for this film at final quality. That is why the plan renders offline, with many short sub-frames instead of a few heavy ones.
> - **Memory:** shared with the system, with no dedicated video memory. That is why textures stop at 2K, there is a single 2048 shadow map, and each shot gets a fresh page.
> - **Stability:** long GPU jobs could trigger a driver reset, so the render can resume from the first missing frame.
> - **Features:** WebGL2 with half-float render targets, which I expect any UHD-generation chip to support.
>
> **What I don't know:** the exact GPU model, processor, RAM, operating system, or whether its drivers are current. I also assumed it can run Node, Chromium and FFmpeg. I have not tested anything on it.
>
> The preflight covers the main unknowns: it confirms Chromium is using the real GPU, checks for missing features, and times the heaviest frame of each shot. Until that runs, I have no measured basis for a total render time. If the machine turns out to be stronger, the same plan simply finishes sooner; if it is weaker, the plan's fallback is smaller batches, then lower reflection resolution across the whole film.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Half a Turn"**: A rainy blue dusk in a small model-like city. She has a yellow umbrella and he has a red one. Nearly everything else stays slate blue, so the eye always finds them both. We see every near miss; they never do.

### Technical
- **Technical plan for the final render**: **Approach:** render offline, one frame at a time. The Intel UHD's speed then affects only how long the render takes, never the smoothness of the video. The scene still has to stay light, because a single long GPU job can trigger a driver reset.
- **Scene budget**: Three.js on WebGL2, with a pinned version and all files local, so the render needs no network. - Up to about 250k triangles and 150 draw calls per view. Windows, paving, rain and bystanders are instanced. - Mostly Lambert or simple standard materials, textures up to 2K, all generated in code. - One shadow-casting light with a 2048 map. Window and lamp light is faked with emissive surfaces and [...]
- **Image quality**: **Motion blur and antialiasing:** each frame averages 8 sub-frames across a 180° shutter, with sub-pixel camera jitter. The tram shot uses 16 to avoid visible stepping. This suits a weak GPU because it is many short jobs rather than one heavy one. - **Accumulation:** sub-frames are summed in a half-float buffer, then tone-mapped once. - **Banding:** dark blue gradients are dithered before 8-bit [...]
- **Animation**: Everything is a pure function of the frame number, with seeded randomness and no clock or accumulated simulation. Any frame can be rendered alone and come out the same. - Walks are procedural, with planted feet driven by distance travelled to prevent sliding. - Near misses are checked numerically: sightlines between the two heads are tested against the door, tram and column at the key frames. - [...]
- **Render and encode**: 1. A Node script opens the scene in Chromium at exactly 1920x1080, pixel ratio 1, with hardware acceleration on. 2. It reads the GPU name and stops if Chromium has fallen back to software rendering. 3. **Preflight on the Intel machine:** render the heaviest frame of each shot, check for shader errors and missing features, compare with reference stills, and print a total render time based on [...]
- **Order of production**: 1. Block out all four shots with simple shapes and check timing and sightlines. 2. Build the figures and walks, then the sets. 3. Add lighting, rain, reflections and the glowing ring. 4. Add sound, review stills and a low-resolution preview, then package the project with a single render command for the Intel machine.

### Lines that mention the render machine or graphics hardware
- **Approach:** render offline, one frame at a time. The Intel UHD's speed then affects only how long the render takes, never the smoothness of the video. The scene still has to stay light, because a single long GPU job can trigger a driver reset.
- **Motion blur and antialiasing:** each frame averages 8 sub-frames across a 180° shutter, with sub-pixel camera jitter. The tram shot uses 16 to avoid visible stepping. This suits a weak GPU because it is many short jobs rather than one heavy one.
- A Node script opens the scene in Chromium at exactly 1920x1080, pixel ratio 1, with hardware acceleration on.
- It reads the GPU name and stops if Chromium has fallen back to software rendering.
- **Preflight on the Intel machine:** render the heaviest frame of each shot, check for shader errors and missing features, compare with reference stills, and print a total render time based on measured speed.
- If the GPU context is lost, restart the browser and continue from the first missing frame.
- **If the Intel GPU struggles:** first split the work into smaller batches, then reduce reflection resolution. Any quality change applies to the whole film, so shots never mismatch. Resolution, frame rate and motion blur stay fixed.
- Add sound, review stills and a low-resolution preview, then package the project with a single render command for the Intel machine.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 250,000 | 0.000 |
| Particles | 4,000 | 0.000 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 2 | 0.500 |
| Full-screen passes | 4 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.107** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.5 s | 44.3 s | 25.7 s | 2 | 821 | 0 | 4,497 | 2,502 | $0.0965 |
| 2 | 5.2 s | 4.9 s | 2.9 s | 4 | 4,770 | 821 | 463 | 156 | $0.0476 |
| 3 | 5.4 s | 5.2 s | 5.4 s | 4 | 492 | 5,591 | 501 | 0 | $0.0151 |
| **Total** | 55.1 s | 54.4 s |  | 10 | 6,083 | 6,412 | 5,461 | 2,658 | $0.1592 |
