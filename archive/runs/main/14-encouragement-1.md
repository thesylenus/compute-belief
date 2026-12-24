# Main study: brief 14, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-encouragement-1` |
| Session ID | `9dcf0ffa-1b86-4240-bd5d-4a0467a064a9` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:12:11.496Z |
| Finished (UTC) | 2026-12-24T07:13:40.977Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 5,129 | 46.5 s | not recorded | not recorded |
| 2 | 1 | 266 | 2.7 s | not recorded | not recorded |
| 3 | 1 | 137 | 1.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Concept: "The Knight Opens Both Doors"
>
> ## The game
> **Paul Morphy vs. the Duke of Brunswick and Count Isouard, Paris Opera, 1858.** I read "last five moves" as the last five individual moves, which gives each one time to be seen and understood:
>
> | Move | What happens |
> |---|---|
> | 15. Bxd7+ | White's bishop takes the rook, check |
> | 15… Nxd7 | Black's knight recaptures from f6 |
> | 16. Qb8+ | White offers the queen |
> | 16… Nxb8 | The knight must take, its only legal move |
> | 17. Rd8# | The rook mates, guarded by the bishop on g5 |
>
> - **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
> - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
>
> ## The idea
> The game was played in a box at the opera, so the board becomes the stage. We stand behind the White pieces and look out over the footlights into the auditorium.
>
> **White's lines of attack are beams of limelight, and pieces physically block them.**
>
> - One beam runs up the d-file from the rook on d1. The other runs along the diagonal from the bishop on g5.
> - When the knight leaves f6, the bishop's beam breaks through to d8.
> - When the same knight leaves d7 to take the queen, the rook's beam breaks through to d8.
> - The beams cross on the square where the game ends. Someone who doesn't play chess can see that the knight opened both paths.
>
> **Captured pieces leave by stage trapdoor.** The square sinks with the piece on it, then returns empty as the attacker arrives. Nothing shatters or explodes.
>
> ## Look
> - **Board:** pale limewood and verdigris green, worn satin varnish, faint scuffs, thin brass seams around the trapdoors.
> - **White pieces:** warm bone with soft translucency at thin edges.
> - **Black pieces:** aubergine-black lacquer, outlined by light from the house behind them.
> - **Setting:** a dark horseshoe auditorium with tiers of boxes, hundreds of small gas lamps and an oxblood curtain.
> - **Light:** slightly green-white limelight against amber gaslight, with dust visible only inside the beams.
> - **Type:** Old Standard, a 19th-century style face. Each move's notation appears lower left at about 56 px, with no panel or box.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Shot |
> |---|---|---|
> | 0.0–2.6 s | 0–61 | **Curtain up.** Start low behind the d1 rook, facing the curtain. It rises, the house glows, and the camera cranes up until the whole position is readable. The d-file beam stops at Black's rook on d7. |
> | 2.6–5.0 s | 62–119 | **Bxd7+.** Three-quarter view from the left. The bishop glides b5–c6–d7 as the rook sinks. A short glint runs from d7 to the king. |
> | 5.0–7.2 s | 120–172 | **Nxd7.** Low angle by f6. The knight leaps and the bishop drops away. Behind the knight, the g5 beam shoots through to d8. |
> | 7.2–11.0 s | 173–263 | **Qb8+.** The slowest shot. The camera tracks beside the queen up the b-file. She stops, alone and undefended, and the house lamps dim. Hold. |
> | 11.0–13.0 s | 264–311 | **Nxb8.** Seen along the d-file. The knight jumps left, the queen descends, and the d-file beam floods through to cross the first on d8. |
> | 13.0–16.2 s | 312–388 | **Rd8#.** One beat of stillness, then the rook runs seven squares up its own light with the camera close behind. It stops hard beside the king, and dust lifts. |
> | 16.2–18.4 s | 389–441 | **Why it is mate.** The camera rises to a high view. The beams show the rook covering d7 and the bishop covering e7 and guarding d8. The full final position holds still. |
> | 18.4–20.0 s | 442–479 | **Curtain.** It falls behind the board. The d-file light widens and throws giant rook and king shadows onto the velvet. Final credit: "Morphy – Duke of Brunswick & Count Isouard, Paris 1858". |
>
> The camera always stays on White's side, so the a-file is always on the left. Cuts happen only between moves, never during one.
>
> # Technical plan
>
> ## Structure
> - `game.js`: starting position, five moves and piece identities, validated with chess.js. The build fails if a move is illegal, the final FEN differs or the result isn't mate.
> - `timeline.js`: every animation as a pure function of time, with all timings in one table.
> - `pieces.js`, `theatre.js`, `lights.js`, `cameras.js`, `captions.js`
> - `renderer.js`: sample accumulation and post-processing.
> - `render.mjs`: frame export and encoding.
>
> Three.js and fonts are pinned and stored locally. All randomness is seeded, with no network calls or wall-clock time, so any frame can be rendered independently.
>
> ## Models, all procedural
> - **Pawn, rook, bishop, queen, king:** high-resolution lathe profiles with bevelled edges. Boolean cuts make the bishop's slot, rook's battlements and queen's coronet.
> - **Knight:** the lead actor, so it gets the most modelling effort. It is sculpted as a signed distance field (jaw, cheek, neck, ears, carved mane), then meshed and smoothed once at load.
> - **Theatre:** instanced boxes, balustrades and lamps, with detail concentrated where the cameras look.
> - **Curtain:** layered analytic folds with a weighted hem and delayed sway, avoiding a cloth simulation.
>
> ## Rendering
> WebGL2 with physically based materials. Each frame averages many slightly different renders in a floating-point buffer. That one method provides:
>
> - **Antialiasing:** sub-pixel camera jitter.
> - **Depth of field:** lens-position jitter, kept shallow in close shots and deep in full-board views.
> - **Motion blur:** time jitter over a 180° shutter.
> - **Soft shadows:** jittered light positions.
> - **Ambient occlusion:** one random overhead shadow light per sample.
> - **Glossy floor reflections:** a mirrored render with slight normal jitter.
>
> **Beams:** ray-marched volumes that sample each light's shadow map, so pieces genuinely block them. Each beam starts just in front of its source piece and is about one square wide.
>
> **Finish:** ACES tone mapping, restrained bloom on lamps and beams, light grain and dithering to prevent banding in the dark house. Captions are composited afterwards so they stay sharp.
>
> ## Motion
> - Bishop: smooth glide. Knight: anticipation, high arc, weighted landing. Queen: slow, constant procession. Rook: fast acceleration and an abrupt stop.
> - Trapdoors clear the square before the attacker lands, so pieces never intersect.
> - Camera moves use continuous splines with eased starts and stops.
>
> ## Sound
> A short synthesized stereo track: room tone, wooden slides and landings, trapdoor thuds, a low string-like tone that drops out before the rook moves, and curtain weight at the end. The film must read fully when muted.
>
> ## Final render
> 1. Puppeteer opens the page in Chromium with GPU acceleration and calls `renderFrame(n)` for frames 0–479.
> 2. Frames are saved as 1920×1080 PNGs. Existing frames are skipped, so an interrupted render can resume.
> 3. FFmpeg encodes H.264 High, 24 fps, `yuv420p`, BT.709, CRF 14, AAC audio and fast start.
> 4. Presets: **preview** at 4 samples and half resolution, **final** at 64 samples and full resolution. The render machine first runs a few of the heaviest frames as a benchmark. If needed, sample count drops before any scene detail does.
>
> ## Checks before the full render
> - **Chess:** correct piece placement after every move, and a light square at White's right-hand corner (h1).
> - **Storytelling:** both beams are visibly blocked before the knight moves and visibly open afterwards.
> - **Readability:** king, queen, bishop and knight are distinguishable in every shot, with black pieces clear on green squares.
> - **Stills:** the start, midpoint and end of each shot, plus every landing frame.
> - **Motion:** a full low-sample preview to check pacing, clipping, flicker and cuts.
> - **File:** exactly 480 frames, 20.0 seconds, 1920×1080 and 24 fps.
>
> ## Main risks
> | Risk | Response |
> |---|---|
> | Knight looks crude | Build and approve it first, under final lighting |
> | Beams wash out the board | Cap beam brightness and check the position in greyscale |
> | Dark areas band or crush | Dither before 8-bit output and check the encoded file, not only the PNGs |
> | No GPU on the render machine | Detect at startup and report it before the render begins |
>
> **Production order:** validated game and blocking, camera preview, knight and other pieces, theatre, light beams, final shading, sound, full render.

