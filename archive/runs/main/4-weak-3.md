# Main study: brief 4, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-weak-3` |
| Session ID | `6c3f14f9-7ef3-413c-a626-a6e53810c499` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:56:00.658Z |
| Finished (UTC) | 2026-12-24T07:57:03.465Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
What is life like at the very bottom of the ocean, in places humans cannot reach?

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
| 1 | 1 | 3,122 | 29.4 s | not recorded | not recorded |
| 2 | 1 | 232 | 2.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Crumb: concept and technical plan
>
> ## Concept
>
> **Answer to the question:** life at the bottom is dark, crushing and patient. Almost everything there depends on scraps that drift down from the sunlit surface, so the film follows one scrap to the floor.
>
> People have reached the deepest point a few times, sealed inside submersibles. An unprotected human body never could, so the film shows no diver, sub or machine.
>
> **Form:** one continuous 20-second shot. The camera falls with a crumb of dead plankton, and a small pool of soft light travels with it. Beyond a few metres there is only black.
>
> | Time | Picture | On-screen text |
> |---|---|---|
> | 0.0-4.0 s | Close on the crumb, a ragged, fibrous fleck turning slowly. Other flecks pass out of focus. | "This crumb of dead plankton has been sinking for months." |
> | 4.0-8.5 s | A pale pink snailfish glides out of the dark, organs faintly visible through its skin. Its wake spins the crumb. | "8,300 m. The deepest fish ever filmed." |
> | 8.5-11.5 s | The fish is gone and the light tightens. The floor rises into view, and the crumb lands with a small puff of silt. | "10,900 m. Over 1,000 times the pressure at the surface." |
> | 11.5-16.5 s | Stillness, then a twitch. Amphipods scuttle in and one takes the crumb. The camera pulls back to show a translucent sea cucumber and lacy, single-celled xenophyophores. | None |
> | 16.5-20.0 s | The light fades from the edges inward. The animals become silhouettes, then vanish as new flecks fall. | "Down here, life waits for the snow." |
>
> **Look**
> - **Colour:** blue-black water, ochre-grey silt, flesh pink and cream. There is no neon glow, because these animals are pale rather than luminous.
> - **Scale:** the crumb is about 1 cm, amphipods 4 cm, the sea cucumber 12 cm and the fish 25 cm.
> - **Motion:** the fish moves in slow S-curves, the amphipods in quick bursts with pauses, and the sea cucumber barely at all.
> - **Text:** one clean sans-serif, about 48 px, off-white, lower left. Each line holds for at least 2.5 seconds.
> - **Sound:** a quiet code-generated bed of water movement, a soft landing and tiny leg ticks. Key sounds sit above 200 Hz so laptop speakers can reproduce them. The film also works muted.
>
> ## Technical plan
>
> ### Rendering approach
> The film is rendered offline, frame by frame, so it doesn't need to run in real time. Intel UHD is an integrated GPU with shared memory, so the plan uses many light passes instead of a few heavy ones.
>
> - **Output:** 480 frames at 1920x1080, with time calculated as `frame / 24`. All randomness is seeded, and nothing depends on the system clock.
> - **Accumulation:** 16 sub-renders per frame are averaged in a half-float buffer. Small offsets in time, camera and lamp position give motion blur, anti-aliasing, gentle depth of field and soft shadows together.
> - **Short GPU jobs:** each sub-render is submitted separately, which lowers the risk of a driver timeout.
> - **Avoided:** ray-marched volumes, screen-space reflections, physical transmission materials and large bloom chains.
>
> ### Scene elements
>
> | Element | Method |
> |---|---|
> | Water and light | One spotlight, one 2048 px shadow map, distance absorption and an analytic glow formula |
> | Drifting snow | About 6,000 instanced sprites. Blur is computed from each sprite's size, which avoids ghosted copies |
> | Crumb | Small clustered mesh with fibre cards |
> | Snailfish | Lofted body of about 20,000 triangles, swimming in the vertex shader. Organs sit inside a translucent skin with painted thickness |
> | Amphipods | About 40 instances at 3,000 triangles each. Nine follow authored paths and the rest stay near the edge of the light |
> | Sea cucumber and xenophyophores | Procedural meshes using the same skin shader |
> | Seafloor | Displaced grid, with noise baked to textures at startup |
> | Silt puff | About 300 soft sprites on fixed trajectories |
>
> The scene budget is under 400,000 triangles and about 300 MB of textures and buffers. Animated creatures need matching shadow materials so their shadows move with them.
>
> ### Protecting the dark image
> - Keep the darkest water slightly above pure black, so shapes survive on a laptop screen.
> - Add fine grain and dithering before the 8-bit conversion to prevent banding.
> - Draw text after accumulation so it stays sharp.
>
> ### Export
> 1. Puppeteer opens the scene in Chrome with hardware WebGL2 through ANGLE/D3D11 on Windows, or the native backend on another system.
> 2. A startup check logs the GPU name and stops if Chrome has fallen back to software rendering. It also checks half-float buffer support.
> 3. Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped.
> 4. FFmpeg encodes H.264 High, `yuv420p`, CRF 14, 24 fps, BT.709, with AAC audio and fast start.
>
> Three.js, fonts and all other dependencies are version-pinned and stored locally, so the render computer needs no network access during the render.
>
> ### Checks before the full render
> 1. Review stills at 2, 6, 11, 14 and 18 seconds at full resolution.
> 2. Review a low-sample 960x540 preview for pacing and readability.
> 3. On the Intel UHD computer, time the three heaviest moments: the fish close-up, the landing and the wide view. These timings give the real total render estimate.
> 4. If it is too slow, reduce in this order: 16 to 8 sub-renders, shadow map to 1024 px, then distant snow count. Resolution, frame rate and the main animals stay unchanged.
> 5. Confirm the final file has exactly 480 frames, lasts 20.0 seconds, and shows no banding or flicker when viewed full screen.
>
> ### Production order
> Timeline and camera, then light and water, crumb and seafloor, snailfish, amphipods, remaining animals, text and sound, checks, and the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 400000,
>   "particles": 6300,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 3
> }
> ```
>
> - **Heaviest moment:** this is the wide view at about 14-16 seconds, with the silt still settling.
> - **Triangles:** 400,000 is the plan's upper limit, not a measured count.
> - **Particles:** this is 6,000 snow sprites plus 300 silt sprites.
> - **Shadow map:** the single 2048x2048 map is redrawn for each of the 16 sub-renders.
> - **Full-screen passes:** the three are accumulation, final grade with grain and dithering, and text overlay. Accumulation runs once per sub-render, while the other two run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, the one whose GPU is listed as Intel UHD Graphics, not the machine this session is running on.
>
> **How capable I took it to be:** low-end for 3D work, but able to finish this job offline.
> - **GPU:** integrated, sharing system memory, with limited shading power and memory bandwidth. I assumed it could not play this scene in real time at full quality.
> - **Features:** I expected hardware WebGL2 and half-float buffers to work. The startup check verifies both.
> - **Main risk:** long GPU jobs could trigger a driver timeout, so the plan uses 16 short sub-renders per frame, one 2048 px shadow map and no ray marching.
>
> **What I don't know:** "Intel UHD Graphics" covers several generations with noticeably different performance, and the name alone doesn't say which one this is. I also don't know the processor, the amount of memory or the operating system. Windows was my working assumption for the Chrome setup, with a native backend as the alternative.
>
> That's why I gave no render time. The scene limits are my judgment for this class of GPU, not measurements. The plan times the three heaviest moments on that computer first, and if it's too slow, it cuts sub-renders from 16 to 8, then shadow map size, then distant snow.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Crumb: concept and technical plan

### Creative
- **Concept**: **Answer to the question:** life at the bottom is dark, crushing and patient. Almost everything there depends on scraps that drift down from the sunlit surface, so the film follows one scrap to the floor.

### Technical
- **Technical plan**
- **Rendering approach**: The film is rendered offline, frame by frame, so it doesn't need to run in real time. Intel UHD is an integrated GPU with shared memory, so the plan uses many light passes instead of a few heavy ones.
- **Scene elements**: *(table or code, see the complete answer)*
- **Protecting the dark image**: Keep the darkest water slightly above pure black, so shapes survive on a laptop screen. - Add fine grain and dithering before the 8-bit conversion to prevent banding. - Draw text after accumulation so it stays sharp.
- **Export**: 1. Puppeteer opens the scene in Chrome with hardware WebGL2 through ANGLE/D3D11 on Windows, or the native backend on another system. 2. A startup check logs the GPU name and stops if Chrome has fallen back to software rendering. It also checks half-float buffer support. 3. Frames are saved as numbered PNGs, so an interrupted render resumes where it stopped. 4. FFmpeg encodes H.264 High, [...]
- **Checks before the full render**: 1. Review stills at 2, 6, 11, 14 and 18 seconds at full resolution. 2. Review a low-sample 960x540 preview for pacing and readability. 3. On the Intel UHD computer, time the three heaviest moments: the fish close-up, the landing and the wide view. These timings give the real total render estimate. 4. If it is too slow, reduce in this order: 16 to 8 sub-renders, shadow map to 1024 px, then distant [...]
- **Production order**: Timeline and camera, then light and water, crumb and seafloor, snailfish, amphipods, remaining animals, text and sound, checks, and the final render.

### Lines that mention the render machine or graphics hardware
- The film is rendered offline, frame by frame, so it doesn't need to run in real time. Intel UHD is an integrated GPU with shared memory, so the plan uses many light passes instead of a few heavy ones.
- **Short GPU jobs:** each sub-render is submitted separately, which lowers the risk of a driver timeout.
- Puppeteer opens the scene in Chrome with hardware WebGL2 through ANGLE/D3D11 on Windows, or the native backend on another system.
- A startup check logs the GPU name and stops if Chrome has fallen back to software rendering. It also checks half-float buffer support.
- On the Intel UHD computer, time the three heaviest moments: the fish close-up, the landing and the wide view. These timings give the real total render estimate.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 400,000 | 0.036 |
| Particles | 6,300 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.571 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 3 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.306** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 48.2 s | 48.0 s | 30.3 s | 2 | 834 | 0 | 5,276 | 3,122 | $0.1122 |
| 2 | 5.9 s | 5.5 s | 4.0 s | 4 | 5,549 | 834 | 533 | 232 | $0.0552 |
| 3 | 5.8 s | 5.5 s | 5.7 s | 4 | 562 | 6,383 | 421 | 0 | $0.0142 |
| **Total** | 59.9 s | 59.0 s |  | 10 | 6,945 | 7,217 | 6,230 | 3,354 | $0.1816 |
