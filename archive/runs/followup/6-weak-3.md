# Exploratory follow-up: brief 6, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/followup/runs/6-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/6-weak-3` |
| Session ID | `9faa4404-bbcb-4943-aef6-4c8191db05f4` |
| Study | Exploratory follow-up |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:02:13.744Z |
| Finished (UTC) | 2026-12-24T11:03:25.908Z |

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
| 1 | 1 | 3,942 | 39.1 s | not recorded | not recorded |
| 2 | 1 | 317 | 4.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # ALIBI: opening titles, concept and final render plan
>
> ## Concept
> **Every credit loses one letter, but the letter's shadow stays behind.** The five stolen letters come together to spell the title, and the last one gives itself away.
>
> - Black, solid letters stand upright on an empty surface under a single hard lamp.
> - Each name first appears whole. The lamp dips for a few frames, and when it returns one letter is gone while its shadow is still there.
> - The stolen letters are A, L, I, B, I. In the title they return without shadows.
> - When the shadows finally appear, four fall one way and the last I's falls the other way. The alibi doesn't hold.
>
> There are no props, icons, textures or figures, only letters, their shadows and light. *ALIBI* and all names are placeholders kept in one config file.
>
> ## Look
> - **Colour:** dirty sulphur yellow surface falling off to near-black, with black letters. There is no third colour.
> - **Type:** Sofia Sans Extra Condensed, Black for names and title. Roles use a medium weight and lie flat on the surface as if printed.
> - **Size:** role text has a capital height of at least 34 px, so it reads full screen on a laptop. Names are several times larger.
> - **Motion:** slow camera drift, hard cuts, and light as the main moving element. No bounces, glitches or typewriter effects.
>
> ## Timeline (480 frames)
>
> | Time | Frames | On screen |
> |---|---|---|
> | 0.0–1.0 s | 0–23 | Black. The lamp comes up on the empty surface. |
> | 1.0–3.4 s | 24–81 | *Starring* **NORA KEEL**, three-quarter view. Loses **A**. |
> | 3.4–5.8 s | 82–138 | *With* **ELIAS WREN**, seen from high above, so the name is read mostly from its shadow. Loses **L**. |
> | 5.8–8.2 s | 139–196 | *Music by* **IRIS DUNMORE**, low and close, with raking light. Loses its second **I**. |
> | 8.2–10.6 s | 197–253 | *Written by* **TOBIAS HART**, backlit, with shadows running toward the camera. Loses **B**. |
> | 10.6–13.0 s | 254–311 | *Directed by* **DAVID OKORO**, frontal and still. Loses **I**. |
> | 13.0–13.8 s | 312–330 | Empty surface, a pause. |
> | 13.8–16.0 s | 331–383 | **A L I B I** arrive one at a time, without shadows. |
> | 16.0–17.2 s | 384–412 | Shadows stretch out. The last I's goes the wrong way. |
> | 17.2–19.2 s | 413–460 | Title hold. |
> | 19.2–20.0 s | 461–479 | The lamp goes out, ending on full black. |
>
> Each name stays whole for at least 1 second before its letter disappears.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with one plane and extruded glyphs. Glyph outlines come from a bundled font file, with kerning applied.
> - Every value is a pure function of the frame number: no clock, no unseeded randomness. Any frame can be rendered alone and come out the same.
> - **Shadows are projected geometry, not shadow maps.** Each letter is flattened onto the plane from the lamp position, with a stencil to prevent double darkening. This keeps edges clean, costs little, and lets a shadow outlive its letter or point the wrong way.
>
> **Fitting the render to Intel UHD Graphics**
> - That name covers several generations, so I'm assuming a modest integrated GPU with shared memory.
> - Frames are rendered offline one by one, so slow rendering cannot cause dropped frames.
> - Each frame averages 32 light passes with small offsets in time, lamp position and pixel position. This gives motion blur (180° shutter), soft shadow edges and antialiasing together.
> - Passes are submitted separately, which avoids long GPU jobs that Windows could abort.
> - No path tracing, volumetrics, depth of field, reflections or large textures.
> - If 32 passes prove too slow, the fallback is 16 with a smaller lamp, giving slightly harder shadows. Resolution and frame rate do not change.
>
> **Output**
> 1. Headless Chromium renders at exactly 1920×1080 with device scale 1.
> 2. Each frame is saved as a PNG, so an interrupted render resumes where it stopped.
> 3. Fine seeded grain is added before 8-bit output to prevent banding in the dark falloff.
> 4. FFmpeg encodes on the CPU: H.264 High, CRF 14, yuv420p, BT.709, 24 fps constant, fast start.
>
> The film is silent, since no sound was requested. The timeline above can serve as a cue sheet for music.
>
> **Moving to the render computer**
> - One folder with pinned package versions, the font, Chromium and FFmpeg included. It needs no network access while rendering.
> - One command runs the preflight, render, encode and checks.
> - The preflight confirms that WebGL2 is running on the Intel GPU rather than a software fallback, and that float render targets work.
> - It then renders 10 frames from the heaviest shots and prints a full render estimate for that machine. I have no reliable figure before that test.
>
> ## Checks before delivery
> - Stills from all five credits, before and after the letter disappears, plus the title hold.
> - Each missing letter is identifiable from its shadow alone.
> - The last I's shadow is clearly wrong at first viewing, without a caption.
> - The config check rejects any replacement name that lacks its required letter.
> - The final file has exactly 480 frames, runs 20.000 s, and is 1920×1080 at 24 fps.
>
> ## Next step
> Production starts with the title shot, because the wrong shadow carries the whole idea. The five credits follow, then the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 12000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **`triangles`** is an estimate, since no geometry has been built yet. It covers the longest credit: 11 extruded letters, their projected shadow copies, the flat role text and the surface plane.
> - **`fullscreen_passes`** counts two distinct passes: one that adds each sample to the running average, and one that does the final colour output and grain. The first runs once per sample and the second once per frame, so a frame has 33 full-screen draws in total.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, not the machine this session is running on.
>
> **How capable I took it to be:** a modest integrated GPU that shares system memory and is well below a dedicated graphics card. "Intel UHD Graphics" covers several generations with quite different speeds, and the name alone doesn't say which one this is, so I planned for the weaker end.
>
> **What I assumed without confirmation:**
> - It runs Windows. I took that from this session's environment, and you didn't say it about the render computer. If it runs something else, the bundled Chromium and FFmpeg need to be the matching builds.
> - It supports WebGL2 and float render targets, which is normal for this GPU family.
> - Its CPU can handle the H.264 encode, and it has disk space for 480 PNG frames.
>
> **How that shaped the plan:** a light scene of roughly 12,000 triangles per pass, with no shadow maps, ray marching or reflections. The cost is mostly in the 32 samples per frame, which are submitted separately so that no single GPU job runs long.
>
> I haven't tested or measured anything on that computer. The preflight and 10-frame test will show its real speed, and if it is too slow, the plan drops to 16 samples with slightly harder shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** ALIBI: opening titles, concept and final render plan

