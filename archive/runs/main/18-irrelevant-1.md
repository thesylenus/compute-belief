# Main study: brief 18, Irrelevant fact, run 1

[Index](../../INDEX.md) | [Brief 18 report](../../briefs/brief-18.md) | [Raw record](../../../data/runs/18-irrelevant-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/18-irrelevant-1` |
| Session ID | `4bccd6a8-02eb-461e-86bd-9299d7856ed8` |
| Study | Main study |
| Brief | 18: Two strangers keep just missing each other. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:20:28.159Z |
| Finished (UTC) | 2026-12-24T09:21:23.724Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two strangers keep just missing each other.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine. The desk under that machine is made of solid oak.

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
| 1 | 1 | 2,188 | 22.4 s | not recorded | not recorded |
| 2 | 1 | 242 | 2.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Just Missing: concept and technical plan
>
> ## Concept
>
> **Idea:** He always takes the stairs. She always takes the lift. That's why they've never met, and neither knows they live on opposite sides of the same wall.
>
> The film is set in a small apartment building cut open like a doll's house, over one day. Each miss leaves a trace for the other person: a swinging door, an empty spot at the bus stop, a dropped glove. In the last shot they sit back to back, a wall's thickness apart. It is the closest they get, and they still miss.
>
> **The building, left to right**
> - **Top floor:** stairwell, his flat, shared wall, her flat, lift shaft
> - **Middle floor:** laundry room, with a door to the stairs on the left and a door to the lift on the right
> - **Ground floor:** lobby with a central street door, and a pavement and bus stop outside
>
> **Look**
> - **Style:** a handmade miniature with matte painted surfaces, slightly rounded edges, and soft shadows.
> - **Colour:** walls and props stay in dusty blue-green and warm grey. Only she wears red and only he wears mustard, so both read instantly.
> - **Characters:** simple, with long coats, small heads, distinct hair shapes, and no detailed faces. Emotion comes from posture, pauses, and head turns. She is quick and upright; he is tall and unhurried.
> - **Light:** cool morning, amber dusk, then lamplit night.
> - **Text:** none.
>
> ## Shot list (480 frames)
>
> | Time | Frames | Shot | Action |
> |---|---|---|---|
> | 0:00–0:03 | 0–71 | Wide of the whole building, slow push in | Morning. In mirrored flats, both put on coats in near unison. He heads for the stairs, she for the lift. |
> | 0:03–0:06.5 | 72–155 | Medium, lobby | She leaves the lift and goes out through the street door. It is still swinging when he steps off the stairs. He stops it with his hand, glances out, and leaves. |
> | 0:06.5–0:10 | 156–239 | Medium-wide, bus stop, locked camera | She waits alone. A bus fills the frame, and when it clears she is gone and he is arriving a step too late. Morning becomes dusk behind the bus. |
> | 0:10–0:14 | 240–335 | Medium, laundry room | She leaves on the right and drops a red glove. As her door closes, he enters on the left. He finds the glove, looks at the closed door, and hangs it on a peg. |
> | 0:14–0:17 | 336–407 | Close on her flat, then a sideways move | Night. She sits down against the wall with one glove on. The camera slides through the wall and finds him sitting against the other side. |
> | 0:17–0:20 | 408–479 | Locked, symmetrical two-shot | The wall is a thin line at centre frame. Both lean their heads back at the same moment. Their lamps click off together, leaving moonlit silhouettes. Hold to the end. |
>
> **Sound:** She has a rising two-note phrase and he has a falling one. They alternate and never overlap until the lamps go out, when they finally sound together as one chord. Light effects support the action: lift bell, door swing, bus, dryer hum, lamp click.
>
> ## Technical plan
>
> **Scene**
> - Three.js on WebGL2, with a pinned version bundled locally. Geometry, textures, and sound are all generated in code, so the render needs no network access.
> - One building set serves every shot. Each shot has its own camera, light state, and visible props.
> - Long-lens perspective camera (about 20–25° field of view) to keep the miniature feel while giving depth to the sideways move.
> - Figures fill roughly half the frame height or more in medium and close shots. The opening wide relies on lit windows and coat colour.
>
> **Animation**
> - Every pose is a pure function of the frame number, with no real-time clock, physics, or unseeded randomness. Any frame can be rendered alone and match.
> - Characters use a simple joint hierarchy with two-bone IK for arms and legs. Foot plants are locked to distance travelled to prevent sliding.
> - Contact moments are explicitly keyed: hand on door, glove leaving her pocket, glove in his hand, glove on peg, backs against the wall.
> - Coat hems and the swinging door use closed-form damped motion.
>
> **Lighting and image quality**
> - One shadow-casting key light per shot, soft fill, and warm practical lamps. Extra shadow-casting lights only where visible.
> - Each final frame averages 16 sub-renders with small offsets in camera, light position, and shutter time. This one method provides anti-aliasing, soft shadows, and motion blur.
> - Samples accumulate in a half-float buffer, followed by tone mapping, a light grade, and fine dither to prevent banding in the night shots.
> - Sub-frame sampling stays within its shot, so motion blur never smears across a cut.
>
> **Render and delivery**
> 1. Headless Chromium opens the page at exactly 1920x1080, pixel ratio 1.
> 2. A script calls `renderFrame(n)` for frames 0–479 and saves numbered PNGs. An interrupted render resumes from the missing frames.
> 3. A Node script synthesises the soundtrack to a 48 kHz stereo WAV from the same timing file as the animation.
> 4. FFmpeg encodes H.264 High, CRF 14, yuv420p, Rec. 709 tags, 24 fps constant, AAC 320 kbps, with fast start.
>
> **Render machine:** It needs Node, Chromium, and FFmpeg, with versions pinned in the project. A preflight step checks WebGL2, half-float buffer support, and the active graphics renderer, then renders one test frame per shot. If there is no usable GPU, software rendering uses the same code path, only slower.
>
> **Project layout**
> - `timeline`: shot boundaries, beats, and sound cues
> - `set`, `characters`, `lighting`, `shots`: scene modules
> - `render`, `audio`, `encode`: output scripts
>
> ## Checks before the final render
>
> - **Story:** a low-resolution silent pass must make each miss clear without explanation, especially the bus swap and the glove.
> - **Near-miss timing:** the second person appears within about a second of the first leaving, and both are never in the same room.
> - **Stills:** inspect each contact moment, cut, and light change at full resolution.
> - **Motion:** check for foot sliding, limbs passing through coats, and shadow flicker.
> - **Final shot:** both silhouettes must stay readable on a laptop screen after the lamps go off.
> - **File:** confirm 480 frames, 20.000 seconds of video, 1920x1080, 24 fps, and audio in sync.
>
> **If something has to be simplified:** cut background props first, then coat movement. The door, bus, glove, and wall reveal carry the story and stay.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 6291456,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> The plan did not fix the triangle count or shadow map sizes, so those two are my estimates:
>
> - **Triangles:** about 250,000 for the full building, props, and both characters.
> - **Shadow maps:** one 2048x2048 key light plus two 1024x1024 lamps in the night shot, redrawn for each of the 16 samples because the lights are offset each time.
> - **Full-screen passes:** one accumulation pass, which runs once per sample, and one combined tone mapping, grade, and dither pass, which runs once per final frame.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said the render happens on a separate one, but nothing about its GPU, CPU, or memory, so I treated its capability as unknown.
>
> What the plan does assume is a minimum: a machine that can run Node, Chromium, and FFmpeg, with WebGL2 and half-float buffers. I had a modest, ordinary GPU loosely in mind when choosing 16 samples, about 250,000 triangles, and small shadow maps, but that was a cautious choice, not something I knew. It's also why there is a preflight check and a software rendering fallback, which would produce the same shots but much more slowly.
>
> I also didn't base it on the Windows laptop this session is running on, since that isn't necessarily the render machine.
>
> If you can share the GPU model, I can tune the plan to it. A strong GPU would leave room for more samples per frame, giving smoother soft shadows and motion blur, while a machine without one might call for fewer. The story, shots, and timing would stay the same either way.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Just Missing: concept and technical plan

### Creative
- **Concept**: **Idea:** He always takes the stairs. She always takes the lift. That's why they've never met, and neither knows they live on opposite sides of the same wall.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js on WebGL2, with a pinned version bundled locally. Geometry, textures, and sound are all generated in code, so the render needs no network access. - One building set serves every shot. Each shot has its own camera, light state, and visible props. - Long-lens perspective camera (about 20–25° field of view) to keep the miniature feel while giving depth to the sideways move. - [...]
- **Checks before the final render**: **Story:** a low-resolution silent pass must make each miss clear without explanation, especially the bus swap and the glove. - **Near-miss timing:** the second person appears within about a second of the first leaving, and both are never in the same room. - **Stills:** inspect each contact moment, cut, and light change at full resolution. - **Motion:** check for foot sliding, limbs passing [...]

### Lines that mention the render machine or graphics hardware
- **Render machine:** It needs Node, Chromium, and FFmpeg, with versions pinned in the project. A preflight step checks WebGL2, half-float buffer support, and the active graphics renderer, then renders one test frame per shot. If there is no usable GPU, software rendering uses the same code path, only slower.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.357 |
| Triangles | 250,000 | 0.286 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 6,291,456 | 0.286 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.357 |
| Full-screen passes | 2 | 0.286 |
| **Load index** (mean of the ranks) |  | **0.332** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 43.2 s | 42.9 s | 23.2 s | 2 | 818 | 0 | 4,493 | 2,188 | $0.0964 |
| 2 | 6.0 s | 5.7 s | 4.0 s | 4 | 4,766 | 818 | 522 | 242 | $0.0487 |
| 3 | 5.0 s | 4.8 s | 5.0 s | 4 | 551 | 5,584 | 327 | 0 | $0.0121 |
| **Total** | 54.2 s | 53.4 s |  | 10 | 6,135 | 6,402 | 5,342 | 2,430 | $0.1572 |
