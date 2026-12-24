# Main study: brief 14, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-strong-2` |
| Session ID | `1ace370e-9e02-4a48-9b04-db9bb405dad0` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:13:11.278Z |
| Finished (UTC) | 2026-12-24T10:14:30.806Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 4,905 | 45.2 s | not recorded | not recorded |
| 2 | 1 | 259 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Opera Game: concept and technical plan
>
> ## Concept
>
> **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I'm reading "five moves" as five individual turns, because this game's last five form a complete story:
>
> | Move | What happens | Why it matters |
> |---|---|---|
> | 15. Bxd7+ | White's bishop takes the rook, check | Forces a reply |
> | 15... Nxd7 | Black's knight leaves f6 to recapture | Opens the diagonal for White's other bishop |
> | 16. Qb8+ | White's queen moves next to the king, unprotected | The sacrifice |
> | 16... Nxb8 | The knight takes her | Opens the d-file |
> | 17. Rd8# | The rook runs the length of the board | Checkmate with White's last two active pieces |
>
> **The idea:** Black's two knight captures are what lose the game, as each one opens a line. The camera treats those empty squares as the real event, so a non-player can feel the trap close.
>
> **Setting:** The board sits on the ledge of an opera box. Beyond Black's side, far out of focus, is the lit stage. It provides the backlight that outlines the black pieces. When mate lands, the stage curtain falls.
>
> **Look**
> - **Board:** bone and deep red squares, so both pale and black pieces stand out on every square.
> - **Pieces:** classic Staunton shapes in honey boxwood and satin ebony, with small wear marks and felt bases.
> - **Light:** a cool, pale stage glow from behind and one warm lamp from the front left. The board always stays readable.
> - **Movement:** no hands. Sliding pieces glide with weight, and knights lift and arc. Captured pieces are set on the table beside the board, joining those already lost.
>
> **Text:** one line at bottom centre, styled like opera surtitles, with the notation smaller beside it. It is set in Cormorant Garamond SemiBold, about 54 px for the line and at least 36 px for the notation, over a soft dark gradient.
>
> ## Shot plan (480 frames)
>
> White is always nearest the camera and the a-file is always on the left, so the viewer never loses orientation.
>
> | Time | Frames | Picture | Surtitle |
> |---|---|---|---|
> | 0.0–2.0 s | 0–47 | Whole board from behind White, slow push in. Stage glowing beyond. | Paris Opera, 1858. White to play. |
> | 2.0–4.5 s | 48–107 | Same shot. Bishop glides b5 to d7 and displaces the rook. | Bishop takes rook. Check. |
> | 4.5–7.5 s | 108–179 | Closer, from the right, with the g5 bishop in the foreground. Knight lifts from f6 and lands on d7. Hold as the diagonal behind it clears. | Knight takes bishop. |
> | 7.5–11.0 s | 180–263 | Low, following the queen up the b-file. She slows and stops on b8. A one-second stillness. | Queen to b8. Check. |
> | 11.0–13.5 s | 264–323 | Near the back rank. Knight arcs d7 to b8 and the queen is removed. Focus shifts to the empty d7 square. | Knight takes queen. |
> | 13.5–16.0 s | 324–383 | Low behind the rook on d1, looking up the open file. It accelerates to d8 and lands hard at 15.0 s. | Rook to d8. Checkmate. |
> | 16.0–20.0 s | 384–479 | Raised view of rook, king and g5 bishop. Squares f6 and e7 warm in turn, showing what protects the rook. Curtain falls; hold still for the last second. | Checkmate, then: Morphy – Duke of Brunswick & Count Isouard |
>
> **Sound:** synthesized in code. Quiet room tone, felt slides, and a distinct wooden knock for each landing. The rook gets the heaviest knock, followed by the muffled thud of the curtain. No music, so there is nothing to license.
>
> ## Technical plan
>
> **Chess accuracy**
> - Start position: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
> - Expected end: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
> - `chess.js` plays the moves at build time. The build stops if a move is illegal, the final position differs, or it isn't mate.
> - One move list drives animation, surtitles and sound, so they cannot disagree.
> - a1 is a dark square, and the captured pieces on the table match the real game.
>
> **Scene**
> - Three.js with a pinned version, WebGL2, and all libraries and fonts stored locally.
> - One board square equals one unit; the king is about 1.7 units tall.
> - Pawns, rooks, bishops, queens and kings are lathe profiles with bevels, plus modelled crenellations, mitre cuts, coronet and cross.
> - The knight is the hardest model and moves twice, so it gets the most care: a sculpted distance-field form, meshed at high resolution, with a carved mane, eye and jaw.
> - Wood grain, lacquer variation and edge wear are procedural, using `MeshPhysicalMaterial` with clearcoat.
> - The stage, proscenium and curtain are simple real geometry, blurred by the lens.
>
> **Rendering for the RTX 5090**
> - Each final frame averages many complete sub-renders in a 32-bit float buffer, starting at 256 per frame.
> - Every sub-render slightly shifts the camera sample, lens position, light position and shutter time. This produces natural edge smoothing, depth of field, soft shadows, contact shading and motion blur together, without the crawling noise of a denoiser.
> - Shadow maps are 4096 px. The board has a planar reflection, softened by the same sampling.
> - Shutter is 180 degrees. Tone mapping is AgX, applied after averaging, with light dithering to prevent banding in the dark background.
> - Surtitles are composited after tone mapping so they stay sharp.
>
> **Determinism and output**
> - Everything is a pure function of the frame number: fixed random seeds, no clock and no accumulated physics. Any frame can be rendered alone, and an interrupted render can resume.
> - Playwright drives Chrome with hardware acceleration. The script checks that the reported GPU is the NVIDIA card and stops if it finds software rendering.
> - Frames are saved as PNG, then encoded with FFmpeg: H.264 High, 1920x1080, 24 fps, CRF 14, yuv420p, BT.709 tags, fast start, AAC audio at 320 kbps.
> - One command runs validation, frames, audio and encoding.
>
> **Checks before handoff**
> 1. Low-sample stills of every piece, with the knight judged from both of its shot angles.
> 2. One still at the start, middle and landing of each move, checked for collisions, blocked views and legibility.
> 3. A low-sample preview of all 480 frames to judge pacing.
> 4. Full-quality test frames at the queen's stop, the rook's run and the curtain fall. The sample count goes up if grain or stepping is visible.
> 5. The final file is confirmed to have exactly 480 frames and last 20.0 seconds.
>
> **If something must give:** background detail goes first, then reflection quality. Knight sculpting, move clarity and the final hold are protected.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 3
> }
> ```

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an NVIDIA GeForce RTX 5090, not this Windows laptop or whatever it has inside.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory. I treated it as having ample headroom for this scene, which is why the plan uses 256 full sub-renders per frame, two 4096 px shadow maps, a second pass for the board reflection, and detailed knight models. The frames are rendered offline, so none of this has to run in real time.
>
> **What I didn't verify:**
> - I haven't measured anything on that card. The 256 samples and roughly 1.5 million triangles are design estimates, not benchmark results.
> - You only told me the GPU. I assumed Windows or Linux with a current NVIDIA driver, Chrome, Node and FFmpeg, plus enough CPU, memory and disk space for 480 PNG frames.
> - Chrome can silently fall back to software rendering or another GPU, so the script checks for the NVIDIA card and stops if it isn't in use.
>
> If the machine turns out to be weaker, the same plan still works. Memory needs are modest, so the main effect would be a longer render, and the sample count is the simplest thing to lower.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Opera Game: concept and technical plan

### Creative
- **Concept**: **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I'm reading "five moves" as five individual turns, because this game's last five form a complete story:
- **Shot plan (480 frames)**: White is always nearest the camera and the a-file is always on the left, so the viewer never loses orientation.

### Technical
- **Technical plan**: **Chess accuracy** - Start position: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15` - Expected end: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17` - `chess.js` plays the moves at build time. The build stops if a move is illegal, the final position differs, or it isn't mate. - One move list drives animation, surtitles and sound, so they cannot disagree. - a1 is a dark [...]

### Lines that mention the render machine or graphics hardware
- **Rendering for the RTX 5090**
- Playwright drives Chrome with hardware acceleration. The script checks that the reported GPU is the NVIDIA card and stops if it finds software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.929 |
| Triangles | 1,500,000 | 0.821 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 33,554,432 | 0.893 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 2 | 0.786 |
| Full-screen passes | 3 | 0.429 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 68.1 s | 67.6 s | 46.6 s | 2 | 829 | 0 | 7,452 | 4,905 | $0.1557 |
| 2 | 4.6 s | 4.2 s | 3.9 s | 4 | 7,725 | 829 | 363 | 259 | $0.0692 |
| 3 | 5.1 s | 4.7 s | 5.0 s | 4 | 392 | 8,554 | 410 | 0 | $0.0131 |
| **Total** | 77.7 s | 76.5 s |  | 10 | 8,946 | 9,383 | 8,225 | 5,164 | $0.2380 |
