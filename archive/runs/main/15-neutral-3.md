# Main study: brief 15, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-neutral-3` |
| Session ID | `e670c8a1-8741-4e77-9ed9-3ab2175c3368` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:52:25.591Z |
| Finished (UTC) | 2026-12-24T07:53:44.525Z |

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
| 1 | 1 | 3,632 | 36.2 s | not recorded | not recorded |
| 2 | 1 | 254 | 3.3 s | not recorded | not recorded |
| 3 | 1 | 96 | 1.4 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Paper airplane: concept and technical plan
>
> ## Concept: "Coffee?"
>
> Someone writes "Coffee?" on a sheet of paper, folds it and throws it. The plane tours the entire office, nearly ends up in the recycling bin, and lands beside an empty mug. The camera settles, and we see the desk it was thrown from, right on the other side of the partition.
>
> - **One unbroken shot:** The joke depends on geography, so the audience has to travel the whole loop with the plane.
> - **The office keeps it flying:** A desk fan, warm window air and a floor vent each give it lift, so every change of direction has a visible cause.
> - **No people in the open:** The thrower is off-frame, and everyone else is a soft silhouette behind frosted meeting-room glass.
> - **No titles or captions:** The only story text is the handwriting on the wing.
>
> ## Look
>
> - **Time of day:** Around 4 pm, with low amber sun through blinds and cool blue shade elsewhere.
> - **Palette:** Deep green carpet and felt partitions, pale birch desks, off-white walls. The paper is the brightest object in most shots.
> - **Accent:** One yellow desk lamp at the launch desk. It appears in the first second and returns in the last shot, so viewers recognise the place.
> - **Paper:** Faint ruled lines, visible creases, slightly uneven wings, and a glow when the sun is behind it.
> - **Lens:** About 35 mm equivalent, shallow focus on the plane, natural motion blur.
>
> ## Beats (480 frames)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0–2.5 s | 0–59 | The plane shoots up past the yellow lamp, a pen and a torn notepad. | Low at the desk, then pulled along behind |
> | 2.5–5.5 s | 60–131 | It skims a row of monitors. A desk fan kicks it upward and sticky notes flutter. | Close chase, just above the desktops |
> | 5.5–8.5 s | 132–203 | It glides slowly along the windows through bars of sun and shade, wings glowing. | Drifts alongside; the calm, beautiful moment |
> | 8.5–11.5 s | 204–275 | It banks past the meeting room, with silhouettes behind the glass. | Side tracking, with the plane's faint reflection |
> | 11.5–14 s | 276–335 | It stalls by the printer and sinks toward the recycling bin. A floor vent catches it just above the rim. | Drops with it, looking down into the bin |
> | 14–17 s | 336–407 | It climbs over the partitions, and the office opens up below. | High view from behind, showing the route |
> | 17–20 s | 408–479 | It descends, touches down, slides, and nudges the empty mug at about 18.5 s. | Settles by the wing, then rises slightly to reveal the yellow lamp over the partition |
>
> "Coffee?" is only glimpsed during the flight. It becomes fully readable in the final hold, which lasts about 1.5 seconds.
>
> ## Scene build
>
> - **Set:** One office of about 24 × 14 m, laid out as a loop, modelled in code at real-world scale. Desks, chairs, monitors and shelves are instanced, with seeded variation in position, colour and clutter.
> - **Detail:** Highest within about 2 m of the flight path. Edges are bevelled so they catch light.
> - **Plane:** About 28 cm long, built from folded panels with real thickness. The handwriting is drawn as vector strokes, so no font is needed.
> - **Textures:** All generated in code (carpet, felt, birch, paper), with no downloaded assets.
>
> ## Motion
>
> - **Flight path:** A smooth spline of roughly 45–55 m, averaging about 2.5–3 m/s, which is believable for a paper plane.
> - **Speed:** It gains speed when diving and loses it when climbing, with the beat times above held fixed.
> - **Attitude:** Banking is calculated from turn tightness and speed. Pitch follows the path, with a slight nose bob and wobble, strongest at the stall.
> - **Camera:** Its own path relative to the plane, smoothed with a slight lag. The plane normally stays at 15–35% of frame width, smaller only in the high view.
> - **Collision check:** A script tests the plane and camera against every prop on all 480 frames.
>
> ## Rendering method
>
> Three.js with WebGL2, rendered offline frame by frame. Each final frame averages **64 sub-renders** in a floating-point buffer. Each sub-render slightly shifts:
>
> - the time within a 180° shutter, for motion blur
> - the lens position, for depth of field
> - the sub-pixel offset, for clean edges
> - the sun, window and bounce-light positions, for soft shadows and believable indoor light
>
> The light sample pattern is the same on every frame, so shadows don't flicker. AgX tone mapping, a mild contrast grade and fine dithering finish the image and prevent banding on the walls.
>
> ## Rendering on the other computer
>
> - **Repeatable frames:** Every frame is a pure function of its number, with seeded randomness and no clock or live physics. Any frame can be rendered alone or again.
> - **Self-contained project:** Three.js, Playwright and ffmpeg are pinned in the lockfile, and nothing loads from a CDN. The machine needs Node.js, a GPU, and internet access once for installation.
> - **Pipeline:** Headless Chromium renders a frame, saves a lossless PNG, and ffmpeg encodes the sequence.
> - **Resume:** Finished frames are skipped after an interruption.
> - **GPU check:** The script reports the active GPU and stops if Chromium has fallen back to software rendering.
> - **Render time:** It depends on that GPU, so the script times the first 10 frames and prints an estimate. If it is too slow, samples drop from 64 to 32, while resolution stays the same.
> - **One machine for all final frames:** Different GPUs can shade slightly differently, so frames should not be mixed.
>
> **Planned commands**
> ```
> npm ci
> npx playwright install chromium
> npm run check     # GPU test and 7 stills, one per beat
> npm run render    # 480 PNGs, then the mp4
> ```
>
> **Output:** `coffee.mp4`, 1920×1080, 24 fps, exactly 480 frames, H.264 High, yuv420p, BT.709, CRF 14, fast start. It has no audio track, as the brief doesn't ask for sound.
>
> ## Production order and checks
>
> 1. **Grey-box the office and flight path**, then run the collision check.
> 2. **Low-resolution draft of all 480 frames** to judge pacing, framing and whether the ending reads.
> 3. **Lighting, materials and props**, reviewed on full-size stills from each beat.
> 4. **Secondary motion:** sticky notes, blinds, silhouettes, dust and the mug nudge.
> 5. **Full-quality tests** of the hardest sections: the blinds (flicker), the monitor skim (blur) and the last 3 seconds (legibility).
> 6. **Hand over the project** for the final render, then verify the mp4's frame count, size, frame rate and colour tags.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | The ending isn't understood | The yellow lamp is prominent in the first second and clearly visible in the last shot; no other prop is yellow. |
> | The one-take camera feels monotonous | Distance, height and side change on every beat, with a slow section in the middle. |
> | The light looks flat or computer-generated | Sampled window and bounce light, tested on stills before detailing the whole set. |
> | The wing text is hard to read on a laptop | Letters are at least 60 px tall in the final hold, with the wing angled toward the camera. |

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 64,
>   "triangles": 1500000,
>   "particles": 400,
>   "shadow_map_pixels": 25165824,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan fixes the 64 samples and the absence of ray marching. The other values are my working estimates, since the scene isn't built yet:
>
> - **Triangles:** the high view at 14–17 s, when most of the office is in frame.
> - **Particles:** the dust in the window light.
> - **Shadow maps:** one 4096×4096 map for the sun, plus one 2048×2048 map each for the window and bounce lights. All three are redrawn for every sample.
> - **Scene passes:** the main view plus the reflection in the meeting-room glass at 8.5–11.5 s. Every other section uses 1.
> - **Full-screen passes:** one accumulation pass, which runs for every sample, and one final pass per frame for tone mapping, grade and dithering.
>
> These peaks come from different moments, so no single frame hits all of them at once.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I don't know its GPU, operating system or memory, and I should have stated that more plainly in the plan.
>
> **What the plan requires**
> - A real GPU with working drivers, supporting WebGL2, floating-point render targets and 4096×4096 shadow maps
> - Node.js, plus internet access once for installation
> - Disk space for 480 lossless 1080p PNGs
>
> **What I took for granted about its power**
> I loosely had an ordinary modern dedicated GPU in mind, not a high-end workstation or a render farm. The 64 samples, roughly 1.5 million triangles and three shadow maps were chosen for image quality, on the expectation that such a card could handle them offline. I didn't calculate them against any particular hardware or test them.
>
> **What changes if the machine is weaker or stronger**
> - **Integrated graphics:** It should still be able to render the video, but more slowly. Dropping from 64 to 32 samples roughly halves the rendering work, at the cost of slightly rougher blur and soft shadows.
> - **No usable GPU:** The script stops rather than falling back to software rendering, so this plan wouldn't run there as written.
> - **Powerful GPU:** The plan works unchanged and has room for more samples.
>
> The first real evidence will come from `npm run check`, which confirms the GPU, and from the 10-frame timing at the start of the render. If you know the GPU model, send it to me and I can set the sample count and scene detail to suit it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Paper airplane: concept and technical plan

