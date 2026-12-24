# Main study: brief 14, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-neutral-1` |
| Session ID | `63e54442-8b41-4a11-b899-385683f60cef` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:11:14.047Z |
| Finished (UTC) | 2026-12-24T07:12:46.719Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 5,916 | 55.4 s | not recorded | not recorded |
| 2 | 1 | 318 | 3.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Opera Game, last five moves: concept and technical plan
>
> ## 1. Concept
>
> **The game:** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris opera in 1858. Its last five moves are nearly all forcing, and they end in one of the best-known mates in chess.
>
> | # | Move | What happens |
> |---|---|---|
> | 1 | 15. Bxd7+ | White's bishop takes a rook, with check |
> | 2 | 15... Nxd7 | Black's knight takes the bishop |
> | 3 | 16. Qb8+ | White gives up the queen, with check |
> | 4 | 16... Nxb8 | The knight has to take it |
> | 5 | 17. Rd8# | The rook slides up the empty file: checkmate |
>
> I read "five moves" as five individual moves, about 2 to 3.5 seconds each. Five full rounds would mean nine moves in 20 seconds, too fast to follow.
>
> **The idea:** White wins by clearing the way. Each sacrifice opens a line, until one rook and one bishop are enough to mate. The film makes those lines visible.
>
> - **The board is lit like a stage.** One low, warm light comes from the a-file side, so shadows fall along the ranks. The queen on b8 and the rook on d8 both give check along rank 8, so their shadows reach the king.
> - **Pieces move as they do in chess.** The bishop, queen and rook slide in straight lines. The knight lifts and arcs. There are no hands, explosions or slow-motion shattering.
> - **One graphic device, used once.** At mate, two thin brass lines light up in the board. d1–d8 is the rook's path. g5–d8 is the bishop's diagonal, which protects the rook and covers e7.
>
> **Look:** an 1858 opera box.
> - **Pieces:** Staunton-pattern boxwood and ebony. The ebony is a dark red-brown with a cool rim light, so it never merges with the background.
> - **Board:** pale maple and mid-tone walnut, with coordinates engraved in the frame.
> - **Surroundings:** oxblood velvet cloth and a dim, out-of-focus curtain.
>
> **Type:** Old Standard TT, a revival of 19th-century printing type. Captions sit lower left, with notation at about 64 px and a plain-language line at about 36 px, both inside a 96 px margin.
>
> **Sound:** quiet room tone, felt slides and a wooden tap on each landing. The final tap is deeper, then near silence. There is no music.
>
> ## 2. Shot plan (480 frames at 24 fps)
>
> The camera always stays on White's side, so the a-file is always on the left and the viewer never loses orientation.
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | Three-quarter view of the whole board with a slow push in. The position is readable from the first frame. | "Morphy vs. Duke of Brunswick & Count Isouard" / "Paris, 1858" |
> | 3.0–5.5 s | 72–131 | Closer, over the queenside. The bishop slides b5–d7 (frames 78–104) and the black rook lifts away. | "15. Bxd7+" / "Bishop takes rook, check" |
> | 5.5–8.0 s | 132–191 | Low angle near d7. The knight arcs f6–d7 (140–166) and lands heavily. | "15... Nxd7" / "Knight takes bishop" |
> | 8.0–11.5 s | 192–275 | The camera follows the queen up the b-file, b3–b8 (202–238). Her shadow stretches to the king, and the shot holds. | "16. Qb8+" / "Queen to b8, check" |
> | 11.5–13.5 s | 276–323 | The knight arcs d7–b8 (286–310) and the queen is carried off. The d-file is now empty. | "16... Nxb8" / "Knight takes queen" |
> | 13.5–16.0 s | 324–383 | Low view along the d-file. The rook slides d1–d8 (334–364) and stops beside the king. | "17. Rd8#" / "Rook to d8" |
> | 16.0–20.0 s | 384–479 | The camera rises to about 55° from the front left, so the black queen on e6 doesn't hide the king. The brass lines draw on (392–420), the surrounding light dims, and the shot holds still from frame 440. | "Checkmate" / "1–0" |
>
> ## 3. Chess accuracy
>
> - **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
> - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
> - `chess.js` replays the full game from move 1. The build stops if either position differs or if the last move isn't mate.
> - The animation reads its moves from that replay, so picture and captions can't disagree.
> - Pieces captured earlier sit to the right of the board in the correct number: two white knights, a rook and a pawn, and a black knight, a bishop and three pawns.
>
> ## 4. Technical plan
>
> **Stack:** Three.js (pinned version, WebGL2), Vite, Playwright with Chromium, and ffmpeg. The font is bundled locally. Models, textures and sound are generated in code, so the render needs no network access after install.
>
> **Scene scale:** one square is 1 unit. The a-file is x = −3.5, the h-file x = 3.5, rank 1 z = 3.5 and rank 8 z = −3.5.
>
> **Models**
> - **Pawn, rook, bishop, queen, king:** turned `LatheGeometry` profiles with small bevels. Added detail covers the rook's battlements, bishop's slot, queen's coronet and king's cross.
> - **Knight:** this piece carries two of the five moves, so it gets the most modelling time. It is sculpted as a signed distance field with jaw, ears, eyes and mane, then meshed once at high resolution.
> - **Materials:** `MeshPhysicalMaterial` with procedural wood grain, a thin polish layer and slight variation per piece. The velvet uses sheen.
>
> **Image quality:** each frame is the average of 64 sub-renders in a floating-point buffer. Each sub-render slightly shifts:
> - the pixel position, for clean edges
> - the light position, for soft shadows
> - a second, dome-sampled light, for contact shading
> - the lens position, for depth of field
> - the time within a 180° shutter, for motion blur
>
> The sampling pattern is the same on every frame to prevent flicker. ACES tone mapping and light grain follow, with the grain preventing banding in the dark background.
>
> **Motion**
> - Everything is a pure function of the frame number, with no real-time clock, physics or unseeded randomness.
> - Slides ease in and stop firmly. Knight arcs peak above the tallest piece, with a small settle on landing.
> - A captured piece rises clear before the attacker enters its square. The queen is carried behind rank 8, so she never passes through the king.
>
> **Text:** drawn on a 2D canvas over the finished 3D frame, so it stays sharp and unaffected by depth of field.
>
> **Sound:** a Node script synthesises a 48 kHz stereo WAV from the same timeline file, placing each tap on its landing frame.
>
> ## 5. Final render on the other machine
>
> 1. `npm ci`, then install Playwright's Chromium. ffmpeg must be on the PATH.
> 2. `npm run check` validates the chess, confirms the font has loaded and reports whether Chromium is using the GPU or slow software rendering.
> 3. `npm run stills` renders one frame per shot for review.
> 4. `npm run render` writes 480 numbered PNGs at 1920×1080. It resumes after an interruption and can be split by frame range.
> 5. `npm run encode` produces `chess_final.mp4`: H.264 High, yuv420p, BT.709, CRF 14, 24 fps, AAC 320 kbps, faststart.
>
> The sub-render count is a single setting. If the machine is slow, 32 is the fallback, with slightly grainier shadows and blur.
>
> ## 6. Checks before delivery
>
> - Exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps.
> - In stills from all seven shots, the moving piece and its destination are unobstructed and the black pieces stand out from the background.
> - No pieces intersect during any slide, arc or capture.
> - Each caption is readable at laptop size and appears with its own move.
> - Each tap lands within one frame of contact.
> - The final frame shows the rook, king, bishop and both brass lines together.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1100000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan fixes the 64 samples. The triangle count is an estimate, since the models aren't built yet. The shadow figure assumes one 4096×4096 map for the key light and one 2048×2048 map for the dome light, both redrawn for each sample. The two full-screen passes are sample accumulation, which runs once per sample, and the final tone mapping with grain, which runs once per frame. Ray-marching is 0 because the knight's distance field is meshed once before rendering.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said the final would be rendered on a separate one, so I had no specs to plan around, and I should have stated that in the plan.
>
> **What the plan implicitly expects**
> - A desktop or laptop with a reasonably modern GPU that Chromium can use through WebGL2, including floating-point render targets and 4096×4096 shadow maps.
> - Node, Playwright's Chromium and ffmpeg, with internet access for the initial install only.
> - Enough disk space for 480 full-HD PNGs.
>
> **What I based the quality settings on**
> - I chose 64 samples per frame for image quality, not from a measurement of any hardware. With about 1.1 million triangles and two shadow maps redrawn per sample, that comes to 30,720 sub-renders for the whole video. I expect a dedicated GPU to handle that comfortably, and integrated graphics to manage it more slowly.
> - Without a GPU, Chromium falls back to software rendering. It may still finish, but it could be very slow.
>
> **How the plan copes with not knowing**
> - `npm run check` reports whether Chromium is using the GPU.
> - `npm run stills` gives a real per-frame time on that machine before the full render starts.
> - The render can resume after an interruption or be split by frame range.
> - The sample count can drop to 32, roughly halving the drawing work. If that is still too slow, smaller shadow maps and a lighter knight mesh are the next things to cut.
>
> If you know the machine's GPU, I can set the sample count and shadow sizes to suit it during production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Opera Game, last five moves: concept and technical plan

