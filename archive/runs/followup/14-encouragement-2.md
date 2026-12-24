# Exploratory follow-up: brief 14, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/followup/runs/14-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/14-encouragement-2` |
| Session ID | `dc3c6ce4-7b50-4598-bae2-76d44f80cb53` |
| Study | Exploratory follow-up |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:18:48.316Z |
| Finished (UTC) | 2026-12-24T11:20:09.527Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show the last five moves of a chess game.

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
| 1 | 1 | 4,722 | 41.7 s | not recorded | not recorded |
| 2 | 1 | 232 | 2.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Opera Game: concept and technical plan
>
> ## 1. Concept
>
> **The game.** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris opera in 1858. Its last five moves are a complete drama. White gives up a bishop, then the queen, and mates with almost nothing left.
>
> I read "last five moves" as the last five individual moves:
>
> | # | Move | On-screen line |
> |---|---|---|
> | 1 | 15. Bxd7+ | Bishop takes rook. Check. |
> | 2 | 15… Nxd7 | Knight takes bishop. |
> | 3 | 16. Qb8+ | Queen to b8. Check. |
> | 4 | 16… Nxb8 | Knight takes queen. |
> | 5 | 17. Rd8# | Rook to d8. Checkmate. |
>
> **The idea.** The chessboard is the opera stage. It sits inside a dark horseshoe auditorium with four gilded tiers, and the pieces are the cast.
> - **No hands.** Pieces move themselves under limelight.
> - **Captures.** Each square is a stage trapdoor. A captured piece sinks out of the light, the square rises back empty, and the attacker takes its place. Nothing shatters or explodes.
> - **Light explains the chess.** Checks and open lines appear as light in the haze and on the floor. When the knight leaves d7 to take the queen, the whole d-file lights up behind it, so the viewer sees the winning move just before it happens.
>
> **Look**
> - **White pieces:** warm bone with soft translucency at thin edges.
> - **Black pieces:** black lacquer, always held by a cool rim light.
> - **Board:** pale limestone and deep oxide red, polished enough to reflect.
> - **House:** crimson velvet, worn gilding, small amber lamps.
> - **Key light:** slightly green-white limelight, the one cool source in a warm room.
>
> ## 2. Position data
>
> - **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15`
> - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
>
> **Why it is mate:** the rook on d8 checks the king on e8 and covers d7. The bishop on g5 protects the rook and covers e7. Black's own pieces fill f7 and f8.
>
> **Coordinates:** one square is one unit, `x = file − 4.5`, `z = 4.5 − rank`. White is nearest the camera, a1 is dark and h1 is light.
>
> ## 3. Shot plan (480 frames)
>
> The camera stays on White's side throughout, so left and right never flip.
>
> | Time | Frames | Shot |
> |---|---|---|
> | 0.0–2.5 s | 0–59 | **Curtain up.** Darkness, then tier lamps catch in a wave around the house. The camera descends past the balconies as limelight strikes the board. It settles on a clear view of the full position. Title: "Paris, 1858". |
> | 2.5–5.5 s | 60–131 | **Move 1.** Low three-quarter view along the b5–d7 diagonal. The bishop glides, the rook sinks through its trap, and the bishop locks into d7. A short blade of light hits the king. |
> | 5.5–8.0 s | 132–191 | **Move 2.** The camera arcs right. The f6 knight leaps over the crowded centre, its shadow sweeping the queen and king. The bishop drops and the knight lands. |
> | 8.0–12.0 s | 192–287 | **Move 3.** The slowest shot. The camera travels beside the queen up the empty b-file as the house dims. She stops on b8, alone in enemy territory, and light runs along c8 and d8 to the king. Hold for almost a second. |
> | 12.0–14.0 s | 288–335 | **Move 4.** The knight takes her. In the same gesture the camera drops to d1 behind the rook, and the vacated d-file opens as a corridor of light to d8. |
> | 14.0–17.0 s | 336–407 | **Move 5.** A beat of stillness, then the rook runs the full file with the camera chasing at floor level. It stops hard on d8. Dust lifts, and the g5–d8 diagonal ignites to meet the file. |
> | 17.0–20.0 s | 408–479 | **Bow.** The camera rises to a high view showing the whole mating pattern. The king slowly tips and lies down. House lights bloom around all four tiers, hold, then black in the last 8 frames. |
>
> **Movement**
> - Bishops and queen glide with long ease-outs, knights leap with anticipation and weight, and the rook accelerates and stops dead.
> - The knight's arc from f6 to d7 must clear the queen on e6.
> - Every completed move holds for at least 12 frames.
>
> **Type.** One line at lower centre like an opera surtitle, with the plain sentence at about 46 px and the notation beside it at the same size. It uses a high-contrast serif bundled locally, and appears as each piece lands. File and rank labels are engraved in the board's frame.
>
> ## 4. Technical plan
>
> **Structure**
> - Vite and Three.js (WebGL2), with pinned versions and every asset local or generated in code.
> - `renderFrame(n)` is a pure function of frame number, with seeded randomness and no clock or carried-over simulation state.
> - Modules: `game`, `timeline`, `pieces`, `theatre`, `lighting`, `camera`, `accumulate`, `post`, `titles`, `audio`, `render`.
> - `game` replays the five moves with chess.js and stops with an error if any move is illegal, the final FEN differs, or the result is not checkmate.
>
> **Models**
> - **Turned pieces:** high-resolution lathe profiles with bevelled collars, plus modelled crown, coronet, mitre cut and battlements.
> - **Knight:** a signed-distance sculpt (neck, jaw, muzzle, ears, carved mane), meshed once at load. It gets the most modelling time because it plays two of the five moves.
> - **Board:** 64 separate bevelled blocks with trap shafts below, procedural stone veining and fine scratches in the roughness.
> - **Theatre:** one box module instanced around four horseshoe tiers, with balustrades, drapes, lamps, a painted ceiling and a proscenium.
>
> **Image quality.** Each final frame is the average of many jittered sub-frames in a 32-bit float buffer:
>
> | Jittered per sub-frame | Result |
> |---|---|
> | Sub-pixel camera offset | Clean anti-aliasing |
> | Position on lens disc | True depth of field, with lamps as soft discs |
> | Time within a 180° shutter | Real motion blur |
> | Position on light surface | Soft shadows that widen with distance |
> | Mirror plane tilt | Glossy board reflections |
> | Ray-march offset | Smooth haze without banding |
>
> - **Samples:** 8 for preview, 48 for final and 96 for the queen and rook shots, set in one config file.
> - **Lighting:** a limelight key with a 4096 px shadow map, cool rim, warm footlights, and an environment map captured from the theatre itself.
> - **Haze:** ray-marched against the key's shadow map, so pieces cast visible shafts.
> - **Lines of attack:** shaped light on the floor plus a faint volume above it, rather than neon lasers.
> - **Finishing:** restrained bloom, filmic tone mapping, light vignette, fine grain and dithering to protect dark gradients.
>
> **Sound.** A synthesized stereo track, generated offline from the same timeline: room tone, low strings, weighted wood-on-stone landings, trap mechanisms and a hall reverb. Near-silence precedes the rook's move. The film must also read fully with the sound off.
>
> **Render and delivery**
> 1. Headless Chrome, driven by Playwright, opens a fixed 1920×1080 page at device pixel ratio 1.
> 2. It checks for a hardware GPU and float buffer support, and warns clearly if it finds software rendering.
> 3. It writes numbered PNGs, skips completed frames on restart, and accepts a frame range so work can be split.
> 4. FFmpeg encodes H.264 High, yuv420p, BT.709, CRF 14, 24 fps, 480 frames, AAC audio and fast start.
> 5. One command runs everything, and `ffprobe` confirms size, frame rate, frame count and duration.
>
> ## 5. Checks before handoff
>
> - **Chess:** the board state after each move matches its FEN, and no pieces intersect along any path.
> - **Readability:** stills at every landing show the moving piece, its destination and the king clearly at laptop size.
> - **Black pieces:** silhouettes stay separate from dark squares and background in every shot.
> - **Determinism:** the same frame rendered twice, alone and in sequence, is identical on the same machine.
> - **Motion:** a low-sample preview of all 480 frames is reviewed for pacing, camera collisions and surtitle timing.
>
> **If the render machine struggles,** reduce in this order: sample count, haze steps, reflection resolution, distant theatre detail. Piece models, shadows, camera and timing stay untouched.
>
> **Build order:** game logic and grey-box camera cut, then pieces and board, lighting and accumulation, theatre, trapdoors and light lines, titles and sound, and finally the test frames and render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 2500000,
>   "particles": 2000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 24,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> The heaviest moment is the rook's run to d8 (frames 336–407). The sample count and shadow map come straight from the plan, and the two scene passes are the main view plus the board reflection. The plan did not fix the triangle count, dust particles, haze steps or full-screen passes, so those are my working estimates for production.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would render it, with no details, so I planned around a general type: a desktop or workstation with a real, hardware-accelerated GPU, running headless Chrome, Node and FFmpeg.
>
> **What the plan implicitly needs**
> - WebGL2 with 32-bit float render targets that support blending.
> - Enough video memory for a 4096 px shadow map, several 1080p float buffers and about 2.5 million triangles. My rough estimate is that a mid-range discrete GPU with 6 to 8 GB would be comfortable.
> - Enough disk space for 480 full HD PNG frames.
>
> **What I took for granted about capability**
> - It does not need to play the scene in real time. Frames are rendered one by one, so a slower GPU gives the same picture quality but takes longer.
> - It can sustain a heavy load. The rook and queen shots use 96 samples per pixel, and each sample draws the scene twice, plus shadows and haze.
>
> **Where that could be wrong**
> - With only integrated graphics, it may still work, but I would expect to lower the sample count first, following the reduction order in the plan.
> - With no GPU, Chrome falls back to software rendering, and the plan at full quality would probably be impractical. That is why the render script checks for this and warns at the start.
>
> I haven't measured anything on any machine, so I can't give a reliable render time. The first production step on that computer should be a few test frames from the rook's run (frames 336–407), the heaviest section. Their timing will show whether to keep 96 samples or reduce them.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Opera Game: concept and technical plan

### Creative
- **1. Concept**: **The game.** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris opera in 1858. Its last five moves are a complete drama. White gives up a bishop, then the queen, and mates with almost nothing left.
- **3. Shot plan (480 frames)**: The camera stays on White's side throughout, so left and right never flip.

### Technical
- **4. Technical plan**: **Structure** - Vite and Three.js (WebGL2), with pinned versions and every asset local or generated in code. - `renderFrame(n)` is a pure function of frame number, with seeded randomness and no clock or carried-over simulation state. - Modules: `game`, `timeline`, `pieces`, `theatre`, `lighting`, `camera`, `accumulate`, `post`, `titles`, `audio`, `render`. - `game` replays the five moves with [...]
- **5. Checks before handoff**: **Chess:** the board state after each move matches its FEN, and no pieces intersect along any path. - **Readability:** stills at every landing show the moving piece, its destination and the king clearly at laptop size. - **Black pieces:** silhouettes stay separate from dark squares and background in every shot. - **Determinism:** the same frame rendered twice, alone and in sequence, is [...]

### Not sorted
- **2. Position data**: **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15` - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`

### Lines that mention the render machine or graphics hardware
- It checks for a hardware GPU and float buffer support, and warns clearly if it finds software rendering.
- **If the render machine struggles,** reduce in this order: sample count, haze steps, reflection resolution, distant theatre detail. Piece models, shadows, camera and timing stay untouched.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 1.000 |
| Triangles | 2,500,000 | 1.000 |
| Particles | 2,000 | 1.000 |
| Shadow-map pixels | 16,777,216 | 1.000 |
| Ray-marching steps | 24 | 1.000 |
| Scene passes | 2 | 0.750 |
| Full-screen passes | 14 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.964** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 68.7 s | 68.4 s | 42.5 s | 2 | 822 | 0 | 7,953 | 4,722 | $0.1656 |
| 2 | 4.8 s | 4.4 s | 3.4 s | 4 | 8,226 | 822 | 440 | 232 | $0.0748 |
| 3 | 6.2 s | 5.8 s | 6.1 s | 4 | 469 | 9,048 | 514 | 0 | $0.0159 |
| **Total** | 79.6 s | 78.7 s |  | 10 | 9,517 | 9,870 | 8,907 | 4,954 | $0.2563 |
