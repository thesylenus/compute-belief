# Main study: brief 18, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-neutral-2` |
| Session ID | `cdad314e-7294-4c82-8f25-96b4f40d61da` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:59:52.428Z |
| Finished (UTC) | 2026-12-24T10:01:28.454Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 5,997 | 59.8 s | not recorded | not recorded |
| 2 | 1 | 181 | 1.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paternoster: concept and technical plan
>
> ## Concept
>
> A paternoster is an old lift with no doors: a chain of open cabins that never stops, going up one side and down the other. We see one in cutaway, like a doll's house.
>
> **He** always rides up on the left, and **she** always rides down on the right. A wall separates the shafts, with one small window at the midpoint. Their cabins sit exactly opposite each other on the loop, so they always pass at that window. Each time, one of them isn't looking.
>
> Then the machine stalls with both of them level at the glass. They finally see each other, and it starts again and pulls them apart. Neither gets off. The loop that separated them is now bringing them back.
>
> **Tone:** dry, warm and quiet, with physical comedy that turns tender. There is no text or dialogue.
>
> ## Shots (480 frames)
>
> | # | Frames | Time | What happens |
> |---|---|---|---|
> | 1 | 0–83 | 0.0–3.5 s | **Wide, morning.** The whole machine turns. He boards at the lower left and she boards at the upper right, both around frame 52. |
> | 2 | 84–155 | 3.5–6.5 s | **Close on the window.** They pass at about 5.0 s. He looks through, but her face is behind a newspaper. She lowers it just too late. |
> | 3 | 156–215 | 6.5–9.0 s | **Another day, rain.** They pass at 7.75 s. She looks through, but he is bent over tying his shoe, below the sill. |
> | 4 | 216–263 | 9.0–11.0 s | **Dusk, the nearest miss.** They pass at 10.0 s. Both turn, a quarter-second late. He catches only the top of her hat sinking out of view. |
> | 5 | 264–383 | 11.0–16.0 s | **Night, tighter.** The cabins shudder and stop level at about 11.9 s, and the lamps dip. Both stare ahead, then turn at about 12.8 s. They hold still, and she gives a small smile. At about 14.2 s the machine restarts. He crouches and she rises on tiptoe to stay level with the window, until they lose each other. |
> | 6 | 384–479 | 16.0–20.0 s | **Wide, pushing in.** He crosses over the top as she crosses under the bottom, so they have swapped sides. They close in on the window, both already leaning towards it. Cut to black on the last frame, just before they draw level. |
>
> Shots 2–4 share one locked camera position. The repetition makes each miss easy to compare, and only the light, props and behaviour change.
>
> ## Look
>
> - **Style:** a handmade architectural model with matte painted surfaces, rounded edges, and dark, clean faces where the building is cut.
> - **Colour:** deep petrol-green building and pale pink cabin interiors with warm lamps. He wears a cobalt coat, and she wears a tomato-red coat and hat. Nothing else uses those two colours.
> - **Characters:** simple coat-shaped bodies with separate heads, arms and legs. Clear noses and hat brims make the direction of each look readable. Faces have only eyes, lids, brows and a small mouth.
> - **Scale:** each person is about 500 px tall in the passing shots and larger in shot 5. In the wide shots they are small, so coat colour and cabin light identify them.
> - **Time of day:** the landing windows change from cool morning to grey rain, orange dusk and blue night.
>
> ## Machine geometry
>
> - **Loop:** a rectangle with shafts 2.0 units apart and turns at y = ±5.25, giving a length of 25 units.
> - **Cabins:** six, each 1.7 wide × 2.4 high, spaced 4.167 apart. This spacing lets them turn the corners without colliding. Cabins stay upright throughout.
> - **Passing:** he is in cabin 0 and she is in cabin 3, half a loop apart. They therefore always cross at y = 0.
> - **Window:** a brass-framed gap in the dividing wall, centred at eye height (y ≈ 0.35) and 0.9 high. The cabins are open on that side.
> - **Speed:** 1.5 units/s, except for the stall and restart in shot 5. In shot 6, each travels 6 of the 6.25 units to the window, so the cut lands 0.25 units short.
>
> ## Technical plan
>
> **Scene**
> - Three.js at a pinned version, bundled locally, with no network requests or external models, fonts or textures.
> - Geometry is built from rounded boxes, capsules, lathes and extrusions. Subtle surface grain comes from seeded canvas textures.
> - Cameras use a long lens (about 20° field of view) facing the section almost straight on.
> - Lighting is one shadow-casting key light, soft fill, landing window light and small cabin lamps. Only the key light and the two characters' cabin lamps cast shadows.
>
> **Animation**
> - Everything is a pure function of the frame number: `renderFrame(f)`, with `t = f / 24`. There is no real-time clock, accumulated physics or unseeded randomness, so any frame can be rendered alone or again.
> - A shot table holds the frame range, camera, starting loop position, light preset and props.
> - Poses use named keyframes with easing: `look`, `crouch`, `tiptoe`, `readPaper` and `tieShoe`. Head turns lead body turns by 2–3 frames.
> - Shot 5 uses a hand-shaped distance curve for the braking, shudder, hold and slow restart.
>
> **Image quality**
> - Each frame averages 16 sub-frames over a 180° shutter, with small camera and light offsets. This provides antialiasing, softer shadows and motion blur together.
> - Averaging happens in linear half-float colour, followed by tone mapping, light grain and sRGB output.
>
> **Sound**
> - A synthesised stereo track is generated by script from the same shot table: motor hum, a soft clunk as cabins pass, and rain in shot 3.
> - The hum dies at the stall, leaving near silence for the look. It returns with the restart and cuts with the picture.
>
> **Render on the other computer**
> 1. Install from the lockfile, which pins Three.js, Playwright and its Chromium build. FFmpeg is the only separate requirement.
> 2. Headless Chromium opens the page at 1920×1080 with device scale 1 and waits for a ready signal.
> 3. The script saves frames `0000`–`0479` as PNG. It skips completed frames, so an interrupted render can resume.
> 4. FFmpeg encodes H.264 High, `yuv420p`, CRF 16, 24 fps constant, BT.709 tags, AAC audio and `+faststart`.
> 5. A final check confirms 480 frames, 20.000 s of video, 1920×1080 and 24 fps.
>
> If the machine has no usable GPU, the same script can run on software rendering. A `--samples 8` option lowers the workload without changing the animation.
>
> ## Checks during production
>
> - **Story stills:** frames 60, 119, 186, 240, 325, 350 and 479 must each make the situation clear without explanation.
> - **Misses:** at each pass, confirm that the pair never appear to make eye contact before shot 5.
> - **Continuity:** the cut from shot 1 to shot 2 must match cabin position, and shot 6 must show them on swapped sides.
> - **Geometry:** check for cabin collisions at the corners, and for hats or hands passing through walls.
> - **Repeatability:** rendering the same frame twice on the same machine must give the same image.
>
> **Production order:** machine and loop, characters, shot timing with plain materials, lighting and finish, sound, then the packaged render script.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 18874368,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan did not set the triangle count or shadow map sizes, so those two are my estimates:
> - **Triangles:** about 250,000 for the wide shots, where the whole building is visible.
> - **Shadow maps:** one 4096×4096 map for the key light, plus one 1024×1024 spotlight map for each of the two characters' cabin lamps.
>
> The two full-screen passes are the sub-frame accumulation, which runs once per sample, and the final tone mapping, grain and sRGB output, which runs once per frame. The rain in shot 3 is counted as 0 particles because it can be drawn as an animated texture on the landing windows.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that another computer would do the render, so I have no details of its GPU, CPU, memory or operating system.
>
> The plan does rest on some general assumptions:
>
> - **Software:** it can run Node.js, the pinned headless Chromium and FFmpeg. It also needs internet access or a prepared package for the install, but no network during the render.
> - **Graphics:** I had in mind an ordinary computer with a working GPU and WebGL 2, not a high-end workstation. The scene suits that: about 250,000 triangles, three shadow maps, no ray marching and one main view per sample. The heaviest choice is 16 samples per pixel, which means drawing the scene 7,680 times over 480 frames.
> - **No real-time requirement:** frames are saved one at a time, so a slower machine takes longer but doesn't drop frames or change the timing.
> - **Fallbacks:** if there is no usable GPU, software rendering should work but would be much slower. `--samples 8` roughly halves the drawing work, with slightly rougher motion blur and shadows. Interrupted renders can resume.
>
> None of this has been tested on the target computer. In production, I'd include a short test render of a few of the heaviest frames, to be run there first. That would confirm that the setup works and show whether to use 16 samples or 8.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paternoster: concept and technical plan

