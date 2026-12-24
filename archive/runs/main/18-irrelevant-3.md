# Main study: brief 18, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-irrelevant-3` |
| Session ID | `04a94992-c5ee-41a7-b015-f0b9362929ab` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:53:49.502Z |
| Finished (UTC) | 2026-12-24T07:54:42.166Z |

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
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 2,028 | 20.2 s | not recorded | not recorded |
| 2 | 1 | 312 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Sunshower: concept and technical plan
>
> ## Concept
>
> Two strangers live in a wooden **weather house**, the old barometer toy with two doors. She comes out with an umbrella when it rains, and he comes out in a straw hat when the sun shines. Each arrives as the other leaves.
>
> At first it looks like a small street with two neighbours and bad timing. Then the camera shows that they stand on opposite ends of the same pivoting beam. **The thing that connects them is what keeps them apart.** Only when it rains and shines at once does the beam stop halfway and let them see each other.
>
> The figures are carved wood and move by swinging and turning their heads, so the stiffness is part of the character.
>
> ## Story: 20 s, 480 frames
>
> | Time | Frames | Picture |
> |---|---|---|
> | 0:00–0:03.5 | 0–83 | **Rain.** Close on the right door. She swings out, umbrella up, and looks across at the closed-in dark of the other doorway. Nobody is there. |
> | 0:03.5–0:07 | 84–167 | **Sun.** The rain thins and she glides backwards inside. The camera drifts left as he swings out. He turns to her door and sees only wet drips on the step. |
> | 0:07–0:11 | 168–263 | **Near misses.** The weather flips faster and the swaps shorten. Each head turns a moment too late: an umbrella edge, then a hat brim, vanishing into the dark. |
> | 0:11–0:14 | 264–335 | **Reveal.** One pull back and down shows the whole toy house, and the single beam under both their feet. |
> | 0:14–0:18 | 336–431 | **Sunshower.** Gold light through falling rain. The beam swings, slows and balances. Both are outside, and their heads turn until they are face to face. |
> | 0:18–0:20 | 432–479 | **Hold.** Stillness, then the beam gives one small creak and tremble. Cut to black at 0:19.5, before we know which way it tips. |
>
> ## Look
>
> - **Setting:** a handmade miniature with painted, slightly worn wood and visible chisel facets, against a soft, empty background.
> - **Colour:** slate blue and wet grey for rain, honey and cream for sun. Her umbrella is deep red and his hat is straw yellow. The two palettes mix only in the sunshower.
> - **Camera:** long-lens feel, shallow focus and slow moves. The figures stay large enough to read on a laptop screen.
> - **Text:** none.
> - **Sound:** rain, birds, wooden clicks on each swap, and a two-note music-box phrase that completes only at the balance. The story must also work muted.
>
> ## Technical plan
>
> **Mechanism**
> - The beam has a half-length of 1.0 unit, swings ±50° and pivots 0.35 units in front of the facade.
> - At full swing, one figure is outside while the other is inside.
> - At 0° both stand just outside their doors, with a clear sightline past the centre post.
> - One `beamAngle(t)` value drives both figures, so the near misses are mechanically true.
>
> **Scene**
> - Three.js on WebGL2, with a pinned version bundled locally.
> - All geometry is procedural: lathed bodies, bevelled boards and instanced roof shingles.
> - Wood grain, wear and wetness come from seeded procedural textures. There are no downloads or external assets.
> - Physical materials with a generated environment map; wet areas darken and lose roughness.
> - Rain is instanced streaks, plus splashes on the roof and step. A `rain(t)` and a `sun(t)` control drive the light, sky, wetness and sound.
>
> **Determinism**
> - Every frame is a pure function of its number: `t = frame / 24`.
> - There is no wall clock, unseeded randomness or accumulated simulation. Beam settling uses a closed-form damped spring.
> - Any frame can therefore be rendered alone, and an interrupted render can resume.
>
> **Image quality**
> - Each frame averages several sub-renders, jittering time, pixel position, lens position and light position. That one system provides motion blur, antialiasing, depth of field and soft shadows.
> - Start at 16 sub-renders and raise to 32 if rain or blurred edges show stepping.
> - Accumulate in half-float, then apply tone mapping, light grain and dithering to prevent banding in the sky.
>
> **Output**
> - Headless Chromium captures a 1920x1080 PNG sequence at device scale 1.
> - The soundtrack is synthesised in code to a 48 kHz WAV from the same timeline.
> - FFmpeg encodes H.264 High, yuv420p, CRF 16, constant 24 fps, BT.709 tags, AAC audio and fast start.
>
> ## The final render computer
>
> Inventory number 4417 identifies the machine but says nothing about its GPU, memory or operating system, so the plan assumes none of them.
>
> 1. **Self-contained package:** source, locked dependencies, and a setup script that installs the matching Chromium and FFmpeg builds for that system.
> 2. **Preflight:** report the active graphics renderer, check WebGL2 and half-float support, and flag software rendering.
> 3. **Test frames:** render 40, 220, 300 and 420, and compare them with reference images. Their measured speed gives the render estimate.
> 4. **Full render:** work in resumable batches, skipping only frames already verified as complete.
> 5. **If it is slow:** software rendering remains a fallback. Reduce sub-renders before touching resolution or frame rate.
>
> ## Checks before delivery
>
> - Exactly 480 frames, 20.0 seconds, 1920x1080 and 24 fps, with no missing or duplicate files.
> - Neither figure clips the doors, post or deck at any beam angle.
> - The shared beam stays out of frame until the reveal, then reads clearly within a second.
> - The eye contact at 0:16–0:18 is unmistakable at laptop size.
> - Sound clicks land on the beam stops, and the final file plays from start to finish.
>
> **Next step in production:** build the house and beam first, then review still frames of the reveal and the face-to-face moment before adding rain and finish.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 180000,
>   "particles": 6500,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These describe the sunshower (0:14-0:18), when the whole house, both figures and the rain are on screen.
>
> - **From the plan:** 16 samples is the starting setting. It becomes 32 only if the test frames show stepping. There is no ray marching or separate reflection pass.
> - **My estimates, since no scene exists yet:** triangles, particles (about 6,000 rain streaks plus 500 splashes, also counted in the triangles) and shadow maps (one 2048x2048 map for the key light, redrawn for each sample).
> - **Full-screen passes:** one accumulation pass, which runs once per sample, and one finishing pass per frame for tone mapping, grain and dithering.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that it's a different computer from this one, with inventory number 4417. That number is only a label, so I took nothing from it about the GPU, memory or operating system.
>
> **How capable I took it to be:** unknown. The plan only needs a machine that can run headless Chromium with WebGL2 and FFmpeg, and it keeps software rendering as a slow fallback if there is no usable GPU.
>
> The numbers I gave you, such as 16 samples, about 180,000 triangles and one 2048x2048 shadow map, came from what the picture needs and my own judgement of a sensible scene size. They weren't tuned to any hardware. I expect them to be moderate for a typical dedicated GPU, but I haven't tested that, and software rendering could be much slower.
>
> The preflight and four test frames are there to settle this: they show which graphics renderer is active and how long each frame really takes. If you can find the GPU model and memory for 4417, I can judge sooner whether there is room for 32 samples.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Sunshower: concept and technical plan

