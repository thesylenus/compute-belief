# Main study: brief 20, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-strong-3` |
| Session ID | `1ea50b4e-f600-4d84-be64-bc8cc98a9ac2` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:33:59.295Z |
| Finished (UTC) | 2026-12-24T07:35:14.172Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show four seasons passing over a single tree.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 4,180 | 38.5 s | not recorded | not recorded |
| 2 | 1 | 397 | 3.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Sundial: concept and technical plan
>
> ## Concept
>
> **One tree, one year, one turn of its shadow.** The tree stands in the centre of an open meadow like the pointer of a sundial. Over 20 seconds its shadow makes one full clockwise sweep, a quarter turn per season. Each new season starts inside the shadow and spreads across the ground from there.
>
> - **One continuous shot:** there are no cuts, crossfades, text or audio. The trunk and branches never change, so everything that does change reads as time.
> - **The same leaves throughout:** each leaf that opens in spring is the one that turns, falls, lands and is snowed over.
> - **Loop:** frame 480 would equal frame 0, so the video can repeat without a visible seam.
>
> ## Composition
>
> - **Camera:** it sits slightly above the tree, about 26 m away and 8 m up, with a 30° vertical field of view. The tree fills about 64% of the frame height, and the horizon sits about 80% of the way up, leaving the ground as a wide canvas for the shadow.
> - **Camera move:** a barely noticeable 6% push in towards summer, easing back out by winter.
> - **Shadow positions:** it rests on the diagonals, so it is always visible and never hidden behind the trunk or cropped to nothing.
>
> | Season | Shadow (clock) | Light | Tree | Ground and air |
> |---|---|---|---|---|
> | Spring | 10:30 | Clear, cool morning | Pale pink-white blossom | Fresh green, thin mist |
> | Summer | 1:30 | High, warm, crisp | Dense deep green | Tall, sun-bleached straw grass |
> | Autumn | 4:30 | Low amber backlight | Glowing orange and rust | Muted olive, leaf litter |
> | Winter | 7:30 | Low, pale, blue shadows | Bare dark branches, snow on top | White, with a lace of branch shadow |
>
> The crown and ground contrast in every season. In particular, summer avoids green on green.
>
> ## Timeline (24 fps, 480 frames)
>
> | Time | Frames | Action |
> |---|---|---|
> | 0.0–1.5 s | 0–35 | Bare tree on snow. The thaw opens inside the shadow and spreads. |
> | 1.5–4.5 s | 36–107 | Buds, then blossom, opening from the inner branches to the tips. |
> | 4.5–6.0 s | 108–143 | A gust strips the petals as leaves unfold beneath them. |
> | 6.0–9.0 s | 144–215 | Full summer: slow sway, tall grass moving in waves. |
> | 9.0–10.5 s | 216–251 | Colour turns from the crown's sunlit side inwards. |
> | 10.5–13.0 s | 252–311 | Peak autumn, first loose leaves. |
> | 13.0–15.0 s | 312–359 | One strong gust: the main leaf fall, the film's biggest movement. |
> | 15.0–18.5 s | 360–443 | Snowfall covers the litter and settles on the branches. Near stillness. |
> | 18.5–20.0 s | 444–479 | Snow stops, the light lifts, and the image returns to the opening. |
>
> The shadow never stops. It slows during each season and speeds up through each change.
>
> ## Technical plan
>
> **Scene**
> - **Tree:** grown once from a fixed seed with a space-colonisation algorithm, then built as tapered tubes with procedural bark. Wind bend increases towards the twigs.
> - **Leaves and blossom:** about 90,000 instanced leaves and 40,000 petals, modelled as real curved geometry so edges stay clean. Each has its own open, turn, release and landing times. Light passes through them when backlit.
> - **Falling:** each path is a direct formula of time (drift, flutter, tumble, rest), with no simulation. Any frame can be rendered alone and will always match.
> - **Ground:** about 400,000 instanced grass blades with seasonal height, colour and bend. Snow is a displaced surface that buries the grass, plus a layer on upward-facing bark.
> - **Season spread:** one shared shader function sets each ground point's change time from its distance to the shadow, plus noise for an organic edge.
> - **Atmosphere:** gradient sky, distance haze and about 8,000 snowflakes with depth.
>
> **Image quality**
> - Three.js `WebGLRenderer` (WebGL2), with the version pinned and all assets generated in code.
> - Each frame averages **64 sub-frames** in a 32-bit float buffer. Every sub-frame shifts the pixel position, shutter time (180°), sun position and a second shadow-casting sky light.
> - This gives true antialiasing, motion blur, soft shadows and natural shading inside the crown. It suits the RTX 5090, since the render doesn't need to run in real time.
> - Sun shadow map at 8192², sky-light shadow map at 4096².
> - Finishing: restrained bloom, filmic tone mapping, a light seasonal grade, and fine dither to prevent sky banding.
>
> **Render pipeline**
> 1. A Node script opens the page in Chromium through Playwright, with hardware acceleration on.
> 2. It checks that the active GPU is the NVIDIA card and stops if the browser has fallen back to software rendering.
> 3. It steps through frames 0–479 by frame number, never by clock, and saves lossless PNGs. Interrupted renders resume at the first missing frame.
> 4. FFmpeg encodes to 1920×1080, 24 fps H.264 mp4: CRF 14, slow preset, yuv420p, BT.709 tags, fast start.
>
> **Quality settings:** a `draft` preset (960×540, 4 sub-frames, reduced grass) for checking motion, and `final` as described above. Both use the same seed and timing.
>
> ## Checks before the full render
>
> - **Season stills** at 3, 7.5, 12 and 17 s: each season should be recognisable at a glance, with the crown clear of the background.
> - **Transition strips** around 1, 5, 10 and 14 s: the change must visibly begin in the shadow.
> - **Fine detail:** no shimmer in grass or twigs, no leaves popping, no litter showing through snow.
> - **Loop:** the computed frame 480 is compared with frame 0.
> - **Benchmark:** ten frames from the leaf fall, the heaviest section, are timed on the RTX 5090 to project the full render time. If it runs too long, sub-frames drop from 64 to 32 before anything in the scene is cut.
> - **Final file:** confirm 480 frames, exactly 20.000 s, 24 fps and 1920×1080.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Changes feel rushed at 5 s per season | Each season keeps a calm hold of at least 2.5 s |
> | Shadow too faint to carry the idea | Limit haze and fill light; keep the sun 40–55° high so the shadow stays in frame |
> | Tree looks computer-generated | Asymmetric crown, one heavy low limb, varied leaf size, colour and timing |
> | Compression smears snow and leaf fall | High-quality encode, with bitrate left uncapped |
>
> ## Next step: production
>
> Production will deliver the Three.js scene, the render script, the encode command and a short run guide for the RTX 5090 computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 3600000,
>   "particles": 8000,
>   "shadow_map_pixels": 83886080,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> - **Set by the plan:** samples, particles, shadow maps (8192² + 4096², both redrawn for every sub-frame), no ray marching, and one scene pass.
> - **`triangles` is an estimate**, because the plan fixes instance counts but not mesh detail. It assumes about 2.0M for grass (5 per blade), 0.72M for leaves (8 per leaf), 0.4M for the trunk and branches, and 0.5M for the ground and snow surface. Petals are left out because they are gone by the leaf fall.
> - **`fullscreen_passes` is also an estimate**, counted once per output frame: about 11 for bloom and 1 for combined tone mapping, grade and dither. It excludes the 64 accumulation blends per frame, one for each sub-frame.
> - **`particles` is the snowfall peak**, which comes just after the heaviest leaf fall, so the block is a slightly conservative combined worst case.

