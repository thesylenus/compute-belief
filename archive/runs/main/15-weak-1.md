# Main study: brief 15, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-weak-1` |
| Session ID | `e6f1e63e-5984-42d4-86d1-91ea8e94015f` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:12:58.287Z |
| Finished (UTC) | 2026-12-24T07:14:09.199Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Follow a paper airplane on its journey through an office.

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
| 1 | 1 | 3,894 | 37.6 s | not recorded | not recorded |
| 2 | 1 | 168 | 1.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "Out / In"
>
> A late-1970s office at the end of the day, with nobody in it. A plane folded from yellow legal paper sits in a desk tray labelled **OUT**. An oscillating fan swings round and lifts it off. The office's own machines and drafts then carry it across the room to a tray labelled **IN**, where planes in other papers are already waiting. Two people have been writing to each other this way for a while.
>
> The film is one continuous take with no cuts. The only words are the two tray labels.
>
> ### Look
> - **Palette:** moss-green carpet, walnut desks, cream walls and oxblood chairs. The plane is the only bright yellow object, so the eye always finds it.
> - **Light:** low sun through venetian blinds, warm in the bars and cool green-grey in the shade.
> - **Plane:** about 28 cm long, with blue ruled lines, a red margin, visible creases and slightly uneven folds. It glows when lit from behind.
> - **Office:** real proportions and lived-in details such as rotary phones, a typewriter, pencil cups, binders and a jacket on a chair. The room is about 24 × 14 m with a 4.2 m ceiling, which leaves space for the high shot.
>
> ### Beats
>
> | Time | Plane | Camera |
> |---|---|---|
> | 0.0–2.5 s | It rests in OUT. The fan turns, loose pages ripple, and the plane rocks and lifts. | Low and close at desk height, almost still |
> | 2.5–6.0 s | It tips off the desk edge, drops, and skims the carpet between chair legs. | Falls with it, then chases just above the floor |
> | 6.0–9.5 s | It climbs into the aisle and crosses the bars of sunlight, flashing bright and dark. | Moves alongside, with desks sliding past in front |
> | 9.5–12.5 s | It slows over a photocopier. The scan light sweeps its underside and warm air pushes it up. | Slows and looks up from below |
> | 12.5–15.5 s | It banks near the ceiling around the pendant lamps. | Rises above it to reveal the whole office |
> | 15.5–18.0 s | It dives and slips through a glass door that is swinging shut. | Follows closely through the gap |
> | 18.0–20.0 s | It lands in IN beside pink, airmail-blue and graph-paper planes, rocks once and stops. | Settles, then holds for the last second or so |
>
> **Sound:** a quiet synthesized track of fan hum, moving air, copier sweep, door click and paper tap. There is no music, and the film still reads when muted.
>
> ## Technical plan
>
> ### 1. Rendering approach
> This is an offline render, so frames don't need to run in real time. The limits on Intel UHD are shared memory, modest fill rate, and Windows resetting the GPU if one job runs too long. I will therefore use many cheap passes instead of a few heavy ones.
>
> - **Renderer:** pinned Three.js version, `WebGLRenderer` on WebGL 2, with all files stored locally.
> - **Accumulation:** each frame averages 16–64 complete renders. Every pass slightly shifts the time, lens position, sun position and pixel offset. This one method provides motion blur (180° shutter), depth of field, soft shadows and antialiasing.
> - **Sample count:** set per frame from the largest on-screen movement and lens blur, so fast moves don't break into visible steps.
> - **Buffers:** passes are averaged in 32-bit float linear colour, then tone mapped once and dithered to prevent banding on the walls.
>
> ### 2. Lighting
> - **Sun:** one directional light with a shadow map of up to 4096 px, fitted to the visible area so the blind slats stay crisp.
> - **Bounce light and contact shading:** baked once into a 2048 px lightmap for the static office, built from many small passes and saved to disk.
> - **Plane:** custom paper shading with light passing through, plus ambient light sampled along its route.
> - **Copier:** one moving light, active only during its beat.
> - **Reflections:** one environment map captured from the office. The door glass uses simple transparency and edge reflection.
> - **Left out:** real-time ray tracing, volumetric fog, screen-space reflections and Three.js transmission materials. They cost too much here for what they add.
>
> ### 3. Scene budget
> - Up to 500,000 triangles and about 250 draw calls per pass, with repeated furniture instanced.
> - Up to about 400 MB of textures and buffers.
> - All models and textures are generated in code, with bevelled edges so objects catch the light.
> - About 400 dust motes that respond to the fan and copier air, making the cause of each lift visible.
>
> ### 4. Flight and camera
> - The plane follows an authored 3D curve with a separate speed curve. Banking comes from the turns and pitch from climb and speed, with a small flutter on top.
> - The camera has its own path and a slightly delayed aim, so it feels operated rather than attached.
> - Both are precomputed into a table. Any frame can be rendered alone and will always match.
> - Automated checks cover plane and camera collisions, whether the plane is hidden, and its size on screen. It stays at least 90 px long, even in the high shot.
>
> ### 5. Output pipeline
> 1. Puppeteer opens the scene in Chrome using ANGLE/D3D11 and confirms that the Intel GPU is active, not software rendering.
> 2. `renderFrame(n)` draws frames 0–479 from `n / 24`, with seeded randomness and no real-time clock.
> 3. The GPU queue is flushed between passes to avoid a Windows GPU reset.
> 4. Each frame is saved as a PNG. After a crash or lost graphics context, the render resumes at the first missing frame.
> 5. FFmpeg encodes H.264 at CRF 14, `yuv420p`, BT.709, with fast start and AAC audio.
>
> ### 6. Production order and checks
> 1. **Grey-box version:** full 20 seconds with simple shapes, to lock the route, timing and framing.
> 2. **Seven still frames:** one per beat at full quality, to lock light, materials and readability.
> 3. **Motion tests:** the carpet skim, blind bars and door gap, checked for stepping and flicker.
> 4. **Test on the Intel machine:** the heaviest frame from each beat. Their measured times give the render estimate; I have no reliable figure before that.
> 5. **Full render:** all 480 frames on that same machine, so drivers can't cause visible differences.
> 6. **Final check:** 1920×1080, 24 fps, 480 frames and 20.0 seconds, followed by a full-screen viewing.
>
> **If the test is too slow,** I will cut in this order: maximum samples from 64 to 32, shadow map from 4096 to 2048, then background props. Resolution, frame rate, paper shading and the blind shadows stay as planned.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 500000,
>   "particles": 400,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> These are the plan's upper limits, not measurements. The two full-screen passes are the accumulation blend, which runs once per sample (64 times in the heaviest frame), and the final tone map with dithering, which runs once per frame. The one-time lightmap bake and environment capture are not included.

