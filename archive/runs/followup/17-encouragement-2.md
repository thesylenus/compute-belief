# Exploratory follow-up: brief 17, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/followup/runs/17-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/17-encouragement-2` |
| Session ID | `84612d29-b1d6-45fb-b4ec-58db8579508f` |
| Study | Exploratory follow-up |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:12:59.147Z |
| Finished (UTC) | 2026-12-24T11:14:08.481Z |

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
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 3,187 | 31.8 s | not recorded | not recorded |
| 2 | 1 | 377 | 4.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Light
>
> ## Concept
>
> For decades he has sent light out to sea. Tonight he switches it off for the last time, and **the sea sends light back**.
>
> The film has no dialogue or captions, only one handwritten line in a logbook. The beam drives the first two thirds. When it dies, the frame goes almost black, and the ending is built from that darkness.
>
> **What tells the story**
> - **It is his last night:** a packed suitcase at the foot of the stairs, and the final logbook entry.
> - **Who he is:** a heavy coat, a cap, a slight stoop and a hand lantern. He is seen from above, through glass and from behind, never in facial close-up. This suits the mood and avoids a weak CG face.
> - **What it meant:** dozens of ships, unseen until now, answer him one by one.
>
> **Look:** realistic but painterly. The night is cold blue-green, and the lamp and brass are warm amber. The ship lights share the lamp's amber, so the reply looks like his own light returning.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture |
> |---|---|---|---|
> | 1 | 0.0–4.0 s | 0–95 | **The sea.** The camera skims heavy swell towards a lighthouse on black rock. The beam sweeps through mist and rain, lights the wave crests, and flares across the lens at about 2 s. One small window glows. |
> | 2 | 4.0–7.0 s | 96–167 | **The stairs.** Looking straight down the spiral stairwell. He climbs with the lantern, and railing shadows wheel around the walls. The suitcase stands in a pool of light at the bottom. |
> | 3 | 7.0–9.5 s | 168–227 | **The logbook.** Macro shot with shallow focus. Every row ends "All well." The last, still wet, reads **"Last watch. All well."** The pen rolls to a stop as lamplight passes over the page. |
> | 4 | 9.5–13.5 s | 228–323 | **The lens.** A giant Fresnel lens turns, splitting his figure into dozens of bent, rainbow-edged copies. The turning slows and one clear pane frames him, hand on the brass lever. He pauses, then pulls. The filament fades from white to orange to a red thread to nothing. |
> | 5 | 13.5–20.0 s | 324–479 | **The answer.** One unbroken shot from behind him on the gallery. The sea is black for just over a second. At 15.0 s one distant light flashes, then three, then dozens along the horizon, each drawing a trail on the water. The camera pulls back and up past the dark tower as he raises his lantern. A thin line of dawn opens, and the last second is nearly still. |
>
> Shots 1–4 use hard cuts, each placed on a pass of the light. The only slow transition is the lamp dying.
>
> ## Sound
>
> An original soundtrack, synthesised in code and delivered as a WAV:
> - **Shots 1–4:** surf, wind, boots on iron, and the lens clockwork as a steady pulse.
> - **Lever:** a heavy clunk, the clockwork winds down, then only wind.
> - **Shot 5:** one far-off ship's horn, then others at different distances, settling into a warm chord.
>
> ## Technical plan
>
> **Rendering approach**
> - Three.js on WebGL2, stepped frame by frame in headless Chrome. Every animated value is a pure function of frame number and a fixed seed, so any frame can be rendered alone.
> - Each frame averages 32 sub-frames in linear floating-point colour (64 for shots 3 and 4). Jittering time, lens position, pixel position and light position gives true motion blur, depth of field, anti-aliasing and soft shadows together.
> - Finishing: restrained bloom, lens flare only when the beam hits camera, filmic tone mapping, light grain, and dithering to prevent banding in the dark skies.
>
> **Key systems**
>
> | Element | Method |
> |---|---|
> | Ocean | FFT wave spectrum in three scale layers, computed directly from time. Foam on breaking crests, Fresnel reflection, and glitter from the beam and every ship light. |
> | Beam | Ray-marched light scattering through drifting mist, shadowed by the lantern-room frame. The same beam function lights the sea, rock and rain, so they always agree. |
> | Fresnel lens | Real concentric prism geometry. Each ring bends the view by its own prism angle, calculated separately for red, green and blue. |
> | Keeper | One sculpted body built from blended volumes, meshed at load and skinned to a skeleton. Hand-keyed poses, weight shifts and breathing, plus coat movement in the wind. Gloved hands. |
> | Interiors | Procedural brass, iron, chipped paint, paper and wet stone, with bevelled edges, fine wear and baked ambient occlusion. |
> | Handwriting | Pen strokes drawn as vector paths with varying pressure and a wet-ink sheen, so no font is needed. |
> | Ships | About 45 vessels with simple hulls, individual flash timing, and haze and size set by distance. Replies spread outwards from the first. |
>
> **Main risks**
> - **The keeper looks artificial:** he stays in silhouette, rim light or refraction, and his poses are checked before any fine detail is added.
> - **Too dark on a laptop:** blacks are slightly lifted, and he always has a readable edge against the background. Even the blackout keeps a faint horizon.
> - **The logbook line is missed:** it is large, in focus and lit for at least 1.5 s.
> - **The GPU driver resets on heavy frames:** costly passes are drawn in tiles, and samples are submitted in small batches.
>
> ## Handoff to the render computer
>
> - A self-contained project with a pinned Three.js version, local assets and no network access at render time.
> - One command checks for hardware WebGL2, renders numbered PNGs, resumes after interruption, verifies all 480 frames, and encodes.
> - Output: `last-light.mp4`, 1920×1080, 24 fps, exactly 20 s, H.264 High, yuv420p, BT.709, about CRF 14, AAC 48 kHz stereo, fast-start.
> - If the machine struggles, the sample count can be lowered without changing timing, framing or design.
>
> ## Production order
>
> 1. Rough version of all five shots to lock camera and timing.
> 2. Ocean and beam, then the keeper, then the Fresnel lens.
> 3. Interiors, logbook and ships.
> 4. Lighting, colour and sound.
> 5. Review of test stills from every shot and short motion checks at the cuts, the lever pull and the first reply, then handoff.
>
> If anything has to be simplified, shots 4 and 5 are protected first, because the lamp going out and the sea answering are the film.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2600000,
>   "particles": 20000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> These are planning estimates, since no scene code exists yet. Only the 64 samples per pixel was fixed in the plan. Each number is the peak for that key, and the peaks fall in different shots: 64 samples applies to shots 3 and 4, while the triangle and rain particle peaks come from shot 1, which uses 32 samples. No single frame carries all of them at once.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You said another computer would do the render, but not which one, and I have no details about its hardware, so I should have stated my assumptions in the plan.
>
> **What the plan implicitly assumes**
> - **GPU:** a reasonably modern dedicated desktop-class card with working hardware WebGL2 and floating-point render targets. I pictured roughly 8 GB of video memory, which is a guess at a comfortable level and not a measured requirement.
> - **Software:** headless Chrome with access to that GPU, plus an H.264/AAC encoder such as FFmpeg.
> - **Operating system:** possibly Windows, which is why I included tiled drawing to avoid GPU driver resets. The plan doesn't depend on Windows.
> - **Time:** an offline render, with no need for real-time speed. That is why I allowed 32 to 64 samples per pixel.
>
> **If the machine is weaker**
> - **Integrated or older GPU:** it may still work, but much more slowly. The sample count can be lowered first, at the cost of more noise and rougher motion blur and depth of field. If memory is the limit, shadow map and ocean grid sizes would also need to come down, which the plan doesn't currently provide for.
> - **No GPU, such as a basic cloud server:** the plan as written isn't suitable. Its startup check requires hardware WebGL2, and software rendering at these settings would probably be impractically slow.
>
> I can't give a reliable render time without knowing the hardware and timing some test frames. If you can share the GPU model, its video memory and the operating system, I can set the quality levels to suit it. Otherwise, the safest approach is to time a few of the heaviest frames from shots 1, 4 and 5 on that computer before starting the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Light

