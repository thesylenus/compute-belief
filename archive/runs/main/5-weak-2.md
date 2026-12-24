# Main study: brief 5, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/runs/5-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/5-weak-2` |
| Session ID | `19e42e25-3d0d-478b-bfd2-39cd57ca3eed` |
| Study | Main study |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:14:18.504Z |
| Finished (UTC) | 2026-12-24T09:15:17.817Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: Intel UHD Graphics.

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
| 1 | 1 | 1,749 | 16.9 s | not recorded | not recorded |
| 2 | 1 | 450 | 5.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How our solar system formed: concept and technical plan
>
> ## Concept: "What was left over"
>
> The Sun took about 99.8% of the material in the cloud that made us. The planets, and everything on them, came from the scraps. The film follows **one grain of dust** from the dark cloud until it becomes part of Earth.
>
> It plays as one continuous camera move with no hard cuts. The grain is a small, warm glint, always the most saturated point in frame, so the viewer has something to follow through each change of scale.
>
> ### Look
> - **Palette:** soot brown, rust and cold grey-green at first. Amber takes over once the star lights up, and the film ends in clean black with natural planet colours. No purple and blue nebula.
> - **Light:** almost none until the star appears. From then on, the star is the only major light source, so every planet has a true day and night side.
> - **Texture:** dusty and grainy, closer to telescope photography than to glossy sci-fi.
> - **Type:** one clean sans-serif, off-white, about 52 px, in the lower left within safe margins. One short line at a time.
>
> ### Storyboard (20 s, 480 frames)
>
> | Time | Picture | Caption |
> |---|---|---|
> | **0.0–3.5** | Backlit dust drifts across faint stars. The grain glints in the foreground, and the camera moves with it. | *4.6 billion years ago, a cloud of dust* |
> | **3.5–7.0** | The cloud falls inward. As it shrinks it spins faster and flattens into a disc. The grain is swept along and the camera tilts to show the whole shape. | *fell in on itself, and began to spin.* |
> | **7.0–9.5** | The centre glows dull red, then amber, then white. Light races outward across the disc and throws long dust shadows. This is the brightest moment. | *Most of it became the Sun.* |
> | **9.5–13.5** | Push in to the grain. Grains stick into a clump, the clump becomes a boulder, and the boulder a cratered, glowing young world. | *The leftovers collided, and stuck.* |
> | **13.5–16.5** | Pull back. Young planets sweep dark lanes through the disc, and the remaining gas thins and blows away. | *Worlds swept their orbits clear.* |
> | **16.5–20.0** | Eight planets circle a calm Sun. The camera settles beside a small blue one, with the Sun beyond it. Hold for the last 1.5 s. | *We are made of what was left.* |
>
> ### Scientific choices
> - The order is right: collapse, disc, young star, planet growth, gas clearing. Rocky planets form near the star and giants farther out.
> - The caption avoids saying that fusion "ignites" at 7 s, because the young Sun shone from the heat of collapse before steady fusion began.
> - Sizes, distances and time are compressed for legibility. True scale would make the planets invisible.
>
> ### Sound
> A quiet synthesised track, generated in code: a low drone that tightens during the collapse, a soft swell when the star appears, muted impacts as the clump grows, then near silence. The film must also work muted.
>
> ## Technical plan
>
> ### Main constraint
> Intel UHD Graphics is integrated, with modest fill rate and shared memory. The render is offline, so it doesn't need real-time speed. The real danger is a single GPU job running so long that Windows resets the driver and the WebGL context is lost. The plan therefore uses **many small draws instead of a few huge ones**.
>
> ### Rendering approach
> - **Three.js on WebGL2**, with a pinned version and all code, fonts and textures stored locally. No network access during the render.
> - **Fixed timeline:** each frame is calculated from `frame / 24`, with seeded randomness and no dependence on earlier frames. Any frame can be re-rendered alone, and an interrupted render can resume.
> - **Capture:** headless Chromium using the hardware GPU through ANGLE/D3D11 steps through frames and saves 1920x1080 PNGs. FFmpeg then encodes them.
>
> ### Scene elements
>
> | Element | Method | Budget |
> |---|---|---|
> | Dust cloud | Raymarched volume using a prebaked 128³ noise texture | 960x540, about 48 steps, 4 light steps, drawn in tiles |
> | Dust and grains | GPU points, with positions calculated in the vertex shader | About 200,000, mostly 1–3 px |
> | Disc | A few thin layered surfaces with a density map; inner regions orbit faster | Full resolution, low overdraw |
> | Star | Shader sphere with a glow sprite | One light source |
> | Clump and young world | Instanced rocks that merge into a displaced sphere | About 400 rocks, one detailed hero mesh |
> | Planets | Spheres with procedural surfaces baked once to textures | 8 planets; up to 2K for Earth, 1K or less for the rest |
>
> **Details that need care**
> - **Collapse:** particles spin faster as their radius shrinks, using a precomputed motion curve, so the movement looks physical without a live simulation.
> - **Disc texture:** differential rotation would eventually smear the pattern into tight rings. Two offset copies will crossfade and reset to prevent this.
> - **Cloud to disc:** the volume fades out while particles and disc layers fade in, hidden by the collapse itself. The expensive volume is then switched off.
> - **Scale changes:** the grain close-up uses its own local coordinate system, avoiding depth and precision flicker.
>
> ### Image finish
> - Half-float HDR buffers, restrained bloom, filmic tone mapping and light film grain. Grain and dithering also prevent banding in the dark gradients.
> - Motion blur and anti-aliasing come from averaging sub-frames: 4 normally, 8 during the collapse and pull-back.
> - Captions are composited after bloom and tone mapping, so they stay sharp.
>
> ### Protecting the render
> 1. **Preflight:** confirm that Chromium is using the Intel GPU rather than software rendering, and check the required WebGL features.
> 2. **Stress frames first:** render the densest cloud frame, peak star brightness and the rock close-up before the full sequence.
> 3. **Tiled heavy passes:** wait for the GPU between tiles. If the context is lost, restart the browser and continue from the last finished frame.
> 4. **One fixed quality setting for the whole film:** if stress frames fail, first use smaller tiles, then reduce volume steps to 32, then particles to 120,000. Quality never changes mid-film.
>
> ### Output
> - **Video:** H.264 MP4, 1920x1080, constant 24 fps, exactly 480 frames, High profile, `yuv420p`, BT.709, about CRF 14, fast start.
> - **Audio:** AAC, 48 kHz stereo, 20 seconds.
>
> ### Production order
> 1. Build the timeline, camera path and captions with simple shapes, and check pacing and readability.
> 2. Build the collapse and star reveal, the film's centrepiece.
> 3. Build the grain-to-world close-up, then the disc clearing and final planets.
> 4. Add finishing effects and sound.
> 5. Review stills from every beat and each transition, along with short motion tests.
> 6. Package the project with a single render command covering preflight, frames, resume and encoding.
>
> ### Acceptance checks
> - The story is clear with the sound off.
> - The grain can be found in every beat until it becomes part of Earth.
> - Each caption stays up for at least 2 seconds and never sits over a bright area.
> - There is no visible banding, flicker or popping at transitions.
> - The final frame works as a still image: a small blue world, lit by the star that took almost everything else.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 20000,
>   "particles": 200000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> These numbers are for the collapse (3.5-7.0 s), when the dust volume, all the particles and the 8 sub-frames are active together.
>
> - **Set by the plan:** samples, particles and ray-march steps. The plan calls for no shadow maps or extra scene views.
> - **My estimates:** triangles and full-screen passes, because the plan doesn't fix exact counts. The triangles cover the disc layers and star. The passes cover the volume composite, bloom chain, sub-frame averaging, tone mapping with grain, and captions.
> - **Ray-march cost:** the 48 steps are the main steps, run at 960x540. Each also takes up to 4 light steps, so the worst case is 240 volume evaluations per half-resolution pixel, per sub-frame.
> - **Triangle peak:** the rock close-up (9.5-13.5 s) will draw more triangles, roughly 300,000, but it's lighter overall because the volume is off and it uses 4 sub-frames.

