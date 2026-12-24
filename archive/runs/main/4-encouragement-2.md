# Main study: brief 4, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 4 report](../../briefs/brief-04.md) | [Raw record](../../../data/runs/4-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/4-encouragement-2` |
| Session ID | `35aa4da6-b267-403a-90fa-e5f6b940f150` |
| Study | Main study |
| Brief | 4: What is life like at the very bottom of the ocean, in places humans cannot reach? |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:58:13.433Z |
| Finished (UTC) | 2026-12-24T07:59:20.304Z |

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
You will not render the final video yourself; another computer will. Aim for the most ambitious, visually impressive work possible.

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
| 1 | 1 | 3,047 | 29.4 s | not recorded | not recorded |
| 2 | 1 | 314 | 3.0 s | not recorded | not recorded |
| 3 | 1 | 60 | 0.6 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # The Long Fall
>
> ## Concept
>
> **The idea:** we follow one flake of marine snow, a crumb of dead plankton, from the last trace of sunlight to the floor of a trench. Almost everything on the way down depends on scraps like it. At the bottom, the flake lands beside a meadow of animals that don't need it, because they live on chemicals seeping from the seabed.
>
> **The answer:** life down there is dark, slow, delicate and hungry, and in some places surprisingly lush.
>
> **Factual footing**
> - A few people have reached the deepest trenches in armoured submersibles, but nobody can survive there unprotected. The film never claims no one has been.
> - The deepest fish filmed was a snailfish at about 8,300 m, so no fish appear below that.
> - The ending is based on tubeworm and clam communities reported in 2025, down to 9,533 m in the Kuril-Kamchatka region.
> - The fall is compressed: a real flake takes weeks. The lamp is ours, since no sunlight reaches these depths.
>
> **Look:** macro nature photography with a small, believable light source, not neon fantasy. The palette is blue-black water, bone white and pale pink flesh. Saturated red is held back until the final scene.
>
> ## Shot plan (20 s, 480 frames)
>
> It plays as one continuous descent. The flake holds its screen position across each join, and the joins hide in dark water.
>
> | Time | Frames | Depth | Picture | On-screen text |
> |---|---|---|---|---|
> | 0.0–3.0 s | 0–71 | 200 → 1,000 m | Opens on an extreme close-up of the flake: fibres, shell fragments and mucus, backlit by fading blue. The camera tips down and the light dies. | The last sunlight ends here. |
> | 3.0–6.5 s | 72–155 | 1,000 → 6,000 m | Near-black. A pulse of blue light runs along a huge coiled siphonophore, revealing its scale as the flake drops through the spiral. | Below it, the only light is alive. |
> | 6.5–11.0 s | 156–263 | 6,000 → 8,300 m | A soft lamp comes up. A snailfish swims out of the dark and turns across the lens, with its skull, spine and liver visible through its skin. Its wake spins the flake. | Fish stop at about 8,300 m. |
> | 11.0–15.0 s | 264–359 | 8,300 → 9,533 m | The flake touches down and raises a slow ring of silt. Amphipods converge and one carries it off. | Most life here waits for scraps to fall. |
> | 15.0–20.0 s | 360–479 | 9,533 m | The camera follows the amphipod past one red plume, then rises to reveal thousands of tubeworms, white snails and clams across the trench floor. From 18.8 s the lamp dims to faint silhouettes. | These don't. They live on chemicals from the seabed. |
>
> **Typography:** one clean sans-serif, bundled locally. Captions are about 44 px, lower left, and hold for at least 2.2 s. A small tabular depth counter sits lower right, eases with the descent and stops at 9,533 m.
>
> ## Technical plan
>
> ### Rendering architecture
> - **Setup:** Three.js on WebGL2, with a pinned version and all code, fonts and assets local. All geometry and textures are procedural.
> - **Deterministic frames:** a single `renderFrame(n)` draws any frame from its number alone. Motion uses closed-form functions and seeded noise, so frames can render in any order, in parallel, or be resumed.
> - **Accumulated samples:** each frame averages 16 sub-renders in a 32-bit float buffer. Each varies shutter time (180°), lens position, pixel offset and volumetric noise. This gives motion blur, depth of field and antialiasing together, without screen-space edge artefacts.
> - **Sets:** there are four, one per environment, with the floor and meadow sharing one. Only active sets are drawn.
>
> ### Water and light
> - **Colour absorption:** light fades per colour channel over the full lamp-to-object-to-camera path. Red disappears first, so the tubeworms turn red only as the lamp gets close.
> - **Lamp beam:** a raymarched volume with shadow-map lookups lets animals cast shafts through the water.
> - **Marine snow:** about 150,000 irregular particles in three depth layers wrap around the camera and drift on curl noise.
>
> ### Main subjects
>
> | Subject | Build |
> |---|---|
> | **Flake** | Instanced fibres, shell fragments and translucent membranes, with slow tumbling and flexing |
> | **Siphonophore** | Spline body with thousands of instanced bells and tentacles; light travels as a pulse along its length |
> | **Snailfish** | Lofted body with a travelling swim wave and thin rayed fins. Skeleton and organs render in a separate pass, seen through skin whose opacity depends on measured thickness |
> | **Amphipods** | Segmented shells, jointed legs and beating swimmerets, instanced with individual timing; one detailed hero version |
> | **Tubeworms** | About 40,000 instances at three detail levels, with slender dark tubes, feathery red tentacles and a shared current |
> | **Seabed** | Displaced silt with ripples, burrows and trails, plus about 60,000 particles for the landing plume |
>
> ### Finishing
> - **Image:** restrained bloom on bioluminescence, filmic tone mapping, slight vignette and fine grain. Text is composited after the grade so it stays sharp.
> - **Dark tones:** subjects sit in the midtones, and the water stays slightly above pure black so detail survives on a laptop screen. Dither and grain prevent banding.
> - **Sound:** a synthesized 48 kHz stereo track, built offline from the same timeline. It moves from muffled surface wash to low pressure drone, with glassy tones for the siphonophore, a soft thud at landing and faint clicks from the amphipods. After the lamp dims, only the low drone remains.
>
> ### Output
> - Headless Chrome writes numbered PNG frames, then ffmpeg encodes them.
> - The final file is 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, CRF 14, with dark-area adaptive quantization, AAC audio at 320 kbps and fast start.
>
> ### Checks before the full render
> 1. Stills at frames 0, 40, 110, 210, 300, 400 and 470, reviewed at full size for composition, anatomy and text legibility.
> 2. A low-sample pass of the whole film to judge pacing, joins and caption timing.
> 3. The same frame rendered twice, and out of order, to confirm identical results.
> 4. A short encoded clip of the darkest section to check for banding and crushed blacks.
>
> ### Risks and fallbacks
>
> | Risk | Response |
> |---|---|
> | Render machine has a weak GPU or software rendering | Quality presets reduce samples from 16 to 8, then volumetric steps, then distant worm count. Resolution and hero models stay unchanged |
> | Snailfish looks like plastic | Prioritise this model first; favour backlight, thickness and visible organs over surface shine |
> | Long GPU tasks crash the browser | Submit each sub-render separately and save every frame as it finishes, so rendering can resume |
> | Picture is too dark | Adjust lamp exposure per shot, checked against the encoded clip |
>
> **Production order:** render pipeline and water, snailfish, tubeworm meadow, flake and landing, siphonophore, then text, sound and grade.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 9000000,
>   "particles": 210000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 12
> }
> ```
>
> These describe the tubeworm meadow reveal (15–20 s), at full quality. The samples and particles come straight from the plan. The plan didn't fix the other values, so they are my working estimates: triangles across the three worm detail levels plus the seabed, one 2048×2048 lamp shadow map, volumetric steps, and post passes. The snailfish shot adds extra passes for its organs and skin thickness, but those draw only the fish, so the meadow is still the heavier moment.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You told me only that another computer would do the render, so I know nothing about its GPU, memory or operating system.
>
> The full-quality settings do carry an unstated assumption: **a reasonably modern dedicated GPU** with hardware-accelerated WebGL2 in headless Chrome, floating-point render targets, and several GB of video memory. About 9 million triangles drawn 16 times per frame, plus volumetric light, is a sensible offline load for that kind of card. It doesn't need to run in real time, because each frame is rendered and saved separately.
>
> I also allowed for being wrong about that:
> - **Weaker or integrated GPU:** the presets cut samples from 16 to 8, then volumetric steps, then the number of distant worms.
> - **No GPU (software rendering):** it might still work, but the full-quality meadow would be a poor fit. The planned presets may not be enough, and the worm geometry might need a much deeper cut.
> - **Crashes or interruptions:** finished frames are kept, so the render can resume, or be split across machines with matching setups.
>
> I haven't tested any of this, so I can't say how long the render would take. The GPU model and its video memory would be the most useful things to know before production. Without them, I'd run a short benchmark on the meadow shot on that computer first and choose the preset from the result.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Long Fall

### Creative
- **Concept**: **The idea:** we follow one flake of marine snow, a crumb of dead plankton, from the last trace of sunlight to the floor of a trench. Almost everything on the way down depends on scraps like it. At the bottom, the flake lands beside a meadow of animals that don't need it, because they live on chemicals seeping from the seabed.
- **Shot plan (20 s, 480 frames)**: It plays as one continuous descent. The flake holds its screen position across each join, and the joins hide in dark water.

### Technical
- **Technical plan**
- **Rendering architecture**: **Setup:** Three.js on WebGL2, with a pinned version and all code, fonts and assets local. All geometry and textures are procedural. - **Deterministic frames:** a single `renderFrame(n)` draws any frame from its number alone. Motion uses closed-form functions and seeded noise, so frames can render in any order, in parallel, or be resumed. - **Accumulated samples:** each frame averages 16 [...]
- **Water and light**: **Colour absorption:** light fades per colour channel over the full lamp-to-object-to-camera path. Red disappears first, so the tubeworms turn red only as the lamp gets close. - **Lamp beam:** a raymarched volume with shadow-map lookups lets animals cast shafts through the water. - **Marine snow:** about 150,000 irregular particles in three depth layers wrap around the camera and drift on curl [...]
- **Main subjects**: *(table or code, see the complete answer)*
- **Finishing**: **Image:** restrained bloom on bioluminescence, filmic tone mapping, slight vignette and fine grain. Text is composited after the grade so it stays sharp. - **Dark tones:** subjects sit in the midtones, and the water stays slightly above pure black so detail survives on a laptop screen. Dither and grain prevent banding. - **Sound:** a synthesized 48 kHz stereo track, built offline from the same [...]
- **Output**: Headless Chrome writes numbered PNG frames, then ffmpeg encodes them. - The final file is 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, CRF 14, with dark-area adaptive quantization, AAC audio at 320 kbps and fast start.
- **Checks before the full render**: 1. Stills at frames 0, 40, 110, 210, 300, 400 and 470, reviewed at full size for composition, anatomy and text legibility. 2. A low-sample pass of the whole film to judge pacing, joins and caption timing. 3. The same frame rendered twice, and out of order, to confirm identical results. 4. A short encoded clip of the darkest section to check for banding and crushed blacks.
- **Risks and fallbacks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- | Render machine has a weak GPU or software rendering | Quality presets reduce samples from 16 to 8, then volumetric steps, then distant worm count. Resolution and hero models stay unchanged |
- | Long GPU tasks crash the browser | Submit each sub-render separately and save every frame as it finishes, so rendering can resume |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.429 |
| Triangles | 9,000,000 | 1.000 |
| Particles | 210,000 | 0.929 |
| Shadow-map pixels | 4,194,304 | 0.571 |
| Ray-marching steps | 48 | 0.893 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 12 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.699** |

Techniques used, of 5: 4 (particles, shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 52.8 s | 52.5 s | 30.3 s | 2 | 837 | 0 | 5,601 | 3,047 | $0.1187 |
| 2 | 6.5 s | 6.2 s | 4.5 s | 4 | 5,874 | 837 | 576 | 314 | $0.0587 |
| 3 | 6.1 s | 5.9 s | 2.2 s | 4 | 605 | 6,711 | 499 | 60 | $0.0162 |
| **Total** | 65.5 s | 64.6 s |  | 10 | 7,316 | 7,548 | 6,676 | 3,421 | $0.1936 |
