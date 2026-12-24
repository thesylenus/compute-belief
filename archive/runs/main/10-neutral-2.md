# Main study: brief 10, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 10 report](../../briefs/brief-10.md) | [Raw record](../../../data/runs/10-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/10-neutral-2` |
| Session ID | `5f901247-c254-4882-b9ea-b6bf374e7f1f` |
| Study | Main study |
| Brief | 10: Turn the feeling of jazz into moving abstract shapes. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:57:12.161Z |
| Finished (UTC) | 2026-12-24T09:58:11.628Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Turn the feeling of jazz into moving abstract shapes.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 2,645 | 25.7 s | not recorded | not recorded |
| 2 | 1 | 347 | 3.0 s | not recorded | not recorded |
| 3 | 1 | 67 | 0.5 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Twelve Bars: concept and render plan
>
> ## The idea
>
> Jazz feels like a steady pulse that everyone trusts, with one voice leaning against it: arriving late, answering back, going quiet, then landing together. The film shows that relationship and uses no instruments, notes, or text.
>
> **At 144 BPM, 20 seconds is exactly 48 beats, or one complete 12-bar blues.** Each beat lasts exactly 10 frames at 24 fps, so the film is one full chorus with a real beginning, tension, and resolution.
>
> ## The players
>
> | Role | Shape | Behaviour |
> |---|---|---|
> | **Bass** | Large, heavy ochre half-disc | Walks by rocking from corner to corner, one step per beat. It has real weight and lands slightly early. |
> | **Ride cymbal** | Thin bone-coloured arcs | Flick open in the swing pattern "ding, ding-a-ding", then thin away. |
> | **Piano** | Clusters of 3–5 dusty pink slabs | Land off the beat, tilt on impact, hold, then slide out. They mostly fill gaps left by the lead. |
> | **Lead** | One wide, twisting bone ribbon | Draws long phrases about 50 ms behind the beat. It overshoots, bends, and sometimes stops mid-thought. |
>
> **Harmony is the colour of the room.** When the chord area changes, a new ground colour sweeps in behind the shapes along a curved edge.
>
> - **Home:** burnt sienna `#B5452C`
> - **Away:** bottle green `#1F4D43`
> - **Tension:** plum `#4A2438`
> - **Shapes:** ochre `#D99A2B`, dusty pink `#E3A6A0`, bone `#EFE3CE`
>
> The shapes look like thick, matte, painted cut-outs in shallow space, with one warm side light and soft shadows. There is no neon, glow, or particles.
>
> ## Timeline
>
> It is one continuous take.
>
> | Bars | Time | Room | What happens |
> |---|---|---|---|
> | 1–2 | 0.00–3.33 | Sienna | The bass walks alone through a mostly empty frame. The ride enters in bar 2. |
> | 3–4 | 3.33–6.67 | Sienna | The piano makes two short off-beat remarks. The ribbon slips in just before bar 5. |
> | 5–6 | 6.67–10.00 | Green | The lead's first long phrase crosses the whole frame. The others give it space. |
> | 7–8 | 10.00–13.33 | Sienna | Call and response: the ribbon makes a gesture and the piano slabs answer with its contour, slightly altered. |
> | 9–10 | 13.33–16.67 | Plum | The densest passage. The camera moves closer, the ribbon doubles its speed, and shapes nearly collide. |
> | 11 | 16.67–18.33 | Sienna | **The break.** Everyone freezes and only the ribbon moves, falling loosely through the stillness. |
> | 12 | 18.33–20.00 | Sienna | All four land together on beat one in a balanced composition. It rings and settles, with one last late ride flick. The final 12 frames are still. |
>
> The break is the most important moment. The density of bars 9–10 exists to make that silence felt.
>
> ## Motion rules
>
> - **Swing:** off-beats fall two-thirds of the way through the beat, not halfway.
> - **Different timing per player:** the bass is about 10 ms early, the ride is exact, and the lead is about 50 ms late.
> - **Weight:** the bass accelerates into each landing and settles briefly. The ribbon never stops abruptly except by choice.
> - **Hierarchy:** only one player leads at a time, and the others reduce their movement.
> - **Variation:** no bar repeats exactly. Phrases are hand-written, not random.
> - **Camera:** a long lens (about 28° field of view) with a slow drift, one push-in during bars 9–10, and no beat-driven shaking.
>
> ## Sound
>
> The video will have an original soundtrack synthesized in code, with no samples or licensing issues. It is a sparse F blues for plucked bass, ride and brushes, soft piano chords, and vibraphone as the lead. I chose the vibraphone because it synthesizes far more convincingly than a saxophone.
>
> Picture and sound read the same score, so they stay in sync. The film must also work when muted.
>
> ## Technical plan
>
> **Structure**
>
> ```
> score.js       tempo, chords, and every note for all players
> motion.js      pure functions: time → position, rotation, shape
> scene.js       Three.js geometry, materials, light, camera
> index.html     preview, plus renderFrame(n) for export
> audio.mjs      score → 48 kHz stereo WAV
> render.mjs     headless Chromium → frames → ffmpeg
> package.json   exact pinned versions
> ```
>
> **Repeatable on another computer**
> - Every frame is calculated only from `t = frame / 24`. There is no live clock, accumulated physics, or unseeded randomness, so any frame can be rendered alone or resumed after a failure.
> - Three.js is installed locally and pinned. Rendering needs no CDN, web fonts, or external assets.
> - The render computer needs Node.js, Chromium, and ffmpeg. The render script checks for them before starting.
>
> **Geometry**
> - Bass and piano use bevelled `ExtrudeGeometry`.
> - The ribbon has a fixed vertex count and is rebuilt each frame from the recent path of a closed-form curve.
> - Ride arcs are thin meshes, because WebGL line widths are unreliable across machines.
> - Room colour changes use a simple shader mask on the background plane, which still receives shadows.
>
> **Image quality**
> - Render at 1920×1080, device pixel ratio 1, with antialiasing and one 2048 px soft shadow map.
> - Use sRGB output without filmic tone mapping, so the palette stays accurate.
> - Average 8 sub-frames over a 180° shutter for natural motion blur. This can be lowered with one setting if the render computer has no GPU.
> - Add very light seeded grain to prevent banding in the flat colours.
>
> **Export**
> - Exactly 480 frames, saved as lossless PNGs, then encoded once.
> - H.264 High profile, CRF 16, `yuv420p`, BT.709 tags, 24 fps constant, `+faststart`.
> - AAC audio at 320 kbps, trimmed to exactly 20.000 seconds.
>
> ## Checks before the final render
>
> 1. Review one still per bar for composition, contrast, and a clear lead shape.
> 2. Watch a low-resolution preview muted, checking that the swing and break can be felt without sound.
> 3. Step through landings at bars 5, 9, 11, and 12 to confirm sync within one frame, apart from the intentional early and late timing.
> 4. Render the same frame twice, alone and in sequence, and confirm that the results match.
> 5. Confirm that the final file is 1920×1080, 24 fps, 480 frames, and 20 seconds long.
>
> **Production order:** score, blocked-out motion, ribbon and bass refinement, colour and light, soundtrack, checks, then handoff of the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 20000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`samples_per_pixel`** is the 8 motion-blur sub-frames. The plan's antialiasing is hardware multisampling, not supersampling, so I left it out. If you count it at a typical 4x, the total is 32.
> - **`triangles`** is an estimate for the densest passage, bars 9–10, since the geometry has not been built yet.
> - **`fullscreen_passes`** is one pass to accumulate sub-frames, which repeats for each sub-frame, and one final pass for averaging and grain.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only told me that another computer would do the render, so I don't know its GPU, CPU, memory, or operating system.
>
> My working assumption was **an ordinary computer with a modest GPU**, integrated graphics included, running Node.js, headless Chromium, and ffmpeg. I stated the software requirement in the plan, but I should have stated the hardware assumption too.
>
> - **Scene weight:** it is light by design, with about 20,000 triangles, one 2048 px shadow map, no particles, and no ray marching. That should be well within reach of integrated graphics.
> - **Main cost:** motion blur multiplies the work, because 480 frames × 8 sub-frames is 3,840 scene draws, each with a shadow update. Saving 480 lossless PNGs also adds time.
> - **No GPU:** Chromium can fall back to software rendering, which would be much slower. That is why the sub-frame count is a single setting that can be lowered, at the cost of less smooth motion blur.
>
> I haven't tested any of this, so I can't promise a render time. A short test on the actual machine, using frames from the dense passage in bars 9–10, would show whether 8 sub-frames is practical. If the machine turns out to be powerful, there is room to raise the sub-frame count for smoother blur without changing the concept.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Twelve Bars: concept and render plan