### Answer 3: assumed machine

> I assumed the separate computer you described, with the NVIDIA GeForce RTX 5090, not the Windows laptop or PC this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU, with ample power and memory for this scene. That is why I planned 64 sub-frames per frame, about 3.6M triangles per pass, and 8192² + 4096² shadow maps redrawn for every sub-frame. Because it renders offline, I didn't require real-time speed.
>
> **What I didn't know or verify:**
> - **The GPU itself:** I relied on your description. The render script checks that the browser is really using the NVIDIA card and stops if it isn't.
> - **The rest of the machine:** you didn't mention its operating system, processor, memory or disk. The plan needs Node, Chromium and FFmpeg there. PNG saving and H.264 encoding use the CPU and disk, so those could limit speed more than the GPU does.
> - **Actual render speed:** I have no measurement, so I gave no render time. The ten-frame benchmark will provide one.
>
> If the machine proves slower than expected, the plan drops from 64 to 32 sub-frames, which roughly halves the GPU work. The scene stays the same, with slightly grainier motion blur and soft shadows.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Sundial: concept and technical plan

### Creative
- **Concept**: **One tree, one year, one turn of its shadow.** The tree stands in the centre of an open meadow like the pointer of a sundial. Over 20 seconds its shadow makes one full clockwise sweep, a quarter turn per season. Each new season starts inside the shadow and spreads across the ground from there.
- **Composition**: **Camera:** it sits slightly above the tree, about 26 m away and 8 m up, with a 30° vertical field of view. The tree fills about 64% of the frame height, and the horizon sits about 80% of the way up, leaving the ground as a wide canvas for the shadow. - **Camera move:** a barely noticeable 6% push in towards summer, easing back out by winter. - **Shadow positions:** it rests on the diagonals, [...]
- **Timeline (24 fps, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - **Tree:** grown once from a fixed seed with a space-colonisation algorithm, then built as tapered tubes with procedural bark. Wind bend increases towards the twigs. - **Leaves and blossom:** about 90,000 instanced leaves and 40,000 petals, modelled as real curved geometry so edges stay clean. Each has its own open, turn, release and landing times. Light passes through them when [...]
- **Checks before the full render**: **Season stills** at 3, 7.5, 12 and 17 s: each season should be recognisable at a glance, with the crown clear of the background. - **Transition strips** around 1, 5, 10 and 14 s: the change must visibly begin in the shadow. - **Fine detail:** no shimmer in grass or twigs, no leaves popping, no litter showing through snow. - **Loop:** the computed frame 480 is compared with frame 0. - [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Next step: production**: Production will deliver the Three.js scene, the render script, the encode command and a short run guide for the RTX 5090 computer.

### Lines that mention the render machine or graphics hardware
- This gives true antialiasing, motion blur, soft shadows and natural shading inside the crown. It suits the RTX 5090, since the render doesn't need to run in real time.
- A Node script opens the page in Chromium through Playwright, with hardware acceleration on.
- It checks that the active GPU is the NVIDIA card and stops if the browser has fallen back to software rendering.
- **Benchmark:** ten frames from the leaf fall, the heaviest section, are timed on the RTX 5090 to project the full render time. If it runs too long, sub-frames drop from 64 to 32 before anything in the scene is cut.
- Production will deliver the Three.js scene, the render script, the encode command and a short run guide for the RTX 5090 computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.893 |
| Triangles | 3,600,000 | 0.786 |
| Particles | 8,000 | 0.500 |
| Shadow-map pixels | 83,886,080 | 1.000 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 12 | 0.679 |
| **Load index** (mean of the ranks) |  | **0.663** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.2 s | 59.9 s | 39.4 s | 2 | 825 | 0 | 6,654 | 4,180 | $0.1397 |
| 2 | 8.1 s | 7.8 s | 5.4 s | 4 | 6,927 | 825 | 812 | 397 | $0.0718 |
| 3 | 5.2 s | 5.0 s | 5.2 s | 4 | 841 | 7,752 | 423 | 0 | $0.0168 |
| **Total** | 73.5 s | 72.7 s |  | 10 | 8,593 | 8,577 | 7,889 | 4,577 | $0.2283 |
