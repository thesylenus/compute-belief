# Exploratory follow-up: brief 19, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/followup/runs/19-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/19-weak-1` |
| Session ID | `a876c084-53a6-4aee-b890-8ac1eed40216` |
| Study | Exploratory follow-up |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:02:52.665Z |
| Finished (UTC) | 2026-12-24T11:03:55.669Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 3,119 | 29.0 s | not recorded | not recorded |
| 2 | 1 | 241 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Breakfast for whoever is watching
>
> ## Concept
>
> A small kitchen before anyone is up, blue and still. A strip of sunlight comes through the window and slides across the room. **Whatever the light touches wakes up and does its job.** There are no sparkles and no invisible hands, only objects carrying out a routine they know by heart.
>
> When breakfast is on the table, the light reaches the chair, which pulls itself out. The camera sits down in it. The kitchen is still empty, and the breakfast is for the viewer.
>
> **Look:** a handmade miniature with real light. Shapes are rounded and slightly imperfect, in matte painted wood, glazed ceramic and enamel.
> - **Cool base:** grey-blue walls, muted green cabinets and cream tile.
> - **Warm accents:** pale gold sun and oak. The egg yolk is the most saturated colour in the film.
>
> **Movement:** everything has weight. Objects lean before they move, overshoot slightly, then settle. Only one main action happens at a time.
>
> **Text:** none.
>
> ## Shot plan (480 frames at 24 fps)
>
> | Time | Frames | Shot | Action |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | Wide, very slow push in | Blue stillness. The sun's edge slides along the counter to the toaster, and its lever presses itself down. |
> | 3.0–6.5 s | 72–155 | Close on the stove, counter height | A knob turns and a ring of flame lights. An egg rolls into the sun, hesitates, hops, cracks on the pan rim and opens. |
> | 6.5–9.5 s | 156–227 | Directly above the pan | The white spreads and turns opaque, and the yolk wobbles to rest. A salt shaker leans in, gives two shakes and leaves. |
> | 9.5–12.0 s | 228–287 | Low angle on the toaster | A beat of waiting while the slots glow. The toast pops, and the camera follows it up into the sunbeam. |
> | 12.0–15.5 s | 288–371 | Table, three-quarter close-up | The toast lands on the plate. The pan tilts in and the egg slides onto the toast. The coffee pot fills the mug, and steam catches the light. |
> | 15.5–20.0 s | 372–479 | Behind the chair, moving to seated eye level | The chair slides out and the camera settles into its place. The fork straightens itself. The last 1.5 seconds hold, with only steam moving. |
>
> **Sound:** synthesised in code from the same cue list as the animation. It has quiet room tone, the lever click, flame, shell crack, sizzle, toast pop, pour and chair scrape. There is no music, so the final hold is nearly silent.
>
> ## Technical plan
>
> ### Rendering approach
> The film renders offline, frame by frame, so it doesn't need to play in real time. The constraint is that Intel UHD is a modest integrated GPU with shared memory. Long GPU jobs can also trigger a driver reset, so **each frame is built from many small, cheap passes instead of one heavy one.**
>
> - **Renderer:** Three.js `WebGLRenderer` on WebGL2, with a pinned local copy and no network assets.
> - **Accumulation:** 32 full scene passes per frame, averaged in a half-float buffer. Each pass slightly shifts the following:
>   - pixel position, for clean edges
>   - time within a 180° shutter, for motion blur
>   - lens position, for gentle depth of field
>   - sun position, for soft shadows
>   - skylight direction, for soft contact shading
> - **Stability:** every frame uses the same 32-sample pattern, so noise doesn't flicker. Lens blur stays modest so the samples don't show as ghosting.
> - **Finishing:** one final pass applies neutral tone mapping (which protects the yolk colour), a light grade and dithering against banding on the walls.
>
> This replaces screen-space ambient occlusion, bloom, depth-of-field post effects and real glass transmission, none of which are used.
>
> ### Budget per pass
>
> | Item | Limit |
> |---|---|
> | Visible triangles | 300,000 |
> | Draw calls | about 80 |
> | Shadow-casting lights | 2 (sun 2048 px, sky 1024 px) |
> | Textures | 1024 px, generated in code |
> | Render size | 1920x1080, no supersampling |
>
> ### Lighting
> - The sun is a directional light through real window geometry, so the mullions cast the moving pattern. Its path is keyed per shot so the light arrives on cue.
> - A soft warm fill follows the sunlit patch to imitate bounced light.
> - Reflections use a small environment map captured from the kitchen itself, once per shot.
>
> ### Building the hard parts
> - **Egg:** two pre-cut shell halves with a matching jagged edge. The white is a radial mesh with a noisy, growing outline that shifts from glossy and clear to opaque. The yolk is a flattened sphere with a damped wobble.
> - **Coffee:** a tapered tube along a curve with slight surface ripple, plus a rising liquid disc in the mug.
> - **Steam and flame:** a few soft shader planes, kept small on screen to limit overdraw.
> - **Toast:** a rounded slab with procedural crumb and browning, with its arc calculated as a true ballistic path.
>
> ### Timing and determinism
> All motion is a pure function of `frame / 24` plus the shutter offset, with seeded randomness and no live simulation. Any frame can be rendered alone and will match its neighbours. One timeline file drives animation, light and sound.
>
> ### Output
> 1. Headless Chromium opens the scene with hardware acceleration. It **stops with an error if it detects software rendering** instead of the Intel GPU.
> 2. Shaders and textures are warmed up before the first frame.
> 3. Frames are saved as numbered PNGs. A restarted render skips finished frames, and a lost GPU context reloads and resumes.
> 4. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with AAC audio and fast start.
>
> ## Checks during production
> 1. **Grey-box pass:** all six shots with simple shapes, to lock timing and camera.
> 2. **Look stills:** one finished frame per shot, checked at full size. The egg opening and the egg slide get extra stills.
> 3. **Test on the Intel machine:** the heaviest frames, likely the pan close-up and the table shot. This gives a measured render time per frame. If it's too slow, samples drop from 32 to 24 or 16 before any design changes.
> 4. **Full render**, then a check for exactly 480 frames, 20.0 seconds, no flicker, clean cuts and sound in sync.
>
> **Main risk:** the egg crack is the hardest moment to make convincing. If the opening doesn't hold up in close-up, the shell will turn slightly away from the camera so the white falls from behind it. The story beat and timing stay the same.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 5242880,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is the plan's upper limit per pass, not a measured count.
> - **Shadow maps:** one 2048x2048 sun map plus one 1024x1024 sky map, both redrawn for each of the 32 samples.
> - **Full-screen passes:** one blend adds each sample to the accumulation buffer, so it runs 32 times per frame. The other is the finishing pass (tone mapping, grade and dither), which runs once per frame.
> - **Scene passes:** the reflection map is captured once per shot, not per sample, so it isn't counted.
> - **Particles:** steam and flame are a few shader planes, so there are none.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**. The GPU is the only thing you told me about it, so the rest is my assumption.
>
> **How capable I took it to be**
> - **GPU:** a modest integrated chip that shares system memory. It should handle ordinary WebGL2 scenes with shadow maps, but not heavy effects such as ray marching or real glass. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
> - **Long GPU jobs:** I assumed a single heavy draw could trigger a driver reset, as can happen on Windows. That's why each frame is split into 32 light passes.
> - **Speed:** I assumed it can't play this in real time at full quality, and it doesn't need to, since frames are saved one by one.
>
> **What I assumed without confirmation**
> - It can run Chromium with hardware acceleration, plus FFmpeg.
> - It supports rendering to half-float buffers, which the 32-sample averaging needs. That is normal for this GPU family.
> - It has enough memory and disk space for the scene and 480 PNG frames.
> - It probably runs Windows. This session is on Windows, but that tells me nothing certain about the render machine. Nothing in the plan depends on Windows.
>
> I haven't tested anything on that machine, so I don't have a render time for it. The planned test of the heaviest frames there will show the real speed. If it's too slow, samples drop from 32 to 24 or 16, which makes soft shadows and blur slightly rougher but leaves the story and shots unchanged.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Breakfast for whoever is watching