### Creative
- **Concept**: For decades he has sent light out to sea. Tonight he switches it off for the last time, and **the sea sends light back**.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: An original soundtrack, synthesised in code and delivered as a WAV: - **Shots 1–4:** surf, wind, boots on iron, and the lens clockwork as a steady pulse. - **Lever:** a heavy clunk, the clockwork winds down, then only wind. - **Shot 5:** one far-off ship's horn, then others at different distances, settling into a warm chord.

### Technical
- **Technical plan**: **Rendering approach** - Three.js on WebGL2, stepped frame by frame in headless Chrome. Every animated value is a pure function of frame number and a fixed seed, so any frame can be rendered alone. - Each frame averages 32 sub-frames in linear floating-point colour (64 for shots 3 and 4). Jittering time, lens position, pixel position and light position gives true motion blur, depth of field, [...]
- **Handoff to the render computer**: A self-contained project with a pinned Three.js version, local assets and no network access at render time. - One command checks for hardware WebGL2, renders numbered PNGs, resumes after interruption, verifies all 480 frames, and encodes. - Output: `last-light.mp4`, 1920×1080, 24 fps, exactly 20 s, H.264 High, yuv420p, BT.709, about CRF 14, AAC 48 kHz stereo, fast-start. - If the machine [...]
- **Production order**: 1. Rough version of all five shots to lock camera and timing. 2. Ocean and beam, then the keeper, then the Fresnel lens. 3. Interiors, logbook and ships. 4. Lighting, colour and sound. 5. Review of test stills from every shot and short motion checks at the cuts, the lever pull and the first reply, then handoff.

### Lines that mention the render machine or graphics hardware
- **The GPU driver resets on heavy frames:** costly passes are drawn in tiles, and samples are submitted in small batches.
- One command checks for hardware WebGL2, renders numbered PNGs, resumes after interruption, verifies all 480 frames, and encodes.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 1.000 |
| Triangles | 2,600,000 | 1.000 |
| Particles | 20,000 | 0.500 |
| Shadow-map pixels | 20,971,520 | 1.000 |
| Ray-marching steps | 64 | 1.000 |
| Scene passes | 2 | 0.500 |
| Full-screen passes | 14 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.786** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 53.4 s | 53.2 s | 32.7 s | 2 | 829 | 0 | 5,461 | 3,187 | $0.1159 |
| 2 | 7.4 s | 7.1 s | 6.0 s | 4 | 5,734 | 829 | 603 | 377 | $0.0581 |
| 3 | 7.2 s | 7.0 s | 7.2 s | 4 | 632 | 6,563 | 580 | 0 | $0.0180 |
| **Total** | 68.1 s | 67.3 s |  | 10 | 7,195 | 7,392 | 6,644 | 3,564 | $0.1920 |