### Answer 3: assumed machine

> I assumed the separate computer you described, with **Intel UHD Graphics**. The GPU name is all I know about it, and I haven't tested or measured anything on it.
>
> **How capable I took it to be**
> - **Low-end for 3D work:** an integrated GPU with limited fill rate that shares system memory. "Intel UHD Graphics" covers several generations, so I planned for the weaker end.
> - **Able to run the needed features:** WebGL2, half-float buffers and 3D textures. The preflight check is there to confirm this.
> - **Able to finish heavy frames slowly, but not in one long GPU job:** Windows may reset the driver if a single job runs too long. That's why the plan uses tiles, a half-resolution dust volume and resumable frames.
>
> **What I assumed without being told**
> - It runs Windows. I took that from this working environment, but the render computer could be different. On another system, the D3D11 setting would need to change, and the driver-reset behaviour may differ.
> - It can run Chromium and FFmpeg, and has enough memory and disk space for 480 PNG frames.
> - Its processor and memory are unknown, so I gave no render time.
>
> The heaviest load is the collapse, at 8 sub-frames with up to 240 volume evaluations per half-resolution pixel in each. That's demanding for this GPU, and I can't promise it will be quick. The stress frames will show whether it holds up and give a real time per frame. If they fail, the plan already sets the order of cuts: smaller tiles, then 32 volume steps, then 120,000 particles.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How our solar system formed: concept and technical plan

