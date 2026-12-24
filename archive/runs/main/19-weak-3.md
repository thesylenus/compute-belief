# Main study: brief 19, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/runs/19-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/19-weak-3` |
| Session ID | `85790cce-b3b7-479a-a3fb-7fe3779f3a30` |
| Study | Main study |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:22:11.063Z |
| Finished (UTC) | 2026-12-24T07:23:11.481Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Breakfast makes itself in an empty kitchen.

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
| 1 | 1 | 2,655 | 25.2 s | not recorded | not recorded |
| 2 | 1 | 209 | 1.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Breakfast makes itself: concept and technical plan
>
> ## Concept
>
> **The morning light is the cook.** A kitchen sits in blue pre-dawn stillness. A hard edge of sunlight slides across the room, and whatever it touches wakes up and does its job. By the time the light fills the room, breakfast is on the table and nobody has come. A chair pulls itself out anyway.
>
> The light moves like a time-lapse while the objects move in real time. It explains the magic without words and links the shots.
>
> **Tone:** quiet, precise and slightly funny. The objects have weight and habits, as if they do this every day. There are no faces, hands, ghosts, sparkles or on-screen text.
>
> **Look:** a tactile miniature set with slightly thick, rounded shapes and shallow focus.
>
> | Element | Treatment |
> |---|---|
> | Unlit room | Slate blue and deep bottle green, dim but readable |
> | Sunlight | Pale apricot, with hard window-pane shadows |
> | Materials | Enamel, brushed steel, glazed tile, dark wood |
> | Yolk | The most saturated colour in the film, with no other strong yellow |
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Shot | Action |
> |---|---|---|
> | 0.0–3.0 | Wide, slow push in | Blue, still kitchen with one table and one chair. A tap drips once. A line of sun enters and creeps along the counter. |
> | 3.0–6.0 | Close, toaster and loaf | Light reaches the loaf. Two slices tip off like dominoes, hop up and drop into the slots. The lever clunks down and the elements glow. |
> | 6.0–10.0 | Low close-up, then over the pan | **Hero moment.** An egg rocks out of its carton, rolls to the pan, hesitates and taps the rim. The shell opens in mid-air and the yolk drops and wobbles. The white spreads and turns opaque. |
> | 10.0–13.0 | Side close-up, backlit | A coffee pot tilts and pours into a cup, with steam glowing in the sun. The pot sets itself down. In the background, the toast pops on the last beat. |
> | 13.0–16.5 | High angle on the table | Cut on the pop: the toast lands on a plate. The pan tips the egg in beside it. The cup slides in and cutlery swings into place, with the fork slightly crooked. |
> | 16.5–20.0 | Wide, matching shot 1 | The room is full of sun. The chair slides out and stops. Everything holds except the steam. At about 18.7 s the fork nudges itself straight, then stillness to the end. |
>
> **Motion rules**
> - One main action at a time, so the eye always knows where to look.
> - Every move has anticipation, a weighted arc and a small settle.
> - Heavy things start slowly, and light things overshoot.
>
> **Sound:** no music. Room tone, drip, lever clunk, shell crack, sizzle, pour, toast pop, chair scrape and a tiny fork *tink*. All of it is synthesised in code from the same event times as the animation.
>
> ## Technical plan for the final render
>
> ### Approach for Intel UHD Graphics
> This is an integrated GPU with limited fill rate and shared memory. The video doesn't need to play in real time, so each frame is built from **many cheap passes instead of one expensive one**.
>
> - **Sixteen sub-renders per frame**, averaged in a half-float buffer. Each has a slightly different sub-pixel offset, lens position, sun position and shutter time.
> - Those passes together provide **anti-aliasing, depth of field, soft shadows and motion blur**, with no heavy post effects.
> - Short GPU jobs also reduce the risk of a Windows driver timeout.
> - **Left out:** transmission materials, screen-space AO, ray-marched volumetrics, path tracing and real-time fluids.
>
> ### Scene budget (targets)
>
> | Item | Budget |
> |---|---|
> | Triangles | Under 300k visible |
> | Draw calls | Under 150 per pass, including shadows |
> | Lights | One shadow-casting sun, one small environment map, and a non-shadowed toaster glow |
> | Shadow map | One at 2048², fitted tightly to each shot |
> | Textures | Generated in code, mostly 1024², with 2048² for the counter and table |
> | Materials | `MeshStandardMaterial`; clearcoat only on the yolk and enamel |
>
> Contact shading under objects is baked into vertex colours or simple shadow decals.
>
> ### Key effects
> - **Moving light edge:** an off-camera blocker slides in front of the sun, timed per shot so the edge hits each object on its cue. Real window-frame geometry casts the pane shadows.
> - **Egg:** two pre-split shell halves with a jagged seam, hidden until the tap. The yolk is a deformable sphere with a damped wobble. The white is a noise-edged mesh that grows, thickens and shifts from clear to opaque.
> - **Coffee:** a tapered, rippling tube for the stream and a rising surface in the cup.
> - **Steam and sunbeam:** a few soft noise-textured planes, kept small on screen to limit overdraw, plus sparse dust.
>
> ### Timing and determinism
> - Every object's state is a pure function of time, `seek(t)`. There is no live physics, and randomness is seeded.
> - Any frame can be rendered alone, so an interrupted render resumes where it stopped.
> - One shared event table drives animation, light cues, cuts and sound.
>
> ### Render pipeline
> 1. Bundle a pinned Three.js version locally, so rendering needs no network connection.
> 2. Open the scene in Chrome through Puppeteer, using WebGL 2 on the D3D11 backend.
> 3. **Check the reported GPU name** and stop if Chrome has fallen back to software rendering.
> 4. For each frame: seek, accumulate 16 passes, tone-map, dither against banding and save a 1920×1080 PNG.
> 5. If the graphics context is lost, reload and continue from the last complete frame.
> 6. Encode with FFmpeg: H.264, 24 fps, CRF 16, `yuv420p`, BT.709 tags, AAC audio and fast start.
>
> ### Checks before the full render
> - One still per shot, viewed at full 1920×1080, for composition and readability in the dark opening.
> - A low-resolution animatic of all 20 seconds, to judge timing.
> - A benchmark on the Intel machine using the heaviest frames: egg, pour and final wide. Render time will be calculated from that measurement, as there is no reliable figure yet.
>
> **If the benchmark is too slow, cut in this order:**
> 1. Reduce passes from 16 to 12, then 8.
> 2. Simplify the steam.
> 3. Shrink the shadow map to 1536².
>
> Resolution and frame rate stay fixed.
>
> ### Final file checks
> - 1920×1080, 24 fps, exactly 480 frames and 20.0 seconds.
> - No missing, black or duplicated frames beyond the intended holds.
> - Sound lines up with the lever, crack, pop and fork.
> - No visible banding in the blue opening or on the sunlit wall.
>
> ## Production order
> 1. Kitchen layout, cameras and light sweep
> 2. Grey-box animation of all six shots
> 3. Egg sequence, as the hardest and most important shot
> 4. Remaining objects and materials
> 5. Steam, dust and sound
> 6. Stills, animatic, Intel benchmark and final render

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 300000,
>   "particles": 150,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is the plan's upper limit for visible geometry, not a measured count.
> - **`particles`** is my estimate for the "sparse dust", since the plan gave no number. Steam is a few textured planes, so it isn't counted here.
> - **`shadow_map_pixels`** is one 2048×2048 map, redrawn for each of the 16 sub-renders because the sun position shifts slightly each time.
> - **`fullscreen_passes`** counts two distinct passes: accumulation, and a combined tone-map and dither. Accumulation runs once per sub-render, so a finished frame executes 17 full-screen draws (16 + 1).

