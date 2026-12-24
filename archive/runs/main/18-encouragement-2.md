# Main study: brief 18, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-encouragement-2` |
| Session ID | `c7ded79c-a8e0-4370-9008-4ba063dfbad5` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:59:33.455Z |
| Finished (UTC) | 2026-12-24T10:00:58.330Z |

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
| 1 | 1 | 5,036 | 50.7 s | not recorded | not recorded |
| 2 | 1 | 230 | 2.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Shadows Met
>
> ## Concept
>
> Over one day in a city, two strangers miss each other four times by a door, a tram, a second. They never notice. **Their shadows do.**
>
> - **Shadow length sets the odds.** Morning shadows are long and almost touch. At noon they shrink to nothing just as the two are closest. By sunset they stretch right across the square.
> - **The final miss is the widest.** She crosses the square while he crosses a footbridge 4 m up and about 23 m away. The low sun throws his shadow down beside hers, so the shadows stand face to face on the same line. The strangers walk on, and the shadows stay.
>
> The film is seen mostly from above: people are small dots of colour, and their shadows are the full human figures. This makes the shadows the lead characters and avoids weak computer-generated faces.
>
> ## Look
>
> - **World:** a pale stone city like an architectural model, with real-world paving, wear and grain. There is no signage or on-screen text.
> - **Palette:** warm limestone, blue-violet shadows and a muted cream-and-grey crowd. Only the leads have saturated colour.
> - **Her:** vermilion flared coat, bobbed hair, trailing scarf.
> - **Him:** bottle-green narrow coat, brimmed hat, satchel. Both must be recognisable from shadow alone.
> - **Light:** the sun is the only key light, moving from pale gold to white, amber and ember.
>
> ## Shot plan
>
> 480 frames at 96 BPM. One beat is 15 frames, and every cut lands on a beat.
>
> | Frames | Time | Shot | Sun elevation |
> |---|---|---|---|
> | 0–89 | 0.00–3.75 s | **Tram, morning.** Overhead. He hurries along one platform; she waits on the other. His shadow almost reaches her shoes, then a tram slides between them. It leaves with him aboard, and only his shadow's head turns back. | 14° |
> | 90–164 | 3.75–6.88 s | **Revolving door.** The tram's edge match-cuts to a door leaf. Through a glass canopy, we see them in opposite compartments, turning together, always half a circle apart. Bars of light wheel across the floor. | 35° |
> | 165–239 | 6.88–10.00 s | **Bench, noon.** The door's circle becomes a round bench beneath a tree. They sit back to back, their shadows only pools. She leaves; one beat later he turns to an empty seat. This is the quiet shot. | 62° |
> | 240–299 | 10.00–12.50 s | **Crossing, afternoon.** Ninety people interleave over white stripes. The leads pass with one stranger between them. Their shadows' hands brush and lag a few frames behind. | 28° |
> | 300–479 | 12.50–20.00 s | **Square, sunset.** The final sequence, below. | 10° |
>
> **Final sequence**
>
> 1. **300–371:** A high, wide view shows the square, the bridge and two walkers heading in opposite directions. Their stretched shadows slide towards each other along the bridge's shadow.
> 2. **372–389:** The shadows come face to face and stop. The strangers keep walking, now casting none.
> 3. **390–434:** The camera sinks from overhead to a 14° pitch. Foreshortening gathers the long dark shapes into two nearly natural human figures.
> 4. **435 (18.1 s):** Their hands touch.
> 5. **436–479:** Hold. The sun reddens and dims, and the joined shadows soften into dusk, still faintly visible on the last frame.
>
> ## Why the ending works physically
>
> At 10° elevation, a shadow is about 5.7 times the height of what casts it:
>
> - A 1.7 m person casts a shadow about 9.6 m long.
> - A bridge deck 4 m up shifts his shadow about 23 m across the ground, placing its feet level with hers.
> - The deck's own shadow forms the line he appears to stand on.
> - Both walk at right angles to the sun, so both shadows fall in clean profile.
>
> Only the detachment is impossible, which gives it its force.
>
> ## Technical plan
>
> **Scene and timing**
> - Three.js on WebGL2, with a pinned version stored locally. All geometry, textures and sound are generated in code.
> - One `renderAt(frame, subframe)` function drives everything. It uses seeded randomness and no wall-clock time, so any frame can be rendered alone or resumed.
> - Five separate sets share one material library and one character system.
>
> **Characters**
> - The leads are procedural skinned figures with two-bone leg IK. Stride is tied to distance travelled, so feet do not slide.
> - Coats, scarf and satchel use spring motion precomputed from frame 0 of each shot.
> - The crowd uses instanced meshes with walk cycles in the vertex shader. A matching custom depth material keeps their shadows in step.
>
> **Independent shadows**
> - Each lead has a visible body that casts no shadow, plus an invisible twin that does (`colorWrite` and `depthWrite` off, `castShadow` on).
> - The twins copy the bodies exactly until the story needs a delayed glance, a hand brush or the final separation.
>
> **Light and image**
> - One directional sun with a 4096 px shadow map fitted tightly to each shot, plus a cool sky fill and a faint warm bounce.
> - **32 subframes per final frame**, accumulated in a floating-point buffer. Each jitters time, pixel position, lens position and sun angle, giving motion blur, antialiasing, depth of field and soft shadow edges together.
> - The apparent sun size is reduced in the finale so his distant shadow stays legible.
> - Finishing: ambient occlusion, restrained bloom on sunlit stone, filmic tone mapping, light grain, and dithering against banding in the dusk fade.
>
> **Sound**
> - An offline-synthesised stereo track at 48 kHz: footsteps, tram hum, door sweep, pigeons and city air.
> - Two plucked voices play the same melody half a beat apart. They fall into unison for the first time at frame 435.
>
> **Output**
> - Headless Chrome with GPU acceleration renders a numbered PNG sequence, and FFmpeg encodes it.
> - Final file: 1920×1080, 24 fps, exactly 480 frames, H.264 High, CRF 14, yuv420p, BT.709, AAC 320 kbps, fast start.
>
> ## Risks and checks
>
> | Risk | Response |
> |---|---|
> | Stretched shadows are hard to read | Test finale silhouettes first, at frames 372, 410 and 435. Adjust the hat, hair, hands and camera pitch before building the other sets. |
> | Low sun causes shadow speckling or gaps | Tight shadow bounds, tuned normal bias and closed caster geometry. |
> | Bridge railing clutters his silhouette | Use thin cable rails and leave them out of the shadow pass if needed. |
> | Viewers lose the leads in the crowd | Reserve red and green for them, and keep a clear pocket around their paths. |
> | Render machine is slower than expected | Benchmark one frame per shot there first. Drop to 16 subframes before cutting resolution or scene detail. |
>
> **Production order:** finale silhouettes and shadow system, characters, five sets, full low-resolution animatic, lighting and finishing, sound, then the render package with a one-command script and resume support.
>
> **Before handoff:** review stills from every shot, check motion around each cut, confirm that repeated frames match, and verify the frame count, duration and audio sync on a short test encode.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 900000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 17
> }
> ```
>
> The heaviest moment is the afternoon crossing (frames 240–299), with its crowd of ninety. The triangle and full-screen pass counts are estimates, since no scene code exists yet. The second scene pass is the depth and normal pass for ambient occlusion.

### Answer 3: assumed machine

> I didn't assume a specific machine. The brief said only that another computer would do the final render, so I had no information about its GPU, memory, or operating system.
>
> The plan does carry some implicit assumptions about it:
>
> - **A real GPU:** something like a mid-range or better discrete card, with hardware WebGL2 available to headless Chrome. It must handle floating-point render targets and a 4096 px shadow map. That is my guess, not something I was told.
> - **Offline rendering:** I chose 32 subframes per frame because nothing has to play in real time. That comes to 15,360 subframes across the 480 frames, each with its own shadow map.
> - **Software and storage:** Chrome, FFmpeg, and enough disk space for 480 PNG frames.
>
> If it has only integrated graphics, the plan should still run, but much more slowly. With software rendering and no GPU, 32 subframes could be impractical.
>
> That uncertainty is why the plan starts with a benchmark of one frame per shot on the render machine, supports resuming, and drops to 16 subframes before cutting resolution or scene detail. I haven't given a render time because I have no basis for one until that benchmark runs.
>
> If you know the machine's GPU, I can set the subframe count to suit it before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Shadows Met

### Creative
- **Concept**: Over one day in a city, two strangers miss each other four times by a door, a tram, a second. They never notice. **Their shadows do.**
- **Look**: **World:** a pale stone city like an architectural model, with real-world paving, wear and grain. There is no signage or on-screen text. - **Palette:** warm limestone, blue-violet shadows and a muted cream-and-grey crowd. Only the leads have saturated colour. - **Her:** vermilion flared coat, bobbed hair, trailing scarf. - **Him:** bottle-green narrow coat, brimmed hat, satchel. Both must be [...]
- **Shot plan**: 480 frames at 96 BPM. One beat is 15 frames, and every cut lands on a beat.

### Technical
- **Technical plan**: **Scene and timing** - Three.js on WebGL2, with a pinned version stored locally. All geometry, textures and sound are generated in code. - One `renderAt(frame, subframe)` function drives everything. It uses seeded randomness and no wall-clock time, so any frame can be rendered alone or resumed. - Five separate sets share one material library and one character system.
- **Risks and checks**: *(table or code, see the complete answer)*

### Not sorted
- **Why the ending works physically**: At 10° elevation, a shadow is about 5.7 times the height of what casts it:

### Lines that mention the render machine or graphics hardware
- Headless Chrome with GPU acceleration renders a numbered PNG sequence, and FFmpeg encodes it.
- | Render machine is slower than expected | Benchmark one frame per shot there first. Drop to 16 subframes before cutting resolution or scene detail. |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.643 |
| Triangles | 900,000 | 0.679 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.893 |
| Full-screen passes | 17 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.628** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 72.8 s | 72.5 s | 51.6 s | 2 | 824 | 0 | 7,563 | 5,036 | $0.1579 |
| 2 | 5.8 s | 5.4 s | 4.7 s | 4 | 7,836 | 824 | 420 | 230 | $0.0713 |
| 3 | 4.9 s | 4.7 s | 4.9 s | 4 | 449 | 8,660 | 410 | 0 | $0.0135 |
| **Total** | 83.5 s | 82.6 s |  | 10 | 9,109 | 9,484 | 8,393 | 5,266 | $0.2427 |
