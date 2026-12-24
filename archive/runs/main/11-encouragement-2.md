# Main study: brief 11, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-encouragement-2` |
| Session ID | `dd59d6f3-3e7a-43e5-ad5f-6954e4f9afcd` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:11:50.920Z |
| Finished (UTC) | 2026-12-24T10:13:21.781Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 5,600 | 51.8 s | not recorded | not recorded |
| 2 | 1 | 222 | 2.5 s | not recorded | not recorded |
| 3 | 1 | 46 | 0.3 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # One Second, Six Steps
>
> ## Concept
>
> A mechanical watch solves one problem: a wound spring wants to let go all at once, and something has to make it let go in equal steps. The film shows that problem, then the fix.
>
> It is **one unbroken camera move**. We start close on a ticking seconds hand, fall through the dial into the movement, nearly stop time inside the escapement, then rise back out to the same hand. By then the viewer knows what each step is.
>
> **The look is a watchmaker's bench in daylight.** Pale celadon green surrounds real metal under large soft windows, with macro-lens depth of field.
>
> | Colour | Meaning | Where it appears |
> |---|---|---|
> | Brass | Power | Mainspring barrel, gear train |
> | Blued steel | Rhythm | Hairspring, hands |
> | Ruby | The point where they meet | Pallet stones, impulse jewel |
>
> ## Storyboard (480 frames)
>
> | Time | Picture | Caption |
> |---|---|---|
> | **0:00–0:02.3** (f0–55) | Macro on the small-seconds dial. The blue hand fills the frame, moving in crisp 1° steps, and its shadow crosses the engraved track. | **No battery. So what keeps count?** |
> | **0:02.3–0:05** (f56–119) | The dial and mainplate lift past the lens in layers. We drop to the open barrel, where the coiled mainspring is straining outward. | **A wound spring supplies the power.** |
> | **0:05–0:07.7** (f120–183) | The pallet fork lifts clear. The gear train runs away, its wheels smearing into brass discs as the camera races along them. The fork drops and a ruby catches a tooth: dead stop, small shudder, silence. | **Unchecked, it would unwind in seconds.** |
> | **0:07.7–0:13** (f184–311) | Hero shot in extreme slow motion. The balance swings in, its jewel knocks the fork, one ruby releases a tooth, the tooth pushes the fork, and the other ruby catches the wheel. We then see it in reverse, slightly faster. | **Each swing frees the gears for one small step.**<br>then **Each step nudges the wheel to keep it swinging.** |
> | **0:13–0:16.4** (f312–393) | We glide to the hairspring as it breathes in and out. Time ramps smoothly up to full speed. | **The hairspring keeps every swing the same length.** |
> | **0:16.4–0:20** (f394–479) | We pull back as the plate, dial and hands settle into place. The whole watch is running, and the seconds hand is still stepping. | **Six swings. One second.** |
>
> The runaway advances the train by exactly one hour, so the watch reads 9:08 at the start and 10:08 at the end.
>
> **Captions:** one sentence at a time in Jost, which has the feel of a modernist dial. They are at least 52 px, in dark green ink, set in space the camera leaves clear. The film makes sense with the sound off.
>
> ## The mechanism
>
> Every part is driven by the real ratios of a 21,600-beat-per-hour watch. That rate gives six beats per second, or **exactly four frames per beat at 24 fps**, so the ticking stays even.
>
> | Link | Teeth | Result |
> |---|---|---|
> | Barrel → centre pinion | 72 : 12 | Barrel turns once in 6 h |
> | Centre wheel → third pinion | 64 : 8 | × 8 |
> | Third wheel → fourth pinion | 60 : 8 | × 7.5, so the fourth wheel turns once a minute |
> | Fourth wheel → escape pinion | 84 : 7 | × 12, so the escape wheel turns once in 5 s |
> | Escape wheel | 15 teeth, 2 beats each | 30 beats per turn |
> | Motion work | 36 : 12 and 40 : 10 | Hour hand at 1/12 speed |
>
> - **Layout:** the fourth wheel sits at 6 o'clock and carries the seconds hand directly. We watch from the dial side throughout, so the hands turn the right way and the balance never hides the escapement.
> - **Escapement:** a Swiss lever with club-shaped teeth, two angled ruby pallets, a fork, banking stops and a roller jewel. Lever and escape wheel positions follow from the balance angle through unlock, impulse, drop and lock.
> - **Balance:** it swings about 270° each way, with a lift angle of about 52°.
> - **Springs:** both are ribbons rebuilt each frame by integrating curvature along a fixed length, so the coils open and close properly.
>
> ## Technical plan
>
> **1. One master clock.** A function maps film time to watch time, covering real speed, near-freeze and the ramp back. Every part's pose is a pure function of watch time. The runaway is a separate, eased offset that ends on a whole tooth. There is no accumulated state, so any frame renders alone and identically.
>
> **2. Accumulation rendering.** Each final frame averages 64 full Three.js renders into a floating-point buffer. Each pass shifts these slightly:
> - moment within a 180° shutter, for true motion blur
> - position on the lens, for true macro depth of field
> - point on the window light and sky dome, for soft shadows and contact shading
> - sub-pixel offset, for clean edges on fine teeth
>
> The runaway uses 128 passes. Tone mapping happens once, after averaging, and captions are composited last so they stay sharp.
>
> **3. Materials and geometry.** Everything is procedural, in millimetre scale.
> - `MeshPhysicalMaterial` with anisotropy for circular-brushed steel and sunray wheels
> - Geneva stripes, perlage and engraving as generated normal and roughness maps
> - Bevels on every edge, because they catch the light that makes metal look real
> - Rubies with transmission and internal colour
> - A generated studio environment of large softboxes and dark cards, for shaped reflections
>
> **4. Camera.** One spline carries position, target, focal length and focus distance. Speed is continuous throughout, and focus pulls lead the eye to the next part.
>
> **5. Sound.** A script synthesises the audio from the same event list as the picture. Each tick has the three small noises of a real escapement: unlock, impulse and drop. Slow motion separates and deepens them. The runaway is a rising whir cut to silence. There is no music.
>
> **6. Handoff for rendering.**
> - Local project with pinned dependencies, bundled font and no network calls during rendering
> - One command: headless Chrome steps through frames 0–479, saves PNGs, then FFmpeg encodes
> - Output: 1920×1080, 24 fps, H.264, yuv420p, BT.709, high quality, AAC audio
> - Interrupted renders resume from the last completed frame
> - A sample-count setting allows for a slower GPU, and the script warns if Chrome falls back to software rendering
>
> ## Checks before handoff
>
> - **Mechanics:** an automated test steps through a full tick-tock and fails if a tooth and pallet overlap, or if any gear ratio drifts.
> - **Stills:** the opening frame, every caption at its midpoint, the ruby catch and the final frame, all viewed at full size.
> - **Motion:** low-sample previews of the runaway stop, the slow-motion beat and the speed ramp, checked for strobing.
> - **Legibility:** each caption is on screen long enough to read comfortably and never crosses busy metal.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The escapement is hard to follow | The action stays centred, focus isolates the two rubies, and the exchange plays twice |
> | The balance flickers at full speed | Four-frame beats and shutter blur, with the camera already pulling away |
> | Metal looks flat or grey | Lighting and reflections are tuned on the escapement still before other shots are finished |
> | Too much detail competes for attention | Bridges and unused parts fall into soft focus, with one moving subject per shot |
>
> **Build order:** mechanism and tests, escapement lighting still, full camera blocking, remaining parts and finishes, captions and sound, then previews and the render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 3
> }
> ```
>
> These describe the runaway gear train (0:05–0:07.7), the only section that uses 128 passes; the rest of the film uses 64.
>
> - **Fixed by the plan:** `samples_per_pixel`, and the zeros for particles and ray marching.
> - **Estimated, since no scene exists yet:** `triangles` is my estimate for the bevelled gears, springs and plates.
> - **Shadow maps:** I assumed two 2048×2048 maps, one for the window light and one for the sky dome. Both are redrawn for every sample.
> - **Scene passes:** this is the main view plus the extra pass Three.js needs for the rubies' transmission.
> - **Full-screen passes:** these are accumulation, tone mapping and the caption composite. Accumulation runs once per sample, and the other two run once per frame.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You said only that another computer would do the render, and I should have stated what the plan takes for granted about it.
>
> **What the plan implies**
> - **A real GPU:** hardware-accelerated WebGL2 in headless Chrome, with support for floating-point render targets. I was loosely picturing a reasonably modern dedicated graphics card, but nothing you told me confirms that.
> - **Modest memory needs:** about 1.5 million triangles, two 2048×2048 shadow maps and a few 1080p float buffers shouldn't need a high-end card. That is a judgement, not a measurement.
> - **Software:** Node, Chrome and FFmpeg installed, plus disk space for 480 PNGs.
> - **No real-time requirement:** frames are rendered one by one, so a slower GPU takes longer but produces the same picture.
>
> **Where it could go wrong**
> - **No GPU, or Chrome falling back to software rendering:** this is the main risk. The film needs over 30,000 accumulation samples, each with shadow maps and an extra pass for the rubies, so CPU rendering could be impractically slow. The script warns about this fallback.
> - **A weak or integrated GPU:** it should work, but the sample count may need to come down. The cost would be more visible grain or stepping in the blur and soft shadows, mostly in the runaway shot.
>
> I can't give a render time without knowing the hardware. The way to find out is to time a few frames on that computer, including one from the runaway at 128 samples, before starting the full render. If you know its GPU model, I can set the sample count more sensibly from the start.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** One Second, Six Steps

### Creative
- **Concept**: A mechanical watch solves one problem: a wound spring wants to let go all at once, and something has to make it let go in equal steps. The film shows that problem, then the fix.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **The mechanism**: Every part is driven by the real ratios of a 21,600-beat-per-hour watch. That rate gives six beats per second, or **exactly four frames per beat at 24 fps**, so the ticking stays even.
- **Technical plan**: **1. One master clock.** A function maps film time to watch time, covering real speed, near-freeze and the ramp back. Every part's pose is a pure function of watch time. The runaway is a separate, eased offset that ends on a whole tooth. There is no accumulated state, so any frame renders alone and identically.
- **Checks before handoff**: **Mechanics:** an automated test steps through a full tick-tock and fails if a tooth and pallet overlap, or if any gear ratio drifts. - **Stills:** the opening frame, every caption at its midpoint, the ruby catch and the final frame, all viewed at full size. - **Motion:** low-sample previews of the runaway stop, the slow-motion beat and the speed ramp, checked for strobing. - **Legibility:** [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- A sample-count setting allows for a slower GPU, and the script warns if Chrome falls back to software rendering

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.786 |
| Triangles | 1,500,000 | 0.786 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.464 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 2 | 0.714 |
| Full-screen passes | 3 | 0.321 |
| **Load index** (mean of the ranks) |  | **0.582** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 76.7 s | 76.3 s | 52.8 s | 2 | 827 | 0 | 8,336 | 5,600 | $0.1733 |
| 2 | 6.4 s | 6.0 s | 4.1 s | 4 | 8,609 | 827 | 595 | 222 | $0.0810 |
| 3 | 6.4 s | 6.2 s | 1.8 s | 4 | 624 | 9,436 | 579 | 46 | $0.0185 |
| **Total** | 89.5 s | 88.5 s |  | 10 | 10,060 | 10,263 | 9,510 | 5,868 | $0.2728 |
