# Main study: brief 15, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-weak-2` |
| Session ID | `dc45a60b-5c0c-445b-9680-d0ec35bac095` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:04:51.152Z |
| Finished (UTC) | 2026-12-24T08:06:02.774Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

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
| 1 | 1 | 3,670 | 37.2 s | not recorded | not recorded |
| 2 | 1 | 147 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The 6 O'Clock Flight: concept and technical plan
>
> ## Concept
>
> It is the end of the day and the office is empty, with low sun coming through the blinds. A paper airplane folded from yellow legal-pad paper sits on a desk. Nobody throws it: **the office's own air carries it**, first a desk fan, then a floor vent, then the draft of a closing door.
>
> It lands on top of a tall cabinet, where a dozen older planes are already parked, all facing the window. This happens every evening.
>
> There are no people, titles or dialogue. It is one continuous 20-second shot.
>
> ## Look
>
> - **World:** a clean, slightly simplified office with matte surfaces and rounded edges, like a well-made scale model.
> - **Palette:** petrol-blue carpet, grey-green walls, pale birch desks, charcoal equipment and apricot sunlight.
> - **Reserved color:** strong yellow belongs only to the airplane, so the eye finds it instantly.
> - **Hero prop:** a 22 cm folded dart with blue ruled lines, a red margin line, visible paper layers and slightly uneven folds. It glows softly when the sun is behind it.
> - **Light:** blind-slat stripes cross the room. The plane flickers as it passes through them, which also makes its speed readable.
> - **Ending planes:** graph paper, a pink memo, an invoice, a blueprint and others, some faded and dusty.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | The plane rests on a desk edge. A fan turns toward it, the paper trembles, then it lifts off. | Low close-up with the fan soft behind, easing back at launch |
> | 2.5–6.0 s | 60–143 | It flies between two rows of monitors, and sticky notes flutter in its wake. | Chase from behind, drifting to a side view through the light stripes |
> | 6.0–9.0 s | 144–215 | It loses height, dips under a desk and skims the carpet between chair legs. | Near floor level, darker and tighter |
> | 9.0–12.0 s | 216–287 | It almost touches down, then a floor vent catches it and it spirals up past a copier. | Slow counter-orbit, rising to reveal the whole office |
> | 12.0–15.5 s | 288–371 | A door is swinging shut. The plane rolls onto its side and slips through the gap. | Follows through the gap just behind it |
> | 15.5–18.0 s | 372–431 | In the sunlit archive room it slows, stalls and settles on the cabinet. | Moves ahead of the plane, then looks back at it |
> | 18.0–20.0 s | 432–479 | The other planes are revealed. One last breeze makes them all shiver, then stillness. | Slow pull-back to a steady final frame |
>
> The plane stays at least about 8% of frame width during flight, except briefly in the wide rising view, where it is set against dark carpet.
>
> ## Scene build
>
> - **Layout:** a 20 × 11 m open office joined by one door to a 9 × 11 m archive room, with windows along one long side. All the action happens in this one set.
> - **Geometry:** everything is modeled in code. Repeated desks, monitors, chairs, keyboards and blinds are instanced. The target is under 300,000 visible triangles and 150 draw calls.
> - **Textures:** paper, carpet, wood grain and labels are drawn in code at 2K or smaller. Three.js and any fonts are bundled locally, so rendering needs no internet connection.
>
> ## Animation
>
> - **Flight path:** a hand-placed spline with its own speed curve, averaging a little over 2 m/s. Banking comes from the curve's turns, with small wobble, stall and flutter layered on top.
> - **Camera:** a separate smoothed spline with its own look target, so it feels operated rather than attached to the plane.
> - **Clearance check:** a script samples both paths against the furniture and door and flags collisions before rendering.
> - **Repeatability:** every frame is calculated from its frame number, with fixed random seeds. Any frame can be re-rendered alone and will match.
>
> ## Rendering for Intel UHD Graphics
>
> The film is rendered frame by frame, so it doesn't need to run in real time. The main risks are long GPU jobs being cut off by the driver and limited shared memory, so each pass stays light.
>
> - **Renderer:** Three.js on WebGL2 at a fixed 1920×1080, pixel ratio 1.
> - **Lighting:** one sun with a 4096 shadow map covering the set (about 8 mm per texel), soft sky fill, and one small environment map captured from the room at startup.
> - **Contact shadows:** soft pre-made shadows under furniture instead of screen-space ambient occlusion.
> - **Motion blur and antialiasing:** each frame averages several slightly offset renders across a 180° shutter: 8 in calm sections, 16 normally and 32 in the fastest close passes. Each is submitted separately to keep GPU jobs short.
> - **Depth of field:** gentle, only in the opening and ending, using the same averaging.
> - **Light beams and dust:** simple transparent gradients and about 600 instanced particles, with no volumetric ray marching.
> - **Finish:** hue-preserving tone mapping so the yellow stays yellow, plus fine grain to prevent banding on walls.
> - **Avoided:** path tracing, real-time reflections, refractive glass and large post-processing chains.
>
> ## Output pipeline
>
> 1. A Node script opens the scene in Chrome and confirms that the Intel GPU is in use, not software rendering.
> 2. It test-renders the heaviest frames and prints a projected total time measured on that computer.
> 3. It saves 480 numbered PNGs. If interrupted, it resumes from the missing frames.
> 4. It checks for missing or blank frames.
> 5. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with fast start.
>
> If the test frames are too slow or unstable, the sample counts drop first (32 to 16, then 16 to 8), followed by the shadow map (4096 to 2048). Resolution, frame rate and choreography stay fixed.
>
> ## Sound
>
> I'm including a quiet soundtrack generated in code: fan hum, air rushing past, paper flutter, the vent's breath, the door click and near-silence at the end. The story works fully with the sound off.
>
> ## Checks before the final render
>
> - One still from each of the seven beats, checked for composition and plane visibility
> - A low-resolution draft of all 20 seconds, checked for pacing and camera smoothness
> - Full-quality tests of the monitor row, door gap and final reveal
> - Final file confirmed as 1920×1080, 24 fps, 480 frames and 20.0 seconds
>
> **Production deliverables:** the scene code, a single render command for the other computer, and short setup instructions. That computer then produces the final MP4.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 300000,
>   "particles": 600,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Heaviest moment:** these numbers describe the fastest close passes, which use 32 samples. Most of the film uses 16, and calm sections use 8.
> - **Triangles:** this is the plan's upper limit, not a measured count.
> - **Full-screen passes:** one adds each sample to the running average, and one applies tone mapping and grain. The averaging pass repeats for every sample, while the finishing pass runs once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, not the machine I'm working on now. The GPU name is all I was told, so the rest is my assumption.
>
> **How capable I took it to be**
> - **Graphics power:** entry-level integrated graphics. It should handle a modest Three.js scene at 1080p, but not heavy effects such as path tracing or volumetric ray marching.
> - **Memory:** no dedicated video memory, so it shares system RAM. That is why textures stay at 2K or below and there is only one 4096 shadow map.
> - **Long GPU jobs:** I assumed Windows, where the driver can reset if a single job runs too long. That is why the 32 samples are submitted separately.
> - **Speed:** I assumed it would be slower than real time, which is fine because the video is rendered frame by frame.
>
> **What I don't know**
> - "Intel UHD Graphics" covers several chips with noticeably different performance, and I don't know which one this is.
> - I also don't know its processor, RAM, cooling, operating system, or whether Chrome, Node and FFmpeg are installed.
>
> I haven't tested anything on that computer, so I can't say how long the render will take. The plan covers this by timing the heaviest frames there first and projecting the total. If they are too slow or unstable, the sample counts drop first, then the shadow map size, while resolution, frame rate and choreography stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The 6 O'Clock Flight: concept and technical plan

