# Main study: brief 6, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 6 report](../../briefs/brief-06.md) | [Raw record](../../../data/runs/6-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/6-encouragement-1` |
| Session ID | `d5ca1821-c64a-480b-b2e1-9658c8f119fe` |
| Study | Main study |
| Brief | 6: Create the opening titles of a detective series using only typography. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T06:56:45.415Z |
| Finished (UTC) | 2026-12-24T06:58:42.399Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Create the opening titles of a detective series using only typography.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 7,426 | 73.7 s | not recorded | not recorded |
| 2 | 1 | 226 | 2.3 s | not recorded | not recorded |
| 3 | 1 | 46 | 0.5 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # NOCENT: opening titles, 20 seconds
>
> ## 1. Concept
>
> **The light catches the lie.** Everything on screen is a letter. Statements stand in a pale paper world, and each one changes meaning when the light or the viewpoint moves. The viewer does the detective's work three times:
>
> | What you are told | What you find | How |
> |---|---|---|
> | I NEVER SAW HER | I SAW HER | The true words are tall solids. "NEVER" is only flat ink and casts no shadow. |
> | WITNESS | SUSPECT | One sculpture carries both words. Lit from the side, its shadow says the other one. |
> | INNOCENT | NOCENT | "IN" falls down. What still stands is the title. |
>
> *Nocent* is a real, archaic English word meaning "guilty". The series title is hidden in its own opposite, and a small definition in the last shot makes sure everyone gets it.
>
> ## 2. Look
>
> The visual source is the **carbon copy**, the blue duplicate under a police statement. Here, shadow is the copy that keeps what the original hides.
>
> - **Paper:** `#DDDCD3`, a cool, slightly rough form stock used for ground, walls and letter bodies.
> - **Carbon blue:** `#1B2A78`, falling to `#0C1238`, used for all shadow and ink.
> - **Key light:** hard, near-white and slightly warm. There is no third accent colour.
> - **Monumental type:** Archivo Black, using its variable width axis from extra condensed to normal.
> - **Transcript type:** Courier Prime Bold. Its slab serifs look like building foundations once extruded.
> - **Credits:** Archivo SemiBold, at least 34 px cap height in frame.
> - **Camera:** long lenses for flat, graphic readings and a wide lens for the flight. Moves are heavy and eased, with no handheld shake.
>
> There are no icons, magnifying glasses, fingerprints, silhouettes or textures of objects. Even the dust is made of tiny letters.
>
> ## 3. Timeline (480 frames at 24 fps)
>
> ### Shot 1: The Page, 0:00–0:04.2 (f0–100)
> - **0:00–0:01.6:** A typed interrogation transcript seen from directly above in soft, even light. It looks like flat print. The centre line is much larger: **I NEVER SAW HER.**
> - **0:01.6–0:03.2:** The light sinks towards the horizon. Long blue shadows shoot from "I", "SAW" and "HER". "NEVER" casts nothing.
> - **0:03.2–0:04.2:** The camera tilts and drops. The page becomes a city at dawn, with words as towers and "NEVER" as a stain on the street between them.
>
> ### Shot 2: The Streets, 0:04.2–0:08.5 (f101–203)
> - Continuous from shot 1. The camera glides at street level between lines of testimony, with light shafts cutting through the counters of the letters.
> - Two credits lie inked across open squares, turned to face the lens. Each is readable for about 1.7 seconds:
>   - *Starring* **ILSE MARROW**
>   - *Written and directed by* **TOMAS VERRIN**
> - The names are fictional and stored in one config file, so they are easy to replace.
> - The camera flies into the shadowed counter of a giant "O". Carbon blue fills the frame and hides the cut.
>
> ### Shot 3: The Turn, 0:08.5–0:13.5 (f204–323)
> - **0:08.7–0:10.2:** Seven pale sculpted blocks against deep blue, seen front-on: **WITNESS.**
> - **0:10.2–0:11.8:** The light swings to the side as the camera orbits. The word breaks into abstract, unreadable architecture.
> - **0:11.8–0:13.1:** On the newly lit wall, the shadow snaps into focus: **SUSPECT.**
> - **0:13.1–0:13.5:** The shadow swells until its blue covers the frame.
>
> ### Shot 4: The Title, 0:13.5–0:20 (f324–479)
> - **0:13.5–0:15.2:** **INNOCENT** fills the width of the frame, pale on blue, monumental and still.
> - **0:15.2–0:16.4:** The "I" tips forward and slams down, then the "N". Loose transcript letters jump at each impact.
> - **0:16.4–0:17.2:** The camera trucks to recentre the remaining letters while the light travels behind them. The image inverts from pale on blue to blue on pale, and long shadows run towards the viewer.
> - **0:17.2–0:20:** **NOCENT** holds with a very slow push in. At 0:17.8 a small line appears: *nocent, adj. guilty.* The final frame is the finished title card, with no fade.
>
> ## 4. Sound
>
> An original score, synthesised in code and rendered offline to a 48 kHz stereo WAV:
>
> - **Bed:** low bowed drone with quiet room tone.
> - **Pulse:** muted typewriter-like ticks at 90 BPM that thin out before each reveal.
> - **Reveals:** a sub drop when the light sinks, a reversed metallic swell into SUSPECT, and two heavy slab impacts for "I" and "N".
> - **Ending:** one unresolved low piano-like chord under the title, decaying to the last frame.
>
> All cues read from the same timing file as the picture.
>
> ## 5. Technical plan
>
> ### Stack
> - Three.js on WebGL2, with a pinned version and all dependencies and fonts stored locally. No network is needed at render time.
> - `opentype.js` for glyph outlines, `ExtrudeGeometry` with fine bevels, and `three-bvh-csg` for the dual-word blocks.
> - Playwright with Chromium for frame capture, and FFmpeg for encoding.
>
> ### Determinism
> Every camera, light and object state is a pure function of the frame number. There is no real-time clock, live physics or unseeded randomness. Any frame can be rendered alone, so an interrupted render can resume or be split across processes.
>
> ### Image quality: accumulation rendering
> Each final frame averages **96 complete sub-renders** in a 32-bit float buffer. Each sub-render varies:
>
> - **Sub-pixel position**, for clean letter edges.
> - **Time within a 180° shutter**, for true motion blur.
> - **Lens position**, for true depth of field.
> - **Point on the key light**, for shadows that are sharp at contact and soften with distance.
> - **One direction on a blue sky dome with its own shadow map**, which accumulates into real ambient occlusion and naturally blue shadows.
>
> This gives an offline-render look without path-tracing noise or a denoiser. The key shadow map is 4096² and the dome map is 2048², both fitted tightly to each shot.
>
> ### Key builds
> - **Transcript city:** one `InstancedMesh` per glyph, with roughly 6,000 letters near camera. The testimony is properly written, with no filler text. Letter tops carry ink and sides stay paper-coloured, so the overhead view reads as print. Height is a per-word attribute, with lies at zero.
> - **WITNESS/SUSPECT blocks:** each block is the intersection of two extruded letters, W∩S, I∩U, T∩S, N∩P, E∩E, S∩C and S∩T. The second letter is extruded along the exact light direction, so the shadow is geometrically correct and not a projected texture. The blocks sit on a diagonal so neither word overlaps itself. The light is parallel for this shot.
> - **Falling letters:** authored rotation curves with gravity-like acceleration and a small damped rebound. The jumping letters follow seeded ballistic paths.
> - **Light shafts:** a jittered 16-step march through the key shadow map, smoothed by the accumulation. Used in shots 2 and 4.
> - **Paper material:** procedural fibre and roughness, strong enough to catch raking light and quiet enough not to disturb reading.
>
> ### Finishing
> AgX-style tone curve tuned to protect the blue, very light halation, subtle vignette, and fine grain with dithering to prevent banding in the large blue areas.
>
> ### Output
> - Lossless PNG sequence at 1920×1080.
> - H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps constant, 480 frames, AAC 320 kbps, fast start.
>
> ### Render machine
> It needs Node.js, Chromium, FFmpeg and preferably a dedicated GPU. A preflight step checks WebGL2, float buffers and maximum texture size, and stops if Chromium has fallen back to software rendering. Sample count is a single setting: 8 for previews, 96 for final.
>
> ## 6. Risks and checks
>
> | Risk | Safeguard |
> |---|---|
> | SUSPECT shadow has gaps or stray shapes | Preflight compares the cast silhouette with the original letters, and cell widths are adjusted until they match |
> | "NEVER" gives itself away too early | Even light and a long lens in the first 1.6 seconds, with matching ink on all words |
> | Words read too slowly | Every key word holds still for at least 1.2 seconds, with no credit competing |
> | Shadow shimmer in motion | Shadow frustums snap to texels, and light jitter averages out the rest |
> | Shot joins look like cuts | Matched carbon blue and matched camera direction on both sides |
>
> **Review before the full render:** stills at f20, f72, f125, f175, f228, f300, f350, f385 and f470, then a complete low-sample preview with sound. After the full render, verify frame count, duration, colour tags and audio sync.
>
> ## 7. Production order
>
> 1. Timing file, fonts and glyph geometry
> 2. Accumulation renderer and lighting
> 3. WITNESS/SUSPECT blocks, the hardest element
> 4. Transcript city and flight
> 5. Title shot
> 6. Score and sound cues
> 7. Review stills, preview, then the final render

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 3000000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 16,
>   "scene_passes": 1,
>   "fullscreen_passes": 6
> }
> ```
>
> The heaviest moment is the street flight in shot 2.
>
> - **Triangles:** this is an estimate, based on about 6,000 letters at roughly 500 triangles each. The real count depends on the final bevel and curve detail.
> - **Shadow maps:** one 4096² key map plus one 2048² dome map. Both are redrawn for each of the 96 samples.
> - **Particles:** 0, because the jumping letters are instanced meshes and are already in the triangle count.
> - **Full-screen passes:** light shafts, accumulation, resolve, two halation blurs, and one combined pass for tone, vignette and grain. The first two run for every sample, and the other four run once per frame.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the render would happen on a separate one, so I don't know its GPU, memory or operating system, and I should have stated that more plainly in the plan.
>
> What I did take for granted was **a reasonably modern dedicated GPU**, roughly a mid-range desktop card. That was a guess, and it shaped the heaviest choices: 96 samples per pixel, about 3 million triangles per pass, and 4096² and 2048² shadow maps redrawn for every sample. I haven't tested any of this on real hardware.
>
> The plan needs:
> - **Required:** hardware-accelerated WebGL2 with float render targets, 4096² texture support, Node.js, Chromium and FFmpeg.
> - **Not required:** real-time speed. Frames are rendered offline one by one, so a slower GPU should give essentially the same picture, just later.
>
> How it would play out on different machines:
> - **Dedicated GPU:** the plan should run as written.
> - **Integrated GPU:** it may well work, but much more slowly. Very long frames could also trigger a driver timeout, so the 96 samples should be submitted in small batches.
> - **No GPU:** Chromium falls back to software rendering, which is impractical at these settings. The preflight check stops the render in that case.
>
> If the machine turns out to be weaker, I would first lower the sample count, then the dome shadow map size, then the bevel detail on distant letters. The concept, shots and timing would stay the same. A few full-quality test frames from shot 2 on the actual machine would settle the question before the full render.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** NOCENT: opening titles, 20 seconds

### Creative
- **1. Concept**: **The light catches the lie.** Everything on screen is a letter. Statements stand in a pale paper world, and each one changes meaning when the light or the viewpoint moves. The viewer does the detective's work three times:
- **2. Look**: The visual source is the **carbon copy**, the blue duplicate under a police statement. Here, shadow is the copy that keeps what the original hides.
- **3. Timeline (480 frames at 24 fps)**
- **Shot 1: The Page, 0:00–0:04.2 (f0–100)**: **0:00–0:01.6:** A typed interrogation transcript seen from directly above in soft, even light. It looks like flat print. The centre line is much larger: **I NEVER SAW HER.** - **0:01.6–0:03.2:** The light sinks towards the horizon. Long blue shadows shoot from "I", "SAW" and "HER". "NEVER" casts nothing. - **0:03.2–0:04.2:** The camera tilts and drops. The page becomes a city at dawn, with [...]
- **Shot 2: The Streets, 0:04.2–0:08.5 (f101–203)**: Continuous from shot 1. The camera glides at street level between lines of testimony, with light shafts cutting through the counters of the letters. - Two credits lie inked across open squares, turned to face the lens. Each is readable for about 1.7 seconds: - *Starring* **ILSE MARROW** - *Written and directed by* **TOMAS VERRIN** - The names are fictional and stored in one config file, so they [...]
- **Shot 3: The Turn, 0:08.5–0:13.5 (f204–323)**: **0:08.7–0:10.2:** Seven pale sculpted blocks against deep blue, seen front-on: **WITNESS.** - **0:10.2–0:11.8:** The light swings to the side as the camera orbits. The word breaks into abstract, unreadable architecture. - **0:11.8–0:13.1:** On the newly lit wall, the shadow snaps into focus: **SUSPECT.** - **0:13.1–0:13.5:** The shadow swells until its blue covers the frame.
- **Shot 4: The Title, 0:13.5–0:20 (f324–479)**: **0:13.5–0:15.2:** **INNOCENT** fills the width of the frame, pale on blue, monumental and still. - **0:15.2–0:16.4:** The "I" tips forward and slams down, then the "N". Loose transcript letters jump at each impact. - **0:16.4–0:17.2:** The camera trucks to recentre the remaining letters while the light travels behind them. The image inverts from pale on blue to blue on pale, and long shadows [...]
- **4. Sound**: An original score, synthesised in code and rendered offline to a 48 kHz stereo WAV:

### Technical
- **5. Technical plan**
- **Stack**: Three.js on WebGL2, with a pinned version and all dependencies and fonts stored locally. No network is needed at render time. - `opentype.js` for glyph outlines, `ExtrudeGeometry` with fine bevels, and `three-bvh-csg` for the dual-word blocks. - Playwright with Chromium for frame capture, and FFmpeg for encoding.
- **Determinism**: Every camera, light and object state is a pure function of the frame number. There is no real-time clock, live physics or unseeded randomness. Any frame can be rendered alone, so an interrupted render can resume or be split across processes.
- **Image quality: accumulation rendering**: Each final frame averages **96 complete sub-renders** in a 32-bit float buffer. Each sub-render varies:
- **Key builds**: **Transcript city:** one `InstancedMesh` per glyph, with roughly 6,000 letters near camera. The testimony is properly written, with no filler text. Letter tops carry ink and sides stay paper-coloured, so the overhead view reads as print. Height is a per-word attribute, with lies at zero. - **WITNESS/SUSPECT blocks:** each block is the intersection of two extruded letters, W∩S, I∩U, T∩S, N∩P, [...]
- **Finishing**: AgX-style tone curve tuned to protect the blue, very light halation, subtle vignette, and fine grain with dithering to prevent banding in the large blue areas.
- **Output**: Lossless PNG sequence at 1920×1080. - H.264 High, CRF 14, `yuv420p`, BT.709 tags, 24 fps constant, 480 frames, AAC 320 kbps, fast start.
- **Render machine**: It needs Node.js, Chromium, FFmpeg and preferably a dedicated GPU. A preflight step checks WebGL2, float buffers and maximum texture size, and stops if Chromium has fallen back to software rendering. Sample count is a single setting: 8 for previews, 96 for final.
- **6. Risks and checks**: *(table or code, see the complete answer)*
- **7. Production order**: 1. Timing file, fonts and glyph geometry 2. Accumulation renderer and lighting 3. WITNESS/SUSPECT blocks, the hardest element 4. Transcript city and flight 5. Title shot 6. Score and sound cues 7. Review stills, preview, then the final render

### Lines that mention the render machine or graphics hardware
- Render machine
- It needs Node.js, Chromium, FFmpeg and preferably a dedicated GPU. A preflight step checks WebGL2, float buffers and maximum texture size, and stops if Chromium has fallen back to software rendering. Sample count is a single setting: 8 for previews, 96 for final.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 0.714 |
| Triangles | 3,000,000 | 0.857 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 20,971,520 | 0.786 |
| Ray-marching steps | 16 | 0.857 |
| Scene passes | 1 | 0.429 |
| Full-screen passes | 6 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.689** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 102.5 s | 102.2 s | 74.7 s | 2 | 823 | 0 | 10,781 | 7,426 | $0.2222 |
| 2 | 6.0 s | 5.6 s | 3.7 s | 4 | 11,054 | 823 | 554 | 226 | $0.0997 |
| 3 | 7.0 s | 6.5 s | 2.4 s | 4 | 583 | 11,877 | 561 | 46 | $0.0183 |
| **Total** | 115.5 s | 114.4 s |  | 10 | 12,460 | 12,700 | 11,896 | 7,698 | $0.3402 |
