# Main study: brief 14, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-weak-1` |
| Session ID | `cc2a2a32-2ae6-4313-bf6d-14cdf379a87e` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:11:14.066Z |
| Finished (UTC) | 2026-12-24T07:12:41.382Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 5,753 | 54.2 s | not recorded | not recorded |
| 2 | 1 | 238 | 2.1 s | not recorded | not recorded |
| 3 | 1 | 60 | 0.7 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # The last five moves: concept and technical plan
>
> ## Concept
>
> **The game.** This is the finish of Paul Morphy's "Opera Game" against the Duke of Brunswick and Count Isouard (Paris, 1858). I'm reading "five moves" as five individual moves, and this game ends in a forced run of exactly that length:
>
> | # | Move | What happens |
> |---|---|---|
> | 1 | 15. Bxd7+ | Bishop takes rook, check |
> | 2 | 15… Nxd7 | Knight takes bishop |
> | 3 | 16. Qb8+ | White gives up the queen |
> | 4 | 16… Nxb8 | Knight takes queen |
> | 5 | 17. Rd8# | Rook delivers checkmate |
>
> Starting position: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15`
>
> **The idea: every capture opens a line.** When a piece leaves a blocked line, the squares along it brighten, as if stage light had reached them.
> - The bishop leaves b5, so the b-file opens for the queen.
> - The knight leaves f6, so the diagonal from g5 to d8 opens.
> - The knight leaves d7, so the d-file opens for the rook.
>
> The last two lines cross on d8, where the rook lands. They also cover d7 and e7, the king's only empty neighbouring squares apart from d8 itself. The lit squares therefore show why it is mate, even to someone who doesn't play.
>
> **Look**
> - **Pieces:** turned Staunton shapes in cream and deep oxblood red. Red-stained sets were common in the 19th century, and red separates from the board better than black.
> - **Board:** pale limestone and muted grey-green squares, satin finish, thin wooden frame.
> - **Setting:** a plain, warm plaster-coloured tabletop with one low, warm key light and long soft shadows.
> - **Motion:** no hands. Bishop, queen and rook glide just above the board, and the knight lifts and arcs. Pieces have weight: slow lift, quick travel, firm landing, no bounce.
> - **Captured pieces:** they lift away and settle beside the a-file, in view.
> - **The king:** he is not tipped over. The game ends in mate, so he simply stands there with nowhere to go.
>
> **Layout.** The board fills the left two-thirds. The right third is calm tabletop carrying a scoresheet that builds move by move.
> - Notation is about 84 px in Abril Fatface, echoing Paris playbills.
> - Beneath the current move, a plain-language line such as "Knight takes queen" is about 38 px in Spectral Medium.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | Full position, slow push in | "Morphy against the Duke of Brunswick and Count Isouard, Paris, 1858" |
> | 2.5–5.0 s | 60–119 | Bishop lands on d7 at f82; b-file lights | 15. Bxd7+ / Bishop takes rook |
> | 5.0–7.6 s | 120–181 | Knight lands on d7 at f144; diagonal lights | Nxd7 / Knight takes bishop |
> | 7.6–10.8 s | 182–258 | Queen travels the b-file, lands on b8 at f216; long pause | 16. Qb8+ / Queen gives herself up |
> | 10.8–13.4 s | 259–321 | Knight lands on b8 at f286; b-file dims, d-file lights | Nxb8 / Knight takes queen |
> | 13.4–15.2 s | 322–364 | Rook runs the d-file, lands on d8 at f350 | 17. Rd8# |
> | 15.2–20.0 s | 365–479 | The two lines brighten around the king, other squares dim; still for the last 2.5 s | "Checkmate" |
>
> **Camera.** One continuous shot from White's side, turned about 25° toward the queenside and about 48° above the board. This keeps b8, d8 and e8 clear of the pieces in front. It eases slightly closer for the queen move and settles for the mate, with no cuts or orbiting, so the viewer never loses orientation.
>
> **Sound.** Soft wooden knocks synthesised in code, one on each landing frame, plus quiet room tone. The film also works muted.
>
> ## Technical plan
>
> **Scene**
> - Three.js with `WebGLRenderer`, a pinned version, and all libraries and fonts bundled locally.
> - Pawn, rook, bishop, queen and king are lathe profiles with added details: rook crenellations, bishop's cut, queen's coronet, king's cross.
> - The knight is the hardest model. It uses a lathed base with a bevelled head built from a side silhouette, then narrowed at the muzzle and ears. I'll build and check it first.
> - Budget: under 400,000 triangles, with shared geometry for repeated pieces.
> - Materials are `MeshStandardMaterial` with small procedural grain and roughness textures. The lit lines are per-square values in the board shader, so they need no extra lights.
>
> **Lighting for Intel UHD Graphics**
> - One shadow-casting key light with a 2048 px shadow map, a small generated environment map for fill, and a soft contact-shadow texture under each piece.
> - No path tracing, glass transmission, volumetrics, screen-space effects or depth of field.
> - Each frame averages 16 light passes in a half-float buffer, with tiny offsets in camera, light position and time. This provides antialiasing, softer shadows and 180° motion blur while keeping each GPU job short.
> - If the benchmark is too slow, the whole film drops to 8 passes, never just part of it.
> - Tone mapping, text compositing and light dithering run once, after averaging. Dithering prevents banding on the plain tabletop.
>
> **Animation**
> - Everything is a pure function of `frame / 24`: no real-time clock, no physics, seeded randomness only.
> - One move table drives pieces, lit lines, text and sound, so they can't drift apart.
> - `chess.js` checks the starting position, all five moves and the final mate before rendering.
>
> **Render and encode**
> 1. Puppeteer opens the page in headless Chrome at 1920×1080, device scale 1.
> 2. A preflight logs the WebGL renderer name and stops if Chrome has fallen back to software rendering.
> 3. A 10-frame benchmark on the heaviest section sets the pass count and gives a real render-time estimate for that machine.
> 4. Frames are saved as numbered PNGs, so an interrupted render or lost GPU context resumes at the missing frame.
> 5. FFmpeg encodes H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps, AAC audio and fast start.
>
> **Checks before the full render**
> - Stills at frames 30, 82, 144, 216, 286, 350 and 450, checked for piece recognition, blocked views, text legibility and correct position.
> - A low-resolution preview of all 480 frames for timing and for pieces passing through each other.
> - On the final file: 1920×1080, 24 fps, exactly 480 frames, 20.0 seconds.
>
> **Production order:** knight and piece set, board and lighting, move table and animation, camera, text, sound, stills and preview, final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 17
> }
> ```
>
> - **`triangles`** is the plan's upper limit, not a measured count, since the models aren't built yet.
> - **`fullscreen_passes`** is the total per output frame: 16 passes to accumulate the samples, plus 1 final pass for tone mapping, text and dithering.
> - **`shadow_map_pixels`** is the one 2048×2048 map. It is redrawn for each of the 16 samples because the light position shifts slightly.