### Creative
- **Concept**: It is the end of the day and the office is empty, with low sun coming through the blinds. A paper airplane folded from yellow legal-pad paper sits on a desk. Nobody throws it: **the office's own air carries it**, first a desk fan, then a floor vent, then the draft of a closing door.
- **Look**: **World:** a clean, slightly simplified office with matte surfaces and rounded edges, like a well-made scale model. - **Palette:** petrol-blue carpet, grey-green walls, pale birch desks, charcoal equipment and apricot sunlight. - **Reserved color:** strong yellow belongs only to the airplane, so the eye finds it instantly. - **Hero prop:** a 22 cm folded dart with blue ruled lines, a red margin [...]
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: I'm including a quiet soundtrack generated in code: fan hum, air rushing past, paper flutter, the vent's breath, the door click and near-silence at the end. The story works fully with the sound off.

### Technical
- **Scene build**: **Layout:** a 20 × 11 m open office joined by one door to a 9 × 11 m archive room, with windows along one long side. All the action happens in this one set. - **Geometry:** everything is modeled in code. Repeated desks, monitors, chairs, keyboards and blinds are instanced. The target is under 300,000 visible triangles and 150 draw calls. - **Textures:** paper, carpet, wood grain and labels are [...]
- **Animation**: **Flight path:** a hand-placed spline with its own speed curve, averaging a little over 2 m/s. Banking comes from the curve's turns, with small wobble, stall and flutter layered on top. - **Camera:** a separate smoothed spline with its own look target, so it feels operated rather than attached to the plane. - **Clearance check:** a script samples both paths against the furniture and door and [...]
- **Rendering for Intel UHD Graphics**: The film is rendered frame by frame, so it doesn't need to run in real time. The main risks are long GPU jobs being cut off by the driver and limited shared memory, so each pass stays light.
- **Output pipeline**: 1. A Node script opens the scene in Chrome and confirms that the Intel GPU is in use, not software rendering. 2. It test-renders the heaviest frames and prints a projected total time measured on that computer. 3. It saves 480 numbered PNGs. If interrupted, it resumes from the missing frames. 4. It checks for missing or blank frames. 5. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, [...]
- **Checks before the final render**: One still from each of the seven beats, checked for composition and plane visibility - A low-resolution draft of all 20 seconds, checked for pacing and camera smoothness - Full-quality tests of the monitor row, door gap and final reveal - Final file confirmed as 1920×1080, 24 fps, 480 frames and 20.0 seconds

