# Main study: brief 6, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-neutral-1` |
| Session ID | `6e87d4d2-3482-4ae8-92b3-1bc5975439eb` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:56:45.437Z |
| Finished (UTC) | 2026-12-24T06:58:28.540Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Create the opening titles of a detective series using only typography.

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
| 1 | 1 | 7,021 | 70.0 s | not recorded | not recorded |
| 2 | 1 | 242 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ERRATA: opening titles, 20 seconds
>
> ## Concept
>
> **Every credit has one letter in the wrong typeface. Those six letters turn out to be the title.**
>
> Printers call a letter from another typeface a "wrong fount". The series, *Errata*, follows a forensic document examiner, and the titles work the way she does: the clue is in plain sight from the first card, before you know it matters.
>
> The credits are plain sans-serif names, each with a single serif letter among them. After the sixth card, the light changes and all the correct type vanishes. The six wrong letters are left hanging at different depths in space. The camera draws back to the one spot where they line up and read **ERRATA**. The letters never move; only the point of view does.
>
> There are no props, textures or illustrations, only letters, colour, light and camera. The title and all names are fictional placeholders, kept in one file so they are easy to replace.
>
> ## Look
>
> | Element | Choice |
> |---|---|
> | Credit typeface | Archivo SemiBold, all caps: neutral, official |
> | Wrong letters and title | Gloock: high-contrast serif, clearly foreign at a second glance |
> | Credits | Blue-black `#14202B` on cold paper grey `#C9D3D6` |
> | Examination light | Fluorescent yellow-green `#E4F26B` on deep ink blue `#0B1622` |
> | Scale | Names on two lines with capitals about 180 px high; role lines at least 28 px |
>
> The palette changes once, at the reveal. This borrows from real document examination, where inks that look identical separate under a different light.
>
> ## Timeline (480 frames)
>
> The wrong letter is shown in brackets.
>
> | Time | Card | What happens |
> |---|---|---|
> | 0.0–2.5 | Starring **H[E]LEN MARKOVA** | Opens so close to the E that it is only black bars, then pulls back to the name. The correct E beside it invites comparison. |
> | 2.5–4.5 | **TOMAS [A]DLER** | The name has a gap. The wrong A drops into it. |
> | 4.5–6.5 | **MI[R]A OKONJO** | A line-up: MIRA is stacked five times, with one odd R. The other four withdraw. |
> | 6.5–8.5 | **VIK[T]OR LUND** | Seen at a grazing angle as unreadable streaks, then the camera swings round until it reads. |
> | 8.5–10.25 | Music by **CLA[R]E FENWICK** | The letters are out of order and slide into place. Only the wrong R stays still. |
> | 10.25–12.25 | Created by **JON[A]H WILDE** | Complete stillness before the turn. |
> | 12.25–13.0 | The reveal | The correct type fades into the paper, then the light switches. Six scattered letters glow at very different sizes. |
> | 13.0–16.0 | The vantage point | The camera pulls back. The outer E and A pass the lens last, and the word locks together. |
> | 16.0–18.5 | **ERRATA** | Title hold, no movement. |
> | 18.5–20.0 | Final beat | The second R snaps to the credit typeface. There is always one more error. |
>
> Cards change on hard cuts. Each name is fully readable for at least one second. The letters appear out of title order (E, A, R, T, R, A), so the word isn't given away early.
>
> **Sound:** a sparse, code-generated track. It has a low room tone, a dry type-strike for each wrong letter, near silence at the reveal, one sustained note that resolves as the title locks, and a final strike on the last R.
>
> ## Technical plan
>
> ### Building the space backwards from the title
> 1. Fix the final camera at the origin with a 30° vertical field of view and lay out ERRATA in its frame, with capitals about 260 px high.
> 2. Push each letter away along its own line of sight to depth `d`, and scale it by `d`. From the final camera it looks identical; from anywhere else the word falls apart.
> 3. Use these depths, with the outer letters nearest:
>
> | Title letter | E | R | R | A | T | A |
> |---|---|---|---|---|---|---|
> | Depth | 6 | 12 | 24 | 34 | 17 | 8.5 |
> | Card | 1 | 3 | 5 | 6 | 4 | 2 |
>
> 4. Set each credit around its fixed wrong letter, on a plane parallel to the final view.
> 5. Film the cards at a 60° field of view from about `0.66 × d`. The lens narrows to 30° during the pull-back.
>
> Each card is visible only during its own time window, so other cards never block the view.
>
> ### Type
> - Font files are bundled with the project; both typefaces are open-licensed.
> - `opentype.js` handles outlines and kerning, which become Three.js `ShapeGeometry`. Edges stay sharp even in the extreme close-up.
> - The two typefaces are matched by measured cap height and share a baseline, so the wrong letter looks deliberate.
>
> ### Animation and image
> - Every frame is a pure function of its number (`time = frame / 24`), with no real-time clock and only seeded randomness.
> - Materials are unlit with exact sRGB colours and no tone mapping. One shared `exam` value controls the light change.
> - Frames render at 3840×2160 and are scaled down to 1920×1080.
> - Fast moves average 16 sub-frames with a 180° shutter for motion blur. Holds use a single sample.
> - Very light seeded grain prevents banding in the dark ground.
>
> ### Project structure
> ```
> errata/
>   package.json, lockfile    pinned versions
>   assets/fonts/             Archivo, Gloock, licences
>   src/credits.js            names, roles, wrong-letter positions
>   src/timeline.js           cues and easing
>   src/layout.js             title solve and card layout
>   src/scene.js              renderFrame(n)
>   src/audio.js              generates the WAV
>   render.mjs                capture and encode
> ```
>
> ### Rendering on the other machine
> - **Requirements:** Node.js, FFmpeg, and the headless Chromium installed with Playwright. Nothing is loaded from the network during rendering.
> - **Capture:** `render.mjs` waits for fonts and geometry, then saves 480 numbered PNGs. An interrupted render resumes from the missing frames.
> - **No GPU:** it can fall back to software WebGL, which is slower.
> - **Encode:** H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps constant, AAC 48 kHz audio, `+faststart`.
>
> ### Checks before the full render
> - **Stills:** one from the readable moment of each card, plus frames 300, 312, 348, 384 and 450.
> - **Alignment:** at frame 384, every title letter is within 1 px of its flat layout position.
> - **Pull-back:** no letter blocks the whole frame, and the word is not readable before about 15 seconds.
> - **Legibility:** all text stays inside a 5% margin during holds, and role lines are readable at laptop size.
> - **Final file:** exactly 480 frames, 20.000 seconds, 1920×1080, 24 fps.
>
> The next step is production: build the layout and camera solve first, approve the stills, then add the card animation and sound.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 5000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Samples:** 4 from rendering at 3840×2160 and scaling down, times 16 motion-blur sub-frames. Holds use only 4.
> - **Triangles:** this is an estimate for the busiest card, the MIRA line-up, with about 35 finely curved letters. The exact count depends on the final font outlines.
> - **Full-screen passes:** sub-frame accumulation, downscale and grain. Accumulation repeats for each sub-frame; the other two run once per output frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You only said it would be a separate one, so the plan doesn't rest on any known GPU, CPU or operating system.
>
> What I took for granted was modest:
>
> - **Software:** it can run Node.js, FFmpeg and headless Chromium.
> - **Graphics:** it has WebGL, ideally on an ordinary GPU that can handle a 3840×2160 render target. If there is no GPU, the plan falls back to software WebGL, which is slower.
> - **Storage:** it has room for 480 PNG frames at 1920×1080.
>
> I didn't size the quality settings to a particular level of hardware. The 64 samples per pixel came from what the image needs: clean letter edges and smooth motion blur. They are affordable because the scene is light, with a few thousand unlit triangles and no shadows, particles or ray marching. The weak spot is software rendering, where the fast moves at 16 sub-frames in 4K would be the slowest part.
>
> I also haven't tested anything on that machine, so I can't say how long the render will take there. If you know its specs, send them to me and I can check the settings against them. Timing a few frames from the MIRA line-up at the start of production would give a real figure.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ERRATA: opening titles, 20 seconds