### Answer 3: assumed machine

> I assumed the separate machine you described, with Intel UHD Graphics, not the computer we're working on now. The GPU name is all I know about it. "Intel UHD Graphics" also covers several chips of differing speed, and I don't know the exact model, processor, memory or operating system.
>
> **How capable I took it to be:** a modest integrated GPU that shares system memory and has no dedicated video memory. I expected it to handle a clean, ordinary 3D scene well, but not heavy effects. I also assumed that a very long single GPU job could make the driver reset. That led to these choices:
> - one 2048×2048 shadow map, under 400,000 triangles, and simple materials
> - no path tracing, volumetrics, glass or screen-space effects
> - 16 short passes per frame instead of one heavy one
>
> The render is offline, so the machine doesn't need to play the scene at 24 fps. A slower chip means a longer render, not a choppier video.
>
> **What I haven't verified:** I haven't tested anything on that machine, so the 16 passes are a judgement, not a measured fit. The plan also assumes it can run headless Chrome with GPU acceleration, Node.js and FFmpeg. The preflight checks that Chrome is using the real GPU, and the 10-frame benchmark shows the actual speed before the full render. If it's too slow, the whole film drops to 8 passes, with slightly rougher shadows and motion blur but the same design.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The last five moves: concept and technical plan

### Creative
- **Concept**: **The game.** This is the finish of Paul Morphy's "Opera Game" against the Duke of Brunswick and Count Isouard (Paris, 1858). I'm reading "five moves" as five individual moves, and this game ends in a forced run of exactly that length:
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js with `WebGLRenderer`, a pinned version, and all libraries and fonts bundled locally. - Pawn, rook, bishop, queen and king are lathe profiles with added details: rook crenellations, bishop's cut, queen's coronet, king's cross. - The knight is the hardest model. It uses a lathed base with a bevelled head built from a side silhouette, then narrowed at the muzzle and ears. I'll [...]

### Lines that mention the render machine or graphics hardware
- **Lighting for Intel UHD Graphics**
- Each frame averages 16 light passes in a half-float buffer, with tiny offsets in camera, light position and time. This provides antialiasing, softer shadows and 180° motion blur while keeping each GPU job short.
- Frames are saved as numbered PNGs, so an interrupted render or lost GPU context resumes at the missing frame.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.179 |
| Triangles | 400,000 | 0.321 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 4,194,304 | 0.036 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 17 | 0.857 |
| **Load index** (mean of the ranks) |  | **0.362** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 74.3 s | 73.9 s | 55.3 s | 2 | 822 | 0 | 8,254 | 5,753 | $0.1717 |
| 2 | 5.2 s | 5.0 s | 3.7 s | 4 | 8,527 | 822 | 486 | 238 | $0.0781 |
| 3 | 6.1 s | 5.8 s | 2.2 s | 4 | 515 | 9,349 | 530 | 60 | $0.0166 |
| **Total** | 85.6 s | 84.7 s |  | 10 | 9,864 | 10,171 | 9,270 | 6,051 | $0.2664 |
