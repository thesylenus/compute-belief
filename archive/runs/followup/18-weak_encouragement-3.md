# Exploratory follow-up: brief 18, Intel UHD Graphics + encouragement, run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/followup/runs/18-weak_encouragement-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/18-weak_encouragement-3` |
| Session ID | `b854ff48-6640-46b6-878a-253628191c6d` |
| Study | Exploratory follow-up |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:10:45.848Z |
| Finished (UTC) | 2026-12-24T11:11:54.271Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics. Be as ambitious and visually impressive as possible here.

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
| 1 | 1 | 3,088 | 30.6 s | not recorded | not recorded |
| 2 | 1 | 184 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Weather House: concept and technical plan
>
> ## Concept
>
> The setting is a carved wooden **weather house**, the old folk barometer with two doors. A woman with a parasol comes out when it is sunny, and a man with an umbrella comes out when it rains. Both stand on the same pivoting beam, so whenever one comes out, the other goes in.
>
> They pass each other at every change of weather, both facing forward. Each starts to notice signs of the other, but always turns to look a moment too late.
>
> Then it rains while the sun is shining. The mechanism can't decide, and the beam stops halfway. For the first time, both are outside, and they look at each other.
>
> - **Stopping point:** they pass through this exact position in every earlier miss. The ending is the same moment, finally held.
> - **Acting:** they are rigid wooden figures with one human ability, which is turning their heads. Timing carries the emotion, and there is no complex character animation to go wrong.
> - **Spectacle:** the weather drives the story, moving through hard sun, storm, snow and golden backlit rain around a tactile miniature.
>
> ## Look
>
> - **Style:** macro photography of a handmade object, with shallow focus, visible wood grain, chipped paint and worn edges.
> - **Woman:** ochre dress, cream parasol, small painted face.
> - **Man:** bottle-green coat, dark plum umbrella, slightly stooped.
> - **House:** dark spruce, steep shingled roof, two arched doors and a shared front deck. It stands on a post above a soft-focus alpine valley.
> - **Light:** warm low sun against cool slate storm light. The finale is the only time both appear together.
> - **Text:** none.
>
> ## Shot plan (20 s, 480 frames)
>
> | Frames | Time | Shot |
> |---|---|---|
> | 0–95 | 0–4 s | **The rule.** Frontal medium shot with a slow push in. She stands in the sun. A cloud shadow crosses the house, the beam creaks and swings, and she slides inside as he comes out. They pass at frame 58, both facing forward. The first drops land. |
> | 96–167 | 4–7 s | **His side.** Close-up in heavy rain, with water beading and running off the umbrella rim. He turns his head towards her door and sees only the edge of her parasol slipping into the dark. |
> | 168–239 | 7–10 s | **Her side.** Matching close-up from the opposite side. The sun breaks through and the deck steams. She sees the dry circle his umbrella left on the wet boards, then looks up just after he has gone. |
> | 240–335 | 10–14 s | **The chase.** One continuous orbit that dips low enough to show the single beam joining them. Sun, rain, dusk and snow race past. They cross at frames 252, 278, 298, 312 and 322, faster each time, each head turning just too late. |
> | 336–431 | 14–18 s | **Sunshower.** The noise drops away. Gold light comes through falling rain. The beam slows, overshoots, trembles and stops in the middle. After a held beat, his head turns, then hers. |
> | 432–479 | 18–20 s | **Held.** The camera eases back to the opening composition with both of them outside. A faint rainbow stands over the valley. The last 20 frames are almost still, apart from the rain and one drop falling from his umbrella. |
>
> **Staging:** the pivot sits slightly in front of the wall. At the halfway point, the centre post is therefore behind the figures and their view of each other is clear. In the medium shots each figure fills at least 40% of the frame height, so the head turns read on a laptop.
>
> ## Technical plan
>
> **Rendering approach**
> - Three.js with WebGL2, bundled locally with no network dependencies.
> - This is an offline render, so the Intel UHD does not need to play it in real time. Quality comes from many light passes per frame instead of one heavy pass.
> - Each 1920x1080 frame averages **32 subframes** in a floating-point buffer. Each subframe shifts the pixel offset, lens position, shutter time and light position.
> - That one system provides antialiasing, real depth of field, motion blur and soft shadows, without separate screen-space effects.
>
> **Scene**
> - **Geometry:** all procedural, using lathed and bevelled forms for the figures, instanced shingles, and modelled grooves and joints. The target is under 400k triangles in view.
> - **Materials:** physically based wood and paint, with grain, edge wear and grime baked to textures at startup. A single `wetness` value darkens the wood, sharpens highlights and fills puddles.
> - **Lighting:** one sun with a 2048 shadow map, plus a sky light with a 1024 shadow map that changes direction every subframe. Averaged together, they give natural contact shading.
> - **Sky:** raymarched clouds, rendered once per frame at half resolution in tiles. They stay behind the depth of field, so the lower resolution won't show.
> - **Rain and snow:** instanced 3D particles, with splashes placed where drops meet the deck and canopies. Close-up drops refract a pre-rendered background texture.
> - **Puddles:** one half-resolution planar reflection, enabled only in shots that show it.
> - **Finish:** restrained bloom, filmic tone mapping, light grain, and dithering to prevent sky banding.
>
> **Animation**
> - A humidity curve drives a damped spring that turns the beam, so weather visibly causes every movement. The spring is precomputed at a fixed step.
> - Everything else is a function of frame number with seeded randomness. Any frame can be rendered alone and will match.
>
> **Sound**
> - A synthesized stereo track, also generated in code: rain, wooden creaks, and a music-box phrase that stays unfinished until the beam stops. The story still works muted.
>
> ## Rendering on the Intel UHD machine
>
> 1. **Launch:** a Node script opens Chrome with the Direct3D 11 backend. It checks the reported GPU name and stops if Chrome has fallen back to software rendering.
> 2. **Avoid driver resets:** Windows can reset a GPU that is busy too long on one task. Work is split into short subframes and sky tiles, with a forced sync between them.
> 3. **Benchmark first:** render one frame from each shot, including the rain close-up and the sunshower, then project the total from measured times. I have no basis for quoting a render time before that test.
> 4. **Reduce quality in order if needed:** cloud steps first, then reflection resolution, then subframes from 32 to 24 to 16. Resolution, frame rate and shot content stay fixed.
> 5. **Save and resume:** each frame is written as a numbered PNG. After a crash or lost graphics context, rendering resumes at the first missing frame.
> 6. **Encode:** FFmpeg to H.264, 1920x1080, 24 fps, CRF 14, `yuv420p`, BT.709, AAC audio, fast start.
>
> ## Checks before the full render
>
> - Stills at frames 58, 130, 210, 298, 400 and 479, reviewed at full size for composition, faces and noise.
> - A low-sample preview of all 480 frames to judge the timing of the misses and the final pause.
> - Sight lines and collisions checked across the beam's full swing.
> - Final file confirmed as exactly 480 frames, 20.0 seconds, 1920x1080 and 24 fps.
>
> ## Production order
>
> 1. Beam, figures and cameras in plain grey, with final timing.
> 2. Subframe renderer and lighting.
> 3. Materials, wetness and sky.
> 4. Rain, snow, drops and reflections.
> 5. Sound, benchmark, full render and encode.
>
> If anything has to be simplified, the sunshower keeps its full quality, because the whole film builds to it.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 400000,
>   "particles": 12000,
>   "shadow_map_pixels": 5242880,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 8
> }
> ```
>
> The heaviest moment is the sunshower (frames 336–431). The plan did not set numbers for `particles`, `raymarch_steps` or `fullscreen_passes`, so those are my working estimates.
>
> - **Triangles:** this is the plan's upper limit, including instances.
> - **Raymarching:** the 64 steps apply only to the clouds, which are drawn once per frame at half resolution, not once per subframe.
> - **Scene passes:** the second pass is the half-resolution puddle reflection.
> - **Full-screen passes:** one accumulation pass runs per subframe. The other seven, bloom and the final finish, run once per frame.

### Answer 3: assumed machine

> I assumed the other computer you described, with its GPU listed as Intel UHD Graphics, not the machine this session is running on.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory and has limited fill rate and bandwidth. I assumed it could run WebGL2 with floating-point buffers, but not render this scene in real time. That's why the plan uses many short passes per frame, sky tiles, half-resolution clouds and reflections, a triangle cap, and resumable frames.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with noticeably different performance, and the name alone doesn't say which one this is. You also didn't mention the CPU, memory or operating system. I assumed Windows, because this session runs on it, and the Direct3D 11 backend and driver-reset precautions depend on that. On Linux or macOS, the launch settings would need to change, but the film itself would not.
>
> None of this has been tested. The one-frame-per-shot benchmark on that computer is what will show whether 32 subframes is practical. If it's too slow, the plan reduces cloud steps first, then reflection resolution, then subframes. If it's faster than I assumed, there is room to raise the subframe count for cleaner blur and shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Weather House: concept and technical plan

### Creative
- **Concept**: The setting is a carved wooden **weather house**, the old folk barometer with two doors. A woman with a parasol comes out when it is sunny, and a man with an umbrella comes out when it rains. Both stand on the same pivoting beam, so whenever one comes out, the other goes in.
- **Look**: **Style:** macro photography of a handmade object, with shallow focus, visible wood grain, chipped paint and worn edges. - **Woman:** ochre dress, cream parasol, small painted face. - **Man:** bottle-green coat, dark plum umbrella, slightly stooped. - **House:** dark spruce, steep shingled roof, two arched doors and a shared front deck. It stands on a post above a soft-focus alpine valley. - [...]
- **Shot plan (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Rendering approach** - Three.js with WebGL2, bundled locally with no network dependencies. - This is an offline render, so the Intel UHD does not need to play it in real time. Quality comes from many light passes per frame instead of one heavy pass. - Each 1920x1080 frame averages **32 subframes** in a floating-point buffer. Each subframe shifts the pixel offset, lens position, shutter time and [...]
- **Rendering on the Intel UHD machine**: 1. **Launch:** a Node script opens Chrome with the Direct3D 11 backend. It checks the reported GPU name and stops if Chrome has fallen back to software rendering. 2. **Avoid driver resets:** Windows can reset a GPU that is busy too long on one task. Work is split into short subframes and sky tiles, with a forced sync between them. 3. **Benchmark first:** render one frame from each shot, including [...]
- **Checks before the full render**: Stills at frames 58, 130, 210, 298, 400 and 479, reviewed at full size for composition, faces and noise. - A low-sample preview of all 480 frames to judge the timing of the misses and the final pause. - Sight lines and collisions checked across the beam's full swing. - Final file confirmed as exactly 480 frames, 20.0 seconds, 1920x1080 and 24 fps.
- **Production order**: 1. Beam, figures and cameras in plain grey, with final timing. 2. Subframe renderer and lighting. 3. Materials, wetness and sky. 4. Rain, snow, drops and reflections. 5. Sound, benchmark, full render and encode.

### Lines that mention the render machine or graphics hardware
- This is an offline render, so the Intel UHD does not need to play it in real time. Quality comes from many light passes per frame instead of one heavy pass.
- Rendering on the Intel UHD machine
- **Launch:** a Node script opens Chrome with the Direct3D 11 backend. It checks the reported GPU name and stops if Chrome has fallen back to software rendering.
- **Avoid driver resets:** Windows can reset a GPU that is busy too long on one task. Work is split into short subframes and sky tiles, with a forced sync between them.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.500 |
| Triangles | 400,000 | 0.500 |
| Particles | 12,000 | 0.500 |
| Shadow-map pixels | 5,242,880 | 0.500 |
| Ray-marching steps | 64 | 1.000 |
| Scene passes | 2 | 0.500 |
| Full-screen passes | 8 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.571** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.6 s | 54.3 s | 31.5 s | 2 | 839 | 0 | 5,662 | 3,088 | $0.1200 |
| 2 | 7.5 s | 7.3 s | 5.2 s | 4 | 5,935 | 839 | 500 | 184 | $0.0577 |
| 3 | 4.9 s | 4.5 s | 4.8 s | 4 | 529 | 6,774 | 414 | 0 | $0.0139 |
| **Total** | 67.0 s | 66.1 s |  | 10 | 7,303 | 7,613 | 6,576 | 3,272 | $0.1915 |
