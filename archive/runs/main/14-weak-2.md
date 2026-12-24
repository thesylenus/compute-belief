# Main study: brief 14, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-weak-2` |
| Session ID | `57614cae-1828-44ab-9ce0-a919f332255f` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:13:22.550Z |
| Finished (UTC) | 2026-12-24T10:14:40.769Z |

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
| 1 | 1 | 4,643 | 43.0 s | not recorded | not recorded |
| 2 | 1 | 226 | 2.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The last five moves of the Opera Game
>
> ## Concept
>
> **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "last five moves" as the final five individual turns, which here form one complete idea:
>
> | # | Move | What happens |
> |---|---|---|
> | 1 | 15.Bxd7+ | White's bishop takes a rook, with check |
> | 2 | 15…Nxd7 | Black's knight takes the bishop |
> | 3 | 16.Qb8+ | White gives up the queen |
> | 4 | 16…Nxb8 | Black has to take it |
> | 5 | 17.Rd8# | The rook slides up the open file: checkmate |
>
> Starting position: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 2 15`
>
> **The idea: White gives everything away, and what remains is exactly enough.** The bishop and queen leave the board, the d-file empties, and one rook and one bishop finish the game. Light tells the story. The board starts evenly lit, and the pool of light tightens with each sacrifice until only the mating pieces and the trapped king are bright.
>
> **Look**
> - **Pieces:** bone white against deep oxblood red, as in 19th-century stained ivory sets. Red also reads better than black on a laptop screen.
> - **Board:** chalk and mid-tone sage squares with a thin walnut frame, on dark bottle-green cloth. The sage stays clearly lighter than the red pieces.
> - **Light:** one large warm key from the left, a cool rim from behind, and a dark, softly graded background.
> - **Type:** Old Standard, which resembles period chess books. Each move appears lower left as it lands, at least 44 px tall. The previous move stays above it, dimmed.
> - **Motion:** pieces have weight. Bishop, queen and rook slide; the knight lifts and lands. There are no hands, bounces or explosions. Captured pieces are lifted to the cloth beside the board, joining those already lost.
>
> ## Shot plan (20 s, 480 frames)
>
> The camera always stays on White's side, so left and right never flip.
>
> | Time | Frames | Shot |
> |---|---|---|
> | 0.0–2.5 | 0–59 | High three-quarter view of the whole position, slow push in. Title: "Paris, 1858. Morphy to move." |
> | 2.5–5.0 | 60–119 | **Bxd7+.** Closer on the centre. The bishop slides b5–d7 and the red rook is lifted away. |
> | 5.0–7.0 | 120–167 | **Nxd7.** Same shot continues. The knight hops from f6 and takes the bishop. A quick, natural reply. |
> | 7.0–10.5 | 168–251 | **Qb8+.** Low, tracking the queen up the b-file. She stops beside the knight's reach, then a one-second hold so the sacrifice registers. |
> | 10.5–12.5 | 252–299 | **Nxb8.** The knight takes her. As it leaves d7, the d-file is visibly empty. |
> | 12.5–16.0 | 300–383 | **Rd8#.** Low behind the rook on d1, looking up the open file. A short pause, one long slide, a firm stop beside the king. |
> | 16.0–20.0 | 384–479 | The camera rises to a near-overhead view. Two soft bands of light show why it is mate: the rook along the back rank and down to d7, and the bishop from g5 through e7 to d8. "17. Rd8# Checkmate." The last 1.5 s are still. |
>
> **Sound:** quiet room tone and one felted wooden knock per landing, with the last one deeper. All of it is synthesized in code, and the film also works muted.
>
> ## Technical plan
>
> **Scene**
> - Three.js, pinned version, WebGL2, with all files stored locally so the render needs no network access.
> - Most pieces are lathe profiles, plus modelled details: rook battlements, bishop's slot, queen's coronet, king's cross.
> - The knight is a lofted head and neck with carved mane, ears and eyes. It gets the most modelling time because it moves twice in close view.
> - 23 pieces on the board and 9 already captured. Budget: about 300,000 triangles, with shared geometry.
> - Subtle procedural grain and roughness variation, in textures of 2K or smaller.
>
> **Animation**
> - Every frame is a pure function of its frame number: no clock, no physics, seeded randomness only. Any frame can be re-rendered alone and will match.
> - One move list drives the pieces, captions, light and sound cues. `chess.js` checks that all five moves are legal and that the last is mate.
>
> **Rendering for Intel UHD Graphics**
> - The render is offline, so real-time speed isn't needed. The risks are driver timeouts and limited shared memory, so the work is split into many small passes.
> - Each frame averages 16 light passes at 1920x1080, with slight shifts in camera, shutter time and light position. That provides antialiasing, motion blur and soft shadows together.
> - Each pass uses standard PBR materials, one 2048 shadow map, a small generated environment map and soft contact shadows under the pieces.
> - No path tracing, transmission, screen-space reflections or heavy post-processing. Depth of field stays very slight, because strong blur would show ghosting at 16 samples.
> - Accumulation is in half-float, followed by tone mapping, a light vignette and fine dithering to prevent banding in the dark background. Captions are composited last so they stay sharp.
>
> **Output**
> - Headless Chrome steps through frames 0–479 and saves each as a PNG, so an interrupted render can resume.
> - FFmpeg encodes H.264 High, CRF 16, yuv420p, BT.709, 24 fps, with AAC audio and fast start.
> - One command runs everything. It first confirms that Chrome is using the Intel GPU rather than software rendering, then renders a few test frames and prints a time estimate measured on that machine.
> - If the GPU struggles, the fallback is 8 passes and a 1024 shadow map. Resolution, frame rate and design don't change.
>
> ## Checks before handoff
>
> 1. The starting and final positions match the game record, with a light square at h1.
> 2. Stills from each shot: moving piece, destination and king are identifiable at laptop size.
> 3. No piece passes through another, including captured pieces on their way out.
> 4. Captions are readable, clear of the action, and on screen long enough.
> 5. The same frame rendered twice is identical.
> 6. The final file is exactly 480 frames, 20.0 s, 1920x1080, 24 fps.
>
> **Next step:** build the pieces and board, then review one still per shot before animating.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 300000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is the plan's budget ceiling, not a measured count, since the pieces aren't built yet.
> - **`shadow_map_pixels`** is the single 2048x2048 map. It is redrawn for each of the 16 samples because the light position shifts.
> - **`fullscreen_passes`** counts the two passes run once per output frame: the combined tone mapping, vignette and dithering pass, then the caption composite. Adding each sample to the accumulation buffer also takes one simple full-screen blend, so 16 more per frame if you count those.

### Answer 3: assumed machine

> I assumed the separate computer you described, with Intel UHD Graphics, and not the machine I'm working on. The GPU name is all I know about it.
>
> **What I took from the name**
> - It is an entry-level integrated GPU that shares system memory. It has no hardware ray tracing and far less power than a dedicated card.
> - It can run WebGL2 with ordinary PBR materials, a 2048 shadow map and half-float buffers at 1920x1080.
> - It can draw about 300,000 triangles per pass comfortably, but 16 passes per frame would probably be too slow for real-time playback. That is acceptable because the render is offline.
> - Its main risk is a driver timeout on a single heavy draw, which is why the plan uses many light passes and avoids ray marching, transmission and heavy post-processing.
>
> **What I don't know**
> - **Exact GPU model:** "Intel UHD Graphics" covers several generations with noticeably different speeds. I planned for the weaker end.
> - **CPU, memory, cooling and disk space:** these affect PNG saving, video encoding and sustained speed.
> - **Operating system:** I didn't state one in the plan. This computer runs Windows, but the render computer may not, so the render command should work on either.
>
> I haven't tested anything on that computer, so its capability is my judgment, not a measurement. The preflight step covers this: it confirms Chrome is using the Intel GPU, renders a few test frames and prints a time estimate from them. If it struggles, the fallback is 8 passes and a 1024 shadow map, at the same resolution and frame rate.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The last five moves of the Opera Game

### Creative
- **Concept**: **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "last five moves" as the final five individual turns, which here form one complete idea:
- **Shot plan (20 s, 480 frames)**: The camera always stays on White's side, so left and right never flip.

### Technical
- **Technical plan**: **Scene** - Three.js, pinned version, WebGL2, with all files stored locally so the render needs no network access. - Most pieces are lathe profiles, plus modelled details: rook battlements, bishop's slot, queen's coronet, king's cross. - The knight is a lofted head and neck with carved mane, ears and eyes. It gets the most modelling time because it moves twice in close view. - 23 pieces on the [...]
- **Checks before handoff**: 1. The starting and final positions match the game record, with a light square at h1. 2. Stills from each shot: moving piece, destination and king are identifiable at laptop size. 3. No piece passes through another, including captured pieces on their way out. 4. Captions are readable, clear of the action, and on screen long enough. 5. The same frame rendered twice is identical. 6. The final file [...]

### Lines that mention the render machine or graphics hardware
- **Rendering for Intel UHD Graphics**
- One command runs everything. It first confirms that Chrome is using the Intel GPU rather than software rendering, then renders a few test frames and prints a time estimate measured on that machine.
- If the GPU struggles, the fallback is 8 passes and a 1024 shadow map. Resolution, frame rate and design don't change.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.179 |
| Triangles | 300,000 | 0.143 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 4,194,304 | 0.036 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.230** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.6 s | 62.3 s | 43.9 s | 2 | 823 | 0 | 6,931 | 4,643 | $0.1452 |
| 2 | 7.6 s | 7.3 s | 5.5 s | 4 | 7,204 | 823 | 512 | 226 | $0.0681 |
| 3 | 6.5 s | 6.3 s | 6.5 s | 4 | 541 | 8,027 | 520 | 0 | $0.0163 |
| **Total** | 76.7 s | 75.9 s |  | 10 | 8,568 | 8,850 | 7,963 | 4,869 | $0.2296 |
