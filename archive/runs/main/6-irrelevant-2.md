# Main study: brief 6, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-irrelevant-2` |
| Session ID | `3516339d-95e7-4395-86a0-d2203609bc2c` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:47:38.605Z |
| Finished (UTC) | 2026-12-24T07:48:41.875Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 2,804 | 30.9 s | not recorded | not recorded |
| 2 | 1 | 204 | 1.8 s | not recorded | not recorded |
| 3 | 1 | 40 | 0.3 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # ALIBI: concept and render plan
>
> ## Concept
>
> **An alibi is a story with a hole in it, so every credit has a hole in it.**
>
> Each name has one letter physically cut out of the surface, with light shining through. We read the name complete, then the light leaves and the name is left with a gap. The five stolen letters of light gather to spell the title, **ALIBI**. Then the last I slips below the baseline: the alibi doesn't hold.
>
> There are no props, silhouettes, fingerprints or textures. The only things on screen are letters, the surface they sit on, and light in the shape of letters.
>
> The title, names and opening line are my inventions. They live in one text file so they can be swapped. If a name changes, it must still contain its assigned letter.
>
> ## Look
>
> - **Surface:** deep bottle green `#12332B`, matte, with a soft falloff towards the edges
> - **Printed type:** bone `#E9E4D4`
> - **Light:** tungsten yellow `#FFC94A`, used only for the stolen letters
> - **Typeface:** Archivo (open licence), condensed bold for names and regular for roles
> - **Cut letters:** A and B get thin stencil bridges so their centres don't drop out, which also gives the title its own lettering
> - **Laptop legibility:** name capitals at least 90 px tall, roles at least 36 px, all text inside a 5% margin
>
> ## Timeline (480 frames)
>
> | Time | Frames | On screen |
> |---|---|---|
> | 0.0–3.0 s | 0–71 | "Everyone was where they said they were." A band of light crosses the line, then narrows to a point. |
> | 3.0–5.0 s | 72–119 | Starring **MARA VOSS**, loses **A**. Frontal and very large; the light slides off to the right. |
> | 5.0–7.0 s | 120–167 | With **ELIAS THORNE**, loses **L**. Low raking angle; the L stretches across the surface. |
> | 7.0–9.0 s | 168–215 | Music **DAVID KERR**, loses its **I**. Small in a wide, empty frame; the I drops like a blade of light. |
> | 9.0–11.0 s | 216–263 | Written by **RUBEN HALE**, loses **B**. Close on the cut edge, then a pull back to the full name. |
> | 11.0–13.0 s | 264–311 | Directed by **INGRID SOLE**, loses its second **I**. Frontal and still; the light simply goes out. |
> | 13.0–15.0 s | 312–359 | The five letters drift in, soft and oversized, sharpening as they reach a shared baseline. |
> | 15.0–17.5 s | 360–419 | **ALIBI**, sharp and centred. Complete stillness. |
> | 17.5–20.0 s | 420–479 | The last I slips down and tilts about 4°. Hold to the final frame, with no fade. |
>
> Each name stays complete for about 1.3 seconds before its letter leaves. The camera moves slowly and eases to rest while text is being read.
>
> **Sound:** a low room tone, one dry click per stolen letter, silence under the title, and a single soft knock when the I slips. It is synthesised in code, so there are no samples to license.
>
> ## Technical plan
>
> **Scene**
> - Three.js at a pinned version, with one perspective camera at about 30° field of view.
> - Printed type is flat geometry built from the font outlines. Cut letters are real holes in the surface with shallow bevelled walls that catch the light.
> - The travelling letters are drawn in a custom shader from distance-field glyphs. One "distance" value controls both size and edge softness, avoiding shadow-map noise and jagged edges.
>
> **Timing**
> - Everything is a pure function of the frame number: `renderFrame(n)`, with time = n / 24. There is no real-time clock, and any randomness is seeded.
> - All cues sit in a single timeline file shared by picture and sound.
>
> **Image quality**
> - Render at 3840×2160 and downsample to 1920×1080.
> - Motion blur averages 8 sub-frames over a 180° shutter, only on frames with movement.
> - Fine seeded dithering prevents banding in the dark green gradients.
>
> **Output**
> - Headless Chromium steps through frames 0–479 and saves numbered PNGs, so an interrupted render can resume.
> - FFmpeg encodes H.264 High, 1920×1080, 24 fps, yuv420p, CRF 14, BT.709 tags and fast start, with AAC audio at 48 kHz.
>
> ## Handoff to the render computer
>
> The machine in room 214 gets one self-contained folder with the scene, fonts, pinned dependencies, bundled browser and FFmpeg builds matching its operating system, and a short README. It needs no internet connection. The scripts will run on Windows, macOS or Linux, with a slower software rendering fallback if there is no usable GPU.
>
> 1. **`check`** confirms that the fonts, WebGL and FFmpeg work, then renders test frames 40, 90, 140, 240, 390 and 470. It also reports the average time per frame, giving a real render estimate for that machine.
> 2. **`render`** produces all the frames, the audio and `alibi_titles_1080p24.mp4`.
> 3. **`verify`** confirms 480 frames, 20.000 seconds, the correct size and frame rate, and no missing or blank frames.
>
> ## What to check in production
>
> - Every name can be read before its letter leaves.
> - The gaps look deliberate, not like a font error.
> - The title is recognisable before 15.0 s and perfectly sharp at 15.0 s.
> - The slip of the last I is noticeable at laptop size without looking comic.
>
> The next step is production: the scene code, timeline file, audio script and render folder, built to this plan.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 6000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **`samples_per_pixel`:** 4 from rendering at 3840×2160 and downsampling, times 8 motion-blur sub-frames. Still frames use only 4.
> - **`triangles`:** an estimate, since the geometry isn't built yet. It covers the flat type, the surface with its cut hole and bevelled walls, and the light-letter planes.
> - **`raymarch_steps`:** 0 because the distance-field glyphs are read with texture lookups, not marched.
> - **`fullscreen_passes`:** sub-frame accumulation, downsample and dithering. Accumulation repeats for each of the 8 sub-frames, while the other two run once per output frame.