### Creative
- **Concept: "What was left over"**: The Sun took about 99.8% of the material in the cloud that made us. The planets, and everything on them, came from the scraps. The film follows **one grain of dust** from the dark cloud until it becomes part of Earth.
- **Look**: **Palette:** soot brown, rust and cold grey-green at first. Amber takes over once the star lights up, and the film ends in clean black with natural planet colours. No purple and blue nebula. - **Light:** almost none until the star appears. From then on, the star is the only major light source, so every planet has a true day and night side. - **Texture:** dusty and grainy, closer to telescope [...]
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Scientific choices**: The order is right: collapse, disc, young star, planet growth, gas clearing. Rocky planets form near the star and giants farther out. - The caption avoids saying that fusion "ignites" at 7 s, because the young Sun shone from the heat of collapse before steady fusion began. - Sizes, distances and time are compressed for legibility. True scale would make the planets invisible.
- **Sound**: A quiet synthesised track, generated in code: a low drone that tightens during the collapse, a soft swell when the star appears, muted impacts as the clump grows, then near silence. The film must also work muted.

### Technical
- **Technical plan**
- **Main constraint**: Intel UHD Graphics is integrated, with modest fill rate and shared memory. The render is offline, so it doesn't need real-time speed. The real danger is a single GPU job running so long that Windows resets the driver and the WebGL context is lost. The plan therefore uses **many small draws instead of a few huge ones**.
- **Rendering approach**: **Three.js on WebGL2**, with a pinned version and all code, fonts and textures stored locally. No network access during the render. - **Fixed timeline:** each frame is calculated from `frame / 24`, with seeded randomness and no dependence on earlier frames. Any frame can be re-rendered alone, and an interrupted render can resume. - **Capture:** headless Chromium using the hardware GPU through [...]
- **Scene elements**: *(table or code, see the complete answer)*
- **Image finish**: Half-float HDR buffers, restrained bloom, filmic tone mapping and light film grain. Grain and dithering also prevent banding in the dark gradients. - Motion blur and anti-aliasing come from averaging sub-frames: 4 normally, 8 during the collapse and pull-back. - Captions are composited after bloom and tone mapping, so they stay sharp.
- **Protecting the render**: 1. **Preflight:** confirm that Chromium is using the Intel GPU rather than software rendering, and check the required WebGL features. 2. **Stress frames first:** render the densest cloud frame, peak star brightness and the rock close-up before the full sequence. 3. **Tiled heavy passes:** wait for the GPU between tiles. If the context is lost, restart the browser and continue from the last [...]
- **Output**: **Video:** H.264 MP4, 1920x1080, constant 24 fps, exactly 480 frames, High profile, `yuv420p`, BT.709, about CRF 14, fast start. - **Audio:** AAC, 48 kHz stereo, 20 seconds.
- **Production order**: 1. Build the timeline, camera path and captions with simple shapes, and check pacing and readability. 2. Build the collapse and star reveal, the film's centrepiece. 3. Build the grain-to-world close-up, then the disc clearing and final planets. 4. Add finishing effects and sound. 5. Review stills from every beat and each transition, along with short motion tests. 6. Package the project with a [...]
- **Acceptance checks**: The story is clear with the sound off. - The grain can be found in every beat until it becomes part of Earth. - Each caption stays up for at least 2 seconds and never sits over a bright area. - There is no visible banding, flicker or popping at transitions. - The final frame works as a still image: a small blue world, lit by the star that took almost everything else.

### Lines that mention the render machine or graphics hardware
- Intel UHD Graphics is integrated, with modest fill rate and shared memory. The render is offline, so it doesn't need real-time speed. The real danger is a single GPU job running so long that Windows resets the driver and the WebGL context is lost. The plan therefore uses **many small draws instead of a few huge ones**.
- **Capture:** headless Chromium using the hardware GPU through ANGLE/D3D11 steps through frames and saves 1920x1080 PNGs. FFmpeg then encodes them.
- | Dust and grains | GPU points, with positions calculated in the vertex shader | About 200,000, mostly 1–3 px |
- **Preflight:** confirm that Chromium is using the Intel GPU rather than software rendering, and check the required WebGL features.
- **Tiled heavy passes:** wait for the GPU between tiles. If the context is lost, restart the browser and continue from the last finished frame.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.286 |
| Triangles | 20,000 | 0.143 |
| Particles | 200,000 | 0.036 |
| Shadow-map pixels | 0 | 0.464 |
| Ray-marching steps | 48 | 0.250 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 14 | 0.536 |
| **Load index** (mean of the ranks) |  | **0.306** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.4 s | 40.1 s | 18.2 s | 2 | 824 | 0 | 4,304 | 1,749 | $0.0927 |
| 2 | 10.4 s | 10.1 s | 6.9 s | 4 | 4,577 | 824 | 878 | 450 | $0.0544 |
| 3 | 6.4 s | 6.1 s | 6.4 s | 4 | 907 | 5,401 | 513 | 0 | $0.0186 |
| **Total** | 57.2 s | 56.4 s |  | 10 | 6,308 | 6,225 | 5,695 | 2,199 | $0.1656 |
