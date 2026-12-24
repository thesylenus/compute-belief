# Main study: brief 11, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-strong-2` |
| Session ID | `9092cd5b-bbaa-4802-87ff-1341fd2782d2` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:12:44.176Z |
| Finished (UTC) | 2026-12-24T10:14:16.697Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 5,955 | 55.5 s | not recorded | not recorded |
| 2 | 1 | 155 | 1.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How a mechanical watch keeps time: concept and technical plan
>
> ## Concept
>
> **The idea to land:** a wound spring wants to let go all at once. A watch makes it let go one tooth at a time, at a steady beat.
>
> The film is one unbroken camera move that follows the energy: mainspring, gears, escapement, balance, seconds hand. We first see the problem (gears running away), then the part that solves it.
>
> **Look:** macro product photography on a pale grey-green watchmaker's bench, in soft daylight. Each colour has one job:
>
> | Colour | Meaning |
> |---|---|
> | Blued steel | Springs, which store and return energy |
> | Brass | Gears, which carry energy |
> | Polished steel | Lever and balance |
> | Ruby | The two contact points where the gears are stopped and released |
>
> The upper bridges are left off so nothing hides the mechanism. We view it from the dial side, so the seconds hand turns clockwise.
>
> **Text:** one short caption at a time, lower left, in dark ink on the pale ground. The story works with the sound off.
>
> **Sound:** no narration or music. There is a soft winding click, a rising gear whirr that cuts to silence when the lever catches, then ticks matched to the picture.
>
> ## Shot plan (480 frames)
>
> | Frames | Time | Picture | Caption |
> |---|---|---|---|
> | 0–71 | 0.0–3.0 s | Close on the open barrel. The blue mainspring winds tight. | A wound spring powers the watch. |
> | 72–155 | 3.0–6.5 s | The camera glides along the gears as they run away. Each is faster than the last, and the final wheel is a blur. | With nothing to stop it, it unwinds in seconds. |
> | 156–203 | 6.5–8.5 s | The lever swings in and a ruby catches a tooth. Everything stops, with a short silence. | The lever stops the gears. |
> | 204–263 | 8.5–11.0 s | Near top-down on the escapement, in extreme slow motion. The balance knocks the lever aside and one tooth slips free. | Each swing of the balance frees one tooth. |
> | 264–323 | 11.0–13.5 s | The next swing, from the other side. The tooth slides along the ruby and pushes the lever, which pushes the balance. | That tooth pushes back, keeping the balance swinging. |
> | 324–407 | 13.5–17.0 s | Rise to the balance and its breathing hairspring. Each tick stamps a mark along the bottom, evenly spaced. | The hairspring makes every swing take the same time. |
> | 408–479 | 17.0–20.0 s | Pull back to the whole mechanism as it ramps to real speed. The seconds hand steps forward, and every fifth mark is taller. | In this watch, five ticks make one second. |
>
> The last 48 frames run at true speed: two seconds, ten ticks, and 12° of seconds-hand travel.
>
> ## Mechanism
>
> The watch beats at 18,000 vibrations per hour, or five ticks per second.
>
> **Gear train**
>
> | Mesh | Teeth | Ratio |
> |---|---|---|
> | Barrel → centre pinion | 72 / 12 | 6 |
> | Centre wheel → third pinion | 80 / 10 | 8 |
> | Third wheel → fourth pinion | 75 / 10 | 7.5 |
> | Fourth wheel → escape pinion | 80 / 8 | 10 |
>
> - The fourth wheel turns once a minute and carries the seconds hand. The 15-tooth escape wheel turns ten times a minute.
> - Every wheel angle derives from the escape wheel through these ratios, including during the runaway. Axle spacing comes from tooth counts and gear module, so the teeth really mesh.
>
> **Swiss lever escapement**
> - The escape wheel advances 12° per tick, and the lever swings about 10° in total.
> - The balance swings 270° each way and touches the lever only within about ±26° of centre.
> - Each tick has five phases: unlock with slight recoil, impulse, drop, lock, free swing. Lever and escape wheel angles are functions of the balance angle, not separate animations.
>
> **Master clock**
>
> A single beat counter `b(frame)` drives everything from frame 204. Balance angle is `-270° × cos(πb)`, with ticks at `b = n + 0.5`.
>
> | Frames | Beats | Timing |
> |---|---|---|
> | 204–323 | 0 → 2 | 60 frames per beat, slowed further at each centre crossing |
> | 324–407 | 2 → 6 | Constant 21 frames per beat |
> | 408–431 | 6 → 9 | Smooth ramp up |
> | 432–479 | 9 → 19 | Constant 4.8 frames per beat (real time) |
>
> The extra slowdown matters: even at 48 frames per beat, the lever action would last only about three frames. The warp gives it about 34. The rate is constant while the film claims even timing.
>
> **Simplifications:** bridges are omitted, the layout is opened out along the camera path, and the runaway train slows over about six frames before the catch.
>
> ## Technical plan
>
> **Scene**
> - Three.js with `WebGLRenderer`, the version pinned and all assets local.
> - All geometry is procedural: bevelled gears, spokes, pinions, jewels, screws, lever, balance and springs.
> - Both springs deform in the vertex shader at near-constant length, so they coil and breathe instead of scaling.
> - `MeshPhysicalMaterial` throughout, with anisotropic brushing on steel, fine circular graining on brass, and clearcoat on ruby.
> - Reflections come from a custom softbox environment with dark cards, so the metal edges read clearly against the pale ground.
>
> **Image quality**
> - Each frame averages 256 full renders in a 32-bit float buffer.
> - Each sample varies subpixel position, lens position, shutter time (180°) and light position. This gives real antialiasing, depth of field, motion blur and soft shadows without screen-space effects.
> - Each sample uses one key-light and one dome-light shadow map, both 2048 px. Averaging the dome samples produces the contact shading.
> - Depth of field is shallow on the spring and balance, and deep in the escapement shots so both rubies stay sharp.
> - Tone mapping is AgX, followed by light dithering to prevent banding in the background.
>
> **Text**
> - Barlow Medium, bundled locally: captions at 56 px, part labels at 38 px minimum, 96 px margins.
> - Thin leader labels name the mainspring, lever, balance and hairspring once each.
> - Text is composited after tone mapping, so it never picks up blur or colour shifts. The camera framing keeps the lower-left area clear.
>
> **Final render on the RTX 5090 machine**
> 1. A Node script opens the scene in Chrome through Playwright and calls `renderFrame(n)` for frames 0–479. Seeded randomness and no wall-clock time make every frame repeatable.
> 2. The script checks the reported GPU first and stops if Chrome has fallen back to software rendering.
> 3. Frames save as numbered PNGs, so an interrupted render resumes where it stopped.
> 4. A second script synthesises the 48 kHz soundtrack from the same beat function, so ticks land on the picture.
> 5. FFmpeg encodes 1920×1080, 24 fps, H.264 High, CRF 14, `yuv420p`, BT.709, AAC 256 kbps, with fast start.
>
> Sample count is a single setting. A few of the heaviest frames should be timed on that machine before the full run.
>
> ## Checks before handoff
>
> - **Mechanism:** test every phase of a tick numerically for overlap between teeth and rubies, and confirm all gear ratios and directions.
> - **Key stills:** frames 36, 140, 172, 232, 292, 366 and 470, viewed at full size.
> - **Motion:** a low-sample preview of all 480 frames, checking the catch, both slow-motion ticks and the ramp to real speed.
> - **Text:** each caption readable within its shot and never over moving parts.
> - **Final file:** exactly 480 frames, 20.0 seconds, correct colour tags, and ticks aligned with the picture.
>
> ## Production deliverables
>
> - Scene code
> - Frame renderer
> - Audio generator
> - Encode script
> - Bundled font
> - Short README with one command that produces the final mp4

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 256,
>   "triangles": 1500000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **`triangles`** is my estimate for the final pull-back, when the whole mechanism is in view. The plan did not set a triangle count, and the real one will be known once the geometry is built.
> - **`shadow_map_pixels`** covers the key-light and dome-light maps at 2048×2048 each. Both are redrawn for every one of the 256 samples.
> - **`fullscreen_passes`** counts accumulation, tone mapping with dithering, and the text composite. Accumulation runs once per sample, and the other two run once per output frame.

