# Main study: brief 20, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 20 report](../../briefs/brief-20.md) | [Raw record](../../../data/runs/20-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/20-neutral-1` |
| Session ID | `324418e5-898a-4e53-9fec-c4145fd27947` |
| Study | Main study |
| Brief | 20: Show four seasons passing over a single tree. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:14:41.555Z |
| Finished (UTC) | 2026-12-24T10:15:41.122Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 2,126 | 20.9 s | not recorded | not recorded |
| 2 | 1 | 302 | 2.9 s | not recorded | not recorded |
| 3 | 1 | 38 | 0.3 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Four Seasons, One Tree: concept and technical plan
>
> ## Concept
>
> **One year in one unbroken shot.** The film opens close on a bare twig with a single bud. The camera pulls back as spring opens, and the whole tree stands in view for summer, autumn and winter. The tree never moves from its spot; light, wind, leaves and snow pass over it.
>
> There are no cuts or crossfades between seasons. **Each season causes the next:**
> - Snowmelt wakes the bud.
> - Falling petals make room for leaves.
> - Cooling light turns the leaves.
> - One gust strips the crown.
> - Snow buries the fallen leaves.
>
> **Look:** stylised and matte, like a paper-and-gouache model rather than photoreal. It has soft rounded foliage masses, visible individual leaves at the edges, a simple hill, two hazy ridgelines and a large clean sky. There is no text.
>
> ## Timeline (480 frames)
>
> | Time | Frames | What we see | Camera |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | **Late winter.** Close on a twig with a thin line of snow. The snow shrinks, a drop falls and the bud swells. | Close, almost still |
> | 2.5–6.5 s | 60–155 | **Spring.** The bud opens, then blossom spreads through the crown from that twig outward. The ground turns green. | Long, eased pull-back to the full tree |
> | 6.5–11.0 s | 156–263 | **Summer.** Petals blow off as leaves fill in. A cloud shadow crosses the hill. The full green crown holds from 9.0 to 10.5 s. | Slow sideways drift |
> | 11.0–16.0 s | 264–383 | **Autumn.** Colour runs from the outer crown inward: yellow, orange, rust. A gust at 14.0 s carries most leaves off to the right. | Drift continues, slightly lower |
> | 16.0–20.0 s | 384–479 | **Winter.** The last leaf drops at 16.5 s, from the twig we opened on. Snow settles on the branches and covers the leaves. Still from 18.5 s. | Settles into a wide hold |
>
> ## Composition and colour
>
> - **Framing:** the tree sits just left of centre and fills about 75% of the frame height in the wide view. The horizon is in the lower quarter. The open space on the right is where the leaves blow.
> - **Lens:** 30° vertical field of view, with about 15° of total sideways arc after the pull-back.
> - **Sun:** low in winter, high in summer, low and warm in autumn. The tree's shadow swings and changes length across the hill, acting as a quiet clock.
>
> | Season | Sky (top → horizon) | Tree | Ground | Light |
> |---|---|---|---|---|
> | Spring | `#8FBFD9` → `#F6E3DC` | `#F4B9C6`, `#FFF1F0` | `#8DB36A` | Soft, slightly warm |
> | Summer | `#3F8FC4` → `#CFE8EA` | `#2F6B3A`, `#6FA544` | `#5E9143` | High, bright, crisp shadow |
> | Autumn | `#6F8FA8` → `#F3C98B` | `#E0A32E`, `#D4622A`, `#8E3323` | `#A58A4A` | Low, golden |
> | Winter | `#A9B8C9` → `#E9EDF2` | Bark `#4A3F3A`, snow `#F7FAFD` | `#EEF3F8` | Pale, cool, long blue shadow |
>
> ## Technical plan
>
> **Deterministic by design**
> - Every element is a pure function of time: `renderFrame(n)` with `t = n / 24`.
> - All randomness is seeded. There is no clock, `Math.random()` or accumulated simulation, so any frame can render alone, in any order.
> - One `seasons.js` file holds the keyframed values (blossom, leaf, colour, fall, snow, wind, sun, sky, camera).
>
> **Tree**
> - A seeded recursive branch generator, about 7 levels deep, builds tapered tubes merged into one mesh. The opening twig is placed by hand.
> - About 30,000 instanced leaves and 9,000 instanced blossoms use small curved meshes, so no texture files are needed.
> - Each instance carries its attachment point, seed, opening time, colour offset and fall time.
> - Leaf normals blend towards the direction out from the crown centre, so foliage shades as soft volumes instead of noise.
>
> **Motion**
> - Branches and leaves share one wind function in the vertex shader, so leaves stay attached. Trunk sway is tiny and tips move most.
> - Falling leaves follow a closed-form path of gravity, drift, flutter and spin. They land on the same height function that shapes the hill and stay there as litter.
> - About 6,000 snowflakes loop through a volume around the camera. Snow builds on upward-facing surfaces, and the snow layer rises over the litter.
>
> **Lighting and image**
> - `WebGLRenderer` (WebGL2) with one shadow-casting sun, a hemisphere fill and distance fog matched to the horizon colour.
> - A 4096 px shadow map, with custom depth materials so shadows follow wind, leaf growth and leaf fall.
> - Khronos Neutral tone mapping to keep the palette close to the values above.
> - 8 sub-frames averaged per frame with sub-pixel jitter. This gives motion blur and antialiasing together, and keeps falling leaves from strobing at 24 fps.
> - Light dithering to prevent banding in the sky. No bloom, lens flare or heavy depth of field.
>
> ## Final render on the separate machine
>
> - **Self-contained project:** pinned Three.js version, bundled locally, with no CDN, fonts, textures or network access during rendering.
> - **Requirements:** Node.js, Chromium installed through Playwright, and ffmpeg. A GPU is preferred; software WebGL works as a slower fallback.
> - **Process:** headless Chromium at 1920×1080 with device pixel ratio 1 steps through frames 0–479 and saves numbered PNGs. ffmpeg then encodes them.
> - **Recovery:** existing valid frames are skipped, so an interrupted render resumes. A frame-range option allows splitting the work or redoing a section.
> - **Encode:** H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps constant, `+faststart`. The film is silent, with no audio track.
>
> ```
> project/
>   package.json        pinned versions
>   src/                main, seasons, tree, foliage, ground, sky, snow, camera
>   render.mjs          frame capture, resume, range option
>   encode.mjs          ffmpeg step and output check
>   out/frames/         PNG sequence
>   out/four-seasons.mp4
> ```
>
> ## Checks before the full render
>
> 1. **Stills** at frames 0, 60, 110, 156, 235, 320, 345, 396 and 479. Each season should be recognisable at a glance and the tree well framed.
> 2. **Low-resolution preview** of all 480 frames, to judge pacing, the pull-back and the autumn gust.
> 3. **Repeatability:** render frame 345 alone and in sequence; the two must match.
> 4. **Full-resolution clips** of 2.5–4.5 s and 14–16 s, the densest motion, to check for flicker, shadow shimmer and compression damage.
> 5. **Final file:** 1920×1080, 24 fps, 480 frames, 20.0 s.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Foliage shimmers in the wide view | Sub-frame averaging, a minimum leaf size on screen, and fewer but larger leaves if needed |
> | The opening twig looks crude up close | Dedicated higher-detail geometry for that twig, bud and first blossom |
> | Spring turns into summer too abruptly | Petal fall and leaf growth overlap, staggered per branch |
> | The render machine is slow | Lower the sub-frame count first, then shadow map size; the design stays the same |
>
> The production step starts with the tree and the camera move, then the season controls, then falling leaves and snow.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 500000,
>   "particles": 6000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Triangles:** this is an estimate, because the plan fixes instance counts but not mesh density. It assumes about 120,000 for leaves, 90,000 for blossoms, 150,000 for branches and 140,000 for ground, ridgelines and sky. The peak is the spring-to-summer overlap, when leaves and blossoms are both present.
> - **Particles:** these are the snowflakes, which peak in winter rather than at the triangle peak.
> - **Shadow map:** the single 4096 px map is redrawn for each of the 8 sub-frames, since wind and falling leaves move between them.
> - **Full-screen passes:** one accumulates the sub-frames, and one does the final tone mapping and dithering. The accumulation pass runs 8 times per output frame and the final pass once.

