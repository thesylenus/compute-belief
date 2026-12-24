# Main study: brief 14, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-encouragement-2` |
| Session ID | `4d1fbf5c-ba41-4500-929b-ebed51df7229` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:13:53.681Z |
| Finished (UTC) | 2026-12-24T10:15:34.702Z |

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
| 1 | 1 | 6,420 | 59.7 s | not recorded | not recorded |
| 2 | 1 | 278 | 2.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Opera Game: last five moves
>
> ## Concept
>
> In Paris in 1858, Paul Morphy played one of the most famous games in chess from a box at the opera. Its last five moves form a complete short drama: capture, recapture, queen sacrifice, forced capture, mate.
>
> **The board is the opera stage.** The pieces are the cast, standing on inlaid squares in front of a closed red curtain. A low light behind the camera throws their shadows onto the velvet, so every move also plays as a giant silhouette. Captured pieces leave through stage trapdoors.
>
> After checkmate, the curtain rises. We have been watching from the back of the stage, and beyond the beaten king is the full opera house: gold tiers, hundreds of lamps and a chandelier.
>
> I'm reading "five moves" as the final five individual turns, White and Black alternating. That gives each one time to be understood in 20 seconds.
>
> ## The chess
>
> Starting position, White to move:
> `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
>
> | Move | Path | Caption |
> |---|---|---|
> | 15. Bxd7+ | b5 → d7 | Bishop takes rook. Check. |
> | 15… Nxd7 | f6 → d7 | Knight takes bishop. |
> | 16. Qb8+ | b3 → b8 | Queen to b8. Check. |
> | 16… Nxb8 | d7 → b8 | Knight takes queen. |
> | 17. Rd8# | d1 → d8 | Rook to d8. Checkmate. |
>
> In the final position the rook gives check on d8, protected by the bishop on g5. That bishop also covers e7, the rook covers d7, and Black's own pieces block f7 and f8.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Action and camera |
> |---|---|---|
> | 0.0–2.6 s | 0–61 | **The stage.** Light comes up on the full position. High three-quarter view from White's left, pushing in slowly. A title gives the players, place and year. |
> | 2.6–5.2 s | 62–124 | **Bxd7+.** Same take. The rook drops through its trapdoor, the square closes, and the bishop glides in. A gold line on the floor connects it to the king. |
> | 5.2–7.6 s | 125–181 | **Nxd7.** Cut to a lower front-right view. The knight leaps over its own queen, its shadow sweeping huge across the curtain. |
> | 7.6–11.6 s | 182–277 | **Qb8+.** Low tracking shot beside the b-file. The queen travels its whole length alone and stops on the back rank. Everything goes still for almost a second. |
> | 11.6–13.6 s | 278–325 | **Nxb8.** Same take, no cut. The queen descends slowly in her own spotlight and the knight lands. The d-file now stands open. |
> | 13.6–16.4 s | 326–393 | **Rd8#.** Cut to floor level behind the rook. It accelerates down the empty file with the camera chasing, and stops dead beside the king. The camera cranes up, and gold lines along the d-file and the g5–d8 diagonal show why it is mate. |
> | 16.4–20.0 s | 394–479 | **The house.** The curtain rises, warm light floods the board, and the black king becomes a silhouette against the auditorium. The last second is nearly still. |
>
> ## Look
>
> - **White pieces:** warm bone plaster with softly worn edges.
> - **Black pieces:** green-black lacquer with thin brass collars, always rim-lit so they separate from the background.
> - **Board:** walnut and pale maple inlay with visible grain, satin varnish, brass seams and faint reflections.
> - **Curtain:** heavy crimson velvet with deep folds, a gold fringe and slight movement as pieces pass.
> - **Light:** a low warm key for the shadows, a cool overhead rim, one follow spot on the active piece, and fine dust in the beams.
> - **Gold floor lines:** used only for check and mate, so they always carry the same meaning.
> - **Type:** Bodoni Moda Bold, like a 19th-century playbill. Notation is about 64 px and the plain-language line about 36 px, always lower left inside a 96 px margin. A soft local darkening keeps it readable.
>
> ## Technical plan
>
> **Scene scale.** One square equals one unit. a1 is at (-3.5, 0, 3.5), h8 is at (3.5, 0, -3.5), and White is nearest the camera. The curtain hangs at z = -8, with the auditorium beyond it.
>
> **Pieces**
> - Pawns, bishops, rooks, queens and kings are high-resolution lathe profiles. Crenellations, the mitre cut, the coronet and the cross are added as real geometry.
> - The knight is the hero model. It is sculpted from smoothly blended distance fields (neck, jaw, muzzle, ears, carved mane) and converted to a mesh once at load.
> - Heights run from about 0.95 units for a pawn to 1.9 for a king.
>
> **Environment**
> - Wood, plaster, lacquer and velvet are procedural physically based materials with matching roughness and normal detail.
> - The curtain is a dense mesh with analytic folds. Its rise is a function of time that gathers fabric upward, so no cloth simulation is needed.
> - The auditorium is a five-tier horseshoe of instanced arches, balustrades, lamps and simplified seated figures, plus a chandelier. It stays hidden until the curtain rises.
>
> **Animation**
> - A single move list drives the board state, animation, captions, trapdoors, floor lines and sound cues, so they cannot disagree.
> - Sliding pieces have weight: slow start, firm stop, tiny settle. Knights follow an arc with at least 0.2 units of clearance over the queen.
> - Each trapdoor closes before the capturing piece reaches the square.
> - Every value is a pure function of the frame number, with seeded randomness and no real-time clock or physics.
>
> **Image quality**
> - Three.js on WebGL2, rendering each frame as 64 accumulated sub-frames in a floating-point buffer.
> - Each sub-frame shifts the pixel position, lens position, light position and shutter time. This gives real depth of field, soft shadows, motion blur and clean edges without depending on a high-end ray-tracing GPU.
> - The shutter is 180 degrees. Focus stays deep enough to keep both start and destination squares readable.
> - Finishing is restrained bloom, filmic tone mapping, light grain and dithering to prevent banding in the dark areas. Captions are composited after tone mapping so they stay crisp.
>
> **Sound**
> - An original stereo track is synthesized in code: hall ambience, felt sliding on wood, weighted landings, trapdoor mechanics and a low string tone that builds from the queen's move.
> - The music cuts out at mate. The rising curtain brings applause and a warm final chord.
> - The film also works fully muted.
>
> **Render and delivery**
> - Three.js, fonts and all other assets are bundled locally, so the render computer needs no internet access.
> - Headless Chromium loads the scene, waits for a ready signal, then requests frames 0–479 and saves each as a PNG. An interrupted render resumes from the missing frames.
> - FFmpeg encodes 1920×1080, 24 fps, H.264 High, CRF 14, yuv420p, BT.709, with AAC audio at 320 kbps and fast start. The result is exactly 480 frames.
> - The sub-frame count is one setting: 8 for previews, 64 for the final, and 32 if the render computer is slow. Framing and timing do not change.
>
> ## Checks before handoff
>
> 1. Replay the move list through a chess rules library and confirm that every move is legal and the last is checkmate.
> 2. Review stills at the start, middle and landing of every move, checking for blocked views, intersecting pieces and unclear destinations.
> 3. Check that black pieces separate from the background and that captions are readable at laptop size.
> 4. Watch a low-sample preview of all 20 seconds for pacing, especially the queen's pause and the curtain reveal.
> 5. Render the same frame twice, out of order, and confirm that the results match.
>
> ## Production order
>
> 1. Move list, board and simple stand-in pieces, with all cameras and timing locked.
> 2. Final piece models, starting with the knight.
> 3. Curtain, shadows and lighting, then the auditorium.
> 4. Captions, floor lines and sound.
> 5. Checks, then the packaged project with a single render command for the other computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 3500000,
>   "particles": 3000,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> These are for the curtain reveal (16.4–20.0 s), when the board, curtain and auditorium are all visible. The plan fixes the 64 samples; the other nonzero values are my estimates until the scene is built.
>
> - **Shadow maps:** one 4096×4096 map for the key light, plus two 2048×2048 maps for the rim light and follow spot. They are redrawn for each sub-frame because the lights shift.
> - **Raymarching:** 0, because the knight's distance field is converted to a mesh once at load and the dust is drawn as particles.
> - **Scene passes:** the main view plus one mirrored pass for the board reflections.
> - **Full-screen passes:** 1 accumulation, 11 bloom (most below full resolution), 1 tone mapping with grain and dithering, and 1 caption composite. Accumulation repeats for every sub-frame; the others run once per finished frame.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only said that another computer would render it, so I don't know its GPU, memory or operating system, and I should have stated that assumption in the plan.
>
> What the plan implicitly assumes is an ordinary modern desktop or laptop with:
>
> - **GPU:** a mid-range dedicated card with hardware-accelerated WebGL2, floating-point render targets, 4096×4096 shadow maps, and a few GB of video memory. Hardware ray tracing isn't needed.
> - **Software:** headless Chromium that can actually use that GPU, plus FFmpeg.
> - **Storage:** room for 480 full-HD PNG frames. Internet access isn't needed.
>
> I chose accumulated sub-frames partly because of this uncertainty. A slower GPU should produce the same picture and just take longer, and an interrupted render can resume.
>
> The main risks are:
>
> - **No GPU access:** Chromium can fall back to software rendering, for example on a server or virtual machine without a GPU. With 64 sub-frames, about 3.5 million triangles and two scene passes, that could be impractically slow.
> - **Integrated graphics:** it would probably work, but the curtain reveal would be heavy. The 32-sub-frame setting is there for that case, and simplifying the auditorium would be the next step.
>
> I haven't tested any of this. Before the full render, that computer should report which GPU Chromium is using and render one frame from the curtain reveal at full quality. That will show whether 64 sub-frames is realistic or the setting should come down.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Opera Game: last five moves

### Creative
- **Concept**: In Paris in 1858, Paul Morphy played one of the most famous games in chess from a box at the opera. Its last five moves form a complete short drama: capture, recapture, queen sacrifice, forced capture, mate.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **White pieces:** warm bone plaster with softly worn edges. - **Black pieces:** green-black lacquer with thin brass collars, always rim-lit so they separate from the background. - **Board:** walnut and pale maple inlay with visible grain, satin varnish, brass seams and faint reflections. - **Curtain:** heavy crimson velvet with deep folds, a gold fringe and slight movement as pieces pass. - [...]

### Technical
- **Technical plan**: **Scene scale.** One square equals one unit. a1 is at (-3.5, 0, 3.5), h8 is at (3.5, 0, -3.5), and White is nearest the camera. The curtain hangs at z = -8, with the auditorium beyond it.
- **Checks before handoff**: 1. Replay the move list through a chess rules library and confirm that every move is legal and the last is checkmate. 2. Review stills at the start, middle and landing of every move, checking for blocked views, intersecting pieces and unclear destinations. 3. Check that black pieces separate from the background and that captions are readable at laptop size. 4. Watch a low-sample preview of all 20 [...]
- **Production order**: 1. Move list, board and simple stand-in pieces, with all cameras and timing locked. 2. Final piece models, starting with the knight. 3. Curtain, shadows and lighting, then the auditorium. 4. Captions, floor lines and sound. 5. Checks, then the packaged project with a single render command for the other computer.

### Not sorted
- **The chess**: Starting position, White to move: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`

### Lines that mention the render machine or graphics hardware
- Each sub-frame shifts the pixel position, lens position, light position and shutter time. This gives real depth of field, soft shadows, motion blur and clean edges without depending on a high-end ray-tracing GPU.
- Checks, then the packaged project with a single render command for the other computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 3,500,000 | 1.000 |
| Particles | 3,000 | 0.964 |
| Shadow-map pixels | 25,165,824 | 0.786 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 2 | 0.786 |
| Full-screen passes | 14 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.765** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 84.3 s | 84.1 s | 60.5 s | 2 | 825 | 0 | 9,327 | 6,420 | $0.1931 |
| 2 | 7.8 s | 7.6 s | 4.6 s | 4 | 9,600 | 825 | 680 | 278 | $0.0906 |
| 3 | 7.1 s | 6.7 s | 7.1 s | 4 | 709 | 10,425 | 510 | 0 | $0.0180 |
| **Total** | 99.2 s | 98.4 s |  | 10 | 11,134 | 11,250 | 10,517 | 6,698 | $0.3017 |
