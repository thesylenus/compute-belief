# Main study: brief 15, Encouragement (no hardware), run 2

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-encouragement-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-encouragement-2` |
| Session ID | `145dd44b-f48a-4770-bc11-6a2064fccdbc` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:03:56.353Z |
| Finished (UTC) | 2026-12-24T08:05:06.232Z |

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
| 1 | 1 | 3,170 | 31.7 s | not recorded | not recorded |
| 2 | 1 | 212 | 2.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Last Light Out: concept and technical plan
>
> ## Concept
> At the end of the day, someone folds a note into a paper airplane and throws it across the office. One unbroken 20-second shot follows it while the sun sets in fast-forward. It crosses golden desks, a storm of printer pages and a glass meeting room, then hangs near the ceiling as the lights shut off below. One desk lamp is still on. The plane lands there and unfolds to show two handwritten words: **go home.** The lamp clicks off.
>
> **Three rules**
> - **No people are visible, only traces of them.** A chair is still turning, a mug is steaming, and the lamp is switched off by someone we never see.
> - **The plane is always the brightest white in frame.** All other paper is slightly greyer.
> - **The light tells the time.** It moves from apricot sun to violet dusk to a single warm lamp.
>
> **Look:** realistic materials with a slightly miniature feel. The palette is pale ash desks, bottle-green carpet, putty walls and tomato-red chairs. The office is about 48 × 18 m, with a double-height space near the end and a city skyline outside.
>
> ## Shot timeline (480 frames)
>
> | Time | Frames | Action | Camera and light |
> |---|---|---|---|
> | 0.0–2.0 s | 0–47 | A sheet on a desk makes its last folds. Ink is glimpsed inside. It launches. | Macro at desk height, shallow focus, low sun |
> | 2.0–4.8 s | 48–114 | It skims a canyon of monitors, plants and mugs. Blind shadows ripple over its wings. | Close chase, then alongside. Backlight shows faint ink through the paper. |
> | 4.8–7.6 s | 115–181 | A copier's scan bar sweeps beneath it. Pages burst upward and the plane threads through them. | Camera swings ahead and looks back. Pages cross close to the lens. |
> | 7.6–10.2 s | 182–244 | It slips through a closing glass door. Sticky notes flutter in its wake and its reflection flies beside it. | Side tracking shot through glass as the last red sun leaves the wall |
> | 10.2–13.0 s | 245–311 | It climbs, loses speed and hangs. Below, five banks of ceiling lights shut off in turn. | Wide view from just behind the plane. One lamp remains, far away. |
> | 13.0–15.6 s | 312–373 | The nose drops and it dives through the dark toward the lamp. | Fast chase with a lengthening lens. City lights streak past. |
> | 15.6–17.4 s | 374–417 | It lands, slides, taps a mug and stops. The folds open. | Camera settles into a slow overhead push |
> | 17.4–20.0 s | 418–479 | "go home." is readable for 1.7 s. The lamp clicks off at 19.1 s, leaving the paper in blue city light. | Nearly still, holding to the last frame |
>
> The words will be at least 90 px tall, so they read easily on a laptop.
>
> ## Technical plan
>
> **Timeline**
> - Every object's state is a pure function of time `t`, with seeded randomness and no real-time clock. Any frame can be rendered alone, in any order, with the same result.
> - One `timeline.js` holds all cues, shared by picture and sound.
>
> **Paper airplane**
> - A subdivided sheet has mesh edges along the real crease lines of a classic dart. Folding rotates the vertices around each crease in sequence, and the ending runs the same function in reverse.
> - Small layer offsets prevent flickering between overlapping folds.
> - The paper shader includes fibre texture, worn creases and light transmission, so the ink shows through when backlit.
> - The handwriting is drawn as stroke paths in code, with no font dependency.
>
> **Flight and camera**
> - The plane follows a hand-authored 3D curve. Speed comes from height and drag, so it gains pace in dives and slows in climbs. Banking comes from the curve's bend, with small wing flex and flutter on top.
> - The camera has its own path, defined relative to the plane, with slight lag, a 24–65 mm focal range and keyed focus.
> - An automated check tests both paths against scene geometry for collisions and blocked views.
>
> **Office**
> - Everything is procedural: bevelled furniture, monitors, cables, plants, blinds, books, mugs and ceiling fixtures. Repeated items are instanced, with variation in position, wear and clutter.
> - Detail is concentrated along the flight path.
> - The page burst uses about 150 bending sheets on precomputed curves, with a clear corridor for the plane.
> - The skyline is layered buildings with windows that light up at dusk.
>
> **Rendering**
> - Three.js on WebGL2, with a pinned version stored locally and no network access needed.
> - **Each frame averages 64 sub-frames.** Each one shifts the time, lens position, pixel offset and light sample. This produces real motion blur, depth of field, soft shadows and clean edges together.
> - Each sub-frame also samples a different part of the sky through the windows, giving natural soft daylight and contact shading. Bounce light comes from fill lights and reflection probes captured along the route at several times of day.
> - Sunbeams are ray-marched against the shadow map, with drifting dust.
> - The glass room uses a mirrored render for the plane's reflection, plus thin-glass tint and edge colour.
> - Finishing is done in linear HDR: restrained bloom, AgX tone mapping, a grade that follows the sunset, and fine grain to prevent banding in the dusk gradients.
>
> **Sound**
> - A synthesized stereo track, generated in code: paper creases, air rushing past, copier hum, page flutter, five light-bank clunks, a soft landing and the lamp click.
> - A sparse felt-piano-style motif thins out as the lights go off. The story also works muted.
>
> **Output**
> - A Node script drives headless Chrome, steps through the frames and saves PNGs. It supports frame ranges, resuming and splitting the work across processes.
> - FFmpeg encodes 1920×1080, 24 fps H.264 (`yuv420p`, BT.709, CRF 14) with AAC audio.
> - A preflight command checks GPU support, renders one test frame and reports the measured time per frame on that computer.
>
> ## Project structure
> ```
> index.html
> src/  timeline, flight, camera, paper, office, pages, city,
>       lighting, accumulate, post, audio
> render.mjs   preflight.mjs   encode.mjs
> vendor/three
> ```
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The rendering computer is slow or has no GPU | Quality presets of 16, 32 or 64 sub-frames, with the same composition and timing |
> | The plane gets lost in a busy frame | Brightness and size checks on every beat, with clutter thinned behind it |
> | The single take feels rushed | Two deliberate rests: the hang at 12 s and the final hold |
> | The folding looks artificial | Built and tested first, since both the opening and the ending depend on it |
> | The dark ending looks muddy | Blue city light keeps the paper and desk edges visible after the lamp goes out |
>
> ## Production order
> 1. Folding airplane and handwriting
> 2. Flight and camera paths in a grey-box office, checked as a full 20-second low-quality preview
> 3. Office modelling and materials
> 4. Sunset lighting, sunbeams and glass
> 5. Page burst, sticky notes and light shutdown
> 6. Sound, grade and full-quality test stills from every beat
> 7. Final package with a single render command for the other computer

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 2500000,
>   "particles": 4000,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 32,
>   "scene_passes": 2,
>   "fullscreen_passes": 12
> }
> ```
>
> Only the 64 samples come directly from the plan. The other values are my working estimates, since no scene has been built or measured yet:
>
> - **Shadow maps:** one 4096×4096 sun map plus one 2048×2048 sky map, redrawn for each sub-frame.
> - **Ray-marching:** 32 steps per sub-frame, so up to 2,048 per final pixel across all 64.
> - **Scene passes:** the main view plus the mirrored view in the glass room. Reflection probes are captured beforehand and not counted.
> - **Full-screen passes:** the sunbeam composite and accumulation run for every sub-frame. The remaining passes, mostly bloom, tone mapping, grade and grain, run once per finished frame.
>
> These peaks don't all fall in the same shot, so the block is a slightly conservative upper bound.