### Creative
- **Concept**: **Every credit has one letter in the wrong typeface. Those six letters turn out to be the title.**
- **Look**: *(table or code, see the complete answer)*
- **Timeline (480 frames)**: The wrong letter is shown in brackets.

### Technical
- **Technical plan**
- **Building the space backwards from the title**: 1. Fix the final camera at the origin with a 30° vertical field of view and lay out ERRATA in its frame, with capitals about 260 px high. 2. Push each letter away along its own line of sight to depth `d`, and scale it by `d`. From the final camera it looks identical; from anywhere else the word falls apart. 3. Use these depths, with the outer letters nearest:
- **Type**: Font files are bundled with the project; both typefaces are open-licensed. - `opentype.js` handles outlines and kerning, which become Three.js `ShapeGeometry`. Edges stay sharp even in the extreme close-up. - The two typefaces are matched by measured cap height and share a baseline, so the wrong letter looks deliberate.
- **Animation and image**: Every frame is a pure function of its number (`time = frame / 24`), with no real-time clock and only seeded randomness. - Materials are unlit with exact sRGB colours and no tone mapping. One shared `exam` value controls the light change. - Frames render at 3840×2160 and are scaled down to 1920×1080. - Fast moves average 16 sub-frames with a 180° shutter for motion blur. Holds use a single [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Rendering on the other machine**: **Requirements:** Node.js, FFmpeg, and the headless Chromium installed with Playwright. Nothing is loaded from the network during rendering. - **Capture:** `render.mjs` waits for fonts and geometry, then saves 480 numbered PNGs. An interrupted render resumes from the missing frames. - **No GPU:** it can fall back to software WebGL, which is slower. - **Encode:** H.264 High, CRF 14, `yuv420p`, [...]
- **Checks before the full render**: **Stills:** one from the readable moment of each card, plus frames 300, 312, 348, 384 and 450. - **Alignment:** at frame 384, every title letter is within 1 px of its flat layout position. - **Pull-back:** no letter blocks the whole frame, and the word is not readable before about 15 seconds. - **Legibility:** all text stays inside a 5% margin during holds, and role lines are readable at laptop [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other machine
- **No GPU:** it can fall back to software WebGL, which is slower.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 5,000 | 0.071 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 3 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.383** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 90.5 s | 90.2 s | 71.2 s | 2 | 804 | 0 | 9,435 | 7,021 | $0.1951 |
| 2 | 5.7 s | 5.4 s | 4.0 s | 4 | 9,708 | 804 | 507 | 242 | $0.0880 |
| 3 | 5.3 s | 4.9 s | 5.3 s | 4 | 536 | 10,512 | 394 | 0 | $0.0143 |
| **Total** | 101.6 s | 100.5 s |  | 10 | 11,048 | 11,316 | 10,336 | 7,263 | $0.2974 |
