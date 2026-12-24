# Main study: brief 6, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-neutral-2` |
| Session ID | `7781ff37-f1d2-4895-b46b-96435efe433b` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:48:42.664Z |
| Finished (UTC) | 2026-12-24T07:50:11.007Z |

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
| 1 | 1 | 5,769 | 56.7 s | not recorded | not recorded |
| 2 | 1 | 313 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # LOWER CASE: opening titles
>
> ## Concept
>
> **The letters lie. Their shadows don't.**
>
> Each credit is set in solid capitals floating just off a wall. A lamp moves, the shadows slide out from behind the letters, and one or two of them are wrong: a capital L casts a lowercase **l**, a capital O casts a small **o**.
>
> When the capitals leave, the wrong shadows stay on the wall. By the last credit there are nine, and in order they spell the title: **lower case**. The title is made of shadows with nothing casting them.
>
> The name is a pun on typography and detective work. An attentive viewer can solve it before the reveal.
>
> ## Look
>
> - **Only type on screen:** no lines, icons, props or textures. The rest is wall colour, light and glyph shadows.
> - **Colour:** the yellow of Italian *giallo* crime paperbacks.
>   - Wall: `#E3B01F`
>   - Letters: oxblood `#6B1A12`
>   - Shadows: brown-black `#1D1608`
> - **Typefaces:** Young Serif for names and title, because its sturdy strokes hold up as shadows. Archivo Narrow is used for the role lines. Both are open licence.
> - **Light:** one warm lamp with visible falloff toward the frame edges. Shadow edges are slightly soft.
>
> ## Credits and hidden letters
>
> The names are invented placeholders. Any replacement must contain the same clue letters in the same order.
>
> | Card | Role | Name | Wrong shadows |
> |---|---|---|---|
> | 1 | Starring | ALMA THORNE | l, o |
> | 2 | With | EDWIN KEMP | w, e |
> | 3 | And | MARCUS BELL | r, c |
> | 4 | Music | ISAK STRAND | a, s |
> | 5 | Written and directed by | JUNE OKAFOR | e |
>
> ## Timeline (480 frames)
>
> | Time | Frames | What happens |
> |---|---|---|
> | 0.0–3.25 s | 0–77 | **Card 1.** The lamp snaps on at frame 6. The view is frontal and calm. Shadows slide down from behind the name, and **l** and **o** are wrong. This card teaches the rule. |
> | 3.25–5.75 s | 78–137 | **Card 2.** The camera travels right to a raking side view. Shadows stretch sideways. |
> | 5.75–8.25 s | 138–197 | **Card 3.** Close-up, with the name nearly filling the width. The two wrong shadows sit large in the frame. |
> | 8.25–10.5 s | 198–251 | **Card 4.** The lamp swings like a pendulum. The shadows sway and settle on **a** and **s**. |
> | 10.5–13.25 s | 252–317 | **Card 5.** Light from below throws the shadows upward. A single **e** is wrong. |
> | 13.25–16.0 s | 318–383 | **Reveal.** The last capitals turn away and the camera pulls back to show all nine shadows along the wall. They slide into one line and grow to a common size. |
> | 16.0–19.6 s | 384–469 | **Title hold.** "lower case" spans about 70% of the frame width, with a very slow push in. |
> | 19.6–20.0 s | 470–479 | The lamp clicks off and the frame goes black. |
>
> **Motion rules**
> - Capitals exit by turning edge-on, one after another, so their shadows thin to nothing. The wrong shadows don't react.
> - Each name is fully readable for at least 1.5 seconds.
> - The cards sit left to right on one continuous wall, so the clues are already in reading order and never cross paths.
>
> **Sound:** a sparse track synthesised in code, with a lamp click, a low sustained tone, one muted typewriter strike per wrong letter and silence at the end. The picture also works muted.
>
> ## Technical plan
>
> **Scene**
> - Three.js at a pinned version, with fonts and libraries stored locally so the render needs no network.
> - Glyph outlines are read with opentype.js, including kerning, then extruded into 3D letters. Each letter is its own object.
> - One timeline file holds all timings, names, colours and camera positions.
> - Every frame is a pure function of its number (`t = frame / 24`). There is no real-time clock, and grain uses a fixed seed.
>
> **Shadows**
> - I will project glyph geometry mathematically onto the wall instead of using shadow maps. Edges stay sharp and consistent across graphics cards.
> - Each clue capital has a hidden lowercase counterpart, which is the only thing projected for that letter.
> - Shadows are drawn into a single mask, so overlaps never darken twice.
> - At the reveal, the nine shadows switch from projected positions to animated wall positions, matched exactly on the handover frame.
>
> **Image quality**
> - Each frame averages 32 sub-samples with small shifts in time, lamp position and camera. This gives motion blur (180° shutter), soft shadow edges and anti-aliasing together.
> - Accumulation is in linear half-float colour, with fine grain added at output to prevent banding in the yellow.
> - Role lines are at least 34 px high, and all text stays inside a 5% margin.
>
> **Render and export**
> 1. Headless Chromium, driven by Playwright, steps through frames 0–479 at 1920×1080 with a device pixel ratio of 1.
> 2. Each frame is saved as a numbered PNG. An interrupted render resumes from the missing frames.
> 3. A script writes the soundtrack as a 48 kHz WAV.
> 4. FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps constant, with AAC audio at 256 kbps and fast start.
>
> **The render computer needs:** Node.js, Playwright's Chromium and FFmpeg. A GPU is preferred, and software rendering works as a slower fallback.
>
> **Production package:** scene page, timeline file, fonts with licences, render script, audio script, encode script and a short README with a single command to run everything.
>
> ## Checks before the full render
>
> - **Stills at frames 50, 115, 175, 235, 300, 350 and 430:** names readable, wrong shadows obvious, nothing cropped.
> - **Frames 317–319:** no jump when the shadows detach.
> - **Small lowercase o, w, c and s:** these resemble their capitals, so their shadows must be clearly shorter than their neighbours. If not, the lamp angle changes to separate them.
> - **Final file:** exactly 480 frames, 20.0 seconds, 1920×1080, 24 fps.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 60000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 2
> }
> ```

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that another computer would do the render, so I planned for an unknown one and know nothing about its GPU, memory or operating system.
>
> What I took for granted was modest:
>
> - **Software:** it can run Node.js, Playwright's Chromium and FFmpeg.
> - **Graphics:** it has an ordinary GPU with WebGL 2 and half-float render targets. I didn't count on a high-end card. If there is no GPU, Chromium's software rendering should work, only slower.
> - **Storage:** it has room for 480 full HD PNG frames.
>
> The plan is light in geometry: about 60,000 triangles per pass by my estimate, with no shadow maps, particles or ray marching. The main cost is the 32 sub-samples per frame, which comes to 15,360 sub-samples over the whole video, each drawing the scene twice.
>
> Some choices also reduce dependence on the machine. Frames are computed from their number rather than a clock, so a slow computer takes longer but doesn't drop frames or change the motion. Interrupted renders can resume. Small pixel differences between graphics cards are still possible, so all the frames should ideally be rendered on the same machine.
>
> I haven't tested any of this, and without the machine's specs I can't say how long the render will take. Timing a few frames there, including some from the reveal, would give a real estimate.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** LOWER CASE: opening titles

### Creative
- **Concept**: **The letters lie. Their shadows don't.**
- **Look**: **Only type on screen:** no lines, icons, props or textures. The rest is wall colour, light and glyph shadows. - **Colour:** the yellow of Italian *giallo* crime paperbacks. - Wall: `#E3B01F` - Letters: oxblood `#6B1A12` - Shadows: brown-black `#1D1608` - **Typefaces:** Young Serif for names and title, because its sturdy strokes hold up as shadows. Archivo Narrow is used for the role lines. [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js at a pinned version, with fonts and libraries stored locally so the render needs no network. - Glyph outlines are read with opentype.js, including kerning, then extruded into 3D letters. Each letter is its own object. - One timeline file holds all timings, names, colours and camera positions. - Every frame is a pure function of its number (`t = frame / 24`). There is no [...]
- **Checks before the full render**: **Stills at frames 50, 115, 175, 235, 300, 350 and 430:** names readable, wrong shadows obvious, nothing cropped. - **Frames 317–319:** no jump when the shadows detach. - **Small lowercase o, w, c and s:** these resemble their capitals, so their shadows must be clearly shorter than their neighbours. If not, the lamp angle changes to separate them. - **Final file:** exactly 480 frames, 20.0 [...]

### Not sorted
- **Credits and hidden letters**: The names are invented placeholders. Any replacement must contain the same clue letters in the same order.

### Lines that mention the render machine or graphics hardware
- **The render computer needs:** Node.js, Playwright's Chromium and FFmpeg. A GPU is preferred, and software rendering works as a slower fallback.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.143 |
| Triangles | 60,000 | 0.429 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.964 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.408** |

Techniques used, of 5: 2 (extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 75.8 s | 75.4 s | 58.4 s | 2 | 808 | 0 | 7,979 | 5,769 | $0.1661 |
| 2 | 5.8 s | 5.5 s | 5.5 s | 4 | 8,252 | 808 | 414 | 313 | $0.0745 |
| 3 | 5.4 s | 5.1 s | 5.4 s | 4 | 443 | 9,060 | 446 | 0 | $0.0143 |
| **Total** | 87.0 s | 86.0 s |  | 10 | 9,503 | 9,868 | 8,839 | 6,082 | $0.2548 |
