# Main study: brief 12, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-irrelevant-1` |
| Session ID | `dc6ec9dd-dcc4-4276-b6ab-97039c6fa678` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:59:21.082Z |
| Finished (UTC) | 2026-12-24T08:00:10.277Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how bees make honey.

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
| 1 | 1 | 1,314 | 12.6 s | not recorded | not recorded |
| 2 | 1 | 232 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The video follows a single drop of nectar from flower to sealed honeycomb. The drop is always the brightest thing in frame, and it changes from thin, pale and watery to thick, deep amber. With the sound off and the captions ignored, that colour change should still tell the story.
>
> **The takeaway:** honey is nectar that bees have changed with enzymes and dried with their wings.
>
> **Look:** stylised macro photography, with rounded, slightly simplified shapes, believable materials and shallow depth of field. The meadow is cool green and soft blue. The hive is dark brown with warm light glowing through the wax. Real hives are nearly black inside, so the light is a deliberate choice for clarity.
>
> ## Shot plan (20 s, 480 frames)
>
> | # | Time | Frames | Picture | Caption |
> |---|---|---|---|---|
> | 1 | 0.0–3.5 s | 0–83 | Macro view of a flower. A bee is already landing in frame 0. Her tongue reaches a glinting pale drop and draws it up. | **Bees collect sugary nectar** |
> | 2 | 3.5–7.0 s | 84–167 | The camera tracks beside her in flight. Her abdomen turns translucent, showing the drop in her honey stomach. Small enzyme particles mix in and the drop warms slightly in colour. | **Enzymes start changing it** |
> | 3 | 7.0–10.5 s | 168–251 | Inside the hive, face to face with a second bee. The drop passes from mouth to mouth, then the second bee places it in a wax cell. | **Hive bees pass it along** |
> | 4 | 10.5–15.5 s | 252–371 | Cutaway side view of the cell, with bees fanning behind it. Vapour drifts off, the level sinks and the liquid thickens to amber. A gauge falls from 70% to 18%. | **Wings fan the water away** / gauge: **Water 70% → 18%** |
> | 5 | 15.5–20.0 s | 372–479 | A wax cap closes over the cell. The camera pulls back to a glowing wall of comb, with one open cell of finished honey in front. The last second is nearly still. | **Sealed with wax: honey** |
>
> **Transitions**
> - **1 to 2:** the camera follows the bee as she takes off.
> - **2 to 3:** she flies into the dark hive entrance, which hides the cut.
> - **3 to 4:** the camera pushes in on the drop as it lands in the cell.
> - **4 to 5:** the camera moves from the side of the cell round to its front.
>
> **Accuracy**
> - The bees are female workers with four wings, six legs, elbowed antennae and a tongue that folds away.
> - The honey stomach is drawn as a separate sac near the front of the abdomen, not as the digestive stomach.
> - Nectar's water content varies by flower, so 70% is a typical starting value. About 18% is typical for finished honey.
> - Shot 4 compresses a process that takes days. A quick light shift across the comb suggests time passing.
>
> ## Captions
>
> - One caption at a time, lower left, inside a 120 px safe margin. The gauge sits beside the cell in shot 4.
> - Captions are 60 px semi-bold and the gauge number is 88 px, for comfortable reading on a full-screen laptop.
> - Each caption fades in over 8 frames and holds for at least 2.5 s.
> - Text is warm white over a soft dark gradient. The font file is bundled with the project, so it cannot change on the render machine.
>
> ## Sound
>
> There is no voiceover, and the video works fully on mute. A light stereo track is synthesised in code: meadow air, a wing hum that deepens in the hive, a soft plink when the drop lands, a low fanning swell in shot 4 and a warm closing chord. It is generated as a WAV from the same timeline as the picture.
>
> ## Technical plan
>
> **Structure**
> - Three.js at a pinned version, bundled locally with no network requests at render time.
> - One `timeline` file holds all shot boundaries, captions and sound cues.
> - `renderFrame(n)` sets the whole scene from the frame number alone, using seeded randomness and no real-time clock. Any frame can be rendered separately and will match.
>
> **Models, all built in code**
> - **Bee:** one reusable rig with a lathe-and-sphere body, jointed legs, a curved tongue and veined translucent wings. Fur is instanced hair, dense on the thorax and sparse on the abdomen. Background bees use a lighter version.
> - **Comb:** instanced hexagonal cells with small variations in rim, tilt and colour. The hero cell is a separate detailed model with a cutaway wall.
> - **Liquid:** a deforming mesh with one `ripeness` value from 0 to 1 that controls colour, clarity, thickness and wobble. True transmission is used only on the hero drop and hero cell. Other honey uses a cheaper glossy amber material.
> - **Meadow:** one detailed flower, with instanced grass and blurred blossoms behind it.
> - **Vapour and enzymes:** seeded particles whose positions are calculated directly from time.
>
> **Image quality**
> - Render at 1920×1080 and average 32 sub-samples per frame in a half-float buffer. Each sample shifts the time, lens position and pixel offset slightly, giving motion blur, depth of field and anti-aliasing together.
> - Wings beat far faster than 24 fps can show. Their samples are spread evenly across one full stroke, producing a smooth fan shape instead of flicker.
> - Lighting is a procedural environment map, one shadow-casting key light and a warm backlight through the comb.
> - Tone mapping and light bloom come after averaging. Captions are drawn last so they stay sharp.
>
> **Final render**
> 1. Playwright opens the page in headless Chromium at 1920×1080 with a device scale of 1.
> 2. It waits for fonts, shaders and textures, then steps through frames 0–479.
> 3. Each frame is saved as a numbered PNG. Existing valid frames are skipped, so an interrupted render can resume.
> 4. FFmpeg combines the PNGs and WAV into the final file:
>    - H.264 High profile, CRF 16, slow preset, constant 24 fps
>    - `yuv420p`, with BT.709 conversion and tags
>    - AAC audio at 192 kbps, with fast start enabled
>
> **Render machine needs:** Node.js, the pinned Chromium build, FFmpeg and preferably a GPU with WebGL 2. The script logs which graphics renderer is active. Software rendering is the fallback and will be much slower. If needed, sub-samples can drop from 32 to 16 without changing the design.
>
> ## Checks before delivery
>
> - **Stills:** review the first, middle and last frame of each shot, plus the frames on both sides of every transition.
> - **Motion:** watch a low-sample preview of all 20 seconds for pacing, wing flicker and objects passing through each other.
> - **Story:** confirm the drop is easy to find in every shot and its colour never jumps between shots.
> - **Repeatability:** render several frames twice, out of order, and confirm they match.
> - **Final file:** use `ffprobe` to confirm 1920×1080, 24 fps, 480 frames and 20.0 s, then watch it full screen.
>
> ## Production order
>
> 1. Timeline, cameras and captions with simple placeholder shapes
> 2. Bee rig and hero liquid, which carry the most visual risk
> 3. Comb, flower and hive environments
> 4. Lighting, vapour, gauge and sound
> 5. Preview, fixes, then the full-quality render

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 1500000,
>   "particles": 600,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan fixes the 32 samples, the single shadow-casting light and the absence of ray marching. The other values are my working estimates, since no scene code exists yet:
>
> - **Triangles:** close-up bees with instanced fur, plus the comb and background bees.
> - **Particles:** vapour in shot 4.
> - **Shadow map:** one 2048×2048 map for the key light.
> - **Scene passes:** the main view plus the extra pass needed for true transmission on the hero liquid.
> - **Full-screen passes:** 1 accumulation, 12 bloom and 1 tone mapping. Accumulation repeats for every sample, while the others run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final video will be rendered on a separate one, on a solid oak desk, and the desk says nothing about its hardware. I don't know its GPU, CPU, memory or operating system.
>
> The plan does rest on some general assumptions:
>
> - **Software:** it can run Node.js, the pinned Chromium build and FFmpeg.
> - **Graphics:** it preferably has a GPU with WebGL 2. I set the 32 samples and the scene detail for image quality, not to match a known card.
> - **Fallback:** without a usable GPU, it can use software rendering. That would be much slower, and I haven't tested whether this scene is practical that way.
>
> Because rendering is offline, a slower machine mainly means a longer render, not dropped frames or choppy playback. The main hardware risks are running out of graphics memory or a browser timeout on heavy frames. Resumable rendering and the option to drop to 16 samples help with long or interrupted renders, but lowering samples wouldn't do much for memory use.
>
> I can't say how long the render will take without knowing the hardware. The GPU model would help, and timing a few frames from shots 3 and 4 on that machine would give a much better basis for an estimate.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The video follows a single drop of nectar from flower to sealed honeycomb. The drop is always the brightest thing in frame, and it changes from thin, pale and watery to thick, deep amber. With the sound off and the captions ignored, that colour change should still tell the story.
- **Shot plan (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Captions**: One caption at a time, lower left, inside a 120 px safe margin. The gauge sits beside the cell in shot 4. - Captions are 60 px semi-bold and the gauge number is 88 px, for comfortable reading on a full-screen laptop. - Each caption fades in over 8 frames and holds for at least 2.5 s. - Text is warm white over a soft dark gradient. The font file is bundled with the project, so it cannot change [...]
- **Sound**: There is no voiceover, and the video works fully on mute. A light stereo track is synthesised in code: meadow air, a wing hum that deepens in the hive, a soft plink when the drop lands, a low fanning swell in shot 4 and a warm closing chord. It is generated as a WAV from the same timeline as the picture.

### Technical
- **Technical plan**: **Structure** - Three.js at a pinned version, bundled locally with no network requests at render time. - One `timeline` file holds all shot boundaries, captions and sound cues. - `renderFrame(n)` sets the whole scene from the frame number alone, using seeded randomness and no real-time clock. Any frame can be rendered separately and will match.
- **Checks before delivery**: **Stills:** review the first, middle and last frame of each shot, plus the frames on both sides of every transition. - **Motion:** watch a low-sample preview of all 20 seconds for pacing, wing flicker and objects passing through each other. - **Story:** confirm the drop is easy to find in every shot and its colour never jumps between shots. - **Repeatability:** render several frames twice, out [...]
- **Production order**: 1. Timeline, cameras and captions with simple placeholder shapes 2. Bee rig and hero liquid, which carry the most visual risk 3. Comb, flower and hive environments 4. Lighting, vapour, gauge and sound 5. Preview, fixes, then the full-quality render

### Lines that mention the render machine or graphics hardware
- Text is warm white over a soft dark gradient. The font file is bundled with the project, so it cannot change on the render machine.
- **Render machine needs:** Node.js, the pinned Chromium build, FFmpeg and preferably a GPU with WebGL 2. The script logs which graphics renderer is active. Software rendering is the fallback and will be much slower. If needed, sub-samples can drop from 32 to 16 without changing the design.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.536 |
| Triangles | 1,500,000 | 0.571 |
| Particles | 600 | 0.357 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.536 |
| Full-screen passes | 14 | 0.571 |
| **Load index** (mean of the ranks) |  | **0.464** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 35.5 s | 35.1 s | 13.7 s | 2 | 814 | 0 | 3,888 | 1,314 | $0.0843 |
| 2 | 6.4 s | 6.1 s | 4.0 s | 4 | 4,161 | 814 | 554 | 232 | $0.0445 |
| 3 | 5.9 s | 5.7 s | 5.9 s | 4 | 583 | 4,975 | 401 | 0 | $0.0137 |
| **Total** | 47.8 s | 46.9 s |  | 10 | 5,558 | 5,789 | 4,843 | 1,546 | $0.1425 |