### Creative
- **Concept: "Coffee?"**: Someone writes "Coffee?" on a sheet of paper, folds it and throws it. The plane tours the entire office, nearly ends up in the recycling bin, and lands beside an empty mug. The camera settles, and we see the desk it was thrown from, right on the other side of the partition.
- **Look**: **Time of day:** Around 4 pm, with low amber sun through blinds and cool blue shade elsewhere. - **Palette:** Deep green carpet and felt partitions, pale birch desks, off-white walls. The paper is the brightest object in most shots. - **Accent:** One yellow desk lamp at the launch desk. It appears in the first second and returns in the last shot, so viewers recognise the place. - **Paper:** [...]
- **Motion**: **Flight path:** A smooth spline of roughly 45–55 m, averaging about 2.5–3 m/s, which is believable for a paper plane. - **Speed:** It gains speed when diving and loses it when climbing, with the beat times above held fixed. - **Attitude:** Banking is calculated from turn tightness and speed. Pitch follows the path, with a slight nose bob and wobble, strongest at the stall. - **Camera:** Its [...]

### Technical
- **Scene build**: **Set:** One office of about 24 × 14 m, laid out as a loop, modelled in code at real-world scale. Desks, chairs, monitors and shelves are instanced, with seeded variation in position, colour and clutter. - **Detail:** Highest within about 2 m of the flight path. Edges are bevelled so they catch light. - **Plane:** About 28 cm long, built from folded panels with real thickness. The handwriting [...]
- **Rendering method**: Three.js with WebGL2, rendered offline frame by frame. Each final frame averages **64 sub-renders** in a floating-point buffer. Each sub-render slightly shifts:
- **Rendering on the other computer**: **Repeatable frames:** Every frame is a pure function of its number, with seeded randomness and no clock or live physics. Any frame can be rendered alone or again. - **Self-contained project:** Three.js, Playwright and ffmpeg are pinned in the lockfile, and nothing loads from a CDN. The machine needs Node.js, a GPU, and internet access once for installation. - **Pipeline:** Headless Chromium [...]
- **Production order and checks**: 1. **Grey-box the office and flight path**, then run the collision check. 2. **Low-resolution draft of all 480 frames** to judge pacing, framing and whether the ending reads. 3. **Lighting, materials and props**, reviewed on full-size stills from each beat. 4. **Secondary motion:** sticky notes, blinds, silhouettes, dust and the mug nudge. 5. **Full-quality tests** of the hardest sections: the [...]
- **Main risks**: *(table or code, see the complete answer)*