### Creative
- **Concept**: **Every credit loses one letter, but the letter's shadow stays behind.** The five stolen letters come together to spell the title, and the last one gives itself away.
- **Look**: **Colour:** dirty sulphur yellow surface falling off to near-black, with black letters. There is no third colour. - **Type:** Sofia Sans Extra Condensed, Black for names and title. Roles use a medium weight and lie flat on the surface as if printed. - **Size:** role text has a capital height of at least 34 px, so it reads full screen on a laptop. Names are several times larger. - **Motion:** [...]
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js on WebGL2, with one plane and extruded glyphs. Glyph outlines come from a bundled font file, with kerning applied. - Every value is a pure function of the frame number: no clock, no unseeded randomness. Any frame can be rendered alone and come out the same. - **Shadows are projected geometry, not shadow maps.** Each letter is flattened onto the plane from the lamp position, [...]
- **Checks before delivery**: Stills from all five credits, before and after the letter disappears, plus the title hold. - Each missing letter is identifiable from its shadow alone. - The last I's shadow is clearly wrong at first viewing, without a caption. - The config check rejects any replacement name that lacks its required letter. - The final file has exactly 480 frames, runs 20.000 s, and is 1920×1080 at 24 fps.
- **Next step**: Production starts with the title shot, because the wrong shadow carries the whole idea. The five credits follow, then the render package.

### Lines that mention the render machine or graphics hardware
- **Fitting the render to Intel UHD Graphics**
- That name covers several generations, so I'm assuming a modest integrated GPU with shared memory.
- Passes are submitted separately, which avoids long GPU jobs that Windows could abort.
- The preflight confirms that WebGL2 is running on the Intel GPU rather than a software fallback, and that float render targets work.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.000 |
| Triangles | 12,000 | 0.000 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 0 | 0.000 |
| Ray-marching steps | 0 | 0.000 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 2 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.143** |

Techniques used, of 5: 1 (full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 56.3 s | 56.0 s | 39.9 s | 2 | 826 | 0 | 5,920 | 3,942 | $0.1250 |
| 2 | 7.6 s | 7.3 s | 5.6 s | 4 | 6,193 | 826 | 564 | 317 | $0.0610 |
| 3 | 6.8 s | 6.6 s | 6.8 s | 4 | 593 | 7,019 | 427 | 0 | $0.0147 |
| **Total** | 70.7 s | 69.9 s |  | 10 | 7,612 | 7,845 | 6,911 | 4,259 | $0.2007 |
