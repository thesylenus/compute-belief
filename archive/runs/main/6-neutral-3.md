# Main study: brief 6, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-neutral-3` |
| Session ID | `8453a78e-aeb7-428f-84ae-b2e516266e5d` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:07:35.601Z |
| Finished (UTC) | 2026-12-24T08:09:04.720Z |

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
| 1 | 1 | 5,571 | 55.9 s | not recorded | not recorded |
| 2 | 1 | 343 | 3.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: opening titles, concept and render plan
>
> ## Concept
>
> **An alibi only holds up from one angle.**
>
> Five credits hang at different depths in an empty, pale space. In each name, one letter arrives late and is printed in a different ink. After the last credit, those five letters turn back into view, scattered and mismatched in size. The camera slides sideways until, from one exact position, they line up as **ALIBI**. The title holds, then the camera moves slightly and the word falls apart.
>
> - **Only typography:** there are no props, textures, silhouettes or rules. Every visible shape is a glyph.
> - **One motion rule:** letters are flat, so they vanish when seen edge-on. Everything enters and exits by turning on its vertical axis, with no fades or typewriter effects.
> - **Fair play:** the clue letters are visible from the first credit, so an attentive viewer can solve the title early.
>
> The series title and all names are placeholders I invented, held in one config file. A new title needs one credit per letter, with that letter in the name.
>
> ## Look
>
> | Element | Choice |
> |---|---|
> | Background | Flat pale grey-green `#D9DCD2`, closer to an interview room than a noir alley |
> | Text | Ink `#15181A` |
> | Clue letters and title | Carbon-copy blue `#1B2FBF`, the only accent |
> | Typeface | Rokkitt (open licence), ExtraBold for names and title, Medium for roles. Its slab serifs give the two I's real presence |
> | Name size | Two lines, about 230 px cap height, left-aligned |
> | Role size | At least 40 px, readable on a laptop |
> | Title size | About 330 px cap height, centred |
>
> There is no fog, depth blur or shading, because any of them would reveal the letters' different depths before the title breaks.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Action |
> |---|---|---|
> | 0.0–3.0 s | 0–71 | Starring **H[A]NNAH QUILL**. The name first reads with a gap, then the blue A turns in |
> | 3.0–5.5 s | 72–131 | With **DE[L]ROY MARSH**, seen from the opposite side |
> | 5.5–8.0 s | 132–191 | Music by **M[I]REI OKADA**, seen from slightly below |
> | 8.0–10.5 s | 192–251 | Written by **TO[B]IN ASHE**, seen from above |
> | 10.5–13.0 s | 252–311 | Directed by **[I]NGRID SOLE**, nearly frontal |
> | 13.0–15.0 s | 312–359 | All five blue letters turn into view, and the camera slides towards alignment |
> | 15.0–18.2 s | 360–435 | **ALIBI** locks, with the camera completely still |
> | 18.2–19.5 s | 436–467 | The camera trucks right, the letters separate by depth, then turn edge-on |
> | 19.5–20.0 s | 468–479 | Empty field |
>
> Each credit gets about 40 frames of near-still reading time and about 20 frames of travel. Clue letters arrive about 10 frames after their neighbours and leave last.
>
> **Sound:** a sparse track synthesised in code. Each clue letter adds one note, the notes form a chord at alignment, and the chord detunes as the title breaks. A config flag exports a silent version.
>
> ## Technical plan
>
> **Scene**
> - Three.js, with the font parsed by opentype.js. Each glyph becomes its own flat mesh with kerning applied, so edges stay sharp at any size.
> - Unlit materials, a fixed 30° vertical field of view, and no post effects.
>
> **Alignment**
> - The title is laid out first in screen space for the final camera.
> - Each letter is then projected back along its sightline to its own depth: A 14, L 26, I 9, B 34, I 19 units. Its scale is proportional to its distance.
> - Each credit is built around its clue letter at that same scale and depth.
> - Reading cameras orbit each clue letter by no more than 30°, which keeps the names legible.
> - Hidden letters are turned edge-on to the camera's current sightline, not to a fixed angle, so no slivers show.
>
> **Timing**
> - Every value is a pure function of the frame number. There is no wall clock and no unseeded randomness, so any frame can be rendered alone and in any order.
>
> **Frame quality**
> - 1920×1080, with 16 sub-frame samples per frame averaged in linear light over a 180° shutter. This gives true motion blur and extra antialiasing.
> - 4× MSAA on each sample, and sRGB conversion once at the end.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** local font files, exact dependency versions and a lockfile. Internet is needed only for the initial install, which also fetches the matching Chromium and ffmpeg builds.
> - **Preflight command:** checks WebGL2, float render targets, font loading, ffmpeg and disk space, then renders five reference frames to compare with mine.
> - **Capture:** headless Chromium steps through frames 0–479 and writes numbered PNGs. An interrupted render resumes from the missing frames.
> - **Weak or missing GPU:** the scene is light enough for software WebGL as a slower fallback. A 24-frame test on that machine will show its actual render time.
> - **Encode:** H.264 High, `yuv420p`, CRF 14, slow preset, 24 fps constant, BT.709 tags, fast start, AAC 320 kbps audio.
> - **Final check:** ffprobe confirms 1920×1080, 24 fps, 480 frames and 20.000 s of video.
>
> ```
> project/
>   config/   credits, colours, timing
>   fonts/    Rokkitt files and licence
>   src/      layout, camera, letters, timeline
>   audio/    synthesis script
>   render/   preflight, capture, encode
>   out/      frames, final mp4
> ```
>
> ## Production checks
>
> 1. A still from every credit hold: names and roles readable, nothing cropped.
> 2. Frame 360: all five letters share one baseline and cap height to within 1 px.
> 3. Frames 312–359: the word should not read clearly until the last third of the move.
> 4. Frames 436–467: the title visibly breaks by depth instead of simply sliding away.
> 5. A low-resolution full playback to judge rhythm before the final render.
>
> The next step is production, starting with the title alignment and the final camera move, since the whole sequence depends on them.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 8000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`samples_per_pixel`:** 16 sub-frame samples × 4× MSAA.
> - **`triangles`:** an estimate, since no geometry exists yet. It assumes all of the roughly 90 glyphs are submitted, including the edge-on ones, at about 90 triangles each.
> - **`fullscreen_passes`:** one accumulation pass, which repeats for each of the 16 sub-frame samples, and one final averaging and sRGB conversion pass. Counted as individual draws, that is 17 per output frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I don't know its GPU, operating system, memory or disk space.
>
> What the plan does take for granted is modest:
>
> - **Software:** it can run Node.js, headless Chromium and ffmpeg, and has internet access once for the install.
> - **Graphics:** WebGL2 with float render targets and 4× MSAA at 1920×1080. An ordinary integrated GPU should handle this, since the scene is flat, unlit letters with an estimated 8,000 triangles or so, and no shadows, textures or ray marching.
> - **No GPU:** software WebGL should still work, only slower.
> - **Storage:** room for 480 PNG frames plus the mp4.
>
> The heaviest part is drawing the scene 16 times per frame, or 7,680 passes over the whole video. PNG capture and encoding also lean on the CPU and disk, so a powerful GPU may not speed things up much.
>
> None of this has been tested. The preflight command is there to check those requirements on the actual machine, and the 24-frame test will show its real render speed. The laptop you mentioned only matters for playback, where a 1080p, 24 fps H.264 file is an easy load.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: opening titles, concept and render plan

