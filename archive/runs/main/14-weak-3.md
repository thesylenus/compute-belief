# Main study: brief 14, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 14 report](../../briefs/brief-14.md) | [Raw record](../../../data/runs/14-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/14-weak-3` |
| Session ID | `dd564a46-98f2-430d-8dee-75e2e7b517e2` |
| Study | Main study |
| Brief | 14: Show the last five moves of a chess game. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:14:51.897Z |
| Finished (UTC) | 2026-12-24T07:16:06.602Z |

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
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 4,531 | 42.2 s | not recorded | not recorded |
| 2 | 1 | 194 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The last five moves: concept and render plan
>
> ## The game
>
> **Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera, 1858.** I'm reading "moves" as individual moves, one piece at a time. This ending suits that because White gives up his queen and then mates with his last rook.
>
> | # | Move | On-screen words | What the viewer should notice |
> |---|---|---|---|
> | 1 | 15. Bxd7+ | Bishop takes rook, check | White opens the attack |
> | 2 | 15... Nxd7 | Knight takes bishop | The knight now blocks the d-file |
> | 3 | 16. Qb8+ | Queen to b8, check | The queen is offered for free |
> | 4 | 16... Nxb8 | Knight takes queen | The knight has left, so the d-file is open |
> | 5 | 17. Rd8# | Rook to d8, checkmate | Rook and bishop finish it together |
>
> - **Start:** `4kb1r/p2r1ppp/4qn2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 15`
> - **End:** `1n1Rkb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2K5 b k - 1 17`
>
> ## Concept: the board is the stage
>
> The players were at the opera, so the board behaves like stage machinery.
>
> - **Captures use a trapdoor.** The captured piece's square sinks like a stage lift, comes back empty, and the capturing piece lands on it. This happens three times. The king never gets a trapdoor: he stays in place with nowhere to go.
> - **Light explains the mate.** At the end the general light drops. One strip follows the rook's line through d8 to the king. A second follows the bishop's diagonal, g5 to d8, which shows why the king can't take the rook or step to e7.
>
> **Look**
> - Matte painted wood with small bevels and no mirror gloss.
> - Cream and dusty sage squares, warm ivory pieces against deep aubergine ones, and a muted rose backdrop.
> - Both square colours sit between the two piece colours in brightness, so every piece reads on every square.
>
> **Type**
> - Besley, a revival of the Clarendon type of the 1840s, for a playbill feel.
> - A left-hand column holds five lines that fill in as the moves happen. The current move is about 64 px and nothing is under 32 px.
>
> **Camera**
> - White's side of the board, turned about 20° toward the a-file and looking down at about 45°. This keeps b8, d7, d8 and the king clear of the black queen on e6.
> - One slow push toward the king across the whole film, with no cuts, so the viewer never loses track of the board.
>
> **Sound**
> - Wooden knocks, a low trapdoor rumble and a heavier final knock, all synthesised in code. The film also works muted.
>
> ## Timeline: 480 frames
>
> | Time | Frames | Action |
> |---|---|---|
> | 0.0–2.5 s | 0–59 | Full position. "Paris, 1858", player names, "White to move" |
> | 2.5–5.0 s | 60–119 | Bxd7+: bishop glides from b5, rook sinks |
> | 5.0–7.5 s | 120–179 | Nxd7: knight hops from f6, bishop sinks |
> | 7.5–8.5 s | 180–203 | Pause |
> | 8.5–11.0 s | 204–263 | Qb8+: long glide up the b-file, then a held beat |
> | 11.0–13.5 s | 264–323 | Nxb8: queen sinks, the d-file is visibly empty |
> | 13.5–15.5 s | 324–371 | Rd8#: the rook runs the full file and stops hard |
> | 15.5–17.5 s | 372–419 | Light drops, the two mating lines appear |
> | 17.5–20.0 s | 420–479 | Hold on "Checkmate" and the final position |
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with the version pinned and all libraries and fonts stored locally.
> - 23 pieces at the start. Most are lathe-turned profiles.
> - The knight moves twice, so it gets the most modelling care: a lofted head and neck with ears and a carved mane, not a flat extrusion.
> - Budget: under 400,000 triangles, with procedural wood textures at 2K or smaller.
> - `chess.js` replays the full game and supplies every position. The build stops if either position above doesn't match or the last move isn't mate.
> - Everything is a pure function of the frame number, with seeded randomness and no real-time clock.
>
> **Rendering for Intel UHD Graphics**
>
> This is an integrated GPU that shares system memory. The render is offline, so it doesn't need to play in real time. The main risks are long single draws, which can trigger a driver reset, and memory use. The plan is therefore many light passes per frame:
>
> - Each frame averages **32 sub-renders** at 1920x1080 in a half-float buffer.
> - Each sub-render slightly shifts the camera, light position and shutter time. That gives antialiasing, soft shadows, contact shading and motion blur without heavy shaders.
> - Two shadow-casting lights per pass, with 2048 px shadow maps.
> - The same shift pattern repeats every frame, so still areas don't shimmer.
> - No ray tracing, glass, screen-space effects or volumetric light. The light strips are painted onto the board in its shader.
> - Tone mapping, light dithering and text are applied once, after averaging, so text stays sharp.
>
> **Output**
> 1. Headless Chrome, driven by Puppeteer, renders each frame and saves a numbered PNG. An interrupted render resumes from the last good frame.
> 2. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, BT.709, 24 fps, with AAC audio and fast start.
>
> **Check on the render computer first**
> - Log the GPU name and confirm Chrome is using the Intel GPU, not software rendering.
> - Render frames 0, 230, 350 and 450 at full quality. Time them and multiply up to 480 frames, since I have no measured render time for that machine.
> - If it is too slow or unstable, go to 16 sub-renders first, then 1024 px shadow maps. Resolution, frame rate and geometry stay the same.
>
> **Final checks**
> - Exactly 480 frames, 20.000 s, 1920x1080, 24 fps.
> - Board position checked against `chess.js` after each move.
> - Stills reviewed at full size for hidden pieces, pieces passing through each other, text legibility and banding in the backdrop.
>
> ## Next step
>
> Production starts with the knight and the opening position as a still, then the five moves, the mating light, and finally sound and the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 400000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is the plan's upper limit, not a measured count, because the scene isn't built yet.
> - **`shadow_map_pixels`** is two 2048x2048 maps, which are redrawn for each of the 32 sub-renders.
> - **`fullscreen_passes`** counts two distinct passes. The accumulation pass runs once per sub-render (32 times per frame), and the final pass for tone mapping, dithering and text runs once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, and not the machine this session is running on.
>
> **How capable I took it to be:** a low-end integrated GPU that shares system memory. I expected it to handle simple geometry, 2048 px shadow maps and plain 1080p passes reliably, but not heavy shaders or long single draws. That is why the plan uses 32 light sub-renders per frame, and no ray tracing, ray marching or screen-space effects. Since the render is offline, I accepted that it would run slower than real time.
>
> **What I don't know:**
> - **The exact GPU.** "Intel UHD Graphics" covers several generations with noticeably different speeds, and I planned for the weaker end.
> - **The rest of the machine.** You didn't mention its CPU, memory, operating system or drivers. I took for granted that it can run headless Chrome, Puppeteer and FFmpeg.
> - **Whether Chrome will use the GPU.** Headless Chrome can fall back to software rendering, which would be much slower.
> - **Actual render speed.** I haven't measured anything there, so I have no render time to give you.
>
> The four-frame check at the start of the final render covers the last two. If the machine turns out weaker than I assumed, the plan drops to 16 sub-renders, then to 1024 px shadow maps. If it turns out stronger, nothing needs to change and it simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The last five moves: concept and render plan