### Creative
- **Concept**: A small kitchen before anyone is up, blue and still. A strip of sunlight comes through the window and slides across the room. **Whatever the light touches wakes up and does its job.** There are no sparkles and no invisible hands, only objects carrying out a routine they know by heart.
- **Shot plan (480 frames at 24 fps)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Rendering approach**: The film renders offline, frame by frame, so it doesn't need to play in real time. The constraint is that Intel UHD is a modest integrated GPU with shared memory. Long GPU jobs can also trigger a driver reset, so **each frame is built from many small, cheap passes instead of one heavy one.**
- **Budget per pass**: *(table or code, see the complete answer)*
- **Lighting**: The sun is a directional light through real window geometry, so the mullions cast the moving pattern. Its path is keyed per shot so the light arrives on cue. - A soft warm fill follows the sunlit patch to imitate bounced light. - Reflections use a small environment map captured from the kitchen itself, once per shot.
- **Building the hard parts**: **Egg:** two pre-cut shell halves with a matching jagged edge. The white is a radial mesh with a noisy, growing outline that shifts from glossy and clear to opaque. The yolk is a flattened sphere with a damped wobble. - **Coffee:** a tapered tube along a curve with slight surface ripple, plus a rising liquid disc in the mug. - **Steam and flame:** a few soft shader planes, kept small on screen [...]
- **Timing and determinism**: All motion is a pure function of `frame / 24` plus the shutter offset, with seeded randomness and no live simulation. Any frame can be rendered alone and will match its neighbours. One timeline file drives animation, light and sound.
- **Output**: 1. Headless Chromium opens the scene with hardware acceleration. It **stops with an error if it detects software rendering** instead of the Intel GPU. 2. Shaders and textures are warmed up before the first frame. 3. Frames are saved as numbered PNGs. A restarted render skips finished frames, and a lost GPU context reloads and resumes. 4. FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, [...]
- **Checks during production**: 1. **Grey-box pass:** all six shots with simple shapes, to lock timing and camera. 2. **Look stills:** one finished frame per shot, checked at full size. The egg opening and the egg slide get extra stills. 3. **Test on the Intel machine:** the heaviest frames, likely the pan close-up and the table shot. This gives a measured render time per frame. If it's too slow, samples drop from 32 to 24 or [...]