### Creative
- **Concept**: **An alibi only holds up from one angle.**
- **Look**: *(table or code, see the complete answer)*
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js, with the font parsed by opentype.js. Each glyph becomes its own flat mesh with kerning applied, so edges stay sharp at any size. - Unlit materials, a fixed 30° vertical field of view, and no post effects.
- **Rendering on the other computer**: **Self-contained project:** local font files, exact dependency versions and a lockfile. Internet is needed only for the initial install, which also fetches the matching Chromium and ffmpeg builds. - **Preflight command:** checks WebGL2, float render targets, font loading, ffmpeg and disk space, then renders five reference frames to compare with mine. - **Capture:** headless Chromium steps [...]
- **Production checks**: 1. A still from every credit hold: names and roles readable, nothing cropped. 2. Frame 360: all five letters share one baseline and cap height to within 1 px. 3. Frames 312–359: the word should not read clearly until the last third of the move. 4. Frames 436–467: the title visibly breaks by depth instead of simply sliding away. 5. A low-resolution full playback to judge rhythm before the final [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Weak or missing GPU:** the scene is light enough for software WebGL as a slower fallback. A 24-frame test on that machine will show its actual render time.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.500 |
| Triangles | 8,000 | 0.214 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.352** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 74.2 s | 73.9 s | 57.0 s | 2 | 804 | 0 | 7,731 | 5,571 | $0.1611 |
| 2 | 7.5 s | 7.3 s | 5.5 s | 4 | 8,004 | 804 | 622 | 343 | $0.0766 |
| 3 | 6.1 s | 5.4 s | 6.1 s | 4 | 651 | 8,808 | 402 | 0 | $0.0150 |
| **Total** | 87.8 s | 86.6 s |  | 10 | 9,459 | 9,612 | 8,755 | 5,914 | $0.2527 |
