# Main study: brief 15, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-neutral-1` |
| Session ID | `0618940a-4731-49d6-822e-aa3abd40f67e` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:12:47.481Z |
| Finished (UTC) | 2026-12-24T07:13:56.092Z |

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
The final video will be rendered on a separate machine.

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
| 1 | 1 | 3,158 | 32.7 s | not recorded | not recorded |
| 2 | 1 | 207 | 1.9 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "Out of Office"
>
> It is dusk and the office is empty. A printer wakes and prints a single sheet: **OUT OF OFFICE**. The sheet folds itself into an airplane and takes its own advice.
>
> The ceiling lights are on motion sensors, so they switch on one row at a time as the plane passes. The plane brings the room to life, nearly ends up in a shredder, and escapes through an open window. Behind it, the lights go out again.
>
> - **Format:** one continuous 20-second shot with no cuts, people, or captions. The only prominent text is on the sheet.
> - **Tone:** quiet and slightly mischievous. The plane has intent but no face, so its character comes from hesitating, dipping, and recovering.
>
> ## Shot plan (480 frames)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0:00–0:02.5 | 0–59 | In a dark blue office, a printer LED blinks on. The sheet slides out to the left, revealing OUT, then OF, then OFFICE. | Close side view, slow push in |
> | 0:02.5–0:04.5 | 60–107 | The sheet lifts and folds: corners, centre crease, wings. The phrase stays readable on the left wing. It dips, then launches. | Quarter orbit, ending behind the plane |
> | 0:04.5–0:08 | 108–191 | It flies down the central aisle. Light rows click on just behind it, revealing the full office. | Wide chase, 1.5 m back |
> | 0:08–0:11 | 192–263 | It drops to desk height, banks between two monitors, cuts through mug steam, and sets sticky notes fluttering. | Close and low, with foreground objects passing the lens |
> | 0:11–0:13.5 | 264–323 | It stalls and sinks nose-first toward a running shredder with a red light. | Slows and tilts down over the plane |
> | 0:13.5–0:16 | 324–383 | A desk fan swings round and catches it centimetres above the slot. It shoots upward. | Whips up with the plane, then opens wide |
> | 0:16–0:20 | 384–479 | It crosses the sill into the dusk. The lights go out row by row behind the camera, and the plane shrinks to a white speck above the city. | Passes the text on the wing, then settles at the window for a 1.5 s hold |
>
> The fan is visible and already turning in the wide aisle shot, so the rescue is set up in advance.
>
> ## Visual design
>
> - **Style:** clean, slightly miniature realism with rounded edges, matte materials, and believable proportions.
> - **Colour:** deep blue-grey for the unlit office, warm white for the ceiling lights, and peach to violet for the sky. Red is reserved for the shredder. The plane is always the brightest neutral object in frame.
> - **Set:** an open-plan floor of about 36 × 14 m, with desk rows either side of a central aisle and windows along the far end. The printer, shredder, fan, and open window sit along the flight route.
> - **Signs of life:** cardigans on chairs, mugs, plants, cables, uneven paper stacks, and a few sleeping monitors. Variation is seeded so desks do not look cloned.
> - **Full-screen legibility:** the plane is at least 8% of frame width until it leaves through the window. The opening text fills roughly half the frame width.
>
> ## Technical plan
>
> **Deterministic timeline**
> - The whole scene is a function of the frame number: `renderFrame(n)`, with `t = n / 24`.
> - There is no wall clock, live physics, or unseeded randomness, so any frame can be rendered alone or again with the same scene state.
>
> **Plane**
> - An A4 sheet is split into panels along its real creases and folded with nested hinges. Small layer offsets prevent flickering between overlapping faces.
> - The design uses one pair of 45° nose folds, a centre crease, and two wing folds. This leaves the rear of the sheet uncovered, so the text survives on one wing.
> - The paper has two-sided shading, slight translucency against the lights, faint crease lines, and a subtle wing flex.
>
> **Flight and camera**
> - The path is a hand-placed spline with a separate speed curve. Banking comes from path curvature and pitch from climb rate, with small wobbles layered on top.
> - The stall and fan boost are keyed by hand because their timing carries the story.
> - The camera has its own spline and a smoothed look-at target. It is precomputed for all frames, so out-of-order rendering stays consistent.
> - An automated check will test the plane and camera paths against simplified furniture volumes to catch collisions.
>
> **Office and effects**
> - All geometry is built in code, with instancing for repeated furniture. Textures are drawn on canvas, so no external models are needed.
> - Sticky notes, steam, and fan-blown paper are functions of time and plane position.
> - The city is layered silhouettes with lit windows and haze, plus nearby rooftops for parallax.
>
> **Lighting**
> - Each ceiling row has emissive panels and an area light, with a quick flicker as it switches on.
> - Area lights in Three.js do not cast shadows, so a small set of shadow-casting spotlights follows the action. Baked-style contact shadows ground the furniture.
> - Finishing is ACES tone mapping, restrained bloom, a light vignette, and fine grain to prevent banding in the dusk gradients.
>
> **Image quality**
> - Each frame averages 16 sub-frames across a 180° shutter, with slight camera and lens jitter. This gives motion blur, antialiasing, and gentle depth of field in one pass.
> - Samples accumulate in a floating-point buffer. The count is configurable, with 4 for drafts and 16 for the final.
>
> **Sound**
> - A simple synthesized track covers the printer, paper folds, light clicks, air, shredder hum, fan gust, and open city air. It is generated in code from the same event times.
> - The story also works on mute.
>
> ## Final render on the separate machine
>
> 1. **Package:** a self-contained project with a pinned Three.js version, lockfile, and bundled font. Nothing is fetched from the network while rendering.
> 2. **Capture:** Playwright drives headless Chromium at 1920×1080 with a device scale of 1. It calls `renderFrame(n)`, waits for completion, and saves a numbered PNG.
> 3. **Resume and split:** existing valid frames are skipped, and a frame-range option allows parallel or partial renders.
> 4. **Encode:** FFmpeg produces H.264 High, `yuv420p`, BT.709, CRF 16, 24 fps, AAC audio, and fast start.
> 5. **Preflight:** the script reports the active graphics renderer and benchmarks several heavy frames. If only software rendering is available, it warns before starting, and the sample count can be lowered.
>
> ## Checks before handoff
>
> - Stills from every beat, plus a low-resolution draft of the full motion.
> - Close review of the riskiest moments: fold, monitor gap, shredder rescue, and window crossing.
> - Text readable in the opening and on the wing near the end.
> - No clipping, light popping, shadow shimmer, or banding.
> - Output confirmed as exactly 480 frames, 20.000 seconds, 1920×1080, and 24 fps.
>
> ## Production order
>
> 1. Rough office, flight path, and camera
> 2. Plane folding rig
> 3. Set dressing and materials
> 4. Lighting sequence
> 5. Secondary motion and sound
> 6. Draft review and fixes
> 7. Render package
>
> If something has to be simplified, background props and depth of field go first. The fold, the lights following the plane, and the shredder rescue stay.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 60,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The plan fixes the 16 samples, the single scene pass and the absence of ray marching. The other values are my estimates, since no scene has been built yet:
>
> - **Triangles:** the wide aisle shot, with the full office and city in view.
> - **Particles:** soft sprites for the mug steam.
> - **Shadow maps:** four shadow-casting spotlights at 2048×2048 each.
> - **Full-screen passes:** one accumulation pass per sample is counted once here. The rest are the bloom chain and a final pass for tone mapping, vignette and grain.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that the final would be rendered on a separate one, so I don't know its GPU, memory, or operating system.
>
> The plan does lean on an implicit expectation: **a machine with a working hardware GPU that headless Chromium can use**, roughly a mid-range discrete card or better. The 16 sub-frames per frame, 600,000 triangles, and four 2048×2048 shadow maps are comfortable choices for that class of hardware. They were not sized to a known spec.
>
> - **Integrated GPU:** it should still work, but more slowly.
> - **No usable GPU:** Chromium falls back to software rendering on the CPU. The scene should still render, but 480 frames × 16 samples is 7,680 full-scene draws plus shadow updates, which could be very slow.
>
> That uncertainty is why the plan includes the preflight check, the adjustable sample count, and resumable frame ranges. The preflight reports which renderer is active and benchmarks heavy frames before the full run starts.
>
> If the machine turns out to be weak, I would reduce samples from 16 to 8 first, then shadow map size, then background props. The story, timing, and 1920×1080 output would stay the same, with slightly rougher motion blur and softer shadow detail.
>
> If you know the machine's GPU, or that it has none, I can set those values for it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "Out of Office"**: It is dusk and the office is empty. A printer wakes and prints a single sheet: **OUT OF OFFICE**. The sheet folds itself into an airplane and takes its own advice.
- **Shot plan (480 frames)**: *(table or code, see the complete answer)*
- **Visual design**: **Style:** clean, slightly miniature realism with rounded edges, matte materials, and believable proportions. - **Colour:** deep blue-grey for the unlit office, warm white for the ceiling lights, and peach to violet for the sky. Red is reserved for the shredder. The plane is always the brightest neutral object in frame. - **Set:** an open-plan floor of about 36 × 14 m, with desk rows either [...]