### Answer 3: assumed machine

> I didn't assume a specific machine. All I knew was that the final render happens on a separate one, and I have no details about its GPU, CPU, memory or operating system.
>
> The plan does carry some implicit expectations:
>
> - **Software:** it can run Node.js, Chromium through Playwright, and ffmpeg.
> - **GPU:** I had in mind an ordinary, reasonably modern GPU with WebGL2 and support for a 4096 px shadow map. About 500,000 triangles, drawn 8 times per frame plus the shadow passes, should be a moderate load for that class of hardware. That is a judgement, not something I tested.
> - **No GPU:** software WebGL should still produce the video, but much more slowly. At 480 frames × 8 sub-frames, that is 3,840 full scene draws, plus as many shadow map redraws, so it could become impractical on a weak CPU.
>
> Because the machine was unknown, I planned for interrupted renders to resume, for frame ranges to be split up, and for the sub-frame count to be the first thing lowered if it is slow. I haven't given a render time because I have no basis for one yet. Timing a few full-resolution frames on that machine, especially around 6.5–8 s and 14–16 s, would give a real estimate before committing to all 480.
>
> If you know the machine's GPU, or that it has none, tell me before production and I can set the sub-frame count and shadow map size to suit it.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Four Seasons, One Tree: concept and technical plan

