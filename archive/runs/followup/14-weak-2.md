# Exploratory follow-up: brief 14, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/followup/runs/14-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/14-weak-2` |
| Session ID | `1a2f079c-e84e-46ee-be38-b65b2df350f2` |
| Study | Exploratory follow-up |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:19:42.442Z |
| Finished (UTC) | 2026-12-24T11:21:36.613Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 7,752 | 74.5 s | not recorded | not recorded |
| 2 | 1 | 286 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Five Moves"
>
> **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "the last five moves" as the last five individual moves on the board. They make a complete story: White gives away a bishop, then the queen, and mates with one of the few pieces left.
>
> | # | Move | What happens |
> |---|---|---|
> | 1 | 15. Bxd7+ | Bishop takes rook, check |
> | 2 | 15… Nxd7 | Knight takes back and leaves f6, opening the g5–d8 diagonal |
> | 3 | 16. Qb8+ | White offers the queen |
> | 4 | 16… Nxb8 | Black has to take it, which opens the d-file |
> | 5 | 17. Rd8# | Rook runs the full length of the board, mate |
>
> - **Start position:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15`
> - **Final position:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
>
> **The idea:** we sit on the losing side. The camera is behind Black's king, so every White move comes toward us. The action on the seventh and eighth ranks is also closest to the lens, with little in front of it.
>
> **The motif is shadow.** One low light shines along the ranks from the a-file side. When the queen lands on b8, her shadow points along the rank at the king. When the rook lands on d8, its shadow falls on him. After mate the light sinks and that shadow climbs his body.
>
> ## Look
>
> - **Pieces:** Staunton pattern, in pale boxwood `#F3E6C8` and deep red-stained wood `#6E1A1F`. Red-stained sets were common at the time, and the two sides separate instantly.
> - **Board:** warm stone `#CFC6B0` and blue-grey `#6E8296` squares, satin finish, with small coordinates on the rim facing the camera.
> - **Setting:** a plain dusty-blue cloth `#A9B7C0`, bright and uncluttered, with no opera-house props.
> - **Type:** Old Standard TT in dark oxblood `#3A1216`, like a printed programme. Moves are about 60 px and nothing is under 34 px.
> - **Layout:** the board sits right of centre. The score builds in a fixed column on the left, one move at a time.
>
> ## Timeline (20 s, 480 frames, one continuous shot)
>
> | Time | Picture | Text |
> |---|---|---|
> | 0.0–2.6 s | Full position, camera drifting slowly | "Paris Opera, 1858" / "Morphy – Duke of Brunswick & Count Isouard" |
> | 2.6–4.6 s | The d7 rook is lifted out of frame as the bishop glides in | Title fades; 15. Bxd7+ |
> | 5.0–6.6 s | Bishop is lifted away; knight arcs f6–d7 | Nxd7 |
> | 6.6–7.6 s | Stillness | – |
> | 7.6–10.4 s | Queen slides slowly up the b-file; her shadow reaches the king; hold | 16. Qb8+ |
> | 10.8–12.4 s | Queen is lifted away; knight arcs d7–b8 | Nxb8 |
> | 12.4–13.4 s | Pause on the open d-file | – |
> | 13.4–15.4 s | Rook runs d1–d8, accelerates, then stops firmly | 17. Rd8# |
> | 15.4–18.0 s | The king's three possible squares, d8, d7 and e7, tint red in turn | "Checkmate" |
> | 18.0–20.0 s | Light sinks, the shadow climbs the king, hold to the last frame | Score stays up |
>
> The king does not topple: the game ends on the rook move.
>
> **Motion:** bishop, queen and rook slide with a slight lift and a soft settle. Knights arc clear of their neighbours. Only one move happens at a time.
>
> **Sound:** quiet room tone, felt slides and a wooden tap on each landing, with the heaviest tap for the rook. There is no music. All of it is synthesised in code from the same timing table as the picture.
>
> # Technical plan
>
> ## Scene
>
> - **Three.js `WebGLRenderer` (WebGL 2)**, with the version pinned and all libraries and fonts bundled locally. I'm avoiding WebGPU and path tracing because the render machine has integrated graphics.
> - **Units:** one square is 1 unit, with the board centred at the origin, files along x and rank 8 at z = −3.5.
> - **Camera (starting values, to be tuned on stills):** 30° vertical field of view, moving from about (−3.2, 8.2, −10.6) to (−2.6, 4.2, −9.6). `setViewOffset` shifts the board right without distorting it.
> - **Pieces:**
>   - Pawn, bishop, queen, king and rook are lathe profiles, with modelled crown points, battlements and mitre cut.
>   - The knight is a lofted head with shaped ears, jaw and mane. It makes two of the five moves, so it gets the most modelling time.
>   - Matching pieces share geometry.
> - **Materials:** `MeshStandardMaterial` with generated wood grain and a small procedural environment map. No transmission or clearcoat.
> - **Game logic:** `chess.js` replays the full game, checks both positions above and confirms mate. The animation reads its moves from that data, so an illegal position stops the build.
>
> ## Image quality on Intel UHD
>
> Each final frame averages **16 light passes** in a half-float buffer. Each pass slightly shifts:
>
> - the camera, by less than a pixel, for clean edges
> - the key light, for soft shadows
> - the fill light, across a dome, for contact shading
> - the time, within a 180° shutter, for motion blur
>
> This replaces separate antialiasing, ambient-occlusion and blur effects. It also keeps each GPU submission small, which lowers the risk of a Windows driver timeout.
>
> - **Shadow maps:** 2048 px for the key light and 1024 px for the fill, fitted tightly to the board.
> - **Stability:** the same sample pattern is used on every frame, so still areas don't shimmer.
> - **Key light:** about 28° elevation, sinking to about 12° at the end.
> - **Finish:** tone mapping, light dithering against banding, then text drawn at native resolution on top.
>
> ## Final render
>
> 1. A Node script opens the scene in headless Chrome with hardware WebGL (ANGLE/D3D11) and logs the GPU name. It stops if Chrome has fallen back to software rendering.
> 2. The page exposes `renderFrame(n)`. Everything is computed from the frame number, with seeded randomness and no real-time clock.
> 3. Frames 0–479 are saved as 1920×1080 PNGs. Finished frames are skipped on restart, and a lost graphics context triggers a reload and resume.
> 4. A 10-frame benchmark runs first and prints the projected render time for that machine. If it is too slow, a single setting drops from 16 passes to 8.
> 5. FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with 48 kHz AAC audio and fast start.
>
> **Delivered to the render computer:** the project folder, a locked dependency list and one command that outputs `five-moves.mp4`.
>
> ## Checks before handoff
>
> - **Stills** at 1.5, 4.6, 6.6, 9.5, 12.4, 15.4, 17.5 and 19.9 s, checked for hidden pieces, readable text and red pieces that stand out from the dark squares.
> - **Shadows:** the queen's must visibly reach the king's square, and the rook's must visibly fall on the king.
> - **Motion:** no piece passes through another, and each tap lands on its contact frame.
> - **File:** exactly 480 frames, 20.000 s, 1920×1080, 24 fps.
>
> **Main risks:** the knight's shape, and Black's queen on e6 crowding the king in the low final angle. I'll settle both on stills before animating, adjusting the camera and not the position.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 5242880,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Triangles:** this is an estimate, since the models aren't built yet. It assumes the opening position, which has the most pieces on the board (23), at roughly 12,000 triangles each, plus the more detailed knight, the board and the cloth.
> - **Shadow maps:** one 2048×2048 map and one 1024×1024 map. Both are redrawn for each of the 16 samples.
> - **Full-screen passes:** the three are accumulation, tone mapping with dithering, and the text overlay. Accumulation runs once per sample, and the other two run once per output frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**, and not the machine I'm working on. The GPU name is all I know about it. "Intel UHD Graphics" covers several generations of chips, and I haven't measured this one.
>
> **What I took it to be:** a low-power integrated GPU that shares system memory with the processor. I expected it to handle ordinary rasterised WebGL 2 scenes at 1080p, but not heavy work such as path tracing, ray marching or very large shadow maps.
>
> **How that shaped the plan:**
> - Each frame is built from 16 light passes, because long GPU submissions can trigger a Windows driver timeout.
> - Shadow maps stay at 2048 and 1024 px, and materials are standard, with no transmission or clearcoat.
> - Frames are rendered offline one by one, so it doesn't need to reach 24 fps in real time. A slower chip mostly means a longer render, not a worse picture.
>
> **What I assumed without confirmation:**
> - It runs Windows, since the plan uses Chrome with ANGLE/D3D11. I inferred that from this machine, and you didn't say it. On Linux or macOS the graphics backend setting would need to change.
> - It can run Node, Chrome and FFmpeg, and has disk space for 480 PNG frames.
> - Chrome can reach the GPU there. The script checks this and stops if it finds software rendering.
>
> I can't give a trustworthy render time from the GPU name alone. The 10-frame benchmark will project it on the actual machine, and if it's too slow, one setting cuts the passes from 16 to 8. The cost would be slightly rougher soft shadows and motion blur.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Five Moves"**: **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "the last five moves" as the last five individual moves on the board. They make a complete story: White gives away a bishop, then the queen, and mates with one of the few pieces left.
- **Look**: **Pieces:** Staunton pattern, in pale boxwood `#F3E6C8` and deep red-stained wood `#6E1A1F`. Red-stained sets were common at the time, and the two sides separate instantly. - **Board:** warm stone `#CFC6B0` and blue-grey `#6E8296` squares, satin finish, with small coordinates on the rim facing the camera. - **Setting:** a plain dusty-blue cloth `#A9B7C0`, bright and uncluttered, with no [...]
- **Timeline (20 s, 480 frames, one continuous shot)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Three.js `WebGLRenderer` (WebGL 2)**, with the version pinned and all libraries and fonts bundled locally. I'm avoiding WebGPU and path tracing because the render machine has integrated graphics. - **Units:** one square is 1 unit, with the board centred at the origin, files along x and rank 8 at z = −3.5. - **Camera (starting values, to be tuned on stills):** 30° vertical field of view, [...]
- **Image quality on Intel UHD**: Each final frame averages **16 light passes** in a half-float buffer. Each pass slightly shifts:
- **Final render**: 1. A Node script opens the scene in headless Chrome with hardware WebGL (ANGLE/D3D11) and logs the GPU name. It stops if Chrome has fallen back to software rendering. 2. The page exposes `renderFrame(n)`. Everything is computed from the frame number, with seeded randomness and no real-time clock. 3. Frames 0–479 are saved as 1920×1080 PNGs. Finished frames are skipped on restart, and a lost [...]
- **Checks before handoff**: **Stills** at 1.5, 4.6, 6.6, 9.5, 12.4, 15.4, 17.5 and 19.9 s, checked for hidden pieces, readable text and red pieces that stand out from the dark squares. - **Shadows:** the queen's must visibly reach the king's square, and the rook's must visibly fall on the king. - **Motion:** no piece passes through another, and each tap lands on its contact frame. - **File:** exactly 480 frames, 20.000 s, [...]