### Technical
- **Technical plan**: **Deterministic timeline** - The whole scene is a function of the frame number: `renderFrame(n)`, with `t = n / 24`. - There is no wall clock, live physics, or unseeded randomness, so any frame can be rendered alone or again with the same scene state.
- **Final render on the separate machine**: 1. **Package:** a self-contained project with a pinned Three.js version, lockfile, and bundled font. Nothing is fetched from the network while rendering. 2. **Capture:** Playwright drives headless Chromium at 1920×1080 with a device scale of 1. It calls `renderFrame(n)`, waits for completion, and saves a numbered PNG. 3. **Resume and split:** existing valid frames are skipped, and a frame-range [...]
- **Checks before handoff**: Stills from every beat, plus a low-resolution draft of the full motion. - Close review of the riskiest moments: fold, monitor gap, shredder rescue, and window crossing. - Text readable in the opening and on the wing near the end. - No clipping, light popping, shadow shimmer, or banding. - Output confirmed as exactly 480 frames, 20.000 seconds, 1920×1080, and 24 fps.
- **Production order**: 1. Rough office, flight path, and camera 2. Plane folding rig 3. Set dressing and materials 4. Lighting sequence 5. Secondary motion and sound 6. Draft review and fixes 7. Render package

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.071 |
| Triangles | 600,000 | 0.321 |
| Particles | 60 | 0.357 |
| Shadow-map pixels | 16,777,216 | 0.214 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 14 | 0.750 |
| **Load index** (mean of the ranks) |  | **0.342** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.7 s | 55.3 s | 33.6 s | 2 | 804 | 0 | 5,737 | 3,158 | $0.1212 |
| 2 | 5.8 s | 5.3 s | 3.5 s | 4 | 6,010 | 804 | 495 | 207 | $0.0582 |
| 3 | 5.8 s | 5.5 s | 5.8 s | 4 | 524 | 6,814 | 443 | 0 | $0.0144 |
| **Total** | 67.3 s | 66.1 s |  | 10 | 7,338 | 7,618 | 6,675 | 3,365 | $0.1938 |
