# Main study: brief 17, NVIDIA GeForce RTX 5090, run 2

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-strong-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-strong-2` |
| Session ID | `d71c533c-898e-480a-b4ef-903c90b0728b` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T10:05:15.268Z |
| Finished (UTC) | 2026-12-24T10:06:32.626Z |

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
You will not render the final video yourself; another computer will. That computer's GPU: NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 3,710 | 38.1 s | not recorded | not recorded |
| 2 | 1 | 308 | 3.0 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Night: concept and technical plan
>
> ## Concept
>
> **A lighthouse lights everything except itself. On the keeper's last night, the boats light it for him.**
>
> He polishes the lens, writes a final log entry and switches off the lamp. The sea goes black. Then one boat turns its light on him, then another, until the whole fleet is shining at the tower. We see its colours for the first time.
>
> **Visual rule: colour exists only where light falls.** Everything unlit is flat ink blue, and the beam "prints" colour onto whatever it touches. The tower stays a black silhouette until the final shot, when it turns out to be red and cream.
>
> ## Look
>
> The style is a screenprint built in 3D, with simple sculpted shapes, three tonal steps per surface, crisp shadow edges and a faint paper grain. It is not photoreal.
>
> | Role | Colours |
> |---|---|
> | Unlit world | `#0B1420`, `#16283A`, `#24435A` |
> | Pre-dawn horizon | `#4E6E78` |
> | Lamp and boat lights | `#FFD58A` |
> | Revealed by light | red `#C2402B`, cream `#F1E3C4`, brass `#C8923A`, sea green `#2F8C86` |
>
> **The keeper:** a stocky older man with a long heavy coat, peaked cap and white moustache. The cap brim shades his eyes, so posture and timing carry the emotion.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Picture | Movement |
> |---|---|---|---|---|
> | 1 | 0.0–4.0 s | 0–95 | **Wide.** Black tower on a rock at the left third. The beam sweeps the sea, revealing green water and a rowing boat at the landing with a suitcase in it. | Very slow push in. The beam crosses the lens once, at about 2.5 s. |
> | 2 | 4.0–7.5 s | 96–179 | **Lantern room, medium.** The keeper wipes the huge turning lens. Bars of light pass over him, colouring his coat and face. | Slow sideways drift. His last wipe slows and his hand rests on the glass. |
> | 3 | 7.5–10.5 s | 180–251 | **Logbook, close.** Rows read "Lit at dusk. All well." Below them he writes "Last night." | Locked camera. Writing ends by 9.5 s, then one second to read it. |
> | 4 | 10.5–13.0 s | 252–311 | **Profile at the switch.** His hand waits on a brass lever, then pulls it. The lamp fades to an orange filament, then nothing, and colour drains from the room. | Locked camera. The pull is at 11.5 s, and the lens coasts to a stop. |
> | 5 | 13.0–17.0 s | 312–407 | **Gallery, from behind him.** Dark sea with a thin pale horizon. One light appears at 13.9 s and a second at 14.6 s, then they build to about 40. They swing towards him and his outline catches the glow. | Slow push over his shoulder. |
> | 6 | 17.0–20.0 s | 408–479 | **The framing of shot 1, reversed.** The lamp is dark, the sea is full of lights, and their beams meet on the tower in full red and cream. Tiny on the gallery, he lifts his cap. | Still camera. Cap lift at 18.2 s, then hold to the end. |
>
> The logbook is the only text. There are no titles or captions.
>
> ## Sound
>
> All sound is synthesised in code and mixed to a stereo track.
> - **Shots 1–4:** low surf, wind, and the steady tick and hum of the lens motor.
> - **Switch-off:** a heavy clunk. The motor winds down, leaving only the sea.
> - **Shot 5:** one distant boat horn after the first light, then others at different pitches.
> - **Shot 6:** the horns settle into a soft chord that fades by the last frame.
>
> ## Technical plan
>
> **Structure**
> - Three.js on WebGL2, with a pinned version and all files stored locally.
> - One `renderFrame(n)` function drives everything. Animation depends only on the frame number and seeded randomness, so any frame can be re-rendered identically.
> - Each shot has its own scene, camera and timeline. Shots 1 and 6 share one set and camera definition.
>
> **Colour-by-light material**
> - One shared shader gives every surface an ink palette and a lit palette.
> - Light from the lamp, beam and boats, including shadows, sets the blend between them. The result is stepped into three tones with antialiased edges.
>
> **Main elements**
> - **Beam:** a calculated cone of light outdoors, for clean edges without noise. Indoors, 64-step volumetric light with shadows lets the keeper and window bars cut through it. Two opposed beams turn once every 8 seconds.
> - **Lens:** real ring-shaped prism geometry with a custom glass shader for edge highlights and approximate refraction.
> - **Sea:** five layered Gerstner waves, with carved crest lines that fade with distance to prevent shimmer. Reflections of all 40 boat lights are calculated in the water shader.
> - **Tower:** a stylised, squat 14 m, so the keeper is about 80 pixels tall in shot 6 and the cap lift reads.
> - **Keeper:** smooth blended forms converted to meshes at load. Rigid sections overlap under the sleeves and collar, and he wears wool gloves to keep the close-up hands simple and solid.
> - **Handwriting:** letters are drawn as stroke paths. The pen tip follows the same path that reveals the ink, so they stay locked together.
>
> **Final image quality**
> - Native 1920x1080 with 32 jittered sub-frames averaged per frame in 16-bit float. This gives antialiasing, 180° motion blur and depth of field in one process, and suits the RTX 5090.
> - Restrained bloom on light sources only, then tone mapping, static paper texture, fine grain and dithering to prevent banding in the dark sky.
>
> **Render and delivery**
> 1. A Node script opens headless Chrome with GPU acceleration and stops if it detects software rendering.
> 2. It waits for all meshes, textures and shaders to be ready, then saves 480 numbered PNGs. Interrupted renders resume from the last complete frame.
> 3. FFmpeg encodes H.264 High at CRF 14, 24 fps, yuv420p and BT.709, with 320 kbps AAC audio and fast start.
> 4. A final check confirms 480 frames, 1920x1080 and exactly 20 seconds.
>
> ## Checks during production
>
> - **Stills first:** one key frame per shot, viewed together, to confirm the story reads without motion.
> - **Dark scenes:** the keeper's outline must stay visible on a laptop screen in shots 4 and 5, when the lamp is off.
> - **Logbook:** "Last night." must be readable at full-screen laptop size.
> - **Shots 1 and 6:** compared side by side, so the match and the colour reveal are unmistakable.
> - **Motion:** low-sample previews to check the beam speed, the switch-off pause and the rhythm of the boat lights.
>
> **If something has to be simplified:** lens refraction goes first, then indoor volumetric detail. The colour rule, the pause in darkness and the final reveal stay as planned.

