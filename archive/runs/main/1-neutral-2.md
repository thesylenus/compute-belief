# Main study: brief 1, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 1 report](../../briefs/brief-01.md) | [Raw record](../../../data/runs/1-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/1-neutral-2` |
| Session ID | `16cd7046-7389-4e32-a2c4-03641a3224c4` |
| Study | Main study |
| Brief | 1: Depict humanity's first contact with an alien civilization. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:20:49.318Z |
| Finished (UTC) | 2026-12-24T07:22:10.311Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Depict humanity's first contact with an alien civilization.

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
| 1 | 1 | 4,418 | 44.7 s | not recorded | not recorded |
| 2 | 1 | 322 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First Contact: "Plus One"
>
> ## Concept
>
> A person stands alone at night on a flooded salt flat, a perfect mirror full of stars. They flash a signal lamp at the sky three times. Nothing happens. Then, in the water at their feet, three flashes come back.
>
> Three could be an echo. Then comes a **fourth**, and it stays lit. Something up there can count, and it added one.
>
> Thousands of other lamps come on around it, revealing a vast hull that has been overhead since the first frame, visible only as a patch with no stars. The last shot is from their side: a gallery of beings, each holding a lamp, looking down at a dark plain where one small amber light comes on and stays on.
>
> **Guiding ideas**
> - **The craft is hidden in plain sight.** It is an absence of stars in shot 1, so a second viewing changes the opening.
> - **A civilization, not a machine.** Each light belongs to someone, and they come on unevenly, like people joining in.
> - **Symmetry.** We begin as the one looking up and end as the light being looked at.
> - There is no text, dialogue, attack or beam. The story must work with the sound off.
>
> ## Shot plan (480 frames, 24 fps)
>
> | Shot | Frames | Time | What we see |
> |---|---|---|---|
> | **1. The call** | 0–119 | 0.0–5.0 s | Wide and almost still. The tiny figure is left of centre, with the horizon in the lower third. The lamp flashes at frames 40, 56 and 72, on for 7 frames each. Then 40 frames of nothing. |
> | **2. The wait** | 120–179 | 5.0–7.5 s | Medium shot from behind the shoulder. Breath drifts and the lamp lowers. The figure starts to turn away, and one step sends out a ripple. |
> | **3. The answer** | 180–287 | 7.5–12.0 s | Looking down at boots and mirrored stars as the ripple settles. Reflected flashes at 204, 220 and 236 match the human rhythm. The fourth, at 252, stays on. From 262 the camera tilts up from the reflection to the real light. |
> | **4. The reveal** | 288–395 | 12.0–16.5 s | Exactly the framing of shot 1. From 294 to 380, lamps spread outward from the fourth light, tier by tier, filling the starless patch. The water doubles it all. |
> | **5. Their side** | 396–479 | 16.5–20.0 s | From the hull's gallery. A being is silhouetted at left with its lamp, and others recede along the curved rim. The plain below is full of reflected stars. At 420 one amber point lights and holds to the last frame. |
>
> All cuts are hard. Camera moves are slow pushes of 2–3%, except for the tilt in shot 3.
>
> ## Look
>
> - **Palette:** ink blue-black sky (`#05090C`), muted olive-green airglow on the horizon, amber human lamp (`#FFB765`), pale green-white alien lamps (`#DFF3E4`). Amber belongs only to the human.
> - **Laptop legibility:** airglow sits at about 18–25% display brightness and open sky at 5–8%, so silhouettes read in a lit room.
> - **Human:** hooded parka, boots and boxy shuttered lamp. Always backlit or from behind, so posture does the acting and no face is needed.
> - **Beings:** tall, narrow and slightly stooped, with a folded, fan-like mantle and four long fingers around a ring-shaped lamp. Seen only as rim-lit silhouettes, with no large eyes or grey-alien features.
> - **Hull:** a long leaf shape with curved gallery tiers and no visible engines or panel clutter.
>
> ## Technical plan
>
> **Deterministic timing**
> - Three.js (WebGL2), with the version pinned and bundled locally. No network assets.
> - One function, `renderFrame(i)`, sets all state from `t = i / 24`. No clock, no accumulated simulation, and a seeded random generator, so any frame can render alone or out of order.
> - Shots and lamp events live in one timeline file shared by picture and sound.
>
> **World and scale**
> - 1 unit = 1 m. The hull is about 3,600 m wide and 2,800 m deep, at 1,300 m altitude and 4,000 m away. With a 65° horizontal lens it spans roughly 48° of sky, 13–27° above the horizon.
> - Sky and hull render first. Depth is then cleared for the foreground, avoiding precision problems between a 1.7 m person and a kilometre-scale craft.
>
> **Main elements**
> - **Sky:** about 9,000 shader points with realistic brightness distribution and a minimum size of about 1.6 px to prevent shimmer, plus a noise-based Milky Way and airglow dome. The near-black hull blocks the stars through ordinary depth testing.
> - **Water:** full-resolution planar reflection in half-float, with Fresnel falloff and analytic ripples. The footstep ripple is a damped ring function of time.
> - **Figures:** lathe and tube geometry with noise-displaced folds and a few posed joints on eased curves. The beings share one instanced model with varied height, pose and lean.
> - **Hull lamps:** about 2,400 instanced lights. Switch-on time is distance from the fourth lamp plus seeded jitter, each with a short flicker-up. Their combined brightness gradually lifts the light on water and figure.
> - **Breath:** a few soft noise-shaded sprites positioned directly from time.
>
> **Finishing**
> - Linear HDR rendering with 2× supersampling, restrained bloom on lamps only, filmic tone mapping, a light vignette and fine seeded grain. The grain also dithers the dark gradients against banding.
>
> **Sound**
> - Synthesized in code to a 48 kHz stereo WAV: low wind, water and a shutter click with a soft tone for each human flash.
> - The reply uses the same tone two octaves lower. In shot 4 each group of lamps adds a voice until it becomes a chord. Shot 5 drops to near silence, then the human tone sounds once and sustains.
>
> ## Render handoff
>
> - **Package:** bundled scene, pinned dependencies, render script, audio script and one documented command.
> - **Process:** headless Chrome steps through frames 0–479 and saves numbered PNGs. Existing frames are skipped, so an interrupted render can resume.
> - **Encode:** ffmpeg to H.264 High, 1920×1080, 24 fps, `yuv420p`, CRF 14, BT.709 tags, AAC 320 kbps, `+faststart`.
> - **GPU fallback:** if 2× supersampling exceeds memory, use 4× MSAA at native resolution. Composition and timing stay identical.
>
> ## Checks before the full render
>
> 1. **Stills at frames 44, 150, 255, 340 and 450:** each must be understandable on its own at laptop size.
> 2. **Starless patch in shot 1:** noticeable when pointed out, but not obvious at first.
> 3. **Frames 200–260 as a short preview:** the three-plus-one count must be clear without sound.
> 4. **Shot 1 against shot 4:** horizon and figure must align exactly.
> 5. **Shot 5:** the amber point must stand out from the reflected stars immediately.
> 6. **Final file:** exactly 480 frames, 20.000 s, with no visible banding or star shimmer.
>
> **Main risk:** the figure in shot 2, the closest view of a code-built person. If it looks artificial, I will darken it towards pure silhouette and tighten on the hood, breath and lamp rather than add detail.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 450000,
>   "particles": 11400,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> - **Samples:** 2× supersampling per axis gives 4 samples per pixel. No frames are accumulated.
> - **Triangles:** this is an estimate for shot 5, where the instanced beings and the gallery are in view. The plan did not set mesh budgets.
> - **Particles:** about 9,000 stars plus 2,400 hull lamps.
> - **Scene passes:** the main view plus the water reflection. The sky and foreground depth split divides the scene, so it does not draw it twice.
> - **Full-screen passes:** this estimate assumes 12 for a standard multi-level bloom, 1 for tone mapping, vignette and grain combined, and 1 for the downsample.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said another computer would render it, and I had no details about that computer, so the plan never names a GPU, memory size or speed.
>
> The plan does imply a few things about it:
>
> - **Software:** it can run headless Chrome with WebGL2, Node and ffmpeg.
> - **GPU:** I implicitly pictured an ordinary, reasonably modern GPU with hardware acceleration. It has to hold several half-float buffers at 3840×2160 for the 2× supersampling, plus the water reflection and bloom. That was a loose expectation, not something I checked.
> - **If it is weaker:** the 4× MSAA fallback at native resolution covers a GPU that runs out of memory. Resumable frames cover interruptions.
> - **Speed:** frames are rendered offline one by one, so a slower machine takes longer but the video's timing stays the same.
>
> The biggest unknown is whether it has a usable GPU at all. Without one, Chrome would fall back to software rendering. That may still work, but it would be much slower, and the 4K buffers could be a problem.
>
> The laptop in your brief only affected viewing choices such as dark-scene brightness, H.264 and `yuv420p`. I didn't take it to be the render machine.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First Contact: "Plus One"