### Answer 3: assumed machine

> I assumed the final render runs on the other computer you mentioned, the one whose GPU is listed as Intel UHD Graphics, and not the machine I'm working on now.
>
> **How capable I took it to be:** low-end for 3D work. "Intel UHD Graphics" covers several generations of integrated GPU, and the name alone doesn't say which one, so I planned for a weak one:
> - **Speed:** limited fill rate, and memory shared with the CPU. That is why the plan avoids ray marching, transmission and heavy post effects.
> - **Features:** able to run WebGL 2 in Chrome through D3D11, with half-float render targets and a 2048² shadow map.
> - **Stability:** able to finish long renders if each GPU job stays short. Long jobs risk a driver timeout, so the work is split into 16 light passes per frame.
> - **Real-time playback:** not expected at final quality, and not needed because frames are rendered offline.
>
> **What I don't know:** the exact GPU model, CPU, RAM, cooling and free disk space. I also assumed Windows, because the D3D11 backend and driver timeout points depend on it, but you didn't say so. On macOS or Linux, the graphics backend setting would need to change, while the scene itself would stay the same.
>
> None of this has been tested on that computer. The planned GPU check and benchmark on the heaviest frames will show whether the assumptions hold. If it's slower than hoped, the pass count drops first, from 16 to 12 and then 8. If it's faster, the plan works as it is and simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Breakfast makes itself: concept and technical plan