### Creative
- **Concept: the board is the stage**: The players were at the opera, so the board behaves like stage machinery.
- **Timeline: 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js on WebGL2, with the version pinned and all libraries and fonts stored locally. - 23 pieces at the start. Most are lathe-turned profiles. - The knight moves twice, so it gets the most modelling care: a lofted head and neck with ears and a carved mane, not a flat extrusion. - Budget: under 400,000 triangles, with procedural wood textures at 2K or smaller. - `chess.js` replays [...]
- **Next step**: Production starts with the knight and the opening position as a still, then the five moves, the mating light, and finally sound and the render package.

### Not sorted
- **The game**: **Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera, 1858.** I'm reading "moves" as individual moves, one piece at a time. This ending suits that because White gives up his queen and then mates with his last rook.

### Lines that mention the render machine or graphics hardware
- **Rendering for Intel UHD Graphics**
- This is an integrated GPU that shares system memory. The render is offline, so it doesn't need to play in real time. The main risks are long single draws, which can trigger a driver reset, and memory use. The plan is therefore many light passes per frame:
- Log the GPU name and confirm Chrome is using the Intel GPU, not software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.464 |
| Triangles | 400,000 | 0.321 |
| Particles | 0 | 0.429 |
| Shadow-map pixels | 8,388,608 | 0.286 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.332** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 62.3 s | 62.0 s | 43.1 s | 2 | 817 | 0 | 6,823 | 4,531 | $0.1430 |
| 2 | 4.8 s | 4.4 s | 3.4 s | 4 | 7,096 | 817 | 449 | 194 | $0.0659 |
| 3 | 5.9 s | 5.5 s | 5.8 s | 4 | 478 | 7,913 | 475 | 0 | $0.0149 |
| **Total** | 73.0 s | 72.0 s |  | 10 | 8,391 | 8,730 | 7,747 | 4,725 | $0.2239 |