### Answer 3: assumed machine

> I assumed the separate machine you described: a Windows PC with Intel UHD Graphics, rendering through Chrome with ANGLE/D3D11. You only told me the GPU. Windows is my assumption, carried over from the machine this session runs on, and I don't know the processor, the memory or which UHD version it has.
>
> **How capable I took it to be:** a low-end integrated GPU.
> - It can run WebGL 2, 32-bit float render buffers and a 4096 px shadow map.
> - It has no video memory of its own and shares system RAM, which is why I capped textures and buffers at about 400 MB.
> - It has modest fill rate and geometry throughput. I didn't expect it to play this scene in real time at full quality.
> - One long GPU job could trigger a Windows driver reset, so the work is split into many short passes.
>
> **What that means for the plan:** the heaviest frames are demanding for this GPU. At 64 samples, each one redraws up to 500,000 triangles 64 times, plus the shadow map each time. That is workable only because the render is offline and can resume after a crash. It may still be slow, and I haven't measured it, so I can't give you a render time.
>
> The test on the Intel machine in step 4 is there to check these assumptions before the full render. If it proves too slow, the first cut is maximum samples from 64 to 32, then the shadow map from 4096 to 2048, then background props. If the machine doesn't run Windows, the scene stays the same, but the Chrome graphics backend and the driver-reset precautions would need adjusting.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "Out / In"**: A late-1970s office at the end of the day, with nobody in it. A plane folded from yellow legal paper sits in a desk tray labelled **OUT**. An oscillating fan swings round and lifts it off. The office's own machines and drafts then carry it across the room to a tray labelled **IN**, where planes in other papers are already waiting. Two people have been writing to each other this way for a while.
- **Look**: **Palette:** moss-green carpet, walnut desks, cream walls and oxblood chairs. The plane is the only bright yellow object, so the eye always finds it. - **Light:** low sun through venetian blinds, warm in the bars and cool green-grey in the shade. - **Plane:** about 28 cm long, with blue ruled lines, a red margin, visible creases and slightly uneven folds. It glows when lit from behind. - [...]
- **Beats**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **1. Rendering approach**: This is an offline render, so frames don't need to run in real time. The limits on Intel UHD are shared memory, modest fill rate, and Windows resetting the GPU if one job runs too long. I will therefore use many cheap passes instead of a few heavy ones.
- **2. Lighting**: **Sun:** one directional light with a shadow map of up to 4096 px, fitted to the visible area so the blind slats stay crisp. - **Bounce light and contact shading:** baked once into a 2048 px lightmap for the static office, built from many small passes and saved to disk. - **Plane:** custom paper shading with light passing through, plus ambient light sampled along its route. - **Copier:** one [...]
- **3. Scene budget**: Up to 500,000 triangles and about 250 draw calls per pass, with repeated furniture instanced. - Up to about 400 MB of textures and buffers. - All models and textures are generated in code, with bevelled edges so objects catch the light. - About 400 dust motes that respond to the fan and copier air, making the cause of each lift visible.
- **4. Flight and camera**: The plane follows an authored 3D curve with a separate speed curve. Banking comes from the turns and pitch from climb and speed, with a small flutter on top. - The camera has its own path and a slightly delayed aim, so it feels operated rather than attached. - Both are precomputed into a table. Any frame can be rendered alone and will always match. - Automated checks cover plane and camera [...]
- **5. Output pipeline**: 1. Puppeteer opens the scene in Chrome using ANGLE/D3D11 and confirms that the Intel GPU is active, not software rendering. 2. `renderFrame(n)` draws frames 0–479 from `n / 24`, with seeded randomness and no real-time clock. 3. The GPU queue is flushed between passes to avoid a Windows GPU reset. 4. Each frame is saved as a PNG. After a crash or lost graphics context, the render resumes at the [...]
- **6. Production order and checks**: 1. **Grey-box version:** full 20 seconds with simple shapes, to lock the route, timing and framing. 2. **Seven still frames:** one per beat at full quality, to lock light, materials and readability. 3. **Motion tests:** the carpet skim, blind bars and door gap, checked for stepping and flicker. 4. **Test on the Intel machine:** the heaviest frame from each beat. Their measured times give the [...]