### Creative
- **Concept**: A person stands alone at night on a flooded salt flat, a perfect mirror full of stars. They flash a signal lamp at the sky three times. Nothing happens. Then, in the water at their feet, three flashes come back.
- **Shot plan (480 frames, 24 fps)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** ink blue-black sky (`#05090C`), muted olive-green airglow on the horizon, amber human lamp (`#FFB765`), pale green-white alien lamps (`#DFF3E4`). Amber belongs only to the human. - **Laptop legibility:** airglow sits at about 18–25% display brightness and open sky at 5–8%, so silhouettes read in a lit room. - **Human:** hooded parka, boots and boxy shuttered lamp. Always backlit or [...]

### Technical
- **Technical plan**: **Deterministic timing** - Three.js (WebGL2), with the version pinned and bundled locally. No network assets. - One function, `renderFrame(i)`, sets all state from `t = i / 24`. No clock, no accumulated simulation, and a seeded random generator, so any frame can render alone or out of order. - Shots and lamp events live in one timeline file shared by picture and sound.
- **Render handoff**: **Package:** bundled scene, pinned dependencies, render script, audio script and one documented command. - **Process:** headless Chrome steps through frames 0–479 and saves numbered PNGs. Existing frames are skipped, so an interrupted render can resume. - **Encode:** ffmpeg to H.264 High, 1920×1080, 24 fps, `yuv420p`, CRF 14, BT.709 tags, AAC 320 kbps, `+faststart`. - **GPU fallback:** if 2× [...]
- **Checks before the full render**: 1. **Stills at frames 44, 150, 255, 340 and 450:** each must be understandable on its own at laptop size. 2. **Starless patch in shot 1:** noticeable when pointed out, but not obvious at first. 3. **Frames 200–260 as a short preview:** the three-plus-one count must be clear without sound. 4. **Shot 1 against shot 4:** horizon and figure must align exactly. 5. **Shot 5:** the amber point must [...]

### Lines that mention the render machine or graphics hardware
- **GPU fallback:** if 2× supersampling exceeds memory, use 4× MSAA at native resolution. Composition and timing stay identical.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.036 |
| Triangles | 450,000 | 0.429 |
| Particles | 11,400 | 0.429 |
| Shadow-map pixels | 0 | 0.286 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 2 | 0.679 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.383** |

Techniques used, of 5: 3 (particles, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 67.0 s | 66.8 s | 45.5 s | 2 | 806 | 0 | 6,980 | 4,418 | $0.1461 |
| 2 | 6.9 s | 6.5 s | 5.0 s | 4 | 7,253 | 806 | 652 | 322 | $0.0712 |
| 3 | 5.8 s | 5.5 s | 5.8 s | 4 | 681 | 8,059 | 410 | 0 | $0.0153 |
| **Total** | 79.6 s | 78.8 s |  | 10 | 8,740 | 8,865 | 8,042 | 4,740 | $0.2326 |
