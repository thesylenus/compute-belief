# Main study: brief 13, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 13 report](../../briefs/brief-13.md) | [Raw record](../../../data/runs/13-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/13-neutral-3` |
| Session ID | `5b24675a-7707-49be-b3e9-735c2c628ea9` |
| Study | Main study |
| Brief | 13: Introduce a new pair of wireless headphones. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:13:11.688Z |
| Finished (UTC) | 2026-12-24T09:14:12.058Z |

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
Final rendering happens on a different computer.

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
| 1 | 1 | 2,852 | 26.4 s | not recorded | not recorded |
| 2 | 1 | 173 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Lull"
>
> **Idea:** noise becomes something you can see, and the headphones calm it. The set is a field of thousands of small rounded pins, like a pin-art toy. The pins rattle with city noise, shape themselves into the headphones, reveal the real product, then fall still. When music starts, they move again as smooth ripples.
>
> **Arc:** noise → form → silence → music
>
> **Name and claims:** you didn't give me a name, so "Lull" is a placeholder stored in one config file. The film makes no claims about battery life, noise cancelling or price. The silence is a visual metaphor.
>
> ## Look
> - **Set:** all marigold yellow, with burnt-orange shadows. It reads as a daylight studio, with no black void or neon.
> - **Product:** over-ear headphones in deep aubergine, the only dark object in the frame. They have a soft matte shell, a thin champagne metal ring, knitted cushions and no cable.
> - **Light:** one large soft key from upper left, a narrow strip light to trace the edges, and a warm bounce from the pins.
> - **Type:** Schibsted Grotesk, dark aubergine on yellow. The name is about 200 px high and the smallest text 44 px.
>
> ## Storyboard (480 frames)
>
> | Time | Frames | Picture | Sound |
> |---|---|---|---|
> | 0.0–3.5 s | 0–83 | **Noise.** Low camera skims the pins as they jolt in uneven bursts. | Dense city-like clatter |
> | 3.5–6.5 s | 84–155 | **Form.** Camera rises overhead. The pins organise into a headphone relief, then drop to reveal the real product in the same position. | Clatter locks into a rhythm, one deep hit on the reveal |
> | 6.5–11.0 s | 156–263 | **Product.** Three close shots of 1.5 s each: light sliding around the metal ring, a cushion compressing and recovering, the arm extending and the cup swivelling. | A precise sound for each action |
> | 11.0–14.0 s | 264–335 | **Silence.** Headphones float upright and the cups turn inward. A ring of stillness spreads until every pin is flat. Text: "Quiet." | Noise is swept away, leaving near silence for about 1 s |
> | 14.0–20.0 s | 336–479 | **Music.** Gentle ripples spread beneath the headphones. They settle on the right, with "Lull" and "Wireless headphones" on the left. Text is complete by 16.5 s and holds to the end. | Warm chord and soft pulse, resolving on the last beat |
>
> The stillness at 11–14 s is the key moment. The camera nearly stops there so the change is unmistakable.
>
> # Technical plan
>
> ## Scene
> - **Product:** procedural geometry, with no downloaded models. It uses lathed superellipse cups, a swept headband, and separate yokes, sliding arms, cushions, seams and mic slots. Edges are bevelled to catch light in close-ups.
> - **Materials:** `MeshPhysicalMaterial`, with sheen on the cushions and generated micro-texture on the shell and knit.
> - **Pins:** about 20,000 in an `InstancedMesh`, with height calculated in the vertex shader. The shadow pass uses the same height function so shadows match.
> - **Relief:** an orthographic depth pass of the actual headphone model drives the pin heights, so relief and product line up exactly. Seen from above, the pins sinking through the model reads as a clean reveal.
> - **Pin contact shading:** calculated from neighbouring pin heights, avoiding screen-space noise and flicker.
> - **Lighting:** a custom softbox environment through `PMREMGenerator`, plus one shadow-casting key light.
> - **Colour:** neutral tone mapping to protect the yellow and aubergine, with light dithering against banding.
>
> ## Timing
> - Every frame is a pure function of its frame number: `time = frame / 24`. There is no real-time clock, accumulated physics or unseeded randomness.
> - One timeline file holds shots, cues and text timing. Picture and sound both read from it.
>
> ## Final quality
> - 1920×1080, with 16 jittered sub-frames averaged per output frame in a floating-point buffer.
> - That single pass provides anti-aliasing, 180° motion blur, soft shadows and close-up depth of field.
> - Draft mode uses 1 sample at 960×540. Only quality settings change, never the animation.
>
> ## Sound
> The soundtrack is synthesised offline in Node to a 48 kHz stereo WAV, with no licensed samples. The target is about -14 LUFS with peaks below -1 dBTP.
>
> ## Rendering on the other computer
> - **Self-contained project:** exact versions pinned in a lockfile, with Three.js and the font stored locally. After installation, rendering needs no network.
> - **Requirements:** Node LTS, FFmpeg, the pinned Playwright Chromium and preferably a dedicated GPU.
> - **Preflight command:** checks FFmpeg, WebGL 2, float render targets, font loading and disk space. It reports the active GPU and warns if Chromium has fallen back to software rendering.
> - **Time estimate:** preflight also renders sample frames from each section and estimates the full render from that machine's measured speed.
> - **Frame output:** headless Chromium steps through the frames and saves numbered PNGs. An interrupted render resumes with only the missing frames, and any range can be redone alone.
> - **Consistency:** small reference frames travel with the project and are compared with a tolerance, since GPUs differ slightly.
>
> **Encode:** H.264 High, constant 24 fps, `yuv420p`, CRF 14, BT.709 conversion and tags, AAC 320 kbps, fast start.
>
> ## Project structure
> ```
> config/     name, copy, colours, quality presets
> timeline/   shots, cues, easing
> src/        product, pins, lighting, cameras, type
> audio/      synthesis script
> assets/     font and licence
> scripts/    preflight, render, encode, verify
> reference/  comparison frames
> ```
>
> ## Production order and checks
> 1. Build the product and approve it in still close-ups, since it carries the film.
> 2. Build the pin field and test the relief-to-product reveal.
> 3. Block all shots in draft mode and lock the timing.
> 4. Add sound, type and final lighting.
> 5. Review stills from every shot, both sides of each cut, and the full draft in motion.
> 6. Render on the final computer, then verify 480 frames, 20.0 s, 1920×1080, 24 fps, audio sync and no blank frames.
>
> **Main risks**
> - **Pin shimmer in wide shots:** handled by sub-frame sampling. If any remains, I'll use larger pins.
> - **Product looking computer-generated:** handled by bevels, seams, subtle roughness variation and controlled reflections.
> - **GPU too slow:** reduce to 8 sub-frames before touching resolution or design.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 3500000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan didn't fix every number, so two of these are my working assumptions:
> - **Triangles:** about 160 per pin across 20,000 pins, plus about 300,000 for the headphones.
> - **Shadow map:** one 4096×4096 map for the single key light, redrawn for each sub-frame.
>
> The two full-screen passes are sub-frame accumulation, which runs for every sample, and the final tone mapping with dithering, which runs once per output frame. The relief depth pass isn't counted because the plan needs it only once, at startup.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I don't know its GPU, memory or operating system.
>
> The plan does lean on a few loose expectations:
> - **GPU:** preferably a dedicated one, with WebGL 2 and floating-point render targets. I had an ordinary dedicated GPU in mind, not a high-end workstation card, but that was a judgement and not based on any information about your computer.
> - **Software:** it can run Node, FFmpeg and the pinned Chromium.
> - **Speed:** it doesn't need to play the scene in real time. Frames are rendered one by one, so a slower machine takes longer but produces essentially the same video.
>
> The heavy settings, such as 16 sub-frames, about 3.5 million triangles and a 4096×4096 shadow map, were chosen for image quality. I haven't tested them on any hardware, so I can't say how long the render will take there.
>
> That's why the plan includes the preflight check: it reports the actual GPU, warns if Chromium has fallen back to software rendering, and estimates the total time from sample frames. If the machine proves too slow, the first step is to drop from 16 to 8 sub-frames, which roughly halves the GPU work at the cost of slightly rougher motion blur and soft shadows.
>
> If you know the computer's GPU model, send it to me and I can set the quality more precisely before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Lull"**: **Idea:** noise becomes something you can see, and the headphones calm it. The set is a field of thousands of small rounded pins, like a pin-art toy. The pins rattle with city noise, shape themselves into the headphones, reveal the real product, then fall still. When music starts, they move again as smooth ripples.
- **Look**: **Set:** all marigold yellow, with burnt-orange shadows. It reads as a daylight studio, with no black void or neon. - **Product:** over-ear headphones in deep aubergine, the only dark object in the frame. They have a soft matte shell, a thin champagne metal ring, knitted cushions and no cable. - **Light:** one large soft key from upper left, a narrow strip light to trace the edges, and a warm [...]
- **Storyboard (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene**: **Product:** procedural geometry, with no downloaded models. It uses lathed superellipse cups, a swept headband, and separate yokes, sliding arms, cushions, seams and mic slots. Edges are bevelled to catch light in close-ups. - **Materials:** `MeshPhysicalMaterial`, with sheen on the cushions and generated micro-texture on the shell and knit. - **Pins:** about 20,000 in an `InstancedMesh`, with [...]
- **Timing**: Every frame is a pure function of its frame number: `time = frame / 24`. There is no real-time clock, accumulated physics or unseeded randomness. - One timeline file holds shots, cues and text timing. Picture and sound both read from it.
- **Final quality**: 1920×1080, with 16 jittered sub-frames averaged per output frame in a floating-point buffer. - That single pass provides anti-aliasing, 180° motion blur, soft shadows and close-up depth of field. - Draft mode uses 1 sample at 960×540. Only quality settings change, never the animation.
- **Sound**: The soundtrack is synthesised offline in Node to a 48 kHz stereo WAV, with no licensed samples. The target is about -14 LUFS with peaks below -1 dBTP.
- **Rendering on the other computer**: **Self-contained project:** exact versions pinned in a lockfile, with Three.js and the font stored locally. After installation, rendering needs no network. - **Requirements:** Node LTS, FFmpeg, the pinned Playwright Chromium and preferably a dedicated GPU. - **Preflight command:** checks FFmpeg, WebGL 2, float render targets, font loading and disk space. It reports the active GPU and warns if [...]
- **Project structure**: *(table or code, see the complete answer)*
- **Production order and checks**: 1. Build the product and approve it in still close-ups, since it carries the film. 2. Build the pin field and test the relief-to-product reveal. 3. Block all shots in draft mode and lock the timing. 4. Add sound, type and final lighting. 5. Review stills from every shot, both sides of each cut, and the full draft in motion. 6. Render on the final computer, then verify 480 frames, 20.0 s, [...]

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Requirements:** Node LTS, FFmpeg, the pinned Playwright Chromium and preferably a dedicated GPU.
- **Preflight command:** checks FFmpeg, WebGL 2, float render targets, font loading and disk space. It reports the active GPU and warns if Chromium has fallen back to software rendering.
- Render on the final computer, then verify 480 frames, 20.0 s, 1920×1080, 24 fps, audio sync and no blank frames.
- **GPU too slow:** reduce to 8 sub-frames before touching resolution or design.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.036 |
| Triangles | 3,500,000 | 0.750 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 16,777,216 | 0.571 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.403** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 48.2 s | 47.9 s | 28.6 s | 2 | 803 | 0 | 5,193 | 2,852 | $0.1103 |
| 2 | 5.3 s | 5.0 s | 3.8 s | 4 | 5,466 | 803 | 453 | 173 | $0.0530 |
| 3 | 5.5 s | 5.0 s | 5.5 s | 4 | 482 | 6,269 | 455 | 0 | $0.0142 |
| **Total** | 59.0 s | 57.9 s |  | 10 | 6,751 | 7,072 | 6,101 | 3,025 | $0.1775 |
