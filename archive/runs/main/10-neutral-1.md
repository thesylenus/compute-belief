# Main study: brief 10, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 10 report](../../briefs/brief-10.md) | [Raw record](../../../data/runs/10-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/10-neutral-1` |
| Session ID | `56594953-e581-421f-b650-94dd15c3079f` |
| Study | Main study |
| Brief | 10: Turn the feeling of jazz into moving abstract shapes. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:17:50.004Z |
| Finished (UTC) | 2026-12-24T09:18:48.324Z |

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
| 1 | 1 | 1,884 | 18.4 s | not recorded | not recorded |
| 2 | 1 | 212 | 2.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # One Chorus: concept and technical plan
>
> ## Concept
>
> **The film is one chorus of a 12-bar blues, played by shapes.**
>
> At 144 BPM, a beat lasts exactly 10 frames at 24 fps. Twelve bars of 4/4 therefore last exactly 480 frames, or 20 seconds, so the musical form and the film are the same length.
>
> The feeling of jazz here is the tension between something steady and something free. One shape keeps time, one refuses to, and the others listen and answer. There are no instruments, notes, equalizer bars or neon.
>
> ### The players
>
> | Player | Shape | Behaviour |
> |---|---|---|
> | **Bass** | A thick, rounded band running low across the frame | Walks: a new bend lands on every beat. It never stops until the end. |
> | **Ride cymbal** | Thin brass arcs | Flick open in a swing pattern, with the off-beat late, on frame 7 of 10 instead of frame 5. |
> | **Piano** | Clusters of 3–4 chunky slabs | Drop in on off-beats, slightly misaligned, then leave. The silence between them matters. |
> | **Soloist** | One wide, folding blade that swells and thins like breath | Arrives 1–3 frames behind the beat, overshoots, hangs, then tumbles through fast phrases. |
>
> ### Look
>
> The shapes are matte, solid and slightly thick, like painted wood lying just above a coloured surface. A low, warm side light gives them long, soft shadows, so height reads as loudness: a louder note lifts higher and throws a longer shadow.
>
> The ground colour follows the harmony:
> - **Home chord:** bottle green
> - **Fourth chord:** aubergine
> - **Fifth chord:** burnt mustard
>
> The bass is bone, the ride is brass, the piano is near-black and rust, and the soloist is vermilion. **Powder blue appears only on blue notes**, washing briefly through the soloist as it bends.
>
> ### Timeline
>
> | Bars | Time | What happens |
> |---|---|---|
> | 1–2 | 0:00–0:03.3 | Green. The bass is alone and walking from the first frame. There is plenty of empty space. |
> | 3–4 | 0:03.3–0:06.7 | The ride starts to swing. The soloist slides in late with a short, lazy phrase and its first flash of blue. |
> | 5–6 | 0:06.7–0:10 | The ground turns aubergine. The piano enters off the beat and the soloist stretches into a long held curve. |
> | 7–8 | 0:10–0:13.3 | Back to green. Call and response: the soloist throws a gesture and the piano answers with its own version of it. |
> | 9–10 | 0:13.3–0:16.7 | Mustard, then aubergine. This is the peak: the soloist runs in triplets, folding across the full frame, with everyone playing. |
> | 11–12 | 0:16.7–0:20 | Green. Stop-time: sudden gaps, with only the bass stepping. At 0:18.3 all four land together in one interlocked composition, which rings and settles to stillness. |
>
> ### Camera
>
> The camera looks down at a slight angle and drifts sideways with the bass. It leans in during the call and response, pulls back for the peak, and stops on the final chord. There are no cuts.
>
> ### Sound
>
> I'll include an original soundtrack synthesized in code, with walking bass, brushes and ride, electric piano and a soft muted-horn lead. It uses no samples or licensed music. The picture must also swing with the sound off.
>
> The horn is the hardest sound to synthesize well. If it sounds artificial, the lead changes to vibraphone, using the same notes and timing.
>
> ## Technical plan
>
> ### One score drives everything
>
> A single `score.json` holds every note: player, start beat, length, pitch, loudness, lateness and a blue-note flag. Both the animation and the audio read it, so sync is built in.
>
> - **Pitch** sets vertical position.
> - **Loudness** sets lift and size.
> - **Length** sets how long a shape holds.
>
> ### Animation
>
> - Every frame is a pure function of its frame number. There is no real-time clock, and any randomness is seeded.
> - Overshoot and settling use closed-form damped springs triggered by note times, so any frame can be rendered alone or out of order.
> - Attacks take 2–3 frames and releases take 8–20, giving a struck-then-ringing feel.
>
> ### Scene
>
> - **Three.js** on WebGL2, with a pinned version bundled locally and no network requests.
> - **Bass and soloist:** custom swept meshes with variable width, rebuilt per frame from spline control points.
> - **Piano slabs and ride arcs:** bevelled extrusions, reused from a small pool.
> - **Camera:** perspective with a narrow field of view (about 25°), for a graphic look with real depth.
> - **Lighting:** one shadow-casting key light with a 4096 px shadow map, plus a soft fill light.
> - **Materials:** high roughness with subtle procedural surface variation.
>
> ### Image quality
>
> - Each final frame averages **16 sub-frames** in a floating-point buffer. Each sub-frame slightly shifts time, camera and light position, which gives motion blur (180° shutter), antialiasing and soft shadows in one pass.
> - Fine dithering prevents banding on the large colour fields.
> - The thinnest arc stays at least 6 px wide, so it holds up full screen on a laptop.
>
> ### Render on the separate machine
>
> 1. Install the pinned dependencies from the lockfile: Node, Playwright with its matching Chromium, and FFmpeg.
> 2. Synthesize the soundtrack from the score to a 48 kHz stereo WAV.
> 3. Open the scene in headless Chromium at 1920×1080 with device scale factor 1.
> 4. Step through frames 0–479, saving each as a numbered PNG. An interrupted render resumes from the missing frames.
> 5. Encode and combine picture and sound.
>
> It should run on a GPU, but software WebGL works as a slower fallback. All frames must come from the same machine and graphics mode to avoid small shading differences.
>
> **Output:** `one-chorus.mp4`, 1920×1080, constant 24 fps, 480 frames, H.264 High, CRF 14, yuv420p, BT.709 tagged, AAC 320 kbps, fast start enabled.
>
> ### Project layout
>
> ```text
> score.json          notes, chords, timing
> src/timing.js       beats to frames, swing, springs
> src/players/        bass, ride, piano, soloist
> src/stage.js        ground, light, camera, colour
> src/accumulate.js   sub-frame averaging
> audio/synth.js      soundtrack to WAV
> render.js           frame capture and encode
> ```
>
> ### Checks before final delivery
>
> - **Stills:** one from each two-bar section, checked for composition, contrast and clear separation between players.
> - **Motion:** a low-resolution preview watched once muted and once with sound, to confirm the swing reads both ways.
> - **Sync:** visual hits compared with audio onsets at bars 1, 5, 9 and 12, within one frame except where the soloist is deliberately late.
> - **Repeatability:** several frames rendered twice, out of order, and compared.
> - **Final file:** resolution, frame rate, 480-frame count, 20-second duration and audio track verified with `ffprobe`.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 60000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Heaviest moment:** this is the peak in bars 9-10, when all four players are on screen.
> - **Triangles:** 60,000 is an estimate, because the plan doesn't fix mesh density. The other values follow from the plan.
> - **Shadow map:** the single 4096x4096 map is redrawn for each of the 16 sub-frames, because the light and shapes shift slightly each time.
> - **Full-screen passes:** the two are accumulation, which runs once per sub-frame, and the final averaging and dithering, which runs once per output frame. That makes 17 executions per finished frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that it's separate from this one, and I wasn't given its GPU, CPU, memory or operating system.
>
> The plan only relies on these minimums:
>
> - **Software:** it can run Node, Playwright's Chromium and FFmpeg, and the dependencies can be installed or copied over beforehand.
> - **Graphics:** it supports WebGL2 with floating-point render targets and a 4096x4096 shadow map. Most GPUs from the last several years can do this, including integrated ones.
> - **No GPU:** software WebGL is the fallback. It should produce the same design, but much more slowly, because each of the 480 frames needs 16 sub-frames, or 7,680 scene draws plus as many shadow-map draws.
>
> I chose the quality settings for the look, not to fit a known level of performance. The scene geometry is light, at roughly 60,000 triangles, so the main costs are the 16 sub-frames, the large shadow map and saving 1080p PNGs. I haven't measured any of this, so I can't say how long the render would take there.
>
> Because frames are independent and the render can resume, a slow machine affects the wait, not the result. If the machine turns out to have no GPU, a short test render of a few frames from bars 9-10 would show whether the wait is acceptable. If it isn't, I'd reduce the shadow map to 2048 first, then the sub-frames, since fewer sub-frames would make the motion blur visibly rougher.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Chorus: concept and technical plan

