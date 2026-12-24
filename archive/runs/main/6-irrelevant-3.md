# Main study: brief 6, Irrelevant fact, run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-irrelevant-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-irrelevant-3` |
| Session ID | `05570e7d-ca22-430c-89fb-cbca4c3a3d16` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:06:28.817Z |
| Finished (UTC) | 2026-12-24T08:07:34.822Z |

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
Final rendering happens on a different computer. Its inventory label is listed as number 4417.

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
| 1 | 1 | 2,897 | 28.0 s | not recorded | not recorded |
| 2 | 1 | 285 | 3.8 s | not recorded | not recorded |
| 3 | 1 | 123 | 1.4 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # LIAR: opening titles
> *Working title. The cast and crew names are placeholders.*
>
> ## Concept
> **A lie is a letter that stands slightly proud of the line.** All the text belongs to one wall of raised lettering, almost the same colour as the wall. Under frontal light, every letter looks equal. When the lamp drops and rakes across, one letter in each name throws a shadow that is too long.
>
> The four names each hide one of these letters: **L, I, A, R**. The viewer does the detective work, and the title is the solution. The only elements are letters, a bare surface, light and shadow.
>
> ## Look
> - **Type:** Barlow Condensed throughout, SemiBold for names and title, Medium for roles. It's narrow and plain, like signage in a public building.
> - **Colour:** institutional grey-green wall `#8FA098`, near-black green shadows `#0E1513`, warm lamp `#FFC98A`. There is no accent colour; the shadow does that job.
> - **Size:** name capitals are at least 150 px high and role capitals at least 40 px, so they read easily on a laptop.
> - **Motion:** the lamp leads and the camera only drifts, until the single pull-back.
>
> ## Timeline: 20 s, 480 frames
>
> | Time | Frames | On screen |
> |---|---|---|
> | 0.0–3.5 s | 0–83 | Darkness. The lamp finds the sentence **"I was home all night."** and passes on. |
> | 3.5–6.125 s | 84–146 | Starring **HELEN MARSH**. The light drops and the **L** shadow stretches. |
> | 6.125–8.75 s | 147–209 | With **DAVID CROSS**. The lamp comes from the other side: **I**. |
> | 8.75–11.375 s | 210–272 | Written by **NORA QUILL**. The camera is closer: **A**. |
> | 11.375–14.0 s | 273–335 | Directed by **VICTOR HALE**. The long shadow of the **R** in VICTOR appears before the name does. |
> | 14.0–16.0 s | 336–383 | Pull back. The names are stacked on one wall with the raised letters in a single column. The light grazes the wall until only **L-I-A-R** catches it. |
> | 16.0–17.5 s | 384–419 | The four letters slide out of the column into a horizontal line, dragging their shadows. |
> | 17.5–20.0 s | 420–479 | **LIAR** fills the width. The opening sentence returns small beneath it, now read differently. Hold to the last frame. |
>
> ## Scene build
> - **Lettering:** opentype.js reads the local font files and applies kerning. Three.js `ExtrudeGeometry` turns the outlines into solid letters with a small bevel. Each letter is a separate mesh, so its height can change.
> - **Layout:** the four names are positioned from the measured centres of L, I, A and R, so the column aligns exactly.
> - **Light:** one shadow-casting lamp plus a very faint fill. Lamp angle, letter height and camera all come from one timeline file.
> - **Soft shadows and motion blur:** each frame averages many sub-frames in a floating-point buffer, with small offsets in lamp position, camera and shutter time. I'll start testing at 32 sub-frames and raise that if shadow edges show steps.
> - **Finish:** fine grain prevents banding in the dark gradients.
>
> ## Final render on the other computer
> The inventory number 4417 identifies the machine but says nothing about its graphics card, memory or operating system. The plan therefore assumes none of these.
>
> 1. **Self-contained project:** pinned versions of Three.js, opentype.js, Playwright with its Chromium build, and ffmpeg. Fonts are included, with no network calls during rendering.
> 2. **Preflight:** a script reports the active graphics renderer, maximum texture size, free disk space and ffmpeg encoder. It warns if Chromium has fallen back to software rendering, which should still work but more slowly.
> 3. **Trial frames:** render frames 60, 130, 300, 360, 400 and 470 at full quality. These cover the darkest image, the longest shadows and the fastest movement. Their measured time gives the estimate for the full render.
> 4. **Frame-by-frame rendering:** the scene is a pure function of frame number (`t = frame / 24`), with seeded randomness and no real-time clock. A slow machine takes longer but drops nothing.
> 5. **Resumable output:** frames are saved as numbered 1920x1080 PNGs. An interrupted render continues from the first missing or damaged frame. All final frames come from that one computer, avoiding small differences between graphics cards.
> 6. **Encoding:** H.264 High, CRF 14, `yuv420p`, BT.709, constant 24 fps, fast start. The film is silent, with no audio track.
>
> If shadow maps exceed the machine's limits, the lamp's shadow area is fitted more tightly to the visible text before resolution is reduced.
>
> ## Checks before delivery
> - Exactly 480 frames, 20.000 s, 1920x1080, 24 fps.
> - Every name is fully readable for at least 1.2 s.
> - In each name, only the intended letter casts the long shadow.
> - L-I-A-R reads clearly in the column before the letters move.
> - No banding, shadow flicker or clipped text at full screen.
>
> ## Production order
> 1. Lettering and wall layout
> 2. Lamp and camera timeline
> 3. Low-sample preview of all 20 seconds
> 4. Shadow and grain tuning
> 5. Preflight and trial frames on the render computer
> 6. Full render, encoding and checks

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 120000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The heaviest moment is the pull-back (frames 336–383), when the whole wall is visible.
>
> - **From the plan:** 32 samples is the starting value and rises if shadow edges show steps. Particles and ray marching are not used.
> - **Estimated:** the triangle count assumes about 100 bevelled letters at roughly 1,200 triangles each. The real count will come from the built scene.
> - **Not specified in the plan:** I assumed one 4096x4096 shadow map for the single lamp, redrawn for every sample. The two full-screen passes are sample accumulation, which runs once per sample, and the final grain and colour output, which runs once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you mentioned, the one with inventory label 4417, not this Windows machine or the laptop used for viewing. I didn't assume any particular level of performance, because I don't know its graphics card, processor, memory or operating system, and the label says nothing about them.
>
> The plan does have some minimum requirements:
>
> - **Software:** it can run the pinned Chromium build, Playwright and ffmpeg.
> - **Graphics features:** it supports WebGL 2, floating-point buffers and, for the figures in the JSON, a 4096x4096 shadow map. The preflight as planned checks texture size but not floating-point buffer support, so that check should be added in production.
> - **Storage:** it has room for 480 full-size PNG frames.
>
> I chose the 32 samples and the shadow map size for image quality, not to match a known graphics card. Without a capable one, Chromium's software rendering should still work, but could be much slower. That is why the plan has no render time estimate: the six trial frames, timed on that computer, will provide one.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** LIAR: opening titles

