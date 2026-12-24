# Main study: brief 14, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-neutral-3` |
| Session ID | `6520df26-c7ad-4d9f-8f5a-010efefafd80` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:15:33.365Z |
| Finished (UTC) | 2026-12-24T07:16:51.021Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 4,815 | 43.2 s | not recorded | not recorded |
| 2 | 1 | 316 | 3.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Opera Game: Concept and Technical Plan
>
> ## Concept
>
> **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played at the Paris opera in 1858. It suits 20 seconds because Morphy gives up his queen on the third of the last five moves, then mates with nearly the last pieces he has.
>
> I'm reading "five moves" as five individual turns, which gives each one 2.5 to 3.5 seconds on screen.
>
> | # | Move | What happens |
> |---|---|---|
> | 1 | 15. Bxd7+ | Bishop takes rook, check |
> | 2 | 15... Nxd7 | Knight takes bishop |
> | 3 | 16. Qb8+ | Queen offers herself, check |
> | 4 | 16... Nxb8 | Knight takes queen |
> | 5 | 17. Rd8# | Rook runs up the open file, mate |
>
> **The idea:** the board is an opera stage.
> - **Captures:** each captured piece leaves by a stage trap. Its square sinks with the piece on it, rises empty, and the capturing piece lands.
> - **Light:** a follow spot picks out whichever piece is acting.
> - **Ending:** the trap opens for the rook, the bishop and the queen, but never for the king. He stays standing in the light with nowhere to go.
>
> ## Look
>
> - **Setting:** a seamless rose-red floor and backdrop, like theatre velvet, clearly lit rather than black.
> - **Board:** pale plaster and muted sage squares on a deep plinth.
> - **Pieces:** ivory against very dark oxblood, in satin-finished wood. Classic Staunton shapes keep every piece recognisable.
> - **Light:** a hard-edged follow spot, a broad warm key and enough fill to read the whole position at all times.
> - **Type:** Bodoni Moda, in the spirit of a 19th-century playbill. The notation sits lower left at about 84 px, with a plain-language line below at about 38 px in a sturdier weight.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Picture | Text |
> |---|---|---|---|
> | 0–2.5 s | 0–59 | Full position from White's queenside corner. The camera eases in and the spot finds the bishop. | "Paris, 1858. Five moves left." |
> | 2.5–5.5 s | 60–131 | The bishop lifts off b5, the d7 trap takes the rook, and the bishop lands. The spot flicks to the king. | 15. Bxd7+ / Bishop takes rook. Check. |
> | 5.5–8 s | 132–191 | The knight jumps from f6, the trap takes the bishop, and the knight lands on d7. Brisk, almost automatic. | 15... Nxd7 / Knight takes bishop. |
> | 8–11.5 s | 192–275 | The queen glides slowly from b3 to b8 and stops. A full second of stillness follows. | 16. Qb8+ / Queen to b8. Check. |
> | 11.5–14 s | 276–335 | The knight takes her and she sinks, the slowest trap of the three. The d-file is now visibly empty. | 16... Nxb8 / Knight takes queen. |
> | 14–17 s | 336–407 | The only cut: a low camera behind d1. The rook runs seven squares and stops beside the king. | 17. Rd8# / Rook to d8. Mate. |
> | 17–20 s | 408–479 | The camera rises. Light traces the bishop's diagonal from g5 to d8, then marks d7 and e7 as covered. The spot closes on the king and holds for the last second. | "Checkmate" |
>
> The camera stays on White's side throughout, so the board never flips. The queenside is almost empty, which leaves a clear view of d7, b8 and e8.
>
> ## Technical plan
>
> **Chess data**
> - Start position: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
> - Expected end position: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
> - One move list drives the animation, captions and sound. A `chess.js` test checks that every move is legal, the final position matches and it is checkmate.
>
> **Scene**
> - **Coordinates:** one unit per square, with `x = file − 3.5` and `z = 3.5 − rank`, both indexed from 0.
> - **Board:** 64 separate tall blocks, so the traps are real shafts and the plinth hides the sunken pieces.
> - **Turned pieces:** `LatheGeometry` profiles, with added battlements, crown points, king's cross and bishop's cut.
> - **Knight:** a bevelled horse-head silhouette, sculpted by tapering its vertices. It makes two of the five moves, so it gets the most modelling time and its own close-up check.
> - **Materials:** `MeshPhysicalMaterial` with seeded procedural grain and a locally generated environment map. There are no downloaded models or textures.
>
> **Animation**
> - Every value is a pure function of `t = frame / 24`, with no real-time clock, physics or unseeded randomness.
> - Sliding pieces stay low, and knights arc over the others. Landings are firm, with no bounce.
>
> **Image quality**
> - Each frame averages 16 sub-samples with jittered camera, light position and shutter time. This one method provides antialiasing, soft shadows and motion blur.
> - Tone mapping happens after averaging. Text is composited last so it stays sharp.
>
> **Sound**
> - A Node script synthesises a quiet track: wooden taps, the low rumble of the trap and a short room tone after mate. There is no music, and the video also works muted.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** pinned package versions, a lockfile and the bundled font. Dependencies and the browser are installed once, and rendering then needs no network.
> - **Capture:** Playwright's pinned Chromium calls `renderFrame(n)` for each frame and saves a numbered 1920x1080 PNG at device scale 1.
> - **Resumable:** existing valid frames are skipped, so an interrupted render continues where it stopped.
> - **Different hardware:** the script logs the graphics renderer in use and warns if it falls back to software. Sample count is a setting, but must stay constant across all frames.
> - **Encode:** pinned FFmpeg build, H.264 High, CRF 16, `yuv420p`, BT.709 tags, constant 24 fps, AAC audio and fast start.
>
> ```
> npm ci
> npx playwright install chromium
> npm test
> npm run preview     # one still per beat
> npm run benchmark   # 10 frames, estimates render time on that machine
> npm run render      # produces out/opera-game.mp4
> ```
>
> **Planned files:** `src/game.js`, `src/pieces.js`, `src/stage.js`, `src/timeline.js`, `src/captions.js`, `src/main.js`, `scripts/audio.mjs`, `scripts/render.mjs`, `test/game.test.js`, `assets/fonts/`
>
> ## Checks before the full render
>
> 1. Stills from every beat: the acting piece, its destination and the king are all easy to identify.
> 2. Each trap at mid-drop: no pieces intersect, and no gaps show under the board.
> 3. The knight in close-up and the low rook shot: clean silhouettes and an unobstructed file.
> 4. Captions at laptop size: readable and never covering the action.
> 5. Final file: 1920x1080, 24 fps, exactly 480 frames and 20.0 seconds.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 260000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 18
> }
> ```
>
> The plan didn't fix every number. The triangle count is an estimate for the opening position (23 pieces plus the board). Shadow maps assume one 2048x2048 map each for the key light and follow spot, redrawn for every sample. Full-screen passes are per output frame: 16 accumulation, 1 tone mapping and 1 text composite.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I know is that the final render happens on a different computer from this one. You didn't give its specs, and I didn't ask or check.
>
> The plan does carry some implicit assumptions about it:
>
> - **Software:** it can run Node, Playwright's Chromium and FFmpeg, and has network access once for installation.
> - **Graphics:** I loosely had an ordinary computer with a working GPU in mind, integrated or better. The scene is modest for that: about 260,000 triangles, two 2048x2048 shadow maps and one scene pass per sample. The 16 samples per frame are the main multiplier, at 7,680 scene draws for the whole video.
> - **No real-time requirement:** frames are rendered one by one, so a slower machine should give essentially the same video, just later. Small pixel differences between GPUs are possible.
> - **No GPU:** it should still work through software rendering, but could be much slower. That's why the script warns about it.
>
> I haven't estimated a render time because I have no basis for one. The 10-frame benchmark is there to measure it on the actual machine.
>
> If you know the GPU, I can tune for it. A strong one would leave room for more samples and larger shadow maps, while on a weak one I'd reduce the samples first.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Opera Game: Concept and Technical Plan

### Creative
- **Concept**: **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played at the Paris opera in 1858. It suits 20 seconds because Morphy gives up his queen on the third of the last five moves, then mates with nearly the last pieces he has.
- **Look**: **Setting:** a seamless rose-red floor and backdrop, like theatre velvet, clearly lit rather than black. - **Board:** pale plaster and muted sage squares on a deep plinth. - **Pieces:** ivory against very dark oxblood, in satin-finished wood. Classic Staunton shapes keep every piece recognisable. - **Light:** a hard-edged follow spot, a broad warm key and enough fill to read the whole position [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Chess data** - Start position: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15` - Expected end position: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17` - One move list drives the animation, captions and sound. A `chess.js` test checks that every move is legal, the final position matches and it is checkmate.
- **Rendering on the other computer**: **Self-contained project:** pinned package versions, a lockfile and the bundled font. Dependencies and the browser are installed once, and rendering then needs no network. - **Capture:** Playwright's pinned Chromium calls `renderFrame(n)` for each frame and saves a numbered 1920x1080 PNG at device scale 1. - **Resumable:** existing valid frames are skipped, so an interrupted render continues [...]
- **Checks before the full render**: 1. Stills from every beat: the acting piece, its destination and the king are all easy to identify. 2. Each trap at mid-drop: no pieces intersect, and no gaps show under the board. 3. The knight in close-up and the low rook shot: clean silhouettes and an unobstructed file. 4. Captions at laptop size: readable and never covering the action. 5. Final file: 1920x1080, 24 fps, exactly 480 frames and [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Different hardware:** the script logs the graphics renderer in use and warns if it falls back to software. Sample count is a setting, but must stay constant across all frames.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.179 |
| Triangles | 260,000 | 0.036 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 8,388,608 | 0.286 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 18 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.367** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 64.2 s | 63.9 s | 44.2 s | 2 | 798 | 0 | 7,402 | 4,815 | $0.1544 |
| 2 | 6.4 s | 6.0 s | 5.1 s | 4 | 7,675 | 798 | 531 | 316 | $0.0722 |
| 3 | 5.7 s | 5.2 s | 5.6 s | 4 | 560 | 8,473 | 410 | 0 | $0.0144 |
| **Total** | 76.3 s | 75.1 s |  | 10 | 9,033 | 9,271 | 8,343 | 5,131 | $0.2410 |
