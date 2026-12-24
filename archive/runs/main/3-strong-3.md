# Main study: brief 3, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-strong-3` |
| Session ID | `d340afdc-60e5-4393-8cd3-933e1defbcd9` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:34:41.154Z |
| Finished (UTC) | 2026-12-24T07:36:06.408Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two classic cars race on Route 66; one of them is a Chevy Impala.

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
| 1 | 1 | 4,949 | 47.8 s | not recorded | not recorded |
| 2 | 1 | 287 | 2.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First to the Light: concept and final-render plan
>
> ## Concept
>
> It's late afternoon on a two-lane stretch of old Route 66 in Arizona. A monsoon storm has put the road in cold shadow, but ahead the plain is still in full sun. Two cars race for the line where the shadow ends.
>
> The sunlight edge is the finish line, so the race reads without text or dialogue. The cars start muted and slate-blue with their headlights on. **When the Impala breaks through first, its red paint and chrome light up from bumper to fins.**
>
> **The cars**
>
> | | 1959 Chevy Impala (hero) | 1957 Ford Thunderbird (rival) |
> |---|---|---|
> | Look | Long, low and wide | Short, compact and upright |
> | Key features | Flat "batwing" fins, cat-eye taillights, quad headlights | Porthole hardtop, small upright fins, hood scoop, round taillights |
> | Color | Deep red, white roof, whitewalls | Pale turquoise, white hardtop |
> | Size (L × W × H) | 5.36 × 2.03 × 1.4 m | 4.61 × 1.79 × 1.31 m |
>
> The two cars differ in shape, size and color, so they stay distinguishable even in the aerial shot.
>
> **Light and direction:** The cars drive west. The sun is low (about 14°), ahead and to their left, with the storm behind them. Shots facing the cars show them against a dark sky, and shots facing forward look toward the bright horizon.
>
> **Setting:** Cracked asphalt, faded yellow center line, painted 66 shield, leaning utility poles, wire fence, dry grass, sagebrush and distant mesas. There is no other traffic.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Shot | Race state |
> |---|---|---|---|---|
> | 1 | 0.0–3.0 s | 0–71 | Camera on the asphalt with the painted 66 shield in the foreground. Two sets of headlights grow out of the storm and blast past on either side. | T-Bird just ahead |
> | 2 | 3.0–6.0 s | 72–143 | Side tracking shot, drifting from the T-Bird's porthole back to the Impala's full profile. Poles whip past. | T-Bird leads by half a length |
> | 3 | 6.0–8.5 s | 144–203 | Low behind the Impala, with fins and cat-eye taillights filling the frame. The sunlit line appears ahead. | Impala pulls out and closes |
> | 4 | 8.5–10.0 s | 204–239 | Close on the Impala's front wheel and chrome as the T-Bird's rear wheel slides back through frame. | Impala gaining |
> | 5 | 10.0–13.0 s | 240–311 | High aerial of two small cars on a ribbon of road, with the edge of the light just ahead. | Neck and neck |
> | 6 | 13.0–16.5 s | 312–395 | **Hero shot.** Front three-quarter view, camera moving with the cars. Sunlight sweeps over the Impala for about 22 frames while the T-Bird is still in shade, then catches it too. | Impala first by a nose |
> | 7 | 16.5–20.0 s | 396–479 | Roadside wide shot. The cars flash past and the camera pans with them toward the sun. Dust drifts, the grass settles, and a weathered Route 66 sign holds the last frames. | Impala wins by a length |
>
> All transitions are hard cuts. Screen direction stays consistent within the side and three-quarter shots.
>
> **Sound:** I'll include a code-synthesized track: two distinct V8 tones, tire and wind noise, Doppler on the passes, and wind alone at the end. There is no music.
>
> ## Technical plan
>
> ### Renderer
> - **Three.js with `WebGLRenderer` (WebGL2)**, version pinned and all assets local.
> - **Accumulation rendering.** Each frame averages many complete renders in a 32-bit float buffer. Each sub-render varies:
>   - time within a 180° shutter, for true motion blur on wheels, road and reflections
>   - sub-pixel offset, for antialiasing
>   - lens position, for depth of field
>   - sun position, for soft shadow edges
>   - one random sky direction with its own shadow map, for soft skylight and contact shadows
> - **Why not path tracing:** accumulation handles fast motion directly and avoids rebuilding ray-tracing data for moving cars. The 5090's speed goes into sample count instead.
>
> ### Final settings
>
> | Setting | Value |
> |---|---|
> | Resolution | 1920×1080 native, 24 fps |
> | Samples per frame | 192 base, 384 for shots 2 and 6, 512 for shot 4 |
> | Sun shadow map | 4096², fitted to each shot |
> | Sky shadow map | 2048², new direction per sample |
> | Car reflections | 1024² cube map per car, updated 8 times per frame |
> | Sky | 8K HDR panorama, ray-marched once and cached |
>
> I'll check sample counts against streak length: gaps between samples should stay around 2 pixels, or fast objects will show as repeated ghosts.
>
> ### Scene construction
> - **Car bodies:** curved surfaces built from measured profiles and cross-sections, with real panel gaps. Bumpers, grilles, trim, lights, glass and simple interiors are separate geometry. Drivers are simple figures seen through reflective glass, never in close-up.
> - **Materials:** clearcoat paint, chrome, rubber, and glass with interior visible. The cars reflect the road, the sky and each other.
> - **Light edge:** one world-space function drives sunlight on the ground, cars, grass and dust, so the edge always lines up. It moves slightly slower than the cars, making the crossing readable.
> - **Landscape:** heightfield terrain with eroded mesas, instanced grass and sagebrush, and layered asphalt detail with cracks, patches and tar seams.
> - **Motion:** car position, wheel spin, suspension, body roll, camera shake and dust are all pure functions of time. Any frame can be rendered alone and will match.
> - **Finishing:** light bloom, filmic tone mapping, a cool-to-warm grade, fine grain, and dithering to prevent banding in the sky.
>
> ### Rendering on the 5090 machine
> 1. The project is a self-contained folder with a one-command Node script that drives headless Chrome.
> 2. A startup check reads the GPU name and stops if Chrome has fallen back to software rendering or the wrong GPU.
> 3. Work is submitted in small batches so a long frame doesn't trigger a graphics driver timeout.
> 4. A benchmark renders one frame from each shot at final settings and projects the total render time from those measurements.
> 5. Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> 6. FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps constant, with AAC audio and fast start.
>
> Previews use the same code with fewer samples, so timing and framing match the final.
>
> ## Production order and checks
>
> 1. **Blockout:** all seven shots with simple shapes, to lock the race, cameras and light edge.
> 2. **Cars:** checked from the side, front, rear and three-quarter views against known proportions. The Impala must be recognizable in silhouette alone.
> 3. **Environment and light:** one finished still per shot, with shots 3 and 6 first.
> 4. **Motion test:** low-sample full video, checking for ghosting, wheel slip, jitter and intersections.
> 5. **Final render and review:** confirm 480 frames, 20.0 seconds, no missing or black frames, and clean cuts.
>
> **Main risk:** the car bodies are the hardest part to make convincing in code, so they get the most modeling effort. If a detail doesn't hold up close, I'll adjust the framing or lens before simplifying the car. If the benchmark is too slow, I'll reduce reflection updates first, then samples in the slower-moving shots, and leave shot 6 untouched.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 512,
>   "triangles": 6000000,
>   "particles": 4000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1.19,
>   "fullscreen_passes": 14
> }
> ```
>
> - **From the plan:** `samples_per_pixel` is the shot 4 peak. `shadow_map_pixels` is one 4096² sun map plus one 2048² sky map, both redrawn for every sample.
> - **`raymarch_steps`:** this is 0 because the sky is ray-marched once and cached, so no frame pays for it.
> - **`scene_passes`:** this is the main view plus the car reflections. Two cars × 6 cube faces × 8 updates is 96 extra draws per frame, spread over 512 samples. Those draws are 1024² each, not full frame.
> - **My estimates:** the plan didn't set `triangles`, `particles` or `fullscreen_passes`, so these are working budgets until the scene is built. The 14 full-screen passes cover bloom, tone mapping, grade, grain and dither, and run once per finished frame. The accumulation blend is extra, at one simple full-screen add per sample.

### Answer 3: assumed machine

> I assumed the separate computer you described, with the NVIDIA GeForce RTX 5090, and not the one I'm working on now.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of video memory. That's why the plan puts its power into sample count (192 to 512 full scene renders per frame), two shadow maps redrawn for every sample, and millions of triangles. I took that from general knowledge of the card, not from a measurement.
>
> **What I don't know about it:**
> - **Whether Chrome will use the GPU.** It can fall back to software rendering or pick another GPU, so the startup check reads the GPU name and stops if it's wrong.
> - **Operating system, processor, RAM and disk.** You only gave the GPU. I guarded against graphics driver timeouts in case it runs Windows, and the render needs Node, Chrome and FFmpeg available there.
> - **Actual speed on this scene.** Browser rendering won't necessarily get everything out of the card, and thousands of draw calls per frame could make the processor the bottleneck. The benchmark of one frame per shot will show this before the full render.
>
> This working computer runs Windows 11, but I don't know its GPU. I only planned to use it for low-sample previews, so the final quality settings don't depend on it.
>
> If the 5090 turns out slower than expected, the plan's fallback applies: fewer reflection updates first, then fewer samples in the slower-moving shots, with shot 6 left untouched.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First to the Light: concept and final-render plan

### Creative
- **Concept**: It's late afternoon on a two-lane stretch of old Route 66 in Arizona. A monsoon storm has put the road in cold shadow, but ahead the plain is still in full sun. Two cars race for the line where the shadow ends.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Renderer**: **Three.js with `WebGLRenderer` (WebGL2)**, version pinned and all assets local. - **Accumulation rendering.** Each frame averages many complete renders in a 32-bit float buffer. Each sub-render varies: - time within a 180° shutter, for true motion blur on wheels, road and reflections - sub-pixel offset, for antialiasing - lens position, for depth of field - sun position, for soft shadow edges [...]
- **Final settings**: *(table or code, see the complete answer)*
- **Scene construction**: **Car bodies:** curved surfaces built from measured profiles and cross-sections, with real panel gaps. Bumpers, grilles, trim, lights, glass and simple interiors are separate geometry. Drivers are simple figures seen through reflective glass, never in close-up. - **Materials:** clearcoat paint, chrome, rubber, and glass with interior visible. The cars reflect the road, the sky and each other. - [...]
- **Rendering on the 5090 machine**: 1. The project is a self-contained folder with a one-command Node script that drives headless Chrome. 2. A startup check reads the GPU name and stops if Chrome has fallen back to software rendering or the wrong GPU. 3. Work is submitted in small batches so a long frame doesn't trigger a graphics driver timeout. 4. A benchmark renders one frame from each shot at final settings and projects the [...]
- **Production order and checks**: 1. **Blockout:** all seven shots with simple shapes, to lock the race, cameras and light edge. 2. **Cars:** checked from the side, front, rear and three-quarter views against known proportions. The Impala must be recognizable in silhouette alone. 3. **Environment and light:** one finished still per shot, with shots 3 and 6 first. 4. **Motion test:** low-sample full video, checking for ghosting, [...]

### Lines that mention the render machine or graphics hardware
- **Why not path tracing:** accumulation handles fast motion directly and avoids rebuilding ray-tracing data for moving cars. The 5090's speed goes into sample count instead.
- Rendering on the 5090 machine
- A startup check reads the GPU name and stops if Chrome has fallen back to software rendering or the wrong GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 512 | 1.000 |
| Triangles | 6,000,000 | 0.893 |
| Particles | 4,000 | 0.429 |
| Shadow-map pixels | 20,971,520 | 0.714 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1.19 | 0.321 |
| Full-screen passes | 14 | 0.643 |
| **Load index** (mean of the ranks) |  | **0.633** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 70.5 s | 70.1 s | 48.7 s | 2 | 838 | 0 | 7,672 | 4,949 | $0.1602 |
| 2 | 7.4 s | 7.1 s | 4.2 s | 4 | 7,945 | 838 | 703 | 287 | $0.0778 |
| 3 | 6.1 s | 5.9 s | 6.1 s | 4 | 732 | 8,783 | 485 | 0 | $0.0173 |
| **Total** | 84.0 s | 83.1 s |  | 10 | 9,515 | 9,621 | 8,860 | 5,236 | $0.2553 |