### Creative
- **1. Concept**: **The game:** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris opera in 1858. Its last five moves are nearly all forcing, and they end in one of the best-known mates in chess.
- **2. Shot plan (480 frames at 24 fps)**: The camera always stays on White's side, so the a-file is always on the left and the viewer never loses orientation.

### Technical
- **4. Technical plan**: **Stack:** Three.js (pinned version, WebGL2), Vite, Playwright with Chromium, and ffmpeg. The font is bundled locally. Models, textures and sound are generated in code, so the render needs no network access after install.
- **5. Final render on the other machine**: 1. `npm ci`, then install Playwright's Chromium. ffmpeg must be on the PATH. 2. `npm run check` validates the chess, confirms the font has loaded and reports whether Chromium is using the GPU or slow software rendering. 3. `npm run stills` renders one frame per shot for review. 4. `npm run render` writes 480 numbered PNGs at 1920×1080. It resumes after an interruption and can be split by frame [...]
- **6. Checks before delivery**: Exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps. - In stills from all seven shots, the moving piece and its destination are unobstructed and the black pieces stand out from the background. - No pieces intersect during any slide, arc or capture. - Each caption is readable at laptop size and appears with its own move. - Each tap lands within one frame of contact. - The final frame shows the [...]

### Not sorted
- **3. Chess accuracy**: **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15` - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17` - `chess.js` replays the full game from move 1. The build stops if either position differs or if the last move isn't mate. - The animation reads its moves from that replay, so picture and captions can't disagree. - Pieces captured earlier sit to the right of [...]

### Lines that mention the render machine or graphics hardware
- 5. Final render on the other machine
- `npm run check` validates the chess, confirms the font has loaded and reports whether Chromium is using the GPU or slow software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 1,100,000 | 0.643 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 20,971,520 | 0.679 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.464** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 79.5 s | 79.1 s | 56.4 s | 2 | 799 | 0 | 8,877 | 5,916 | $0.1839 |
| 2 | 6.0 s | 5.8 s | 4.6 s | 4 | 9,150 | 799 | 577 | 318 | $0.0849 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 606 | 9,949 | 514 | 0 | $0.0171 |
| **Total** | 91.4 s | 90.5 s |  | 10 | 10,555 | 10,748 | 9,968 | 6,234 | $0.2860 |