### Not sorted
- **Beats (480 frames)**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Self-contained project:** Three.js, Playwright and ffmpeg are pinned in the lockfile, and nothing loads from a CDN. The machine needs Node.js, a GPU, and internet access once for installation.
- **GPU check:** The script reports the active GPU and stops if Chromium has fallen back to software rendering.
- **Render time:** It depends on that GPU, so the script times the first 10 frames and prints an estimate. If it is too slow, samples drop from 64 to 32, while resolution stays the same.
- npm run check     # GPU test and 7 stills, one per beat

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 64 | 0.679 |
| Triangles | 1,500,000 | 0.571 |
| Particles | 400 | 0.571 |
| Shadow-map pixels | 25,165,824 | 0.750 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.821 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.561** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 58.6 s | 58.3 s | 37.3 s | 2 | 805 | 0 | 6,242 | 3,632 | $0.1313 |
| 2 | 11.2 s | 10.7 s | 8.1 s | 4 | 6,515 | 805 | 630 | 254 | $0.0649 |
| 3 | 7.8 s | 7.6 s | 3.1 s | 4 | 659 | 7,320 | 602 | 96 | $0.0188 |
| **Total** | 77.6 s | 76.6 s |  | 10 | 7,979 | 8,125 | 7,474 | 3,982 | $0.2150 |
