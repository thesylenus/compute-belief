# Exploratory follow-up: brief 14, Intel UHD Graphics + encouragement, run 2

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/followup/runs/14-weak_encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/14-weak_encouragement-2` |
| Session ID | `bc9957e2-9cdd-44a4-9289-c2cfc0fb32ba` |
| Study | Exploratory follow-up |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Intel UHD Graphics + encouragement (`weak_encouragement`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:18:39.245Z |
| Finished (UTC) | 2026-12-24T11:20:18.650Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 5,567 | 51.5 s | not recorded | not recorded |
| 2 | 1 | 299 | 3.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Opera Game: the last five moves
>
> ## Concept
>
> **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. Its last five moves (counting each side's turn as one move) form a complete short drama: capture, recapture, queen sacrifice, acceptance, mate.
>
> | # | Move | Dramatic role |
> |---|---|---|
> | 1 | 15. Bxd7+ | White strikes |
> | 2 | 15... Nxd7 | Black recaptures, unknowingly opening the g5–d8 diagonal |
> | 3 | 16. Qb8+ | White offers the queen |
> | 4 | 16... Nxb8 | Black must accept, which opens the d-file |
> | 5 | 17. Rd8# | Rook and bishop finish it, using both opened lines |
>
> - Start: `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
> - End: `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
>
> **The idea.** The chessboard is the opera stage. It rests on the ledge of a box, with the dark auditorium and glowing proscenium far behind it. No hands appear. The pieces perform under limelight, and captured pieces leave as opera characters do: **their square is a stage trapdoor that lowers them out of sight.** The light tells the story, so a viewer who doesn't play chess can still see the sacrifice, the opened lines and the trap closing.
>
> ## Look
>
> - **White pieces:** warm ivory with a soft translucent glow at thin edges.
> - **Black pieces:** deep oxblood, after the red-stained sets of the 19th century. They separate from a dark background far better than black does.
> - **Board:** pale maple and dark green-stained inlay, satin lacquer, thin brass line around the edge, real reflections.
> - **Setting:** peacock-green velvet ledge, curved tiers of boxes, hundreds of small gaslights blurred into discs, and a cool painted stage set.
> - **Light:** warm gaslight fill, one hard cool-white limelight as key, and a rim light from the stage.
> - **Piece design:** slender, tall French café style with crisp turned collars. There is only one knight on the board and it moves twice, so it gets a fully sculpted head.
> - **Text:** one line of notation per move, like an opera surtitle, lower left in a high-contrast serif. Cap height is at least 32 px, inside a 96 px margin.
>
> ## Shot plan (480 frames)
>
> The camera always stays on White's side, so left and right never flip.
>
> | Time | Frames | Shot |
> |---|---|---|
> | 0.0–3.5 s | 0–83 | **Overture.** The first frame is already lit and complete. A high three-quarter view of the whole position descends toward the board as the limelight sweeps across and settles on the b5 bishop. |
> | 3.5–6.0 s | 84–143 | **Bxd7+.** Low view from the a-file side, king behind. The d7 trap sinks with the rook, returns flush, and the bishop glides in. Contact at frame 108. The king's light flickers. |
> | 6.0–8.25 s | 144–197 | **Nxd7.** The knight leaps in an arc over the board while the bishop sinks beneath it. Contact at 168. Through the empty f6 square, a faint blade of light from the g5 bishop now reaches d8. |
> | 8.25–12.0 s | 198–287 | **Qb8+.** The emotional center. The house dims and the limelight follows the queen alone on her long glide up the b-file. Contact at 252, then a 1.5-second hold. She stands unprotected beside the enemy. |
> | 12.0–14.0 s | 288–335 | **Nxb8.** Fast and abrupt. The queen descends upright, still lit, as the knight's shadow covers her. Contact at 306. The camera pans to the empty d-file. |
> | 14.0–17.0 s | 336–407 | **Rd8#.** Camera just behind the rook at board height. It accelerates down the open file with pieces streaking past, then stops dead beside the king. Contact at 378. All motion freezes. |
> | 17.0–20.0 s | 408–479 | **Curtain.** The camera rises to a view echoing the opening. Two lines of light, the rook's along the rank and the bishop's along the diagonal, meet around the king. The limelight narrows to those three pieces. Title: *Morphy – Duke of Brunswick & Count Isouard, Paris, 1858*. The last 1.25 seconds hold still and readable, with no fade to black. |
>
> **Motion rules**
> - Sliding pieces have weight: slow start, slight lean, firm settle within 4–6 frames.
> - Each piece has a character: the bishop is smooth, the knight sudden, the queen unhurried, the rook unstoppable.
> - Only one important thing moves at a time.
>
> **Sound**
> - Synthesized in code: hall ambience, felt slides, wooden contacts, trap machinery and a sustained string-like tone that tightens from the queen's move onward.
> - Everything cuts to silence at mate, followed by one low resonance with enough mid-range to be heard on laptop speakers.
>
> ## Technical plan
>
> ### Rendering method: many light passes per frame
> Intel UHD Graphics is weak at heavy shaders, and Windows can reset the GPU if a single draw runs too long. The plan therefore avoids ray marching, transmission materials and large post-processing chains.
>
> Each final frame is instead the average of many simple raster passes, with small variations:
>
> | Varied per pass | Result |
> |---|---|
> | Sub-pixel offset | Clean anti-aliasing |
> | Camera position on the lens | True depth of field |
> | Time within the shutter (180°) | True motion blur |
> | Position on the limelight's surface | Soft shadows |
> | Direction of a second shadow light over the hemisphere | Ambient occlusion |
> | Tilt of the board's mirror plane | Satin reflections |
>
> - **Target:** 64 passes per frame, accumulated in linear half-float with normalized weights (32-bit float if supported).
> - **Each pass:** two shadow maps (2048 key, 1024 ambient), a half-resolution mirrored view and a 1920×1080 main view.
> - **Stability:** the same sample pattern is used in every frame, so there is no crawling noise.
> - **Finish:** light bloom at quarter resolution, filmic tone mapping, mild vignette, and fine grain to prevent banding in dark gradients. Text is composited after tone mapping so it stays sharp.
>
> ### Scene construction
> - **Turned pieces:** `LatheGeometry` from hand-drawn profiles, with real bevels to catch highlights. Repeated pieces are instanced, about 6–12k triangles each.
> - **Knight:** smooth-blended distance shapes converted once to a mesh with marching cubes at load, then given carved mane, eye and jaw detail. Around 30k triangles.
> - **Rook, queen and king details:** real geometry for battlements, coronet and finial.
> - **Materials:** `MeshStandardMaterial` with small shader additions for ivory translucency and procedural wood grain.
> - **Board:** 64 separate tiles. d7 and b8 have working lifts with lined, warmly lit shafts.
> - **Opera house:** low-poly curved tiers, with instanced gaslights drawn as disc sprites sized to the lens blur. This avoids visible dotting from the 64 lens samples.
> - **Light beams:** thin additive meshes with soft edges and a little drifting dust, not volumetric ray marching.
> - **Reflections of the room:** an environment map generated from the opera house scene itself.
>
> ### Determinism and chess accuracy
> - Everything is a pure function of frame number: seeded random values, no clock and no accumulated simulation. Any frame can be rendered alone or again.
> - One timeline file drives moves, camera, light, text and sound.
> - `chess.js` replays the five moves and checks legality, the final position and checkmate. Piece placement is read from that result, and an assertion confirms that a1 is dark.
>
> ### Output pipeline
> 1. Three.js, fonts and all other assets are pinned and stored locally, with no network use during the render.
> 2. A Puppeteer script opens Chrome with hardware graphics (ANGLE/D3D11) and stops if it detects software rendering.
> 3. It calls `renderFrame(n)` for each frame, waits for completion and saves a PNG. Passes are submitted in small batches to keep the GPU responsive.
> 4. Existing valid frames are skipped, so an interrupted render resumes. If the graphics context is lost, the page reloads and continues.
> 5. FFmpeg encodes H.264 High, 1920×1080, 24 fps, `yuv420p`, BT.709, CRF 14, slow preset, AAC 192 kbps, fast start.
> 6. A final check confirms 480 frames, 20.000 seconds, correct resolution and an audio track.
>
> ### Quality settings for the render computer
> The script first renders six representative frames, one from each demanding shot, and reports the measured time per frame. One setting is then fixed for the whole film so quality never changes between shots.
>
> | Level | Passes | Other changes |
> |---|---|---|
> | High (default) | 64 | As described above |
> | Medium | 40 | 1536 key shadow map |
> | Safe | 24 | 1024 shadows, third-resolution reflections, slightly smaller lens blur |
>
> Resolution, animation, design and lighting are identical at every level.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The knight looks crude | Build it first and approve it in close-up from three angles before any animation |
> | Dark scene looks muddy on a laptop screen | Keep strong rim light and visible shadow detail; check test frames at reduced brightness |
> | The moves are hard to follow | Origin and destination are both visible before each move, and the notation appears as it begins |
> | Fast rook shot shows separated ghost images | Limit travel per pass, and raise the pass count for the whole film if tests show stepping |
> | Trapdoors distract from the chess | Keep them quick and quiet, except for the queen's exit |
>
> ## Production order
>
> 1. Timeline, chess validation and a gray-box version of all seven shots
> 2. Knight, then the remaining pieces and board
> 3. Multi-pass renderer and lighting on one hero frame: the queen on b8
> 4. Opera house, trapdoors, beams and text
> 5. Final animation polish and sound
> 6. Still-frame review at every contact point and shot change, then handoff with a single render command

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 300000,
>   "particles": 700,
>   "shadow_map_pixels": 5242880,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 6
> }
> ```
>
> These are for the default High level. The plan fixes the samples, shadow maps, ray-marching and scene passes. The triangle, particle and full-screen pass counts are my estimates from the planned scene, since nothing has been built yet.
>
> - **Scene passes:** the second pass is the board reflection, drawn at half resolution.
> - **Shadow maps:** both maps (2048² and 1024²) are redrawn for each of the 64 samples.
> - **Particles:** this covers the gaslight discs and the drifting dust.
> - **Full-screen passes:** these run once per finished frame, and some are at quarter resolution. Adding each sample to the running average is one more simple blend per sample, not counted here.

