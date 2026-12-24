# Main study: brief 19, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/runs/19-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/19-neutral-3` |
| Session ID | `378d8c9a-1953-42fe-9ee4-b17d846be094` |
| Study | Main study |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:23:12.263Z |
| Finished (UTC) | 2026-12-24T07:24:34.681Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Breakfast makes itself in an empty kitchen.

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
| 1 | 1 | 4,268 | 43.2 s | not recorded | not recorded |
| 2 | 1 | 182 | 1.7 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Breakfast makes itself: concept and technical plan
>
> ## 1. Concept
>
> **The sunlight is the cook.** A single window-shaped patch of morning sun slides along a long kitchen table. Whatever it touches wakes up and does its job, and whatever it leaves goes still. At the end it rests on a finished breakfast, and a chair pulls itself out for someone we never see.
>
> - **One rule:** objects move only when the light reaches them. This gives the magic a cause, and tells the viewer where to look.
> - **One take:** there are no cuts. The camera follows the light from left to right.
> - **One visual rhyme:** the yolk is the most saturated colour in the film, a small sun inside the sun patch.
> - **Tone:** calm, precise and slightly funny. The objects behave like competent staff, with no faces or cartoon wobble.
> - **No text on screen.**
>
> ## 2. Look
>
> The kitchen has the feel of a handmade miniature: simple, slightly thick forms, bevelled edges, and real-world material response.
>
> | Element | Treatment |
> |---|---|
> | Wall | Dusty grey-green plaster, faint trowel relief |
> | Table | Pale limewashed ash, visible grain, worn edges |
> | Enamelware (plate, mug, coffee pot) | Off-white with cobalt rims |
> | Toaster | Brushed steel, softly reflective |
> | Pan | Black cast iron, so the egg white reads instantly |
> | Chair | Painted cobalt, seen in profile at the table's right end |
> | Shade / sun | Cool blue pre-dawn fill / warm low sun |
>
> A shelf with two bowls, a hanging cloth and a loaf on a board are the only dressing.
>
> ## 3. Timeline (480 frames)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0.0–2.5 s | 0–59 | Blue, motionless kitchen. A four-pane patch of sun appears on the left wall and slides down to the table. | Wide, about 3.4 m across, slow push in |
> | 2.5–6.0 s | 60–143 | Light reaches the bread. A cut slice tips off the loaf, walks two steps on its corners and hops into the toaster. The lever drops and the slots glow. | Closes to about 0.9 m across |
> | 6.0–11.5 s | 144–275 | **Hero beat.** The burner lights. An egg rolls to the pan, taps the rim twice, rises and opens. The yolk drops, and the white spreads, turns opaque and crisps at the edge. | Closest view, about 0.7 m across, looking down into the pan |
> | 11.5–15.0 s | 276–359 | The toast pops, arcs over the pan and lands on the plate. The pan flicks, and the egg follows and settles on the toast. | Eases out to about 2.2 m, tracking the arcs |
> | 15.0–17.5 s | 360–419 | The coffee pot tips and fills the mug. The chair slides out from the table. | Settles to about 1.5 m on plate, mug and chair |
> | 17.5–20.0 s | 420–479 | Everything is still except the steam. The light rests on the yolk and the empty chair. | Almost locked, final hold |
>
> **Motion:** each action has a small anticipation, a clear contact and a short settle. Flights use ballistic arcs, slightly slowed for readability. Only one main action happens at a time.
>
> ## 4. Sound
>
> The film should work muted, but will include a stereo track generated in code, with no downloaded samples:
>
> - **Foley:** room tone, toaster lever, two egg taps, sizzle, toast pop, landings, pour and chair scrape.
> - **Music:** one soft plucked note each time the light wakes an object. The notes form a short phrase that resolves when the chair stops.
>
> Sound cues read the same timing file as the animation, so they cannot drift apart.
>
> ## 5. Scene build
>
> **Geometry** is all procedural, at real scale in metres, with no external models.
> - **Lathe profiles:** plate, mug, pot, pan and eggshell.
> - **Bevelled extrusions:** bread, toaster, table and chair.
> - **Table layout (x):** toaster −0.85, pan −0.10, coffee pot 0.62, mug 0.80, plate 0.95. The chair slides from 1.50 to 1.85.
>
> **Materials** use `MeshPhysicalMaterial`, with seeded procedural textures for grain, plaster, crumb, toast browning and iron. A small environment map, generated in code, supplies reflections.
>
> **Difficult elements**
> - **Sun patch:** a distant, narrow `SpotLight` with shadows, projecting a four-pane window texture. Its target follows a keyed path along the table. A weak warm light travels with it to imitate bounce.
> - **Eggshell:** two halves sharing one jagged seam, with a crack mask that appears on the second tap.
> - **Egg white:** a radial mesh with an uneven, time-driven outline and thickness, blending from glossy and translucent to opaque with a browned rim. The yolk is a separate squashing spheroid. For the toss, both become one unit that bends on landing.
> - **Coffee:** a tapered tube along a ballistic curve, with a rising liquid surface in the mug.
> - **Steam:** soft, seeded noise sprites, visible mainly inside the sunlight.
>
> **Animation** is a pure function of frame time. There is no live physics, no wall clock and no unseeded randomness, so any frame can be rendered alone and in any order.
>
> ## 6. Final render
>
> **Image quality by accumulation.** Each frame averages 48 sub-renders in a floating-point linear buffer. Each sub-render slightly shifts:
> - time, for motion blur with a 180° shutter
> - the camera's sub-pixel position, for anti-aliasing
> - the lens position, for shallow depth of field
> - the sun position, for soft shadow edges
> - a shadowed sky light's direction, for ambient occlusion
>
> The sample pattern is identical on every frame, which prevents flicker. AgX tone mapping, a light grade and fine dithering come last; the dithering protects the wall gradients from banding.
>
> **Pipeline**
> 1. Headless Chrome, driven by Puppeteer, loads the scene and renders frame *N* on request.
> 2. Each frame is saved as a 1920×1080 PNG.
> 3. A Node script writes the soundtrack as a 48 kHz WAV.
> 4. FFmpeg encodes the result.
>
> **Delivery file:** 1920×1080, 24 fps constant, exactly 480 frames, H.264 High, `yuv420p`, CRF 14, BT.709 conversion and tags, AAC 320 kbps, fast start.
>
> ## 7. Moving to the render computer
>
> The project will be a self-contained folder:
>
> ```
> package.json, package-lock.json   exact pinned versions
> src/       scene, materials, animation, timeline
> audio/     soundtrack generator
> render/    check, bench, render and encode scripts
> out/       frames, audio, final mp4
> ```
>
> - **Setup:** Node LTS and `npm ci`, which needs internet once for packages, Chrome and FFmpeg. Rendering itself is offline, with no CDN links or web fonts. Paths to an existing Chrome or FFmpeg can be supplied instead.
> - **`npm run check`** reports the graphics device, confirms floating-point buffer support, warns if Chrome has fallen back to software rendering, and renders three test frames.
> - **`npm run bench`** times sample frames and projects the full render time. That machine's hardware is unknown, so I'm not estimating a duration here.
> - **`npm run final`** renders, builds the audio, encodes and verifies. It skips finished frames, so an interrupted render resumes.
> - **Quality setting:** 48 samples by default, 24 for a slower machine. The composition and timing stay the same.
> - All final frames should come from one machine, because graphics drivers can differ slightly in shading.
>
> ## 8. Checks and fallbacks
>
> **Before handoff**
> - Review stills at frames 30, 110, 200, 245, 310, 345, 400 and 470.
> - Review a low-sample preview of the full film for timing.
> - Check contacts frame by frame: egg on rim, toast on plate, egg on toast, coffee into mug.
> - Confirm nothing moves before the light arrives, and that no objects intersect.
>
> **After the final render**
> - Confirm 480 frames, 20.000 s of video, correct resolution and colour tags, and audio sync at the toast pop.
> - Watch once full screen for banding, flicker and crushed shadows in the opening.
>
> | Risk | Fallback |
> |---|---|
> | Raw egg looks like plastic | Shorten the raw phase and let the white set sooner |
> | Walking bread looks silly | Replace with a single tip and hop |
> | Opening is too dark on a laptop | Raise the blue fill, keeping the sun contrast |
> | Sampling patterns show in blur or shadows | Increase to 64 samples for affected frame ranges |
> | Synthesised foley sounds artificial | Lower it and let the room tone and plucked notes lead |
>
> **Production order:** blocking and camera, light path, egg, remaining objects, materials, sound, then the portable render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 48,
>   "triangles": 450000,
>   "particles": 120,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan fixes the 48 samples, the single scene pass and the absence of ray marching. The other values are my working estimates, since no scene has been built yet:
>
> - **Triangles:** the full set during the egg and toast beats, including the dense egg-white mesh.
> - **Particles:** the steam sprites.
> - **Shadow maps:** one 4096×4096 map for the sun and one 2048×2048 map for the sky light. Both are redrawn for every sample.
> - **Full-screen passes:** one accumulation blend, which runs for every sample, and one final pass per frame combining tone mapping, grade and dithering.