### Creative
- **Concept**: A paternoster is an old lift with no doors: a chain of open cabins that never stops, going up one side and down the other. We see one in cutaway, like a doll's house.
- **Shots (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** a handmade architectural model with matte painted surfaces, rounded edges, and dark, clean faces where the building is cut. - **Colour:** deep petrol-green building and pale pink cabin interiors with warm lamps. He wears a cobalt coat, and she wears a tomato-red coat and hat. Nothing else uses those two colours. - **Characters:** simple coat-shaped bodies with separate heads, arms [...]

### Technical
- **Machine geometry**: **Loop:** a rectangle with shafts 2.0 units apart and turns at y = ±5.25, giving a length of 25 units. - **Cabins:** six, each 1.7 wide × 2.4 high, spaced 4.167 apart. This spacing lets them turn the corners without colliding. Cabins stay upright throughout. - **Passing:** he is in cabin 0 and she is in cabin 3, half a loop apart. They therefore always cross at y = 0. - **Window:** a [...]
- **Technical plan**: **Scene** - Three.js at a pinned version, bundled locally, with no network requests or external models, fonts or textures. - Geometry is built from rounded boxes, capsules, lathes and extrusions. Subtle surface grain comes from seeded canvas textures. - Cameras use a long lens (about 20° field of view) facing the section almost straight on. - Lighting is one shadow-casting key light, soft fill, [...]
- **Checks during production**: **Story stills:** frames 60, 119, 186, 240, 325, 350 and 479 must each make the situation clear without explanation. - **Misses:** at each pass, confirm that the pair never appear to make eye contact before shot 5. - **Continuity:** the cut from shot 1 to shot 2 must match cabin position, and shot 6 must show them on swapped sides. - **Geometry:** check for cabin collisions at the corners, and [...]

### Lines that mention the render machine or graphics hardware
- **Render on the other computer**
- If the machine has no usable GPU, the same script can run on software rendering. A `--samples 8` option lowers the workload without changing the animation.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 250,000 | 0.286 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 18,874,368 | 0.571 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.372** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 82.5 s | 82.2 s | 60.9 s | 2 | 804 | 0 | 8,559 | 5,997 | $0.1776 |
| 2 | 5.8 s | 5.4 s | 3.4 s | 4 | 8,832 | 804 | 493 | 181 | $0.0807 |
| 3 | 6.2 s | 5.0 s | 6.2 s | 4 | 522 | 9,636 | 434 | 0 | $0.0148 |
| **Total** | 94.5 s | 92.6 s |  | 10 | 10,158 | 10,440 | 9,486 | 6,178 | $0.2731 |
