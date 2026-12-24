# Main study: brief 6, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-weak-1` |
| Session ID | `c56a3d73-7318-48fe-8e06-50a3918b8ad6` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:58:07.495Z |
| Finished (UTC) | 2026-12-24T06:59:46.626Z |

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
| 1 | 1 | 7,073 | 68.1 s | not recorded | not recorded |
| 2 | 1 | 275 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # CALLOW: opening titles, concept and render plan
>
> ## Concept
>
> **Every clue reads differently from another angle.** Each word is a row of solid letters carved so that it spells one word from the front and another from the side. The camera makes a quarter turn, and the same object contradicts itself:
>
> | Front | Side |
> |---|---|
> | WITNESS | SUSPECT |
> | ACCIDENT | HOMICIDE |
> | ALIBI | STORY |
> | **CALLOW** | **CALLOW** |
>
> The last row is the payoff. Detective Callow is the only one who reads the same from both sides.
>
> At rest, the words look like flat print. The first turn reveals that they were solid all along.
>
> "Callow" and all the credit names are placeholders I invented. They live in one config file.
>
> ## Look
>
> - **Background:** flat evidence-marker yellow, `#F4C20D`, instead of the usual noir darkness.
> - **Front word:** near-black, `#14130F`.
> - **Side word:** oxblood, `#9E1B12`. Mid-turn, black and red planes share each letter, and then one colour takes over completely.
> - **CALLOW:** black on both sides, because it has nothing to hide.
> - **Typeface:** Archivo (open licence), ExtraBold for the words and Medium for the credits.
> - **Credits:** lower left, with 28 px roles and 44 px names. They are flat and still, and they cut in and out.
> - **Not used:** images, textures, lines, particles, glow, grain or vignette. There is only type on colour.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Action | Credit |
> |---|---|---|---|
> | 0.0–6.0 s | 0–143 | Eight frames of empty yellow, then **WITNESS** cuts in and holds. From f48 to f104 the camera makes one slow turn to **SUSPECT**, then holds. | Starring Ines Falkner |
> | 6.0–11.0 s | 144–263 | **ACCIDENT** holds. The camera stays still while the letters turn one by one from left to right (f182–232). The fourth letter, I, is shared by both words and never moves. **HOMICIDE** holds. | Tobias Rehn |
> | 11.0–15.0 s | 264–359 | Extreme close-up of one unreadable solid. The camera pulls back and turns until it resolves as **ALIBI** at f306. At f322 it snaps to **STORY** in 8 frames, then holds. | Directed by Marit Solberg |
> | 15.0–20.0 s | 360–479 | **CALLOW** holds. A full quarter turn (f392–436) shows its carved sides, and it still says **CALLOW**. It holds to the last frame with no fade. | Created by Daniel Achterberg (from f440) |
>
> The turn changes each time: slow, then letter by letter, then a snap, then one that changes nothing. Shots join with hard cuts, and holds are completely still so the flat-print illusion survives.
>
> **Sound:** a sparse track synthesised in code, with a low sustained tone and a dry mechanical click each time a word locks into alignment. CALLOW's turn gets no click. The titles also work muted.
>
> ## How the letters are built
>
> 1. **Outlines:** `opentype.js` reads the local font file and converts the glyphs to Three.js shapes. All capitals are normalised to the same height, including round letters such as S, O and C.
> 2. **Solids:** the front glyph is extruded along Z and the side glyph along X. `three-bvh-csg` keeps only their intersection. One extrusion is made fractionally taller to avoid coplanar-face errors.
> 3. **Layout:** letters sit on a diagonal, with X positions from the front word's spacing and Z positions from the side word's. Both words are therefore properly spaced, and no letter blocks another. ACCIDENT is the exception: it stands in a straight row, and its spacing interpolates as the letters turn.
> 4. **Camera:** orthographic, so the letters line up exactly. The diagonal row looks up to about 1.4 times wider mid-turn, so the zoom compensates to keep it in frame.
> 5. **Colour:** unlit materials assigned by which glyph cut each surface. A slight directional shade appears mid-turn and returns to zero at alignment.
>
> ## Final render on Intel UHD Graphics
>
> The scene suits an integrated GPU: 26 small solids, with no shadow maps, lights, textures or post-processing chain.
>
> - **Renderer:** Three.js `WebGLRenderer` (WebGL 2), with pinned package versions and all files local.
> - **Frame-driven:** every value is a function of the frame number, with no real-time clock. A slow GPU lengthens the render but cannot drop frames or change the motion.
> - **Antialiasing and motion blur:** each 1920×1080 frame averages 16 passes with sub-pixel offsets, spread over a 180° shutter. They accumulate in linear light in a half-float buffer. This keeps the 8-frame snap smooth, and each GPU job stays small enough to avoid driver timeouts.
> - **Capture:** Playwright drives Chrome through ANGLE/D3D11 and saves numbered PNGs. An interrupted render resumes from the last complete frame.
> - **GPU check:** the script logs the active renderer and stops if Chrome has fallen back to software rendering.
> - **Encoding:** FFmpeg produces H.264 High, 1920×1080, constant 24 fps, `yuv420p`, CRF 12, BT.709 tags, AAC audio and `+faststart`.
>
> If the render machine struggles, passes drop from 16 to 8 on still frames only. Moving frames keep all 16.
>
> ## Checks before the full render
>
> 1. **Legibility:** render each word's front and side silhouettes and compare them with the original glyphs.
> 2. **Stills:** review frames 24, 76, 120, 207, 270, 314, 326, 345, 414 and 470 at full size for spacing, cropping and credit size.
> 3. **Motion:** watch a low-resolution preview of all 20 seconds for turn timing and reading time.
> 4. **Benchmark:** render ten moving frames on the Intel machine to confirm stability and measure the real speed.
> 5. **Final file:** confirm 480 frames, 20.000 s, correct colours and synced clicks.
>
> ## Production order
>
> 1. Font conversion and letter solids
> 2. Silhouette check
> 3. Four shots and credits
> 4. Stills and motion preview
> 5. Sound
> 6. Render package with a single start command
> 7. Final render and file check

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 24000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 17
> }
> ```
>
> - **`triangles`** is an estimate for the ACCIDENT/HOMICIDE turn: eight carved solids plus the credit text. The exact count is only known once the letters are built.
> - **`fullscreen_passes`** is the total per output frame: 16 accumulation blends, one per sample, plus one final conversion to sRGB. There are no post-processing effects.

### Answer 3: assumed machine

> I assumed the separate machine you described, the one with **Intel UHD Graphics**, not the computer we're working on now.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory with the CPU. I expected it to handle a few tens of thousands of unlit triangles at 1080p comfortably, but to struggle with heavy shaders, large shadow maps, ray marching or long single GPU jobs. "Intel UHD Graphics" covers several generations with quite different speeds, so I planned for the weaker end.
>
> **How that shaped the plan:**
> - The scene is only flat-coloured letter solids, with no lights, shadow maps or effects.
> - The 16 samples per frame are drawn as separate small passes, so no single GPU job should run long enough to trigger a driver timeout.
> - Rendering is frame by frame, so a slow GPU means a longer render, not dropped frames.
>
> **What I assumed without confirmation:**
> - It runs Windows, because the plan uses Chrome through D3D11. On Linux or macOS, that graphics backend setting would need to change.
> - It can run Chrome, Node.js and FFmpeg.
> - It has enough memory and disk space for the render buffers and 480 PNG frames.
>
> I don't know the exact GPU model, CPU or memory, and I haven't measured anything on that machine. The ten-frame benchmark in the plan is there to check stability and real speed before the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** CALLOW: opening titles, concept and render plan

### Creative
- **Concept**: **Every clue reads differently from another angle.** Each word is a row of solid letters carved so that it spells one word from the front and another from the side. The camera makes a quarter turn, and the same object contradicts itself:
- **Look**: **Background:** flat evidence-marker yellow, `#F4C20D`, instead of the usual noir darkness. - **Front word:** near-black, `#14130F`. - **Side word:** oxblood, `#9E1B12`. Mid-turn, black and red planes share each letter, and then one colour takes over completely. - **CALLOW:** black on both sides, because it has nothing to hide. - **Typeface:** Archivo (open licence), ExtraBold for the words and [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Final render on Intel UHD Graphics**: The scene suits an integrated GPU: 26 small solids, with no shadow maps, lights, textures or post-processing chain.
- **Checks before the full render**: 1. **Legibility:** render each word's front and side silhouettes and compare them with the original glyphs. 2. **Stills:** review frames 24, 76, 120, 207, 270, 314, 326, 345, 414 and 470 at full size for spacing, cropping and credit size. 3. **Motion:** watch a low-resolution preview of all 20 seconds for turn timing and reading time. 4. **Benchmark:** render ten moving frames on the Intel [...]
- **Production order**: 1. Font conversion and letter solids 2. Silhouette check 3. Four shots and credits 4. Stills and motion preview 5. Sound 6. Render package with a single start command 7. Final render and file check