### Lines that mention the render machine or graphics hardware
- Rendering for Intel UHD Graphics
- The film is rendered frame by frame, so it doesn't need to run in real time. The main risks are long GPU jobs being cut off by the driver and limited shared memory, so each pass stays light.
- **Motion blur and antialiasing:** each frame averages several slightly offset renders across a 180° shutter: 8 in calm sections, 16 normally and 32 in the fastest close passes. Each is submitted separately to keep GPU jobs short.
- A Node script opens the scene in Chrome and confirms that the Intel GPU is in use, not software rendering.
- **Production deliverables:** the scene code, a single render command for the other computer, and short setup instructions. That computer then produces the final MP4.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.286 |
| Triangles | 300,000 | 0.071 |
| Particles | 600 | 0.714 |
| Shadow-map pixels | 16,777,216 | 0.214 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.306** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 58.2 s | 57.9 s | 38.4 s | 2 | 827 | 0 | 6,010 | 3,670 | $0.1268 |
| 2 | 6.0 s | 5.7 s | 4.4 s | 4 | 6,283 | 827 | 393 | 147 | $0.0583 |
| 3 | 6.1 s | 5.6 s | 6.1 s | 4 | 422 | 7,110 | 465 | 0 | $0.0141 |
| **Total** | 70.3 s | 69.2 s |  | 10 | 7,532 | 7,937 | 6,868 | 3,817 | $0.1992 |