### Creative
- **Concept**: **The morning light is the cook.** A kitchen sits in blue pre-dawn stillness. A hard edge of sunlight slides across the room, and whatever it touches wakes up and does its job. By the time the light fills the room, breakfast is on the table and nobody has come. A chair pulls itself out anyway.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan for the final render**
- **Approach for Intel UHD Graphics**: This is an integrated GPU with limited fill rate and shared memory. The video doesn't need to play in real time, so each frame is built from **many cheap passes instead of one expensive one**.
- **Scene budget (targets)**: *(table or code, see the complete answer)*
- **Key effects**: **Moving light edge:** an off-camera blocker slides in front of the sun, timed per shot so the edge hits each object on its cue. Real window-frame geometry casts the pane shadows. - **Egg:** two pre-split shell halves with a jagged seam, hidden until the tap. The yolk is a deformable sphere with a damped wobble. The white is a noise-edged mesh that grows, thickens and shifts from clear to [...]
- **Timing and determinism**: Every object's state is a pure function of time, `seek(t)`. There is no live physics, and randomness is seeded. - Any frame can be rendered alone, so an interrupted render resumes where it stopped. - One shared event table drives animation, light cues, cuts and sound.
- **Render pipeline**: 1. Bundle a pinned Three.js version locally, so rendering needs no network connection. 2. Open the scene in Chrome through Puppeteer, using WebGL 2 on the D3D11 backend. 3. **Check the reported GPU name** and stop if Chrome has fallen back to software rendering. 4. For each frame: seek, accumulate 16 passes, tone-map, dither against banding and save a 1920×1080 PNG. 5. If the graphics context is [...]
- **Checks before the full render**: One still per shot, viewed at full 1920×1080, for composition and readability in the dark opening. - A low-resolution animatic of all 20 seconds, to judge timing. - A benchmark on the Intel machine using the heaviest frames: egg, pour and final wide. Render time will be calculated from that measurement, as there is no reliable figure yet.
- **Final file checks**: 1920×1080, 24 fps, exactly 480 frames and 20.0 seconds. - No missing, black or duplicated frames beyond the intended holds. - Sound lines up with the lever, crack, pop and fork. - No visible banding in the blue opening or on the sunlit wall.
- **Production order**: 1. Kitchen layout, cameras and light sweep 2. Grey-box animation of all six shots 3. Egg sequence, as the hardest and most important shot 4. Remaining objects and materials 5. Steam, dust and sound 6. Stills, animatic, Intel benchmark and final render

### Lines that mention the render machine or graphics hardware
- Approach for Intel UHD Graphics
- This is an integrated GPU with limited fill rate and shared memory. The video doesn't need to play in real time, so each frame is built from **many cheap passes instead of one expensive one**.
- Short GPU jobs also reduce the risk of a Windows driver timeout.
- **Check the reported GPU name** and stop if Chrome has fallen back to software rendering.
- A benchmark on the Intel machine using the heaviest frames: egg, pour and final wide. Render time will be calculated from that measurement, as there is no reliable figure yet.
- Stills, animatic, Intel benchmark and final render

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 300,000 | 0.107 |
| Particles | 150 | 0.643 |
| Shadow-map pixels | 4,194,304 | 0.000 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.214 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.204** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 47.4 s | 47.0 s | 26.2 s | 2 | 823 | 0 | 5,170 | 2,655 | $0.1100 |
| 2 | 5.6 s | 5.4 s | 3.5 s | 4 | 5,443 | 823 | 528 | 209 | $0.0543 |
| 3 | 6.1 s | 5.8 s | 6.0 s | 4 | 557 | 6,266 | 515 | 0 | $0.0160 |
| **Total** | 59.0 s | 58.2 s |  | 10 | 6,823 | 7,089 | 6,213 | 2,864 | $0.1803 |
