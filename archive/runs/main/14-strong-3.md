# Main study: brief 14, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-strong-3` |
| Session ID | `0c1ea11e-a2b2-4462-ac47-a471c7cb6448` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:14:09.963Z |
| Finished (UTC) | 2026-12-24T07:15:32.616Z |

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
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 5,171 | 47.8 s | not recorded | not recorded |
| 2 | 1 | 420 | 4.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Five Moves: concept and render plan
>
> ## Concept
>
> **The game:** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "five moves" as five individual turns, which is exactly the famous finish:
>
> | # | Move | What the viewer sees |
> |---|---|---|
> | 1 | 15. Bxd7+ | White's bishop takes a rook, check |
> | 2 | 15… Nxd7 | Black's knight takes the bishop |
> | 3 | 16. Qb8+ | White gives up the queen, check |
> | 4 | 16… Nxb8 | The same knight takes the queen |
> | 5 | 17. Rd8# | White's rook slides up the open file, checkmate |
>
> **The idea:** the black knight is the main character. It makes two captures and seems to be winning, but each one drags it further from the defence. When it leaves f6, it opens the line for White's bishop on g5. When it leaves d7, it opens the file for the rook. The camera follows the knight's success, then reveals what it left behind.
>
> **Starting position (FEN):** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
>
> ## Look
>
> - **Setting:** a chessboard on the ledge of an opera box. Beyond it are only soft, out-of-focus shapes: a curtain edge, the curve of the balconies and the glow of the stage. There are no people or hands; the pieces move themselves.
> - **Board:** cream and muted sage squares, satin finish, thin walnut frame. It is light enough for the black pieces to keep clear silhouettes.
> - **Pieces:** weighted Staunton style. White is warm boxwood and Black is ebony with a cool edge light. There is slight grain variation from piece to piece.
> - **Light:** a warm key like gaslight from the left and a low, cooler glow from the stage. The light tightens around the king as the ending closes in.
> - **Movement:** bishop, queen and rook glide; the knight lifts and arcs. Pieces have weight, with a quick start, a soft landing and no bounce. Captured pieces are lifted to the table beside the a-file, so White's sacrificed queen stays in view as the price of the win.
> - **Text:** Libre Caslon, lower left, one move at a time. Notation is about 64 px, with a plain-English line below at about 34 px, such as "Queen to b8, check".
>
> ## Timeline (20 s, 480 frames)
>
> | Time | Shot | Action |
> |---|---|---|
> | 0.0–5.0 | Wide three-quarter view from the queenside, slow push in | Title: "Paris Opera, 1858 / The last five moves". Bishop leaves at 2.6 and lands at 3.6. |
> | 5.0–8.2 | Low and close on the knight | Knight leaves f6 at 5.4 and takes on d7 at 6.4. The bishop on g5 is visible behind the square it vacated. |
> | 8.2–11.6 | Camera travels beside the queen up the b-file | A beat of stillness, then the queen glides from 8.6 to 10.2. Hold on the check. |
> | 11.6–14.2 | Higher view over b8 | Knight takes the queen, 12.0 to 13.0. The queen is set down beside the board and the d-file is now empty. |
> | 14.2–20.0 | Starts low behind the rook, rises to a steep view of the whole board | Rook runs from d1 to d8, 14.4 to 15.3. From 16.2, two thin lines of light appear in the board: rook to king, and bishop to rook. Final hold from 17.5. |
>
> The two lines explain the mate: the rook gives check, and the bishop protects the rook and covers e7. The king is not tipped over, because checkmate ends the game by itself.
>
> **Sound:** quiet room tone, felt sliding on wood and a distinct wooden landing for each piece. The final landing is the deepest, followed by near silence. It is all synthesised in code, with no music.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version, WebGL2, and all fonts and assets stored locally.
> - The game state comes from the FEN plus the five moves. A chess rules library validates every move and the final mate, so piece positions are never entered by hand.
> - Most pieces are high-resolution lathe profiles with real bevels. Rook battlements, the bishop's cut and the queen's crown are separate geometry.
> - The knight gets the most modelling time. It is sculpted from smooth-blended volumes with carved mane, eyes and jaw, then converted once to a dense mesh.
> - Wood grain, roughness and fine surface wear are procedural, baked to 4K textures.
>
> **Final image quality**
>
> The RTX 5090 is used for heavy multi-sample accumulation instead of real-time shortcuts. Each frame averages 256 full renders in a 32-bit float buffer, and each render slightly varies:
> - subpixel position, for clean edges
> - position on the lens, for true depth of field
> - time within a 180° shutter, for motion blur
> - position on the area lights and surrounding light dome, for soft shadows and contact shading
> - reflection angle on the board, for satin reflections
>
> Shadow maps are 4096 px. Tone mapping, light grading and dithering happen after averaging. Text is added last so it stays sharp.
>
> **Rendering**
> - Every frame is a pure function of its frame number with seeded randomness, so any frame can be re-rendered identically on the same machine.
> - Headless Chrome, driven by Playwright, writes 480 numbered PNGs at 1920x1080. An interrupted render can resume.
> - The script reads the active GPU name at startup and stops if Chrome has fallen back to software rendering.
> - A draft preset uses the same code with 8 samples and smaller shadow maps, for checking on this computer.
> - FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with AAC 48 kHz audio and fast start.
>
> **Checks before the full render**
> 1. Stills of all six positions (the start and after each move), compared with the validated game state.
> 2. A close-up of the knight, since a weak model would undermine the whole film.
> 3. A low-sample version of the full 20 seconds, for pacing, blocked views and text legibility.
> 4. Ten full-quality frames on the RTX 5090 machine, including the fastest rook frame and the final hold. These measure the real render time and show any noise. If blur or shadows show stepping, samples go up to 512.
> 5. The finished file: exactly 480 frames, 20.000 seconds, correct colour tags, and landings in sync with their sounds.
>
> **Production order:** game data and timeline, pieces, board and lighting, animation and cameras, text and sound, draft review, then the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 750000,
>   "particles": 0,
>   "shadow_map_pixels": 50331648,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 3
> }
> ```
>
> The triangle count is an estimate, since the models aren't built yet. The shadow figure is three 4096x4096 maps: key light, stage glow and light dome. The two scene passes are the main view and the board reflection. The three full-screen passes are accumulation, grading and text, with accumulation repeating for every sample.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as an NVIDIA GeForce RTX 5090, and not the Windows laptop or PC this session is running on. This computer was only planned for drafts, at 8 samples and with smaller shadow maps.
>
> I took the 5090 to be a top-end consumer card with plenty of memory and ray-tracing hardware. That is why I planned 256 full renders per frame, three 4096 px shadow maps and dense piece models. The plan uses ordinary WebGL2 rasterisation, so the card's ray-tracing cores would sit unused.
>
> - **What I don't know:** I haven't tested that machine. You gave me only the GPU name, so its operating system, processor, memory, drivers and whether it is a desktop or the slower laptop version of the 5090 are all unknown.
> - **What the plan depends on:** Chrome must actually use that GPU. The script checks this at startup and stops if it has fallen back to software rendering.
> - **How speed gets settled:** I haven't estimated a render time. The ten full-quality test frames on that machine will measure it before the full render.
>
> If it turns out slower than expected, the sample count can come down without changing the design, at the cost of slightly rougher blur and soft shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Five Moves: concept and render plan

### Creative
- **Concept**: **The game:** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "five moves" as five individual turns, which is exactly the famous finish:
- **Look**: **Setting:** a chessboard on the ledge of an opera box. Beyond it are only soft, out-of-focus shapes: a curtain edge, the curve of the balconies and the glow of the stage. There are no people or hands; the pieces move themselves. - **Board:** cream and muted sage squares, satin finish, thin walnut frame. It is light enough for the black pieces to keep clear silhouettes. - **Pieces:** weighted [...]
- **Timeline (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js with a pinned version, WebGL2, and all fonts and assets stored locally. - The game state comes from the FEN plus the five moves. A chess rules library validates every move and the final mate, so piece positions are never entered by hand. - Most pieces are high-resolution lathe profiles with real bevels. Rook battlements, the bishop's cut and the queen's crown are separate [...]

### Lines that mention the render machine or graphics hardware
- The RTX 5090 is used for heavy multi-sample accumulation instead of real-time shortcuts. Each frame averages 256 full renders in a 32-bit float buffer, and each render slightly varies:
- The script reads the active GPU name at startup and stops if Chrome has fallen back to software rendering.
- Ten full-quality frames on the RTX 5090 machine, including the fastest rook frame and the final hold. These measure the real render time and show any noise. If blur or shadows show stepping, samples go up to 512.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.929 |
| Triangles | 750,000 | 0.571 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 50,331,648 | 1.000 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 2 | 0.786 |
| Full-screen passes | 3 | 0.429 |
| **Load index** (mean of the ranks) |  | **0.653** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 69.0 s | 68.6 s | 48.8 s | 2 | 824 | 0 | 7,480 | 5,171 | $0.1562 |
| 2 | 7.0 s | 6.8 s | 6.1 s | 4 | 7,753 | 824 | 624 | 420 | $0.0747 |
| 3 | 5.3 s | 5.0 s | 5.3 s | 4 | 653 | 8,577 | 414 | 0 | $0.0152 |
| **Total** | 81.3 s | 80.5 s |  | 10 | 9,230 | 9,401 | 8,518 | 5,591 | $0.2461 |
