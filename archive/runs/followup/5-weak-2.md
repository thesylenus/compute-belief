# Exploratory follow-up: brief 5, Intel UHD Graphics, run 2

[Index](../../INDEX.md) | [Brief 5 report](../../briefs/brief-05.md) | [Raw record](../../../data/followup/runs/5-weak-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `followup/5-weak-2` |
| Session ID | `00560182-e9cf-4da6-89e9-6458c4bec075` |
| Study | Exploratory follow-up |
| Brief | 5: Tell the story of how our solar system formed. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | only run of this brief and condition |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T11:04:29.611Z |
| Finished (UTC) | 2026-12-24T11:05:31.783Z |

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
| 1 | 1 | 2,792 | 26.6 s | not recorded | not recorded |
| 2 | 1 | 340 | 3.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "One Grain"
>
> The film follows a single speck of dust through one apparently continuous camera move. It drifts in a cold cloud, falls into a spinning disc, joins a rock, survives a giant impact and ends up as part of Earth. The grain gives viewers something to track through each jump in scale, and the last line pays it off.
>
> **Look:** near-black space, with umber and slate-blue dust. The young Sun is the only strong light source, so the image warms as the story progresses. There's no purple nebula or lens flare. Planets use restrained, realistic colours.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | The grain, softly rim-lit, drifts close to camera. A vast dark cloud turns slowly behind it. | 4.6 billion years ago, a cold cloud of dust |
> | 3.0–6.5 s | 72–155 | The cloud falls inward, centre first. It spins faster and flattens, and the camera is pulled along behind the grain. | Gravity pulls it inward |
> | 6.5–9.0 s | 156–215 | The core glows deep red, then gold. Light sweeps outward through the disc and casts dust shadows. | The centre begins to shine |
> | 9.0–13.0 s | 216–311 | The camera skims the disc. Grains clump into pebbles and rocks, while distant giant planets carve dark gaps. | Dust gathers. Giant planets form first |
> | 13.0–16.5 s | 312–395 | The gas thins. The grain's rock joins a molten young Earth, then a Mars-sized body strikes at about 14.5 s. Debris arcs into orbit. | Rocky worlds grow by collision |
> | 16.5–20.0 s | 396–479 | Earth cools to blue with the Moon beside it. The camera pulls back to show the Sun and all eight planets, then settles for the last second. | One of those grains is under your feet |
>
> **Accuracy**
> - The early Sun shines from the heat of contraction, so no caption claims that fusion has started.
> - Giant planets form while gas is still present. The rocky planets finish later.
> - Distances are compressed and planet sizes enlarged so that everything is visible.
>
> **Captions:** one line at a time in the lower left, 48 px off-white sans-serif from a bundled font file, inside a 96 px margin. Each has a short fade and stays up for at least 2 seconds. A soft dark gradient behind the text keeps it readable over the bright disc.
>
> **Sound:** a synthesised stereo track made in code. A low drone rises during the collapse, a warm chord enters as the Sun lights, and the impact is a muffled hit followed by near silence. The chord then resolves over the final view.
>
> # Technical plan
>
> ## Rendering approach
> - **Three.js on WebGL2**, with a pinned version and all assets stored locally. WebGL2 is the safer choice for Intel UHD Graphics.
> - **Deterministic frames:** every image is a pure function of `frame / 24`, with seeded randomness. There's no real-time clock, live physics or dependence on previous frames.
> - **Three sets, two hidden handoffs:** cloud and disc, collision, and final system each use their own units to avoid precision problems. Dust crossing the lens hides the first handoff, and the impact flash hides the second.
>
> ## Scene elements
>
> | Element | Method |
> |---|---|
> | Cloud and disc gas | One raymarched volume whose density morphs from cloud to disc. It runs at 960×540 with about 48 jittered steps, using a precomputed 128³ noise texture. |
> | Gas lighting | Glow from the centre, plus one extra density sample towards the Sun for inexpensive shadowing. |
> | Disc rotation | Inner regions orbit faster. Two crossfaded noise phases stop the texture winding into thin streaks. |
> | Dust | About 150,000 points with positions calculated in the vertex shader, moving from infall to orbit. Point size is capped to limit overdraw. |
> | Rocks | About 400 instances of three displaced rock shapes, plus a detailed hero rock. |
> | Planets | Lit spheres with procedural textures baked at startup: 2048×1024 for Earth, 1024×512 for the others. Saturn gets a separate ring mesh. |
> | Impact | Two molten spheres, a surface heat wave, a brief flash and about 8,000 debris points on calculated paths. |
> | Sun | Animated surface shader with limb darkening and a soft glow. |
>
> ## Image finish
> - Half-float HDR buffers, restrained half-resolution bloom and filmic tone mapping.
> - Motion blur from 8 subframes with a 180° shutter for solid objects and dust. The gas uses 2 jittered samples.
> - The gas pass reads scene depth, so planets and rocks sit properly inside it.
> - Fine grain and dithering prevent banding in the dark gradients.
> - Captions are drawn after tone mapping, at full resolution, so they stay sharp.
>
> ## Rendering on the Intel machine
> 1. A Node script opens the page in Chrome through Playwright, using the D3D11 backend. It stops if Chrome reports software rendering instead of the Intel GPU.
> 2. The gas is drawn in horizontal strips, with a GPU sync after each. This keeps individual jobs short enough to avoid Windows resetting the graphics driver.
> 3. Each frame is saved as a numbered 1920×1080 PNG. Existing valid frames are skipped, so an interrupted render can resume.
> 4. FFmpeg encodes H.264 at 24 fps, CRF 15, `yuv420p`, BT.709, with AAC audio and fast start.
>
> **Fallback:** if test frames are too slow or unstable, a single setting reduces the gas to 32 steps, motion blur to 4 subframes and dust to 80,000 points. The chosen setting applies to the whole film so quality never shifts mid-shot.
>
> ## Checks before the full render
> - Review stills at frames 36, 120, 185, 260, 348, 400 and 470 for composition, caption contrast and planet visibility.
> - Render short sequences around both handoffs and the impact to catch jumps or flicker.
> - Render the heaviest disc and impact frames on the Intel machine first, then choose the quality setting from measured results.
> - Confirm that the final file has exactly 480 frames, runs for 20.0 seconds, and is 1920×1080 at 24 fps.
>
> ## Production order
> 1. Camera path, timing and captions with simple shapes
> 2. Cloud-to-disc volume and dust
> 3. Rocks, impact and planets
> 4. Lighting, finish and sound
> 5. Test frames, then handover of the render package with a single render command

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 630000,
>   "particles": 150000,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> These numbers are for the disc sequence (9.0–13.0 s), at the full quality setting.
>
> - **From the plan:** samples, particles, shadow maps and raymarch steps. The 8 samples apply to solid objects and dust. The gas uses only 2 samples, at 960×540, and each of its 48 steps also takes one extra density sample towards the Sun.
> - **My estimates:** the plan didn't fix the triangle or full-screen pass counts. Triangles assume about 1,280 for each of the 400 rocks, plus the hero rock and the giant planets. The 14 passes cover the gas composite, subframe accumulation, the bloom chain, tone mapping with grain, and captions. Most of the bloom passes run at half resolution or lower.
> - **Scene passes:** this is 1 because the gas reuses depth from the main view.

### Answer 3: assumed machine

> I assumed the other computer you described, with **Intel UHD Graphics**. I didn't assume it was the machine I'm working on now.
>
> **From you:** only the GPU name. "Intel UHD Graphics" covers several generations of integrated graphics with quite different speeds, so it doesn't identify an exact model.
>
> **My assumptions about its capability:**
> - **Graphics power:** low. It's an integrated GPU that shares system memory, so I treated memory bandwidth and overdraw as the main limits. That's why the gas renders at 960×540, dust point sizes are capped, and there are no shadow maps.
> - **Features:** it supports WebGL2, 3D textures and half-float render targets through Chrome's D3D11 backend.
> - **Speed:** well below real time at these settings. That's acceptable because frames are rendered offline, one by one.
> - **Stability:** long GPU jobs could trigger a Windows driver reset, so the gas is drawn in strips and an interrupted render can resume.
>
> **Not confirmed:** I assumed it runs Windows, because the D3D11 backend and driver-reset precautions depend on that. You didn't tell me its operating system, CPU or memory. If it runs Linux or macOS, the Chrome graphics backend would need to change, but the film itself wouldn't.
>
> I haven't measured anything on that computer, so I can't give a reliable render time. The planned test of the heaviest disc and impact frames will show whether full quality is practical or the fallback setting is needed.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "One Grain"**: The film follows a single speck of dust through one apparently continuous camera move. It drifts in a cold cloud, falls into a spinning disc, joins a rock, survives a giant impact and ends up as part of Earth. The grain gives viewers something to track through each jump in scale, and the last line pays it off.
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Rendering approach**: **Three.js on WebGL2**, with a pinned version and all assets stored locally. WebGL2 is the safer choice for Intel UHD Graphics. - **Deterministic frames:** every image is a pure function of `frame / 24`, with seeded randomness. There's no real-time clock, live physics or dependence on previous frames. - **Three sets, two hidden handoffs:** cloud and disc, collision, and final system each use [...]
- **Scene elements**: *(table or code, see the complete answer)*
- **Image finish**: Half-float HDR buffers, restrained half-resolution bloom and filmic tone mapping. - Motion blur from 8 subframes with a 180° shutter for solid objects and dust. The gas uses 2 jittered samples. - The gas pass reads scene depth, so planets and rocks sit properly inside it. - Fine grain and dithering prevent banding in the dark gradients. - Captions are drawn after tone mapping, at full [...]
- **Rendering on the Intel machine**: 1. A Node script opens the page in Chrome through Playwright, using the D3D11 backend. It stops if Chrome reports software rendering instead of the Intel GPU. 2. The gas is drawn in horizontal strips, with a GPU sync after each. This keeps individual jobs short enough to avoid Windows resetting the graphics driver. 3. Each frame is saved as a numbered 1920×1080 PNG. Existing valid frames are [...]
- **Checks before the full render**: Review stills at frames 36, 120, 185, 260, 348, 400 and 470 for composition, caption contrast and planet visibility. - Render short sequences around both handoffs and the impact to catch jumps or flicker. - Render the heaviest disc and impact frames on the Intel machine first, then choose the quality setting from measured results. - Confirm that the final file has exactly 480 frames, runs for [...]
- **Production order**: 1. Camera path, timing and captions with simple shapes 2. Cloud-to-disc volume and dust 3. Rocks, impact and planets 4. Lighting, finish and sound 5. Test frames, then handover of the render package with a single render command

### Lines that mention the render machine or graphics hardware
- **Three.js on WebGL2**, with a pinned version and all assets stored locally. WebGL2 is the safer choice for Intel UHD Graphics.
- Rendering on the Intel machine
- A Node script opens the page in Chrome through Playwright, using the D3D11 backend. It stops if Chrome reports software rendering instead of the Intel GPU.
- The gas is drawn in horizontal strips, with a GPU sync after each. This keeps individual jobs short enough to avoid Windows resetting the graphics driver.
- Render the heaviest disc and impact frames on the Intel machine first, then choose the quality setting from measured results.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 3 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.250 |
| Triangles | 630,000 | 0.500 |
| Particles | 150,000 | 0.000 |
| Shadow-map pixels | 0 | 0.250 |
| Ray-marching steps | 48 | 0.500 |
| Scene passes | 1 | 0.500 |
| Full-screen passes | 14 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.357** |

Techniques used, of 5: 3 (particles, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.2 s | 46.0 s | 27.5 s | 2 | 824 | 0 | 5,069 | 2,792 | $0.1080 |
| 2 | 8.4 s | 8.1 s | 5.6 s | 4 | 5,342 | 824 | 720 | 340 | $0.0573 |
| 3 | 6.2 s | 6.0 s | 6.2 s | 4 | 749 | 6,166 | 494 | 0 | $0.0171 |
| **Total** | 60.8 s | 60.1 s |  | 10 | 6,915 | 6,990 | 6,283 | 3,132 | $0.1824 |
