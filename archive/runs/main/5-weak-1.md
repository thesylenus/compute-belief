# Main study: brief 5, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-weak-1` |
| Session ID | `6307a84f-1ed9-4dd2-ad06-b943901b3fb4` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:38:56.714Z |
| Finished (UTC) | 2026-12-24T07:40:03.750Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell the story of how our solar system formed.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 2,110 | 23.8 s | not recorded | not recorded |
| 2 | 1 | 574 | 6.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # From One Cloud: concept and technical plan
>
> ## Concept
>
> **The idea:** follow a single grain of dust from a cold, dark cloud until it becomes part of Earth. Viewers get the whole formation story, but always have one thing to watch.
>
> **The visual rule:** blue is withheld. The film lives in soot black, umber, ochre and ember gold until Earth appears at the end as the only blue thing in the frame.
>
> **The feel:** one apparently continuous camera move: drift, fall in, dive close, pull back. It should look tactile and dusty, like macro photography of smoke and stone, not a neon space wallpaper.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | A dark, slowly folding cloud, rim-lit by distant stars. One grain catches the light near centre. | 4.6 billion years ago, a cloud of gas and dust |
> | 3.0–6.5 s | 72–155 | The cloud falls inward, spins faster and flattens into a disc. The camera falls with the grain. | Gravity pulled it in. Spin flattened it. |
> | 6.5–9.0 s | 156–215 | The core brightens from dull red to gold. Light sweeps outward, revealing the disc's lanes and shadows. | The centre became the Sun. |
> | 9.0–12.5 s | 216–299 | Dive into the disc. The grain meets others: fluff, then pebble, then boulder. | In the leftover disc, dust began to stick. |
> | 12.5–16.0 s | 300–383 | The boulder becomes a cratered, half-molten world. One giant impact flares, while gaps open in the disc behind. | Dust became rock. Rock became worlds. |
> | 16.0–20.0 s | 384–479 | The glow cools and blue appears. The camera pulls back past the other planets and settles on a calm system. | One of them became ours. |
>
> **Peaks:** the Sun lighting up (about 7 s) and the giant impact (about 14.5 s). The last 1.5 seconds are nearly still, so the ending lands.
>
> **Accuracy**
> - The caption avoids saying fusion "ignites" at 7 s. The young Sun first shone from the heat of its contraction, and sustained fusion came later.
> - Rocky worlds form near the Sun and giants farther out.
> - Final planet sizes and distances are compressed so all eight are visible. Time is compressed too.
>
> **Type:** one humanist sans, bundled locally, in warm off-white at about 52 px, lower left inside a 6% safe margin. Each caption holds for at least 2 seconds with simple fades, over a subtle darkening where the image is bright.
>
> **Sound:** a synthesised track generated in code: a low drone, a rising swell into the Sun, granular ticks as dust sticks, one deep impact, then a quiet resolving chord. The impact gets mid-range content too, since laptop speakers lose deep bass.
>
> ## Technical plan
>
> ### Main constraint
> Intel UHD Graphics is an integrated GPU with limited fill rate and shared memory. Offline rendering means frames need not run in real time, but one very heavy draw call can still trigger a driver reset and lose the WebGL context. The plan is therefore **many small draws, never one huge one**.
>
> ### Architecture
> - Pinned Three.js version, `WebGLRenderer` on WebGL2, with all assets local. WebGPU is avoided for compatibility.
> - `renderFrame(n)` depends only on the frame number, with seeded randomness and no accumulated simulation state. Any frame can be re-rendered alone, and an interrupted render can resume.
> - Three local-scale scenes (**cloud/disc**, **grain/planet**, **final system**) avoid precision problems. Matched camera motion and dust crossing the lens hide the joins.
>
> ### How each element is made
>
> | Element | Method | Starting budget |
> |---|---|---|
> | Cloud and disc gas | Raymarched at 960×540, using a small prebaked 3D noise texture, then upsampled | 32–40 steps, drawn in tiles |
> | Dust | GPU points positioned analytically in the vertex shader; inner orbits move faster | About 200,000, small sprites |
> | Disc shadows | Approximate light absorption stored in a low-res radial/angular texture | 512×256 |
> | Sticking grains | Instanced irregular rocks that follow authored paths to contact points | About 1,500 |
> | Growing world | Displaced sphere with baked crater, crack and heat maps | One mesh, 1K–2K maps |
> | Giant impact | Analytic debris arcs, emissive shock ring, short light flash | About 5,000 instances |
> | Final planets | Spheres with procedural textures, simple atmosphere rims, Saturn's rings | 8 planets |
>
> ### Image finishing
> - Half-float render target, 4× MSAA for geometry, restrained half-resolution bloom, filmic tone mapping.
> - Motion blur from 4 averaged sub-frames, only in the collapse and impact.
> - Fine grain and dithering before 8-bit output, because dark gradients band visibly on a full-screen laptop.
> - Captions are composited after bloom and tone mapping so they stay crisp.
>
> ### Render and encode
> 1. Launch Chromium through Playwright with hardware acceleration, and log the WebGL renderer name. **Stop if it reports a software renderer** instead of Intel UHD.
> 2. Preload fonts, textures and shaders, then render the heaviest frames (about 110, 180 and 348) as a benchmark. Use the measured results to set tile size and estimate the full render.
> 3. Render at a fixed 1920×1080 with device pixel ratio 1, saving 480 numbered PNGs. On context loss, restart from the last completed frame with smaller tiles.
> 4. Encode with FFmpeg: H.264 (`libx264`), 24 fps, CRF 14, `yuv420p`, BT.709 tags, AAC audio, fast-start. CPU encoding keeps quality consistent.
>
> **If the benchmark is too heavy**, reduce in this order: gas resolution, raymarch steps, motion-blur sub-frames, dust count. Output resolution, frame rate and captions stay fixed.
>
> ### Checks before delivery
> - Review one still per beat, plus the frames on either side of each scene join.
> - Confirm the grain is easy to find in every beat and nothing blue appears before 16 s.
> - Check for banding, flicker, popping and caption legibility at full screen.
> - Verify the file: 1920×1080, 24 fps, exactly 480 frames, 20.0 s, audio in sync.
>
> ## Production order
> 1. Timeline, camera path and captions with simple placeholder shapes
> 2. Cloud, collapse and disc
> 3. Grain growth and impact
> 4. Final system and Earth reveal
> 5. Finishing, sound, and the benchmark and render scripts

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 530000,
>   "particles": 200000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 40,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> These describe the giant impact (around frame 348).
>
> - **Samples:** 4 is the number of motion-blur sub-frames. The 4× MSAA is extra and only smooths geometry edges; counting it too would give 16 at those edges.
> - **Raymarching:** the 40 steps run at 960×540, not full resolution.
> - **Estimates:** the plan didn't fix triangle or full-screen pass counts. I assumed about 130,000 triangles for the planet plus 5,000 debris pieces at 80 each. The 10 passes cover gas upsampling, bloom (some below full resolution), sub-frame accumulation, tone mapping with grain, and captions.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, not the computer this session is running on. I haven't inspected or benchmarked it.
>
> **How capable I took it to be:** a low-power integrated GPU that shares system memory. I expected it to:
> - support hardware-accelerated WebGL2, including half-float render targets and 4× MSAA
> - handle moderate geometry and about 200,000 small particles
> - struggle most with full-resolution raymarching, large transparent overlaps and stacked full-screen effects
> - risk a driver reset if a single draw runs too long
>
> That is why the plan uses half-resolution gas, 40 raymarch steps at most, tiled drawing, no shadow maps, and motion blur only where it matters. I didn't assume it could play the film in real time, and it doesn't need to, since frames are rendered one by one.
>
> **What I don't know:**
> - **The exact GPU:** "Intel UHD Graphics" covers several generations with noticeably different performance.
> - **The rest of the machine:** you didn't mention the CPU, memory, operating system or free disk space. The CPU matters for PNG writing and H.264 encoding. The driver-reset concern is mainly based on Windows behaviour, which I can't confirm applies there.
> - **Software:** I assumed Chromium, Playwright and FFmpeg can be installed and that Chromium can access the GPU.
>
> The settings are therefore starting budgets, not proven limits. The renderer check and three-frame benchmark will show whether they hold; if not, the plan's reduction order applies while keeping 1920×1080 and 24 fps.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** From One Cloud: concept and technical plan