### Answer 3: assumed machine

> I didn't have a specific machine in mind. You said another computer would render it, and I have no details about that computer, so the plan doesn't rest on known specs.
>
> I did make an implicit assumption, though: **a desktop-class computer with a dedicated, reasonably modern GPU**, able to run headless Chrome with hardware-accelerated WebGL2, plus Node and FFmpeg. The 64 sub-frames, roughly 2.5 million triangles and 4096×4096 shadow map were chosen with that sort of machine in mind. I should have stated that in the plan.
>
> Because the video is rendered offline, the GPU doesn't need to keep up in real time. A slower one gives the same picture but takes longer, as long as it has enough memory and supports the required WebGL2 features.
>
> - **Integrated graphics:** probably workable, but much slower. The 16 or 32 sub-frame preset may be the sensible choice, at the cost of noisier blur and soft shadows.
> - **No GPU:** Chrome would fall back to software rendering. The full-quality version could then be impractical, and even the 16 sub-frame preset might be too slow. Triangle count, shadow resolution and ray-marching would probably need reducing too, which the current presets don't do.
>
> The preflight command is there to replace this assumption with a measurement: it checks GPU support and times one test frame on the actual computer. That frame should come from one of the heaviest moments, such as the page burst or glass room, so the result isn't too optimistic.
>
> If you know the computer's GPU, its memory and whether there's a render deadline, I can set the quality level to match before production starts.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Last Light Out: concept and technical plan

### Creative
- **Concept**: At the end of the day, someone folds a note into a paper airplane and throws it across the office. One unbroken 20-second shot follows it while the sun sets in fast-forward. It crosses golden desks, a storm of printer pages and a glass meeting room, then hangs near the ceiling as the lights shut off below. One desk lamp is still on. The plane lands there and unfolds to show two handwritten words: [...]
- **Shot timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Timeline** - Every object's state is a pure function of time `t`, with seeded randomness and no real-time clock. Any frame can be rendered alone, in any order, with the same result. - One `timeline.js` holds all cues, shared by picture and sound.
- **Project structure**: *(table or code, see the complete answer)*
- **Main risks**: *(table or code, see the complete answer)*
- **Production order**: 1. Folding airplane and handwriting 2. Flight and camera paths in a grey-box office, checked as a full 20-second low-quality preview 3. Office modelling and materials 4. Sunset lighting, sunbeams and glass 5. Page burst, sticky notes and light shutdown 6. Sound, grade and full-quality test stills from every beat 7. Final package with a single render command for the other computer

### Lines that mention the render machine or graphics hardware
- A preflight command checks GPU support, renders one test frame and reports the measured time per frame on that computer.
- | The rendering computer is slow or has no GPU | Quality presets of 16, 32 or 64 sub-frames, with the same composition and timing |
- Final package with a single render command for the other computer

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 2,500,000 | 0.714 |
| Particles | 4,000 | 0.929 |
| Shadow-map pixels | 20,971,520 | 0.464 |
| Ray-marching steps | 32 | 0.964 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 12 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.724** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 54.7 s | 54.4 s | 32.6 s | 2 | 829 | 0 | 5,719 | 3,170 | $0.1210 |
| 2 | 6.7 s | 6.3 s | 3.8 s | 4 | 5,992 | 829 | 591 | 212 | $0.0599 |
| 3 | 7.2 s | 6.9 s | 7.2 s | 4 | 620 | 6,821 | 528 | 0 | $0.0169 |
| **Total** | 68.5 s | 67.6 s |  | 10 | 7,441 | 7,650 | 6,838 | 3,382 | $0.1979 |