### Lines that mention the render machine or graphics hardware
- **Three.js `WebGLRenderer` (WebGL 2)**, with the version pinned and all libraries and fonts bundled locally. I'm avoiding WebGPU and path tracing because the render machine has integrated graphics.
- Image quality on Intel UHD
- This replaces separate antialiasing, ambient-occlusion and blur effects. It also keeps each GPU submission small, which lowers the risk of a Windows driver timeout.
- A Node script opens the scene in headless Chrome with hardware WebGL (ANGLE/D3D11) and logs the GPU name. It stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 300,000 | 0.250 |
| Particles | 0 | 0.000 |
| Shadow-map pixels | 5,242,880 | 0.250 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 1 | 0.000 |
| Full-screen passes | 3 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.107** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 98.0 s | 97.7 s | 75.3 s | 2 | 823 | 0 | 10,552 | 7,752 | $0.2176 |
| 2 | 6.7 s | 6.4 s | 4.9 s | 4 | 10,825 | 823 | 577 | 286 | $0.0983 |
| 3 | 8.0 s | 7.7 s | 8.0 s | 4 | 606 | 11,648 | 556 | 0 | $0.0183 |
| **Total** | 112.7 s | 111.9 s |  | 10 | 12,254 | 12,471 | 11,685 | 8,038 | $0.3343 |