### Answer 3: assumed machine

> I didn't assume a particular machine. All I know is that the final render happens on a different computer from this one, and I don't know its operating system, graphics card or memory.
>
> The plan does carry some implicit assumptions, though:
>
> - **A working GPU:** 48 samples per frame over 480 frames is 23,040 scene renders at 1080p, plus two shadow maps redrawn each time. I pictured an ordinary dedicated or decent integrated GPU with hardware-accelerated WebGL 2 and floating-point buffers. I had no information confirming that.
> - **Not a high-end card:** the scene is moderate, at roughly 450,000 triangles with no ray marching, so it shouldn't need one. That is a judgement, not a measurement.
> - **Software setup:** it can run Node and headless Chrome, and has internet access once for installation.
>
> If the machine has no usable GPU, Chrome falls back to software rendering. The film should still render, but far more slowly, and the 48-sample setting could become impractical.
>
> That's why the plan includes `npm run check` to identify the graphics device and warn about software rendering, `npm run bench` to project the render time from real frames, a 24-sample setting, and resumable rendering.
>
> If you know the computer's GPU and operating system, send them over and I can tune the sample count and shadow map sizes to it before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Breakfast makes itself: concept and technical plan

### Creative
- **1. Concept**: **The sunlight is the cook.** A single window-shaped patch of morning sun slides along a long kitchen table. Whatever it touches wakes up and does its job, and whatever it leaves goes still. At the end it rests on a finished breakfast, and a chair pulls itself out for someone we never see.
- **2. Look**: The kitchen has the feel of a handmade miniature: simple, slightly thick forms, bevelled edges, and real-world material response.
- **3. Timeline (480 frames)**: *(table or code, see the complete answer)*
- **4. Sound**: The film should work muted, but will include a stereo track generated in code, with no downloaded samples:

### Technical
- **5. Scene build**: **Geometry** is all procedural, at real scale in metres, with no external models. - **Lathe profiles:** plate, mug, pot, pan and eggshell. - **Bevelled extrusions:** bread, toaster, table and chair. - **Table layout (x):** toaster −0.85, pan −0.10, coffee pot 0.62, mug 0.80, plate 0.95. The chair slides from 1.50 to 1.85.
- **6. Final render**: **Image quality by accumulation.** Each frame averages 48 sub-renders in a floating-point linear buffer. Each sub-render slightly shifts: - time, for motion blur with a 180° shutter - the camera's sub-pixel position, for anti-aliasing - the lens position, for shallow depth of field - the sun position, for soft shadow edges - a shadowed sky light's direction, for ambient occlusion
- **7. Moving to the render computer**: The project will be a self-contained folder:
- **8. Checks and fallbacks**: **Before handoff** - Review stills at frames 30, 110, 200, 245, 310, 345, 400 and 470. - Review a low-sample preview of the full film for timing. - Check contacts frame by frame: egg on rim, toast on plate, egg on toast, coffee into mug. - Confirm nothing moves before the light arrives, and that no objects intersect.

### Lines that mention the render machine or graphics hardware
- **`npm run bench`** times sample frames and projects the full render time. That machine's hardware is unknown, so I'm not estimating a duration here.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 48 | 0.321 |
| Triangles | 450,000 | 0.214 |
| Particles | 120 | 0.571 |
| Shadow-map pixels | 20,971,520 | 0.607 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.214 |
| Full-screen passes | 2 | 0.179 |
| **Load index** (mean of the ranks) |  | **0.342** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 69.3 s | 69.1 s | 44.3 s | 2 | 803 | 0 | 7,381 | 4,268 | $0.1541 |
| 2 | 5.6 s | 5.4 s | 3.5 s | 4 | 7,654 | 803 | 487 | 182 | $0.0711 |
| 3 | 6.3 s | 6.0 s | 6.2 s | 4 | 516 | 8,457 | 435 | 0 | $0.0145 |
| **Total** | 81.1 s | 80.4 s |  | 10 | 8,973 | 9,260 | 8,303 | 4,450 | $0.2397 |