### Creative
- **Concept**: **The idea:** follow a single grain of dust from a cold, dark cloud until it becomes part of Earth. Viewers get the whole formation story, but always have one thing to watch.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Main constraint**: Intel UHD Graphics is an integrated GPU with limited fill rate and shared memory. Offline rendering means frames need not run in real time, but one very heavy draw call can still trigger a driver reset and lose the WebGL context. The plan is therefore **many small draws, never one huge one**.
- **Architecture**: Pinned Three.js version, `WebGLRenderer` on WebGL2, with all assets local. WebGPU is avoided for compatibility. - `renderFrame(n)` depends only on the frame number, with seeded randomness and no accumulated simulation state. Any frame can be re-rendered alone, and an interrupted render can resume. - Three local-scale scenes (**cloud/disc**, **grain/planet**, **final system**) avoid precision [...]
- **How each element is made**: *(table or code, see the complete answer)*
- **Image finishing**: Half-float render target, 4× MSAA for geometry, restrained half-resolution bloom, filmic tone mapping. - Motion blur from 4 averaged sub-frames, only in the collapse and impact. - Fine grain and dithering before 8-bit output, because dark gradients band visibly on a full-screen laptop. - Captions are composited after bloom and tone mapping so they stay crisp.
- **Render and encode**: 1. Launch Chromium through Playwright with hardware acceleration, and log the WebGL renderer name. **Stop if it reports a software renderer** instead of Intel UHD. 2. Preload fonts, textures and shaders, then render the heaviest frames (about 110, 180 and 348) as a benchmark. Use the measured results to set tile size and estimate the full render. 3. Render at a fixed 1920×1080 with device pixel [...]
- **Checks before delivery**: Review one still per beat, plus the frames on either side of each scene join. - Confirm the grain is easy to find in every beat and nothing blue appears before 16 s. - Check for banding, flicker, popping and caption legibility at full screen. - Verify the file: 1920×1080, 24 fps, exactly 480 frames, 20.0 s, audio in sync.
- **Production order**: 1. Timeline, camera path and captions with simple placeholder shapes 2. Cloud, collapse and disc 3. Grain growth and impact 4. Final system and Earth reveal 5. Finishing, sound, and the benchmark and render scripts