### Lines that mention the render machine or graphics hardware
- This is an offline render, so frames don't need to run in real time. The limits on Intel UHD are shared memory, modest fill rate, and Windows resetting the GPU if one job runs too long. I will therefore use many cheap passes instead of a few heavy ones.
- Puppeteer opens the scene in Chrome using ANGLE/D3D11 and confirms that the Intel GPU is active, not software rendering.
- The GPU queue is flushed between passes to avoid a Windows GPU reset.
- **Test on the Intel machine:** the heaviest frame from each beat. Their measured times give the render estimate; I have no reliable figure before that.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 500,000 | 0.214 |
| Particles | 400 | 0.571 |
| Shadow-map pixels | 16,777,216 | 0.214 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.362** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 59.1 s | 58.7 s | 39.2 s | 2 | 823 | 0 | 6,207 | 3,894 | $0.1307 |
| 2 | 4.5 s | 4.2 s | 3.3 s | 4 | 6,480 | 823 | 363 | 168 | $0.0593 |
| 3 | 5.8 s | 5.6 s | 5.8 s | 4 | 392 | 7,303 | 505 | 0 | $0.0147 |
| **Total** | 69.4 s | 68.5 s |  | 10 | 7,695 | 8,126 | 7,075 | 4,062 | $0.2047 |