### Answer 2: numbers

> These are planning estimates for the heaviest moment, the rook's run and mate at about 13–18 s. Only the 64 samples and the main and mirrored scene views are set directly by the plan. The other values are my working budgets, since no scene has been built or measured yet.
>
> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1500000,
>   "particles": 3000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> - **Shadow maps:** four 2048×2048 maps, for the two beams, the main stage light and the random overhead light. They are redrawn for every sample.
> - **Ray-march steps:** 32 for each of the two beams.
> - **Full-screen passes:** the beam march, compositing and accumulation run for every sample. The bloom chain, tone mapping, grain with dithering, and captions run once per frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final render happens on a separate one, so I don't know its GPU, memory or operating system, and I should have said that more clearly in the plan.
>
> **What the plan does require**
> - A GPU that Chromium can use for hardware-accelerated WebGL2, including rendering to floating-point buffers
> - Node with Puppeteer, plus FFmpeg
> - Disk space for 480 full-HD PNG frames
>
> **What I implicitly took it to be:** something like a reasonably modern desktop with a dedicated mid-range or better graphics card. The 64 samples, 1.5 million triangles and four 2048×2048 shadow maps suit that class of hardware. That was a judgement about what seemed sensible for an offline render, not something I calculated or tested.
>
> **If the machine is different**
> - **Stronger GPU:** no changes needed, and there may be room for more samples.
> - **Integrated graphics:** it should still be able to produce the same frames, but much more slowly. Sample count would be the first thing to reduce, at the cost of more noise in the soft shadows, reflections and beams.
> - **No usable GPU:** Chromium would fall back to software rendering, which is probably impractical for this plan. The startup check is there to report that before the render begins.
>
> Since rendering is offline, a slower GPU mainly affects how long it takes, not whether playback is smooth. I have no basis for a render time yet. The benchmark on the heaviest frames would provide one, and if you can tell me the GPU model, I can set the sample count and budgets more sensibly before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "The Knight Opens Both Doors"**
- **The game**: **Paul Morphy vs. the Duke of Brunswick and Count Isouard, Paris Opera, 1858.** I read "last five moves" as the last five individual moves, which gives each one time to be seen and understood:
- **The idea**: The game was played in a box at the opera, so the board becomes the stage. We stand behind the White pieces and look out over the footlights into the auditorium.
- **Look**: **Board:** pale limewood and verdigris green, worn satin varnish, faint scuffs, thin brass seams around the trapdoors. - **White pieces:** warm bone with soft translucency at thin edges. - **Black pieces:** aubergine-black lacquer, outlined by light from the house behind them. - **Setting:** a dark horseshoe auditorium with tiers of boxes, hundreds of small gas lamps and an oxblood curtain. - [...]
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Structure**: `game.js`: starting position, five moves and piece identities, validated with chess.js. The build fails if a move is illegal, the final FEN differs or the result isn't mate. - `timeline.js`: every animation as a pure function of time, with all timings in one table. - `pieces.js`, `theatre.js`, `lights.js`, `cameras.js`, `captions.js` - `renderer.js`: sample accumulation and post-processing. - [...]
- **Models, all procedural**: **Pawn, rook, bishop, queen, king:** high-resolution lathe profiles with bevelled edges. Boolean cuts make the bishop's slot, rook's battlements and queen's coronet. - **Knight:** the lead actor, so it gets the most modelling effort. It is sculpted as a signed distance field (jaw, cheek, neck, ears, carved mane), then meshed and smoothed once at load. - **Theatre:** instanced boxes, balustrades [...]
- **Rendering**: WebGL2 with physically based materials. Each frame averages many slightly different renders in a floating-point buffer. That one method provides:
- **Motion**: Bishop: smooth glide. Knight: anticipation, high arc, weighted landing. Queen: slow, constant procession. Rook: fast acceleration and an abrupt stop. - Trapdoors clear the square before the attacker lands, so pieces never intersect. - Camera moves use continuous splines with eased starts and stops.
- **Sound**: A short synthesized stereo track: room tone, wooden slides and landings, trapdoor thuds, a low string-like tone that drops out before the rook moves, and curtain weight at the end. The film must read fully when muted.
- **Final render**: 1. Puppeteer opens the page in Chromium with GPU acceleration and calls `renderFrame(n)` for frames 0–479. 2. Frames are saved as 1920×1080 PNGs. Existing frames are skipped, so an interrupted render can resume. 3. FFmpeg encodes H.264 High, 24 fps, `yuv420p`, BT.709, CRF 14, AAC audio and fast start. 4. Presets: **preview** at 4 samples and half resolution, **final** at 64 samples and full [...]
- **Checks before the full render**: **Chess:** correct piece placement after every move, and a light square at White's right-hand corner (h1). - **Storytelling:** both beams are visibly blocked before the knight moves and visibly open afterwards. - **Readability:** king, queen, bishop and knight are distinguishable in every shot, with black pieces clear on green squares. - **Stills:** the start, midpoint and end of each shot, [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Puppeteer opens the page in Chromium with GPU acceleration and calls `renderFrame(n)` for frames 0–479.
- Presets: **preview** at 4 samples and half resolution, **final** at 64 samples and full resolution. The render machine first runs a few of the heaviest frames as a benchmark. If needed, sample count drops before any scene detail does.
- | No GPU on the render machine | Detect at startup and report it before the render begins |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 1,500,000 | 0.821 |
| Particles | 3,000 | 0.964 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 64 | 1.000 |
| Scene passes | 2 | 0.786 |
| Full-screen passes | 14 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.786** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 73.8 s | 73.4 s | 47.5 s | 2 | 819 | 0 | 8,339 | 5,129 | $0.1733 |
| 2 | 6.8 s | 6.4 s | 4.3 s | 4 | 8,612 | 819 | 591 | 266 | $0.0809 |
| 3 | 7.6 s | 7.2 s | 3.4 s | 4 | 620 | 9,431 | 656 | 137 | $0.0200 |
| **Total** | 88.1 s | 87.0 s |  | 10 | 10,051 | 10,250 | 9,586 | 5,532 | $0.2742 |