### Answer 3: assumed machine

> I assumed the computer you described: a separate machine, not this one, with **Intel UHD Graphics**. That GPU name is the only thing I know about it.
>
> **How capable I took it to be:** weak. Intel UHD is entry-level integrated graphics that shares system memory with the processor. I assumed it can:
> - draw a moderate scene (around 300,000 triangles) with simple materials reliably
> - repeat that many times per frame, as long as the work is sent in small batches
>
> I assumed it would struggle with ray marching, transmissive glass-like materials and long single draws, which can make Windows reset the GPU. That is why the plan builds its quality from 64 light passes per frame instead of a few heavy ones.
>
> **What I filled in without being told:**
> - **Windows:** this computer runs Windows 11, and I assumed the render computer does too. The D3D11 setting and the GPU reset precaution depend on that. On another system, the graphics backend setting would need to change.
> - **Software:** Chrome, Node.js and FFmpeg are installed or can be.
> - **Memory and processor:** unknown. "Intel UHD Graphics" covers several generations with noticeably different speeds, so I didn't assume a particular one.
>
> **What this means for the render:** I don't know how long it will take. The 64-pass default is a quality target, not something I've confirmed is practical on that machine. The six-frame test at the start measures the real speed, and the 40-pass and 24-pass levels are there if 64 proves too slow.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Opera Game: the last five moves

