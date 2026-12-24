# Main study: brief 14, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-neutral-2` |
| Session ID | `ec05a976-cf95-4919-9ebb-b1e055abce90` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:14:17.472Z |
| Finished (UTC) | 2026-12-24T10:15:36.741Z |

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
| 1 | 1 | 4,665 | 44.0 s | not recorded | not recorded |
| 2 | 1 | 284 | 2.7 s | not recorded | not recorded |
| 3 | 1 | 88 | 1.0 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Concept: "Every capture opens a line"
>
> **The game.** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I'm reading "last five moves" as the last five individual moves on the board, and this game's final five form a complete story:
>
> | # | Move | What happens | What it opens |
> |---|---|---|---|
> | 1 | 15. Bxd7+ | Bishop b5 takes rook d7, check | The b-file, for the queen |
> | 2 | 15... Nxd7 | Knight f6 takes the bishop | The g5–d8 diagonal, for the other bishop |
> | 3 | 16. Qb8+ | Queen b3 goes to b8, check: the sacrifice | Nothing yet; it forces the knight to move |
> | 4 | 16... Nxb8 | Knight d7 takes the queen | The d-file, for the rook |
> | 5 | 17. Rd8# | Rook d1 goes to d8, mate | The file and diagonal meet at d8 |
>
> **The idea.** White gives away a bishop and then the queen, and each loss clears a path. The video shows this with light: when a line opens, a band of stage light runs along those squares. At mate, the two lit lines cross at d8, so even a non-player can see why the king is trapped.
>
> ## Look
>
> - **Pieces:** ivory against oxblood red, like 19th-century sets. They are turned, slightly worn and satin-finished, with Staunton shapes for instant recognition.
> - **Board:** pale sand and muted grey-green squares, with a thin dark wood frame. Both piece colours must separate clearly from both square colours.
> - **Setting:** a bottle-green baize table falling into shadow. The opera house is suggested only by warm, low footlight-style lighting.
> - **Captured pieces:** they stand beside the a-file and match the real game. At the start, White has lost two knights, a rook and a pawn; Black has lost a bishop, a knight and three pawns.
> - **Type:** Old Standard TT, in a column on the right. Notation is about 88 px, with a plain-language line of about 40 px below it ("Bishop takes rook. Check.").
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | Full position, very slow camera drift | "Paris Opera, 1858" / "Morphy, White, to move" |
> | 2.5–5.5 s | 60–131 | Bishop glides to d7 and the rook is lifted away. The b-file lights up. | 15. Bxd7+ |
> | 5.5–8.0 s | 132–191 | Knight hops f6–d7 and the bishop leaves. The diagonal lights faintly. | 15... Nxd7 |
> | 8.0–11.5 s | 192–275 | Queen travels the whole lit b-file, then a long pause on b8. The b-file fades. | 16. Qb8+ / "Queen sacrifice. Check." |
> | 11.5–14.0 s | 276–335 | Knight takes the queen. The d-file lights from d1 to d8. | 16... Nxb8 |
> | 14.0–17.0 s | 336–407 | Rook runs the d-file and stops hard beside the king | 17. Rd8# |
> | 17.0–20.0 s | 408–479 | Everything dims except the two crossing lines, the rook, the bishop and the king. Hold. | "Checkmate" |
>
> **Motion.** Bishop, queen and rook slide with weight: a short ease-in, a long travel and a firm stop. Knights hop in an arc. Captured pieces rise above king height before moving aside, so nothing passes through anything else. Each move rests for at least a second so it can be read.
>
> **Camera.** One continuous shot from White's side, front-left and about 40° above the board. It pushes slowly towards d8 and never crosses to Black's side, so the viewer keeps their bearings.
>
> **Sound.** Felt slides, wooden contacts and quiet room tone, with no music. The final rook has the heaviest contact, followed by near silence.
>
> # Technical plan
>
> **Position data**
> - Start FEN: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15`
> - Expected end FEN: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
> - A `chess.js` test plays the five moves, then confirms the end position and checkmate. The animation reads the same move list, so picture and captions cannot disagree.
>
> **Scene**
> - One unit equals one square, with the board centred on the origin and White towards +Z.
> - Pawns, rooks, bishops, queens and kings are `LatheGeometry` profiles with added details: rook battlements, bishop cut, queen's coronet and king's cross.
> - The knight moves twice in close view, so it gets the most modelling time. It will be a bevelled silhouette with thickness shaped across the head, neck and mane, on a turned base.
> - Materials are `MeshPhysicalMaterial` with light clearcoat and procedural variation in roughness and colour. No downloaded models or textures are needed.
>
> **Lighting**
> - A warm shadow-casting key light, a weak cool fill, and a small procedural environment map for reflections.
> - The light bands come from an overhead `SpotLight` with a `CanvasTexture` in its `map` slot. The texture is redrawn per frame, so the bands fall on pieces as well as squares and cast real shadows.
>
> **Determinism**
> - Everything is a pure function of the frame number through `renderFrame(n)`. There is no clock or accumulated state, and all noise is seeded, so any frame can be rendered alone or re-rendered.
>
> **Image quality**
> - Each frame averages 16 sub-samples with small camera, light and time offsets. This gives antialiasing, softer shadows and 180° shutter motion blur in one step.
> - The sample count is a setting, in case the render computer is slow.
> - Text is composited after averaging so it stays sharp.
>
> **Render and delivery**
> - Pinned versions of Three.js, Puppeteer and `chess.js`, with the font bundled locally, so rendering needs no network once dependencies are installed.
> - Headless Chrome saves 480 numbered PNGs at 1920×1080. The script skips finished frames, so an interrupted render can resume.
> - A Node script synthesises the audio to a 48 kHz WAV, using the same move timings as the animation.
> - FFmpeg encodes H.264 High, `yuv420p`, BT.709, 24 fps, CRF 16, with AAC audio at 192 kb/s and `+faststart`.
> - One command runs the test, frames, audio and encode, then checks for 480 frames, 20.00 s and the correct size.
>
> **Planned files**
> ```
> package.json      pinned versions, single render command
> src/game.js       positions, moves, timing
> src/pieces.js     piece geometry and materials
> src/scene.js      board, table, lights, light bands
> src/timeline.js   piece, camera and light state per frame
> src/captions.js   text layer
> render.mjs        frame capture, resume, encode, checks
> audio.mjs         sound synthesis
> test.mjs          chess validation
> assets/fonts/     Old Standard TT and its licence
> ```
>
> **Checks before handing over to the render computer**
> 1. Stills at frames 30, 100, 170, 240, 310, 380 and 460. Every piece must be identifiable, and d8, e8 and b8 must not be hidden.
> 2. The board and captured pieces stay clear of the caption column throughout the camera push.
> 3. The knight reads as a knight from the actual camera angle, both at rest and mid-hop.
> 4. The light bands are obvious without washing out the ivory pieces.
> 5. A low-sample preview confirms pacing, contact sounds and the absence of collisions.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 420000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that another computer would render it, so I had no information about its GPU, memory or operating system, and I should have said so in the plan.
>
> The plan does rely on a few things implicitly:
>
> - **Software:** it can run Node, headless Chrome with WebGL 2, and FFmpeg, and can install the npm packages once.
> - **Graphics:** I had an ordinary hardware GPU in mind, roughly a recent laptop or desktop, not a high-end workstation. The scene is modest for that: about 420,000 triangles, two shadow maps and no ray marching. The triangle count and shadow map sizes are my estimates, since nothing has been built yet.
> - **Main cost:** the 16 sub-samples per frame, which means 7,680 scene draws across 480 frames, with shadow maps redrawn as pieces and lights move.
>
> If the machine has no usable GPU, Chrome may fall back to software rendering. The video should still render, but much more slowly. That is why the sample count is adjustable and finished frames are skipped on restart. Lowering the samples would make edges, soft shadows and motion blur rougher, but would not change the design.
>
> I can't give a reliable render time without knowing the hardware. The practical check is to time a few of the heaviest frames on that computer, such as those around the queen and rook moves, before starting the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Every capture opens a line"**: **The game.** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I'm reading "last five moves" as the last five individual moves on the board, and this game's final five form a complete story:
- **Look**: **Pieces:** ivory against oxblood red, like 19th-century sets. They are turned, slightly worn and satin-finished, with Staunton shapes for instant recognition. - **Board:** pale sand and muted grey-green squares, with a thin dark wood frame. Both piece colours must separate clearly from both square colours. - **Setting:** a bottle-green baize table falling into shadow. The opera house is [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Position data** - Start FEN: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15` - Expected end FEN: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17` - A `chess.js` test plays the five moves, then confirms the end position and checkmate. The animation reads the same move list, so picture and captions cannot disagree.

### Lines that mention the render machine or graphics hardware
None.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.179 |
| Triangles | 420,000 | 0.429 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 20,971,520 | 0.679 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 3 | 0.429 |
| **Load index** (mean of the ranks) |  | **0.408** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 66.5 s | 66.1 s | 45.0 s | 2 | 805 | 0 | 7,361 | 4,665 | $0.1537 |
| 2 | 4.8 s | 4.5 s | 4.1 s | 4 | 7,634 | 805 | 387 | 284 | $0.0690 |
| 3 | 6.3 s | 6.1 s | 2.4 s | 4 | 416 | 8,439 | 532 | 88 | $0.0157 |
| **Total** | 77.6 s | 76.6 s |  | 10 | 8,855 | 9,244 | 8,280 | 5,037 | $0.2383 |