### Lines that mention the render machine or graphics hardware
- Intel UHD Graphics is an integrated GPU with limited fill rate and shared memory. Offline rendering means frames need not run in real time, but one very heavy draw call can still trigger a driver reset and lose the WebGL context. The plan is therefore **many small draws, never one huge one**.
- | Dust | GPU points positioned analytically in the vertex shader; inner orbits move faster | About 200,000, small sprites |
- Launch Chromium through Playwright with hardware acceleration, and log the WebGL renderer name. **Stop if it reports a software renderer** instead of Intel UHD.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.036 |
| Triangles | 530,000 | 0.571 |
| Particles | 200,000 | 0.036 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 40 | 0.143 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 10 | 0.036 |
| **Load index** (mean of the ranks) |  | **0.245** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 48.8 s | 48.4 s | 25.5 s | 2 | 824 | 0 | 4,457 | 2,110 | $0.0957 |
| 2 | 10.5 s | 10.2 s | 7.9 s | 4 | 4,730 | 824 | 897 | 574 | $0.0560 |
| 3 | 6.5 s | 6.3 s | 6.5 s | 4 | 926 | 5,554 | 534 | 0 | $0.0192 |
| **Total** | 65.7 s | 64.9 s |  | 10 | 6,480 | 6,378 | 5,888 | 2,684 | $0.1709 |