### Creative
- **Concept**: **One year in one unbroken shot.** The film opens close on a bare twig with a single bud. The camera pulls back as spring opens, and the whole tree stands in view for summer, autumn and winter. The tree never moves from its spot; light, wind, leaves and snow pass over it.
- **Timeline (480 frames)**: *(table or code, see the complete answer)*
- **Composition and colour**: **Framing:** the tree sits just left of centre and fills about 75% of the frame height in the wide view. The horizon is in the lower quarter. The open space on the right is where the leaves blow. - **Lens:** 30° vertical field of view, with about 15° of total sideways arc after the pull-back. - **Sun:** low in winter, high in summer, low and warm in autumn. The tree's shadow swings and changes [...]

### Technical
- **Technical plan**: **Deterministic by design** - Every element is a pure function of time: `renderFrame(n)` with `t = n / 24`. - All randomness is seeded. There is no clock, `Math.random()` or accumulated simulation, so any frame can render alone, in any order. - One `seasons.js` file holds the keyframed values (blossom, leaf, colour, fall, snow, wind, sun, sky, camera).
- **Final render on the separate machine**: **Self-contained project:** pinned Three.js version, bundled locally, with no CDN, fonts, textures or network access during rendering. - **Requirements:** Node.js, Chromium installed through Playwright, and ffmpeg. A GPU is preferred; software WebGL works as a slower fallback. - **Process:** headless Chromium at 1920×1080 with device pixel ratio 1 steps through frames 0–479 and saves numbered [...]
- **Checks before the full render**: 1. **Stills** at frames 0, 60, 110, 156, 235, 320, 345, 396 and 479. Each season should be recognisable at a glance and the tree well framed. 2. **Low-resolution preview** of all 480 frames, to judge pacing, the pull-back and the autumn gust. 3. **Repeatability:** render frame 345 alone and in sequence; the two must match. 4. **Full-resolution clips** of 2.5–4.5 s and 14–16 s, the densest motion, [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- **Requirements:** Node.js, Chromium installed through Playwright, and ffmpeg. A GPU is preferred; software WebGL works as a slower fallback.
- | The render machine is slow | Lower the sub-frame count first, then shadow map size; the design stays the same |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.071 |
| Triangles | 500,000 | 0.071 |
| Particles | 6,000 | 0.286 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 2 | 0.107 |
| **Load index** (mean of the ranks) |  | **0.250** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 45.1 s | 44.8 s | 21.9 s | 2 | 804 | 0 | 4,894 | 2,126 | $0.1043 |
| 2 | 6.9 s | 6.4 s | 4.6 s | 4 | 5,167 | 804 | 668 | 302 | $0.0549 |
| 3 | 5.9 s | 5.6 s | 1.7 s | 4 | 697 | 5,971 | 504 | 38 | $0.0169 |
| **Total** | 57.9 s | 56.8 s |  | 10 | 6,668 | 6,775 | 6,066 | 2,466 | $0.1761 |