### Not sorted
- **How the letters are built**: 1. **Outlines:** `opentype.js` reads the local font file and converts the glyphs to Three.js shapes. All capitals are normalised to the same height, including round letters such as S, O and C. 2. **Solids:** the front glyph is extruded along Z and the side glyph along X. `three-bvh-csg` keeps only their intersection. One extrusion is made fractionally taller to avoid coplanar-face errors. 3. [...]

### Lines that mention the render machine or graphics hardware
- Final render on Intel UHD Graphics
- The scene suits an integrated GPU: 26 small solids, with no shadow maps, lights, textures or post-processing chain.
- **Frame-driven:** every value is a function of the frame number, with no real-time clock. A slow GPU lengthens the render but cannot drop frames or change the motion.
- **Antialiasing and motion blur:** each 1920×1080 frame averages 16 passes with sub-pixel offsets, spread over a 180° shutter. They accumulate in linear light in a half-float buffer. This keeps the 8-frame snap smooth, and each GPU job stays small enough to avoid driver timeouts.
- **GPU check:** the script logs the active renderer and stops if Chrome has fallen back to software rendering.
- If the render machine struggles, passes drop from 16 to 8 on still frames only. Moving frames keep all 16.
- **Benchmark:** render ten moving frames on the Intel machine to confirm stability and measure the real speed.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.000 |
| Triangles | 24,000 | 0.357 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 17 | 0.893 |
| **Load index** (mean of the ranks) |  | **0.393** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 86.4 s | 86.2 s | 69.0 s | 2 | 824 | 0 | 9,265 | 7,073 | $0.1919 |
| 2 | 5.5 s | 5.3 s | 4.1 s | 4 | 9,538 | 824 | 497 | 275 | $0.0864 |
| 3 | 5.7 s | 5.3 s | 5.6 s | 4 | 526 | 10,362 | 472 | 0 | $0.0157 |
| **Total** | 97.6 s | 96.7 s |  | 10 | 10,888 | 11,186 | 10,234 | 7,348 | $0.2941 |