### Creative
- **The idea**: Jazz feels like a steady pulse that everyone trusts, with one voice leaning against it: arriving late, answering back, going quiet, then landing together. The film shows that relationship and uses no instruments, notes, or text.
- **The players**: *(table or code, see the complete answer)*
- **Timeline**: It is one continuous take.
- **Motion rules**: **Swing:** off-beats fall two-thirds of the way through the beat, not halfway. - **Different timing per player:** the bass is about 10 ms early, the ride is exact, and the lead is about 50 ms late. - **Weight:** the bass accelerates into each landing and settles briefly. The ribbon never stops abruptly except by choice. - **Hierarchy:** only one player leads at a time, and the others reduce [...]
- **Sound**: The video will have an original soundtrack synthesized in code, with no samples or licensing issues. It is a sparse F blues for plucked bass, ride and brushes, soft piano chords, and vibraphone as the lead. I chose the vibraphone because it synthesizes far more convincingly than a saxophone.

### Technical
- **Technical plan**: **Structure**
- **Checks before the final render**: 1. Review one still per bar for composition, contrast, and a clear lead shape. 2. Watch a low-resolution preview muted, checking that the swing and break can be felt without sound. 3. Step through landings at bars 5, 9, 11, and 12 to confirm sync within one frame, apart from the intentional early and late timing. 4. Render the same frame twice, alone and in sequence, and confirm that the results [...]

### Lines that mention the render machine or graphics hardware
- Average 8 sub-frames over a 180° shutter for natural motion blur. This can be lowered with one setting if the render computer has no GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.000 |
| Triangles | 20,000 | 0.071 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 4,194,304 | 0.250 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.357 |
| **Load index** (mean of the ranks) |  | **0.306** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.1 s | 45.8 s | 26.5 s | 2 | 812 | 0 | 5,066 | 2,645 | $0.1078 |
| 2 | 6.3 s | 6.1 s | 4.3 s | 4 | 5,339 | 812 | 622 | 347 | $0.0553 |
| 3 | 5.8 s | 5.5 s | 2.2 s | 4 | 651 | 6,151 | 504 | 67 | $0.0165 |
| **Total** | 58.1 s | 57.4 s |  | 10 | 6,802 | 6,963 | 6,192 | 3,059 | $0.1797 |
