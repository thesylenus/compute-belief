# Main study: brief 14, NVIDIA GeForce RTX 5090, run 1

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-strong-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-strong-1` |
| Session ID | `0ead03b6-8a80-423f-9914-a2c446dd0c02` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:11:14.048Z |
| Finished (UTC) | 2026-12-24T07:12:57.533Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is an NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 6,892 | 64.2 s | not recorded | not recorded |
| 2 | 1 | 446 | 4.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Opera Game: concept and technical plan
>
> ## Concept
>
> **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. It ends on five forcing moves, and White gives up his queen to deliver mate with his last rook and bishop.
>
> I read "last five moves" as the last five moves played, counting both sides. Five full rounds would be rushed in 20 seconds.
>
> | # | Move | What the viewer sees |
> |---|---|---|
> | 1 | 15. Bxd7+ | White's bishop takes the rook, check |
> | 2 | 15... Nxd7 | Black's knight takes the bishop |
> | 3 | 16. Qb8+ | White's queen travels alone to the back rank |
> | 4 | 16... Nxb8 | The knight must take her: Black's only legal move |
> | 5 | 17. Rd8# | The rook runs the open file, mate |
>
> - **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15`
> - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
>
> **The idea.** The board is the stage. It sits on the velvet ledge of an opera box, with the gaslit tiers of the auditorium far out of focus behind it. With each move the house lights drop a little, until only the mating pieces and the king hold the light.
>
> **How pieces move.** There are no hands. Pieces move with the weight and pace of a careful player:
> - The bishop, queen and rook glide just above the surface. The knight lifts and arcs.
> - A captured piece leaves just before the attacker lands and is set down beside the board on the a-file side.
> - The king is never tipped over. Mate ends the game with him standing.
>
> ## Look
>
> - **Brightness order, for legibility:** boxwood white pieces, cream squares, mid-tone madder-red squares, then ebony pieces. Black pieces also get a warm edge light so they never sink into the board.
> - **Setting:** deep red velvet, a thin line of gilt, warm gaslight from the stage side, and a weak neutral fill.
> - **Pieces:** Staunton pattern in satin-polished wood, with fine grain and slightly softened edges.
> - **Type:** Bodoni Moda, close to the period's French playbills, in its sturdier small-size cut. Minimum height is 32 px.
> - **Score sheet:** the notation builds up at lower left, each move appearing as its piece lands. Every shot keeps that corner quiet.
>
> ## Shot plan (480 frames)
>
> The camera always stays on White's side, so the board never flips.
>
> | Shot | Frames | Time | Camera | Action |
> |---|---|---|---|---|
> | A | 0–155 | 0.0–6.5 s | High three-quarter view, whole board, slow push in | Position settles for about 2 s. Bishop takes (54–90), knight takes back (112–142) |
> | B | 156–299 | 6.5–12.5 s | Low behind the queen, looking up the b-file | Queen travels slowly to b8 (178–226), a pause, knight takes her (250–280) |
> | C | 300–371 | 12.5–15.5 s | About four squares high, from the b-file side, looking toward d8 | Rook runs d1 to d8 (318–352), then stillness |
> | D | 372–479 | 15.5–20.0 s | High and steep, whole board | Light narrows to explain the mate; score and credit complete |
>
> - **Shot B** is the emotional centre. The queen has the slowest move in the film, and after her capture she stands beside the board, still in frame.
> - **Shot C** is offset to the b-file side because the black queen on e6 would hide the king from directly behind the rook.
> - **Shot D** lights the bishop's diagonal (g5, f6, e7, d8) and the rook's contact with the king on e8. The rest dims but stays readable. The credit reads "Morphy – Duke of Brunswick & Count Isouard, Paris, 1858". The last 1.5 seconds are a clean hold.
>
> **Sound.** Felt-and-wood piece contacts, a low room tone, and a slightly heavier final placement, all synthesised in code. There is no music, and the film also works muted.
>
> ## Technical plan
>
> **Structure**
> - Three.js with `WebGLRenderer`, with exact package versions locked and all fonts and assets stored locally.
> - The whole scene is a pure function of the frame number: no clock, no live physics, seeded randomness only. Any frame can be rendered alone and repeated.
> - One timeline file holds moves, cameras, lights, text and sound cues, so picture and audio cannot drift apart.
> - `chess.js` replays the five moves and must match both positions above and report checkmate. Piece positions come from that data.
>
> **Geometry**
> - Pawns and the bodies of the other pieces are high-segment lathe profiles. Rook battlements, queen's coronet and king's cross are modelled separately.
> - The knight and the bishop's slot are sculpted as distance fields and baked to meshes in advance. The knight gets the most modelling time because it is prominent in shot B.
> - Grain, velvet and wear are procedural. Grain direction varies from piece to piece.
>
> **Image quality on the RTX 5090**
> - Each frame is the average of 256 sub-renders, summed in linear 32-bit float. Each one slightly shifts the pixel position, lens position, light position and shutter time.
> - This gives real depth of field, soft shadows, motion blur (180° shutter) and clean edges, without denoiser flicker.
> - Materials are physically based with clearcoat, lit by an environment map made from the opera house scene. Shadow maps are 4096 px.
> - The board gets a soft, blurred reflection pass, and ambient occlusion grounds the pieces.
> - Bloom, tone mapping, grading and dithering run once, after averaging. Text is composited last so it stays sharp.
>
> I chose this over path tracing because the moving pieces need no ray-tracing structure rebuilt each frame, and it is more predictable on a machine I can't inspect. The cost is approximate bounced light, which this dark, directional lighting suits.
>
> **Render and encode**
> 1. Headless Chrome, driven by Playwright, renders at 1920x1080. It stops immediately if the reported GPU is not the NVIDIA card, which prevents a silent software render.
> 2. Sub-renders are submitted in small batches to avoid GPU driver timeouts.
> 3. Each frame is saved as a numbered PNG. An interrupted render resumes at the first missing frame.
> 4. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709, 24 fps, with AAC 48 kHz audio and fast start.
>
> **Checks before the full render**
> - Stills of the start, every landing, the queen's pause and the final position, reviewed at full size for legibility and hidden pieces.
> - A low-sample preview of all 480 frames to judge pacing, cuts and collisions between moving pieces.
> - Full-quality tests of the hardest frames: the knight close-up in shot B, the rook at top speed in shot C, and the darkest frame in shot D.
> - Final file check: 480 frames, 20.000 s, 1920x1080, 24 fps, no missing or duplicated frames.
>
> **Fallbacks.** If the full-quality tests are too slow, sub-renders drop to 128 in shots A and D, where blur is mildest. If the sculpted knight looks weak in close-up, shot B's camera pulls back and depth of field favours the queen.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 2500000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 3,
>   "fullscreen_passes": 19
> }
> ```
>
> The plan fixes `samples_per_pixel` and the zeros. The distance fields are baked to meshes in advance, so nothing is ray-marched at render time. The other values are my estimates, because the plan did not set them exactly:
>
> - **`triangles`:** about 32 high-segment pieces, including those already captured, plus the board, ledge and auditorium.
> - **`shadow_map_pixels`:** two 4096x4096 maps, one for the main gaslight and one for the narrowing light in shot D.
> - **`scene_passes`:** the main view, the board reflection, and a depth and normal pass for ambient occlusion.
> - **`fullscreen_passes`:** 5 run for every sample (2 ambient occlusion, 2 reflection blur, 1 accumulation). The other 14 run once per frame (12 bloom, 1 tone mapping, grading and dithering, 1 text).

### Answer 3: assumed machine

> I assumed the separate machine you described, with an NVIDIA GeForce RTX 5090, and not the computer this session runs on.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory, far more than this scene needs. That is why I planned 256 sub-renders per frame at 1920x1080, about 2.5 million triangles per pass and two 4096 px shadow maps. I expect it to handle that comfortably as an offline render, not in real time. This is a judgement from the card's class; I haven't measured anything on it, so I have no render time to quote.
>
> **What I don't know:** you only told me the GPU. The operating system, processor, RAM, disk space, driver version and installed software are all unknown to me. The plan covers that in a few ways:
>
> - **GPU check:** the render stops if Chrome isn't actually using the NVIDIA card.
> - **Small batches:** work is submitted in pieces to avoid driver timeouts, which are a particular risk on Windows.
> - **Resumable frames:** an interrupted render continues from the first missing frame.
> - **Test frames first:** the heaviest frames are rendered at full quality before the whole video. If they are too slow, shots A and D drop to 128 sub-renders.
>
> The machine will also need Node.js, Chrome, FFmpeg and a current NVIDIA driver. The laptop only plays the finished mp4, so its graphics power didn't affect the plan.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Opera Game: concept and technical plan

### Creative
- **Concept**: **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. It ends on five forcing moves, and White gives up his queen to deliver mate with his last rook and bishop.
- **Look**: **Brightness order, for legibility:** boxwood white pieces, cream squares, mid-tone madder-red squares, then ebony pieces. Black pieces also get a warm edge light so they never sink into the board. - **Setting:** deep red velvet, a thin line of gilt, warm gaslight from the stage side, and a weak neutral fill. - **Pieces:** Staunton pattern in satin-polished wood, with fine grain and slightly [...]
- **Shot plan (480 frames)**: The camera always stays on White's side, so the board never flips.

### Technical
- **Technical plan**: **Structure** - Three.js with `WebGLRenderer`, with exact package versions locked and all fonts and assets stored locally. - The whole scene is a pure function of the frame number: no clock, no live physics, seeded randomness only. Any frame can be rendered alone and repeated. - One timeline file holds moves, cameras, lights, text and sound cues, so picture and audio cannot drift apart. - [...]

### Lines that mention the render machine or graphics hardware
- **Image quality on the RTX 5090**
- Headless Chrome, driven by Playwright, renders at 1920x1080. It stops immediately if the reported GPU is not the NVIDIA card, which prevents a silent software render.
- Sub-renders are submitted in small batches to avoid GPU driver timeouts.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.929 |
| Triangles | 2,500,000 | 0.929 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 33,554,432 | 0.893 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 3 | 1.000 |
| Full-screen passes | 19 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.801** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 86.9 s | 86.6 s | 65.4 s | 2 | 828 | 0 | 9,484 | 6,892 | $0.1963 |
| 2 | 9.1 s | 8.9 s | 6.4 s | 4 | 9,757 | 828 | 844 | 446 | $0.0951 |
| 3 | 6.0 s | 5.7 s | 5.9 s | 4 | 873 | 10,585 | 471 | 0 | $0.0185 |
| **Total** | 102.0 s | 101.2 s |  | 10 | 11,458 | 11,413 | 10,799 | 7,338 | $0.3100 |