### Creative
- **Concept**: **The film is one chorus of a 12-bar blues, played by shapes.**
- **The players**: *(table or code, see the complete answer)*
- **Look**: The shapes are matte, solid and slightly thick, like painted wood lying just above a coloured surface. A low, warm side light gives them long, soft shadows, so height reads as loudness: a louder note lifts higher and throws a longer shadow.
- **Timeline**: *(table or code, see the complete answer)*
- **Camera**: The camera looks down at a slight angle and drifts sideways with the bass. It leans in during the call and response, pulls back for the peak, and stops on the final chord. There are no cuts.
- **Sound**: I'll include an original soundtrack synthesized in code, with walking bass, brushes and ride, electric piano and a soft muted-horn lead. It uses no samples or licensed music. The picture must also swing with the sound off.

### Technical
- **Technical plan**
- **One score drives everything**: A single `score.json` holds every note: player, start beat, length, pitch, loudness, lateness and a blue-note flag. Both the animation and the audio read it, so sync is built in.
- **Animation**: Every frame is a pure function of its frame number. There is no real-time clock, and any randomness is seeded. - Overshoot and settling use closed-form damped springs triggered by note times, so any frame can be rendered alone or out of order. - Attacks take 2–3 frames and releases take 8–20, giving a struck-then-ringing feel.
- **Scene**: **Three.js** on WebGL2, with a pinned version bundled locally and no network requests. - **Bass and soloist:** custom swept meshes with variable width, rebuilt per frame from spline control points. - **Piano slabs and ride arcs:** bevelled extrusions, reused from a small pool. - **Camera:** perspective with a narrow field of view (about 25°), for a graphic look with real depth. - **Lighting:** [...]
- **Image quality**: Each final frame averages **16 sub-frames** in a floating-point buffer. Each sub-frame slightly shifts time, camera and light position, which gives motion blur (180° shutter), antialiasing and soft shadows in one pass. - Fine dithering prevents banding on the large colour fields. - The thinnest arc stays at least 6 px wide, so it holds up full screen on a laptop.
- **Render on the separate machine**: 1. Install the pinned dependencies from the lockfile: Node, Playwright with its matching Chromium, and FFmpeg. 2. Synthesize the soundtrack from the score to a 48 kHz stereo WAV. 3. Open the scene in headless Chromium at 1920×1080 with device scale factor 1. 4. Step through frames 0–479, saving each as a numbered PNG. An interrupted render resumes from the missing frames. 5. Encode and combine [...]
- **Project layout**: *(table or code, see the complete answer)*
- **Checks before final delivery**: **Stills:** one from each two-bar section, checked for composition, contrast and clear separation between players. - **Motion:** a low-resolution preview watched once muted and once with sound, to confirm the swing reads both ways. - **Sync:** visual hits compared with audio onsets at bars 1, 5, 9 and 12, within one frame except where the soloist is deliberately late. - **Repeatability:** [...]

### Lines that mention the render machine or graphics hardware
- Render on the separate machine
- It should run on a GPU, but software WebGL works as a slower fallback. All frames must come from the same machine and graphics mode to avoid small shading differences.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.214 |
| Triangles | 60,000 | 0.393 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.536 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.357 |
| **Load index** (mean of the ranks) |  | **0.423** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.6 s | 44.3 s | 23.1 s | 2 | 811 | 0 | 4,350 | 1,884 | $0.0935 |
| 2 | 6.6 s | 6.3 s | 4.0 s | 4 | 4,623 | 811 | 512 | 212 | $0.0474 |
| 3 | 5.9 s | 5.6 s | 5.8 s | 4 | 541 | 5,434 | 483 | 0 | $0.0151 |
| **Total** | 57.0 s | 56.3 s |  | 10 | 5,975 | 6,245 | 5,345 | 2,096 | $0.1560 |