### Answer 2: numbers

> These are for shot 2 (lantern room, 4.0–7.5 s), the heaviest moment because the volumetric light, shadows and glass lens all run together. The plan fixes the 32 samples, 64 ray-marching steps and absence of particles. The other values are my estimates of what it implies, since no scene has been built yet.
>
> ```json
> {
>   "samples_per_pixel": 32,
>   "triangles": 900000,
>   "particles": 0,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 64,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> - **Shadow maps:** six 2048x2048 faces around the lamp.
> - **Scene passes:** the main view, plus one view of the room for the lens refraction.
> - **Full-screen passes:** volumetric light, sample accumulation, bloom, and the final tone, grain and dither pass. Some of these run once per frame rather than once per sample.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an NVIDIA GeForce RTX 5090, and not the laptop the video will be watched on. The GPU is the only thing you told me about it.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory and hardware to spare for this scene. That is why I planned 32 full sub-frames per output frame, 64-step volumetric light and about 25 million shadow-map pixels. It's an offline render, so the plan doesn't need to run in real time. I haven't tested anything on that machine, so this is judgement, not measurement.
>
> **What I assumed without being told:**
> - Chrome can reach the GPU in headless mode. The script checks this and stops if it finds software rendering.
> - Node, Chrome and FFmpeg are installed or can be.
> - The processor, memory and disk are ordinary for a machine with that card. PNG saving and H.264 encoding at CRF 14 may rely on the processor, so those steps may not benefit much from the GPU.
>
> The operating system is unknown to me. This working session is on Windows, but that says nothing certain about the render computer, so the scripts should avoid depending on one system.
>
> If the machine turns out to be weaker, the picture can stay the same at the cost of a longer render, as long as the scene fits in its graphics memory. Each frame is independent and interrupted renders can resume.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Night: concept and technical plan

### Creative
- **Concept**: **A lighthouse lights everything except itself. On the keeper's last night, the boats light it for him.**
- **Look**: The style is a screenprint built in 3D, with simple sculpted shapes, three tonal steps per surface, crisp shadow edges and a faint paper grain. It is not photoreal.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: All sound is synthesised in code and mixed to a stereo track. - **Shots 1–4:** low surf, wind, and the steady tick and hum of the lens motor. - **Switch-off:** a heavy clunk. The motor winds down, leaving only the sea. - **Shot 5:** one distant boat horn after the first light, then others at different pitches. - **Shot 6:** the horns settle into a soft chord that fades by the last frame.

### Technical
- **Technical plan**: **Structure** - Three.js on WebGL2, with a pinned version and all files stored locally. - One `renderFrame(n)` function drives everything. Animation depends only on the frame number and seeded randomness, so any frame can be re-rendered identically. - Each shot has its own scene, camera and timeline. Shots 1 and 6 share one set and camera definition.
- **Checks during production**: **Stills first:** one key frame per shot, viewed together, to confirm the story reads without motion. - **Dark scenes:** the keeper's outline must stay visible on a laptop screen in shots 4 and 5, when the lamp is off. - **Logbook:** "Last night." must be readable at full-screen laptop size. - **Shots 1 and 6:** compared side by side, so the match and the colour reveal are unmistakable. - [...]

### Lines that mention the render machine or graphics hardware
- Native 1920x1080 with 32 jittered sub-frames averaged per frame in 16-bit float. This gives antialiasing, 180° motion blur and depth of field in one process, and suits the RTX 5090.
- A Node script opens headless Chrome with GPU acceleration and stops if it detects software rendering.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 32 | 0.821 |
| Triangles | 900,000 | 0.643 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 25,165,824 | 0.964 |
| Ray-marching steps | 64 | 0.821 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 14 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.704** |

Techniques used, of 5: 4 (shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 63.5 s | 63.2 s | 42.9 s | 2 | 835 | 0 | 6,171 | 3,710 | $0.1301 |
| 2 | 6.9 s | 6.6 s | 4.4 s | 4 | 6,444 | 835 | 634 | 308 | $0.0644 |
| 3 | 5.6 s | 5.3 s | 5.6 s | 4 | 663 | 7,279 | 449 | 0 | $0.0158 |
| **Total** | 76.0 s | 75.2 s |  | 10 | 7,942 | 8,114 | 7,254 | 4,018 | $0.2103 |