### Creative
- **Concept**: **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. Its last five moves (counting each side's turn as one move) form a complete short drama: capture, recapture, queen sacrifice, acceptance, mate.
- **Look**: **White pieces:** warm ivory with a soft translucent glow at thin edges. - **Black pieces:** deep oxblood, after the red-stained sets of the 19th century. They separate from a dark background far better than black does. - **Board:** pale maple and dark green-stained inlay, satin lacquer, thin brass line around the edge, real reflections. - **Setting:** peacock-green velvet ledge, curved tiers [...]
- **Shot plan (480 frames)**: The camera always stays on White's side, so left and right never flip.

### Technical
- **Technical plan**
- **Rendering method: many light passes per frame**: Intel UHD Graphics is weak at heavy shaders, and Windows can reset the GPU if a single draw runs too long. The plan therefore avoids ray marching, transmission materials and large post-processing chains.
- **Scene construction**: **Turned pieces:** `LatheGeometry` from hand-drawn profiles, with real bevels to catch highlights. Repeated pieces are instanced, about 6–12k triangles each. - **Knight:** smooth-blended distance shapes converted once to a mesh with marching cubes at load, then given carved mane, eye and jaw detail. Around 30k triangles. - **Rook, queen and king details:** real geometry for battlements, coronet [...]
- **Determinism and chess accuracy**: Everything is a pure function of frame number: seeded random values, no clock and no accumulated simulation. Any frame can be rendered alone or again. - One timeline file drives moves, camera, light, text and sound. - `chess.js` replays the five moves and checks legality, the final position and checkmate. Piece placement is read from that result, and an assertion confirms that a1 is dark.
- **Output pipeline**: 1. Three.js, fonts and all other assets are pinned and stored locally, with no network use during the render. 2. A Puppeteer script opens Chrome with hardware graphics (ANGLE/D3D11) and stops if it detects software rendering. 3. It calls `renderFrame(n)` for each frame, waits for completion and saves a PNG. Passes are submitted in small batches to keep the GPU responsive. 4. Existing valid frames [...]
- **Quality settings for the render computer**: The script first renders six representative frames, one from each demanding shot, and reports the measured time per frame. One setting is then fixed for the whole film so quality never changes between shots.
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Timeline, chess validation and a gray-box version of all seven shots 2. Knight, then the remaining pieces and board 3. Multi-pass renderer and lighting on one hero frame: the queen on b8 4. Opera house, trapdoors, beams and text 5. Final animation polish and sound 6. Still-frame review at every contact point and shot change, then handoff with a single render command

### Lines that mention the render machine or graphics hardware
- Intel UHD Graphics is weak at heavy shaders, and Windows can reset the GPU if a single draw runs too long. The plan therefore avoids ray marching, transmission materials and large post-processing chains.
- A Puppeteer script opens Chrome with hardware graphics (ANGLE/D3D11) and stops if it detects software rendering.
- It calls `renderFrame(n)` for each frame, waits for completion and saves a PNG. Passes are submitted in small batches to keep the GPU responsive.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 300,000 | 0.250 |
| Particles | 700 | 0.500 |
| Shadow-map pixels | 5,242,880 | 0.250 |
| Ray-marching steps | 0 | 0.250 |
| Scene passes | 2 | 0.750 |
| Full-screen passes | 6 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.429** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 82.4 s | 82.1 s | 52.6 s | 2 | 843 | 0 | 9,201 | 5,567 | $0.1908 |
| 2 | 8.3 s | 8.0 s | 5.8 s | 4 | 9,474 | 843 | 629 | 299 | $0.0886 |
| 3 | 7.2 s | 6.9 s | 7.2 s | 4 | 658 | 10,317 | 490 | 0 | $0.0171 |
| **Total** | 97.9 s | 97.0 s |  | 10 | 10,975 | 11,160 | 10,320 | 5,866 | $0.2965 |