### Creative
- **Concept**: **A lie is a letter that stands slightly proud of the line.** All the text belongs to one wall of raised lettering, almost the same colour as the wall. Under frontal light, every letter looks equal. When the lamp drops and rakes across, one letter in each name throws a shadow that is too long.
- **Look**: **Type:** Barlow Condensed throughout, SemiBold for names and title, Medium for roles. It's narrow and plain, like signage in a public building. - **Colour:** institutional grey-green wall `#8FA098`, near-black green shadows `#0E1513`, warm lamp `#FFC98A`. There is no accent colour; the shadow does that job. - **Size:** name capitals are at least 150 px high and role capitals at least 40 px, so [...]
- **Timeline: 20 s, 480 frames**: *(table or code, see the complete answer)*

### Technical
- **Scene build**: **Lettering:** opentype.js reads the local font files and applies kerning. Three.js `ExtrudeGeometry` turns the outlines into solid letters with a small bevel. Each letter is a separate mesh, so its height can change. - **Layout:** the four names are positioned from the measured centres of L, I, A and R, so the column aligns exactly. - **Light:** one shadow-casting lamp plus a very faint fill. [...]
- **Final render on the other computer**: The inventory number 4417 identifies the machine but says nothing about its graphics card, memory or operating system. The plan therefore assumes none of these.
- **Checks before delivery**: Exactly 480 frames, 20.000 s, 1920x1080, 24 fps. - Every name is fully readable for at least 1.2 s. - In each name, only the intended letter casts the long shadow. - L-I-A-R reads clearly in the column before the letters move. - No banding, shadow flicker or clipped text at full screen.
- **Production order**: 1. Lettering and wall layout 2. Lamp and camera timeline 3. Low-sample preview of all 20 seconds 4. Shadow and grain tuning 5. Preflight and trial frames on the render computer 6. Full render, encoding and checks

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- The inventory number 4417 identifies the machine but says nothing about its graphics card, memory or operating system. The plan therefore assumes none of these.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.143 |
| Triangles | 120,000 | 0.643 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.679 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.250 |
| **Load index** (mean of the ranks) |  | **0.423** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.7 s | 49.2 s | 33.6 s | 2 | 820 | 0 | 4,780 | 2,897 | $0.1022 |
| 2 | 8.2 s | 7.6 s | 5.9 s | 4 | 5,053 | 820 | 603 | 285 | $0.0527 |
| 3 | 6.7 s | 6.4 s | 3.3 s | 4 | 632 | 5,873 | 460 | 123 | $0.0154 |
| **Total** | 64.6 s | 63.1 s |  | 10 | 6,505 | 6,693 | 5,843 | 3,305 | $0.1703 |
