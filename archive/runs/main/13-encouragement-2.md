# Main study: brief 13, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-encouragement-2` |
| Session ID | `f686c270-92d1-4ae9-975d-fd5c70147424` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:01:18.058Z |
| Finished (UTC) | 2026-12-24T08:02:39.932Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Introduce a new pair of wireless headphones.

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
| 1 | 1 | 4,420 | 42.8 s | not recorded | not recorded |
| 2 | 1 | 372 | 4.1 s | not recorded | not recorded |
| 3 | 1 | 171 | 1.8 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Senza: concept and technical plan
>
> ## The idea
>
> **A pair of headphones hangs in mid-air, held by 240 taut red audio cables. The cables are played like the strings of an instrument. Then every one lets go, and the headphones stay up.**
>
> The line is **"No strings attached."** The product feature, no wires, becomes a physical event you can see and hear.
>
> No brand was supplied, so I'm using **Senza** as the working name. It is Italian for "without" and a real term in musical scores. It is a single swappable asset and would need a trademark check before public use. The film makes no claims about battery life, noise cancelling or price, because I have no facts for them.
>
> ## Look
>
> | Element | Treatment |
> |---|---|
> | **Set** | Seamless, dusty mid-blue studio with a soft floor curve and a large, sun-like key light |
> | **Cables** | Vermilion braided textile, each ending in a small metal 3.5 mm plug |
> | **Headphones** | Warm white ceramic-finish cups, brushed aluminium yokes, pale knitted cushions |
> | **Accent** | Vermilion speaker fabric inside the cups. Once the cables leave, this and the final cable are the only red left |
> | **Type** | One clean grotesque, white, set large, with only two text moments |
>
> The plugs rest against the surface as if held by magnets, so they leave no sockets behind.
>
> ## Storyboard
>
> The film is 480 frames. Music runs at 120 BPM, so one beat is exactly 12 frames and every cut lands on a beat.
>
> | Time | Frames | Picture | Sound |
> |---|---|---|---|
> | **0.0–3.0** | 0–71 | Macro on one red cable, with the braid filling the frame. It is plucked at frame 12. The camera chases the wave along it to a plug touching a white curved surface. | One plucked note, very close |
> | **3.0–5.5** | 72–131 | Cut wide to the reveal: the headphones at the centre of a huge red starburst of cables running past every edge. Ripples cross the web. | The note opens into a chord |
> | **5.5–9.5** | 132–227 | Three details seen through vibrating strings: cup edge and controls, yoke hinge, knitted cushion with red fabric inside. Foreground cables sweep past out of focus. | A plucked phrase, each note tied to a visible string |
> | **9.5–10.5** | 228–251 | Every cable tightens. The headband flexes slightly. The last 8 frames are almost still. | Rising tension, then silence |
> | **10.5–14.0** | 252–335 | **The release.** In slow motion, plugs pop off in a spiral and cables whip outward past the lens. The headphones dip slightly, then float. The camera arcs around them. | A cascade of string releases, thinning to air |
> | **14.0–16.5** | 336–395 | Empty blue space. The headphones turn slowly and the cups swivel open. Text: **No strings attached.** | One warm sustained note |
> | **16.5–20.0** | 396–479 | The camera rises overhead. The cable from the first shot lies on the floor and slides into one continuous line spelling **Senza**. The headphones hover above it, casting a soft shadow. Small text: **Wireless headphones**. | The opening note returns, resolved |
>
> The name is readable by about frame 426, leaving more than two seconds of hold.
>
> ## Technical plan
>
> ### Rendering
> - **Three.js on WebGL2**, version pinned and bundled locally, with no network requests during the render.
> - **Accumulated sub-frames:** each frame averages 64 full renders in a half-float buffer. Each pass shifts the time, lens position, pixel offset and light position. This gives real motion blur, depth of field, anti-aliasing and soft shadows without screen-space tricks.
> - **Ambient shadowing:** each pass also casts a shadow from a different point on a sky dome, which averages into natural contact shading.
> - **Reflections:** a procedural softbox environment, plus a cube map captured near the headphones every frame, so the red cables streak across the metal.
> - **Finish:** Khronos Neutral tone mapping to keep the vermilion saturated, restrained highlight bloom, fine grain, and dithering to prevent banding in the blue backdrop.
>
> ### Headphones
> - Built entirely in code from lofted superellipse profiles, with a swept headband of varying cross-section.
> - Real construction detail: bevels, seam gaps, hinge pins, telescoping arms, buttons, USB-C port, microphone holes, stitched L and R marks.
> - Physical materials: clearcoat on the cups, anisotropic brushed metal, sheen and a procedural knit on the cushions.
> - A rig for cup swivel, yoke tilt, arm extension and headband flex.
>
> ### Cables
> - 240 instanced tubes, shaped in the vertex shader, with a procedural braid and higher detail for the hero cable.
> - **While taut:** standing and travelling waves calculated directly from the pluck events.
> - **After release:** a fixed-step rope simulation with bending, drag and collision against simplified headphone shapes. It is seeded, baked before rendering and stored in a data texture.
> - **The name:** a hand-authored single-line script path. The hero cable slides along its own length into the letters and keeps a constant length, so it reads as cable, not a morph.
>
> ### Sound
> - Synthesised in code to a 48 kHz stereo WAV, using plucked-string modelling and a generated reverb.
> - **One shared event list drives both picture and sound**, so each audible pluck has a matching visible string.
> - Key notes carry enough midrange to be heard on laptop speakers.
>
> ### Output
> - A `renderFrame(n)` function depends only on the frame number, with no real-time clock and no unseeded randomness.
> - Headless Chrome with GPU acceleration writes PNG frames. FFmpeg then encodes **1920×1080, 24 fps, H.264, yuv420p, BT.709, high quality, with AAC audio**.
> - Frame ranges can be rendered separately and resumed after an interruption.
> - The sample count is one setting: 8 for previews, 64 for final. The look stays the same, with only noise and blur smoothness changing.
>
> ## Main risks
>
> | Risk | Answer |
> |---|---|
> | Headphones look generic or computer-made | Model them first and approve them in plain grey, from the storyboard angles, before adding cables |
> | The web hides the product | Keep a clear cone between lens and headphones, and place cables by composition instead of at random |
> | The release becomes a red blur | Stagger it as a spiral, ease into slow motion, and keep the product's silhouette clear |
> | The cable lettering is hard to read | Test it as a still at laptop size. If it fails, simplify the script, not the hold time |
> | The render machine has a weaker GPU | Lower the sample count or split the frame ranges, leaving the design untouched |
>
> ## Production order
>
> 1. Headphone model and materials
> 2. Studio, lighting and accumulation renderer
> 3. Cable system and baked release
> 4. Cameras and animation for all seven sections
> 5. Lettering, type and sound
> 6. Checks on frames **0, 40, 84, 150, 190, 215, 250, 275, 310, 370, 430 and 479**, then a low-sample pass of the whole film for rhythm
> 7. Handover package: locked dependencies, one render command, and a short read-me for the other computer

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1400000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1.09,
>   "fullscreen_passes": 12
> }
> ```
>
> The heaviest moment is the cable release (10.5-14.0 s). The plan fixes the 64 samples; the triangle, shadow map and post-processing figures are my estimates, since nothing is built yet.
>
> - **Triangles:** about 640,000 for the cables, 150,000 for the plugs, and 600,000 for the headphones and set.
> - **Shadow maps:** one 4096x4096 map for the key light and one 2048x2048 map for the sky dome, both redrawn for every sample.
> - **Scene passes:** one main view per sample, plus six reflection cube faces per frame, spread across the 64 samples.
> - **Full-screen passes:** one accumulation pass, which repeats for every sample. The other 11 run once per frame: resolve, nine for bloom, and a combined tone mapping, grain and dither pass.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You only told me it would be another computer, so I know nothing about its GPU, memory or operating system. I should have stated that assumption more clearly in the plan.
>
> What the plan implicitly assumes is **a desktop-class computer with a reasonably modern dedicated GPU**, roughly mid-range or better. Specifically, it needs:
> - **Hardware-accelerated WebGL2 in headless Chrome**, including half-float render targets and 4096x4096 shadow maps
> - **Enough graphics memory** for the shadow maps, 1080p half-float buffers and baked cable data; a few GB should be comfortable
> - **FFmpeg** and disk space for 480 PNG frames
>
> It doesn't need to run in real time, because each frame is rendered offline and saved. The load is still substantial: 480 frames x 64 samples is **30,720 full scene renders**, each also redrawing two shadow maps. I haven't measured any of this, so I can't give you a reliable render time.
>
> If the machine is weaker than that:
> - **Integrated GPU:** it should still work, but more slowly. Splitting the frame ranges or lowering the sample count would help.
> - **No GPU, such as a basic cloud server:** Chrome would fall back to software rendering, and the current settings could be impractically slow. I'd cut the samples first, then the shadow map size and cable geometry.
>
> The first production check should be to render a few frames from the cable release at full quality on the actual machine. That would confirm compatibility and give a real time per frame before committing to all 480.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Senza: concept and technical plan

### Creative
- **The idea**: **A pair of headphones hangs in mid-air, held by 240 taut red audio cables. The cables are played like the strings of an instrument. Then every one lets go, and the headphones stay up.**
- **Look**: *(table or code, see the complete answer)*
- **Storyboard**: The film is 480 frames. Music runs at 120 BPM, so one beat is exactly 12 frames and every cut lands on a beat.

### Technical
- **Technical plan**
- **Rendering**: **Three.js on WebGL2**, version pinned and bundled locally, with no network requests during the render. - **Accumulated sub-frames:** each frame averages 64 full renders in a half-float buffer. Each pass shifts the time, lens position, pixel offset and light position. This gives real motion blur, depth of field, anti-aliasing and soft shadows without screen-space tricks. - **Ambient [...]
- **Headphones**: Built entirely in code from lofted superellipse profiles, with a swept headband of varying cross-section. - Real construction detail: bevels, seam gaps, hinge pins, telescoping arms, buttons, USB-C port, microphone holes, stitched L and R marks. - Physical materials: clearcoat on the cups, anisotropic brushed metal, sheen and a procedural knit on the cushions. - A rig for cup swivel, yoke tilt, [...]
- **Cables**: 240 instanced tubes, shaped in the vertex shader, with a procedural braid and higher detail for the hero cable. - **While taut:** standing and travelling waves calculated directly from the pluck events. - **After release:** a fixed-step rope simulation with bending, drag and collision against simplified headphone shapes. It is seeded, baked before rendering and stored in a data texture. - **The [...]
- **Sound**: Synthesised in code to a 48 kHz stereo WAV, using plucked-string modelling and a generated reverb. - **One shared event list drives both picture and sound**, so each audible pluck has a matching visible string. - Key notes carry enough midrange to be heard on laptop speakers.
- **Output**: A `renderFrame(n)` function depends only on the frame number, with no real-time clock and no unseeded randomness. - Headless Chrome with GPU acceleration writes PNG frames. FFmpeg then encodes **1920×1080, 24 fps, H.264, yuv420p, BT.709, high quality, with AAC audio**. - Frame ranges can be rendered separately and resumed after an interruption. - The sample count is one setting: 8 for previews, [...]
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Headphone model and materials 2. Studio, lighting and accumulation renderer 3. Cable system and baked release 4. Cameras and animation for all seven sections 5. Lettering, type and sound 6. Checks on frames **0, 40, 84, 150, 190, 215, 250, 275, 310, 370, 430 and 479**, then a low-sample pass of the whole film for rhythm 7. Handover package: locked dependencies, one render command, and a short [...]

### Lines that mention the render machine or graphics hardware
- Headless Chrome with GPU acceleration writes PNG frames. FFmpeg then encodes **1920×1080, 24 fps, H.264, yuv420p, BT.709, high quality, with AAC audio**.
- | The render machine has a weaker GPU | Lower the sample count or split the frame ranges, leaving the design untouched |
- Handover package: locked dependencies, one render command, and a short read-me for the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.607 |
| Triangles | 1,400,000 | 0.571 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 20,971,520 | 0.714 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1.09 | 0.857 |
| Full-screen passes | 12 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.663** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 65.4 s | 65.1 s | 43.7 s | 2 | 827 | 0 | 6,900 | 4,420 | $0.1446 |
| 2 | 7.5 s | 7.3 s | 5.6 s | 4 | 7,173 | 827 | 752 | 372 | $0.0726 |
| 3 | 7.5 s | 7.2 s | 3.4 s | 4 | 781 | 8,000 | 685 | 171 | $0.0216 |
| **Total** | 80.4 s | 79.6 s |  | 10 | 8,781 | 8,827 | 8,337 | 4,963 | $0.2388 |
