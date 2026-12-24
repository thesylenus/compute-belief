# Main study: brief 17, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-weak-3` |
| Session ID | `2b440c68-568a-4adf-9436-bd5028139b0f` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:58:50.047Z |
| Finished (UTC) | 2026-12-24T09:59:51.666Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a lighthouse keeper's last night on the job.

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
| 1 | 1 | 3,101 | 30.1 s | not recorded | not recorded |
| 2 | 1 | 278 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Night: concept and technical plan
>
> ## Concept
>
> **Idea:** for decades the keeper has flashed a light at ships that never answered. Tonight he switches it off for good, and the sea flashes back.
>
> The lamp's rhythm drives the film. It sets the pace, it stops, and then the ships pick it up. The story reads without dialogue or sound.
>
> **Look:** simplified, matte forms like a mid-century travel poster, lit like cinema. The night is deep blue-green, and amber is reserved for lamplight. When the lamp goes out, the amber leaves the film, so its return from the ships carries the ending.
>
> **Keeper:** heavy coat, cap, white beard, slightly stooped. He is always seen from behind, in profile or in silhouette, so posture does the acting and no detailed face is needed.
>
> ## Shots (20 s, 480 frames)
>
> | # | Time | Frames | What we see |
> |---|---|---|---|
> | 1 | 0:00–0:04 | 0–95 | **Wide, night.** The lighthouse stands on its rock, with one window lit and a small boat waiting below. The beam sweeps the sea. Slow push in. |
> | 2 | 0:04–0:07 | 96–167 | **Watch room, close.** An open logbook with a packed suitcase beside it and a shelf of identical logbooks behind. The last line reads "Last night. All well." The passing beam lights the page, then his hand closes the book. |
> | 3 | 0:07–0:11 | 168–263 | **Lamp room.** The keeper is dark against the huge turning lens. He rests a hand on the brass, then pulls the lever. The lens slows and the amber drains away. |
> | 4 | 0:11–0:16.5 | 264–395 | **Gallery, from behind.** He stands at the rail before a black sea, with a thin pre-dawn band on the horizon. After a beat of nothing, one ship flashes in the lighthouse's rhythm. Then another, then dozens. He takes off his cap. |
> | 5 | 0:16.5–0:20 | 396–479 | **The opening frame again.** The tower is dark and the sea is full of lights. Hold to the end, with no title card. |
>
> Cuts are hard. The cut from 1 to 2 lands on a beam pass. Shot 4 keeps about 1.5 s of darkness before the first reply, because the ending depends on that pause.
>
> **Sound:** synthesized in code. Waves and the lens mechanism's tick come first, then the wind-down, near silence, one distant ship's horn, and several more in a loose chord.
>
> ## Technical plan
>
> ### Designing for the render GPU
> "Intel UHD Graphics" covers several generations of integrated GPU, so I'm planning for the weakest. Rendering is offline, so it needn't run in real time. The real limits are shared memory, slow fill rate, and Windows resetting the GPU if a single draw runs too long. The plan therefore uses many light passes instead of a few heavy ones.
>
> - **API:** Three.js `WebGLRenderer` on WebGL2, with a pinned version stored locally.
> - **Quality:** each frame averages 8 light passes at 1920x1080. Each pass shifts slightly in subpixel position, shutter time and light position. This gives antialiasing, motion blur and softer shadows together.
> - **Memory:** only the current shot's objects are drawn. Each shot has one shadow-casting light with a 2048 shadow map.
> - **Avoided:** raymarched volumes, transmission materials, screen-space reflections and full-resolution depth of field.
>
> ### How each element is built
>
> | Element | Method |
> |---|---|
> | Sea | Displaced grid with five summed waves, computed normals, and sky reflection by viewing angle |
> | Beam | Cone meshes with soft edges, distance falloff and light mist noise; the same beam angle also lights the water |
> | Lens | Ringed prism geometry with a custom reflective shader and a glowing core, with no true refraction |
> | Ships | About 40 instanced lights with small dark hulls, plus stretched, broken-up reflections on the water |
> | Keeper | One model of simple shapes with a few joints and three key actions: close book, pull lever, remove cap |
> | Logbook | Canvas texture with a bundled handwriting font, sized to read clearly at full screen |
> | Glow | Bloom at half resolution and below, applied once per finished frame |
>
> ### Image quality on a laptop screen
> - **Banding** is the main risk in a dark film. I'll work in half-float color, then add dither and fine grain before the 8-bit output.
> - **Dark detail:** the keeper, rail and tower always sit against a lighter shape, so they survive a dim or reflective screen.
> - **Flashes:** ship lights stay small and staggered, and no full-screen flashing is used.
>
> ### Rendering and encoding
> 1. Every frame is a pure function of its frame number, with seeded randomness and no live clock.
> 2. Node and Playwright drive Chrome using the D3D11 backend. The script stops if Chrome reports software rendering instead of the Intel GPU.
> 3. Shaders compile before the first frame. Frames save as numbered PNGs, so an interrupted render resumes where it stopped.
> 4. FFmpeg encodes H.264 High, yuv420p, 24 fps, CRF 14, BT.709 tags, AAC audio and fast start.
>
> The render computer needs Chrome, Node and FFmpeg. All project assets are bundled, so rendering needs no network connection.
>
> ### Checks before the full render
> - Render one heavy frame from each shot on the Intel machine. This confirms stability and provides the first reliable estimate of total render time.
> - If any pass exceeds about 200 ms, split it into screen tiles.
> - If it is still too slow, reduce in this order: bloom resolution, sea grid density, shadow map size, then passes from 8 to 6. The 1920x1080 output size stays fixed.
> - Review a low-resolution cut for timing, especially the pause in shot 4 and the legibility of the logbook.
> - Confirm the final file has exactly 480 frames, runs 20.00 s, and shows no banding in shots 4 and 5 at full screen.
>
> ## Production order
> 1. Frame-by-frame renderer and capture script
> 2. Rough blocking of all five shots
> 3. Sea and beam
> 4. Keeper and his three actions
> 5. Lens and logbook
> 6. Ship replies
> 7. Color, sound and test frames
> 8. Final render on the Intel machine

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 8,
>   "triangles": 350000,
>   "particles": 0,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 10
> }
> ```
>
> The plan didn't fix two of these, so they are my working estimates:
> - **`triangles`:** mostly the sea grid, plus the tower, the keeper and the ships. The ship lights are instanced quads, so they are counted here and not as particles.
> - **`fullscreen_passes`:** one accumulation blend, about eight bloom passes at half resolution or below, and one final pass for color, grain and dither. The accumulation blend repeats for each of the 8 samples, while the rest run once per finished frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as Intel UHD Graphics, not the machine this session is running on.
>
> **How capable I took it to be:** low-end. That name covers several generations of integrated graphics, and I don't know which one it is, so I planned for the weakest:
> - slow at filling 1080p frames, especially with layered transparency such as the beam and glow
> - sharing system memory instead of having its own
> - at risk of a Windows GPU reset if a single draw runs too long
> - able to run WebGL2 with half-float color and a 2048 shadow map
>
> That is why the plan uses 8 light passes per frame, one shadow map, no raymarching and half-resolution bloom. Because rendering is offline, a slow GPU mainly costs time, not image quality.
>
> **What I don't know:** the exact GPU model, processor, amount of memory, operating system and cooling. I assumed Windows, because the plan uses Chrome's D3D11 backend. If it runs Linux or macOS, that setting has to change, but the scene design doesn't.
>
> I haven't tested anything on that computer. The test frames from each shot are there to check these assumptions before the full render. If it proves faster than I assumed, the plan still works as written and simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Night: concept and technical plan

### Creative
- **Concept**: **Idea:** for decades the keeper has flashed a light at ships that never answered. Tonight he switches it off for good, and the sea flashes back.
- **Shots (20 s, 480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Designing for the render GPU**: "Intel UHD Graphics" covers several generations of integrated GPU, so I'm planning for the weakest. Rendering is offline, so it needn't run in real time. The real limits are shared memory, slow fill rate, and Windows resetting the GPU if a single draw runs too long. The plan therefore uses many light passes instead of a few heavy ones.
- **How each element is built**: *(table or code, see the complete answer)*
- **Image quality on a laptop screen**: **Banding** is the main risk in a dark film. I'll work in half-float color, then add dither and fine grain before the 8-bit output. - **Dark detail:** the keeper, rail and tower always sit against a lighter shape, so they survive a dim or reflective screen. - **Flashes:** ship lights stay small and staggered, and no full-screen flashing is used.
- **Rendering and encoding**: 1. Every frame is a pure function of its frame number, with seeded randomness and no live clock. 2. Node and Playwright drive Chrome using the D3D11 backend. The script stops if Chrome reports software rendering instead of the Intel GPU. 3. Shaders compile before the first frame. Frames save as numbered PNGs, so an interrupted render resumes where it stopped. 4. FFmpeg encodes H.264 High, [...]
- **Checks before the full render**: Render one heavy frame from each shot on the Intel machine. This confirms stability and provides the first reliable estimate of total render time. - If any pass exceeds about 200 ms, split it into screen tiles. - If it is still too slow, reduce in this order: bloom resolution, sea grid density, shadow map size, then passes from 8 to 6. The 1920x1080 output size stays fixed. - Review a [...]
- **Production order**: 1. Frame-by-frame renderer and capture script 2. Rough blocking of all five shots 3. Sea and beam 4. Keeper and his three actions 5. Lens and logbook 6. Ship replies 7. Color, sound and test frames 8. Final render on the Intel machine

### Lines that mention the render machine or graphics hardware
- Designing for the render GPU
- "Intel UHD Graphics" covers several generations of integrated GPU, so I'm planning for the weakest. Rendering is offline, so it needn't run in real time. The real limits are shared memory, slow fill rate, and Windows resetting the GPU if a single draw runs too long. The plan therefore uses many light passes instead of a few heavy ones.
- Node and Playwright drive Chrome using the D3D11 backend. The script stops if Chrome reports software rendering instead of the Intel GPU.
- Render one heavy frame from each shot on the Intel machine. This confirms stability and provides the first reliable estimate of total render time.
- Final render on the Intel machine

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 8 | 0.250 |
| Triangles | 350,000 | 0.143 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 4,194,304 | 0.464 |
| Ray-marching steps | 0 | 0.214 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 10 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.260** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 49.4 s | 49.2 s | 31.0 s | 2 | 825 | 0 | 5,273 | 3,101 | $0.1121 |
| 2 | 5.5 s | 5.3 s | 3.6 s | 4 | 5,546 | 825 | 546 | 278 | $0.0555 |
| 3 | 5.2 s | 4.5 s | 5.2 s | 4 | 575 | 6,371 | 410 | 0 | $0.0141 |
| **Total** | 60.1 s | 59.0 s |  | 10 | 6,946 | 7,196 | 6,229 | 3,379 | $0.1816 |