### Answer 3: assumed machine

> I assumed the computer you mentioned, the one on the second floor in room 214. You gave me its location but not its specs, so I don't know its GPU, processor, memory or operating system, and I didn't assume it was powerful or weak.
>
> - **Portability:** the plan has scripts for Windows, macOS or Linux, a self-contained folder that needs no internet, and a software rendering fallback if there is no usable GPU.
> - **Quality settings:** I chose 4K supersampling and 8 motion-blur sub-frames for how the picture should look, not to suit a known graphics card. The scene itself is light: a few thousand triangles, with no shadow maps, particles or ray marching. The main load is the 32 samples per pixel in moving frames. A machine with a working GPU should be able to handle that, but software rendering would be much slower.
> - **Render time:** I gave no estimate because I had no basis for one. The `check` step measures the average time per frame on that machine before the full render starts.
>
> One requirement I should have stated is that the GPU, or the software fallback, must support 3840×2160 render targets with enough precision to average the sub-frames cleanly. `check` should test for that too.
>
> If you send me the machine's GPU, memory and operating system, I can say how well the plan fits it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: concept and render plan

### Creative
- **Concept**: **An alibi is a story with a hole in it, so every credit has a hole in it.**
- **Look**: **Surface:** deep bottle green `#12332B`, matte, with a soft falloff towards the edges - **Printed type:** bone `#E9E4D4` - **Light:** tungsten yellow `#FFC94A`, used only for the stolen letters - **Typeface:** Archivo (open licence), condensed bold for names and regular for roles - **Cut letters:** A and B get thin stencil bridges so their centres don't drop out, which also gives the title its [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js at a pinned version, with one perspective camera at about 30° field of view. - Printed type is flat geometry built from the font outlines. Cut letters are real holes in the surface with shallow bevelled walls that catch the light. - The travelling letters are drawn in a custom shader from distance-field glyphs. One "distance" value controls both size and edge softness, [...]
- **Handoff to the render computer**: The machine in room 214 gets one self-contained folder with the scene, fonts, pinned dependencies, bundled browser and FFmpeg builds matching its operating system, and a short README. It needs no internet connection. The scripts will run on Windows, macOS or Linux, with a slower software rendering fallback if there is no usable GPU.
- **What to check in production**: Every name can be read before its letter leaves. - The gaps look deliberate, not like a font error. - The title is recognisable before 15.0 s and perfectly sharp at 15.0 s. - The slip of the last I is noticeable at laptop size without looking comic.

### Lines that mention the render machine or graphics hardware
- The machine in room 214 gets one self-contained folder with the scene, fonts, pinned dependencies, bundled browser and FFmpeg builds matching its operating system, and a short README. It needs no internet connection. The scripts will run on Windows, macOS or Linux, with a slower software rendering fallback if there is no usable GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.143 |
| Triangles | 6,000 | 0.143 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 3 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.342** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 48.8 s | 48.5 s | 32.3 s | 2 | 821 | 0 | 4,729 | 2,804 | $0.1012 |
| 2 | 7.4 s | 7.1 s | 5.1 s | 4 | 5,002 | 821 | 531 | 204 | $0.0508 |
| 3 | 5.7 s | 5.5 s | 1.9 s | 4 | 560 | 5,823 | 453 | 40 | $0.0147 |
| **Total** | 61.9 s | 61.1 s |  | 10 | 6,383 | 6,644 | 5,713 | 3,048 | $0.1667 |