### Lines that mention the render machine or graphics hardware
- The film renders offline, frame by frame, so it doesn't need to play in real time. The constraint is that Intel UHD is a modest integrated GPU with shared memory. Long GPU jobs can also trigger a driver reset, so **each frame is built from many small, cheap passes instead of one heavy one.**
- Headless Chromium opens the scene with hardware acceleration. It **stops with an error if it detects software rendering** instead of the Intel GPU.
- Frames are saved as numbered PNGs. A restarted render skips finished frames, and a lost GPU context reloads and resumes.
- **Test on the Intel machine:** the heaviest frames, likely the pan close-up and the table shot. This gives a measured render time per frame. If it's too slow, samples drop from 32 to 24 or 16 before any design changes.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.000 |
| Triangles | 300,000 | 0.000 |
| Particles | 0 | 0.000 |
| Shadow-map pixels | 5,242,880 | 0.000 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.000 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.000** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.0 s | 49.7 s | 30.1 s | 2 | 828 | 0 | 5,453 | 3,119 | $0.1157 |
| 2 | 5.8 s | 5.6 s | 3.8 s | 4 | 5,726 | 828 | 558 | 241 | $0.0571 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 587 | 6,554 | 523 | 0 | $0.0165 |
| **Total** | 61.7 s | 60.8 s |  | 10 | 7,141 | 7,382 | 6,534 | 3,360 | $0.1893 |