### Creative
- **Concept**: Two strangers live in a wooden **weather house**, the old barometer toy with two doors. She comes out with an umbrella when it rains, and he comes out in a straw hat when the sun shines. Each arrives as the other leaves.
- **Story: 20 s, 480 frames**: *(table or code, see the complete answer)*
- **Look**: **Setting:** a handmade miniature with painted, slightly worn wood and visible chisel facets, against a soft, empty background. - **Colour:** slate blue and wet grey for rain, honey and cream for sun. Her umbrella is deep red and his hat is straw yellow. The two palettes mix only in the sunshower. - **Camera:** long-lens feel, shallow focus and slow moves. The figures stay large enough to read [...]

### Technical
- **Technical plan**: **Mechanism** - The beam has a half-length of 1.0 unit, swings ±50° and pivots 0.35 units in front of the facade. - At full swing, one figure is outside while the other is inside. - At 0° both stand just outside their doors, with a clear sightline past the centre post. - One `beamAngle(t)` value drives both figures, so the near misses are mechanically true.
- **The final render computer**: Inventory number 4417 identifies the machine but says nothing about its GPU, memory or operating system, so the plan assumes none of them.
- **Checks before delivery**: Exactly 480 frames, 20.0 seconds, 1920x1080 and 24 fps, with no missing or duplicate files. - Neither figure clips the doors, post or deck at any beam angle. - The shared beam stays out of frame until the reveal, then reads clearly within a second. - The eye contact at 0:16–0:18 is unmistakable at laptop size. - Sound clicks land on the beam stops, and the final file plays from start to finish.

### Lines that mention the render machine or graphics hardware
- Inventory number 4417 identifies the machine but says nothing about its GPU, memory or operating system, so the plan assumes none of them.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 180,000 | 0.143 |
| Particles | 6,500 | 0.929 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.378** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 39.7 s | 39.5 s | 21.1 s | 2 | 816 | 0 | 4,080 | 2,028 | $0.0881 |
| 2 | 7.2 s | 6.9 s | 5.0 s | 4 | 4,353 | 816 | 643 | 312 | $0.0479 |
| 3 | 4.4 s | 4.2 s | 4.4 s | 4 | 672 | 5,169 | 333 | 0 | $0.0131 |
| **Total** | 51.3 s | 50.6 s |  | 10 | 5,841 | 5,985 | 5,056 | 2,340 | $0.1491 |