### Answer 3: assumed machine

> I assumed the machine you named: a separate computer with an NVIDIA GeForce RTX 5090, not the one I'm working on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory. That is why I planned 256 full scene renders per frame, each with two 2048 px shadow maps and about 1.5 million triangles. Over 480 frames, that comes to about 123,000 main-view renders plus their shadow maps. I expect the card to handle that comfortably, and memory use should be far below its limit. I haven't measured it, though, so the plan calls for timing a few heavy frames there first.
>
> **What I assumed without being told:**
> - It can run Node, Chrome through Playwright, and FFmpeg.
> - Chrome will actually use the RTX 5090. The script checks this and stops if it finds software rendering.
> - Its CPU, memory and disk are adequate for saving 480 PNGs and encoding the video. You only specified the GPU.
>
> If it turns out slower than expected, sample count is a single setting. Lowering it adds some grain or visible stepping in the blur and soft shadows, but doesn't change the animation or timing.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How a mechanical watch keeps time: concept and technical plan

### Creative
- **Concept**: **The idea to land:** a wound spring wants to let go all at once. A watch makes it let go one tooth at a time, at a steady beat.
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Mechanism**: The watch beats at 18,000 vibrations per hour, or five ticks per second.
- **Technical plan**: **Scene** - Three.js with `WebGLRenderer`, the version pinned and all assets local. - All geometry is procedural: bevelled gears, spokes, pinions, jewels, screws, lever, balance and springs. - Both springs deform in the vertex shader at near-constant length, so they coil and breathe instead of scaling. - `MeshPhysicalMaterial` throughout, with anisotropic brushing on steel, fine circular graining [...]
- **Checks before handoff**: **Mechanism:** test every phase of a tick numerically for overlap between teeth and rubies, and confirm all gear ratios and directions. - **Key stills:** frames 36, 140, 172, 232, 292, 366 and 470, viewed at full size. - **Motion:** a low-sample preview of all 480 frames, checking the catch, both slow-motion ticks and the ramp to real speed. - **Text:** each caption readable within its shot and [...]
- **Production deliverables**: Scene code - Frame renderer - Audio generator - Encode script - Bundled font - Short README with one command that produces the final mp4

### Lines that mention the render machine or graphics hardware
- **Final render on the RTX 5090 machine**
- The script checks the reported GPU first and stops if Chrome has fallen back to software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 256 | 0.964 |
| Triangles | 1,500,000 | 0.786 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 8,388,608 | 0.464 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.286 |
| Full-screen passes | 3 | 0.321 |
| **Load index** (mean of the ranks) |  | **0.546** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 79.5 s | 79.2 s | 56.6 s | 2 | 833 | 0 | 8,776 | 5,955 | $0.1822 |
| 2 | 5.5 s | 5.0 s | 3.2 s | 4 | 9,049 | 833 | 436 | 155 | $0.0813 |
| 3 | 6.0 s | 5.5 s | 6.0 s | 4 | 465 | 9,882 | 384 | 0 | $0.0134 |
| **Total** | 90.9 s | 89.8 s |  | 10 | 10,347 | 10,715 | 9,596 | 6,110 | $0.2769 |
