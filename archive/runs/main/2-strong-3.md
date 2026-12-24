# Main study: brief 2, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 2 report](../../briefs/brief-02.md) | [Raw record](../../../data/runs/2-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/2-strong-3` |
| Session ID | `3c1a670c-b9cb-4eb9-a23c-6445fe5a3c3f` |
| Study | Main study |
| Brief | 2: Show a day in the life of a worker in Istanbul, in time-lapse. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:03:03.747Z |
| Finished (UTC) | 2026-12-24T07:04:22.881Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a day in the life of a worker in Istanbul, in time-lapse.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its GPU is listed as NVIDIA GeForce RTX 5090.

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
| 1 | 1 | 4,344 | 41.4 s | not recorded | not recorded |
| 2 | 1 | 361 | 3.8 s | not recorded | not recorded |
| 3 | 1 | 9 | 0.1 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # Concept: *Mesai* ("The Shift")
>
> A bricklayer leaves home before dawn, crosses the Bosphorus, builds a wall on a Galata rooftop, and crosses back at sunset. Fifteen hours pass in 20 seconds. The city runs as a time-lapse of streaking crowds, racing clouds and sweeping shadows, **but he stays sharp**, moving in short, readable poses.
>
> **The turn:** at his tea break, the time-lapse brakes to real time. The streaks resolve into people, gulls glide and steam rises from the glass. Then the day takes off again.
>
> **The payoff:** the wall he is building has an arched window. By the end of the shift, it frames Süleymaniye.
>
> There are three sets in a mirrored order: home, ferry, rooftop, ferry, home. Each return repeats the earlier framing in opposite light. There is no on-screen text; the light tells the time.
>
> ## Shot list (480 frames)
>
> | Video time | Frames | Clock | Picture |
> |---|---|---|---|
> | 0.0–3.0 s | 0–71 | 05:50–06:30 | **Üsküdar hillside street.** Bay-windowed houses, wet cobbles, the strait at the bottom. One window is lit. He steps out in an orange jacket and heads downhill as the lamps go off. |
> | 3.0–6.0 s | 72–143 | 06:45–07:30 | **Ferry, looking west.** He stands at the rail in the left third, about half the frame high. First sun turns the domes and minarets pink. |
> | 6.0–10.0 s | 144–239 | 08:00–13:00 | **Galata rooftop, looking south-southwest.** Brick courses climb, shadows sweep, and ferries draw lines across the Golden Horn. |
> | 10.0–11.5 s | 240–275 | 13:00 | **Tea break in real time.** He sits on a brick stack with a tulip glass. Everything calms. |
> | 11.5–14.0 s | 276–335 | 13:00–17:30 | **The day snaps back to speed.** The arch closes, the light turns gold, and he steps aside to reveal the framed mosque. |
> | 14.0–16.5 s | 336–395 | 18:10–19:00 | **Ferry, same framing.** The sun drops behind the same skyline, his shoulders are lower, and the city lights come on. |
> | 16.5–20.0 s | 396–479 | 19:20–22:00 | **Same street.** He climbs home and the door closes. His window lights up at about 18.5 s, and the final second is nearly still. |
>
> **Camera:** one slow move per shot. The street and ferry have a gentle push of 3–5%. The rooftop is one unbroken eight-second shot that drifts toward the arch. Cuts are hard, matched on his position in frame.
>
> ## Look
>
> - **Style:** stylised realism, with simplified, rounded shapes and believable materials and light. No faceted low-poly look and no photoreal face; we see him from behind or in three-quarter view.
> - **Colour:** blue-grey and sodium amber at night, pink and pearl at dawn, pale stone and terracotta at noon, copper at sunset. His orange jacket is the one constant accent.
> - **Place details:** cream ferries with mustard funnels, tulip tea glasses, simit, rooftop water tanks and satellite dishes, street cats, gulls.
> - **Geography:** late September sun path. From the ferry, left to right: the Blue Mosque (six minarets), Hagia Sophia, Topkapı, with Süleymaniye further right. Süleymaniye's four minarets are in two different heights.
>
> ## Sound
>
> All sound is synthesised in code. Trowel taps set a 120 BPM pulse (12 frames per beat), so every cut lands on a beat. Beneath it are a low city hum, water and one ferry horn per crossing. At the tea break everything drops out except a spoon against glass. The film ends on the click of a door.
>
> # Technical plan for the final render
>
> **Core setup**
> - Three.js on WebGL2, with a pinned version, bundled locally. All geometry and textures are procedural, with no external assets.
> - Every frame is a pure function of its frame number, with seeded randomness, so any frame can be re-rendered alone.
> - There are two clocks: a **city clock** for sun, clouds, traffic and wall progress, and a **worker clock** for his poses. An eased curve maps video time to the city clock and flattens for the tea break.
>
> **Image quality through accumulation**
> - Each final frame averages **128 full 1920x1080 renders** in a 32-bit float buffer.
> - Each sub-render shifts the pixel offset, shutter time, lens position, sun-disc position and one sky-light direction. This gives antialiasing, motion blur, depth of field, soft shadows and soft ambient light from one mechanism.
> - The city uses a full-frame shutter for long streaks; the worker uses a very short one to stay crisp.
> - The sampling pattern is identical on every frame, to prevent flicker.
>
> **Scene construction**
> - **Worker:** one smooth skinned mesh generated from blended volumes, with about 16 bones and inverse kinematics for hands and feet. Poses are hand-keyed: walk, lean, lay brick, tap, sit, sip, climb.
> - **Wall:** individually instanced bricks with small variations, each appearing on schedule. Mortar and brick stacks change to match.
> - **City:** detailed foreground, instanced mid-ground buildings, and purpose-built landmark models in atmospheric haze.
> - **Crowds, traffic, gulls:** instanced along paths, with on-screen speeds designed for attractive streaks.
> - **Sky and water:** scattering-based sky driven by sun position, evolving layered clouds, and wave water with planar reflections.
> - **Shadows:** 4096 px sun shadow map fitted to each shot, plus a 2048 px map for the sampled sky light.
>
> **Finishing:** bloom, filmic tone mapping, a keyed exposure curve, light grain, and dithering to prevent banding in the dark skies.
>
> **Render on the other computer**
> 1. Launch Chrome through Playwright with hardware acceleration, and log the WebGL renderer string. **Stop if it does not report the RTX 5090**, because a silent fallback to software rendering is the main risk.
> 2. Render six test frames, one from each shot plus the tea break, at full quality. Check the look and measure the actual time per frame.
> 3. Render all 480 frames as numbered PNGs. The job is resumable and skips finished frames.
> 4. Render the audio offline to a 48 kHz WAV.
> 5. Encode with ffmpeg: H.264 High, CRF 14, yuv420p, BT.709 tags, 24 fps constant, AAC 320 kbps, fast start.
>
> **If rendering is too slow:** lower samples from 128 to 64 on the ferry and street shots first, then halve reflection resolution. Resolution, frame rate and the rooftop shot stay untouched.
>
> **Checks before delivery**
> - Exactly 480 frames, 20.000 s, 1920x1080.
> - The worker can be found at a glance in every shot.
> - No flicker in shadows or sky, no visible stepping in the streaks, and no banding at night.
> - The slowdown at 10 s is unmistakable, and the arch clearly frames Süleymaniye by 14 s.
>
> **Production order:** timing and cameras with simple shapes, then the worker's poses, the rooftop, the ferry, the street, light and finishing, sound, and the final render. The rooftop comes first among the sets because it carries 40% of the film and its main idea.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 3000000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 14
> }
> ```
>
> - **Fixed by the plan:** `samples_per_pixel`, `shadow_map_pixels` (4096² + 2048²) and `scene_passes` (main view plus water reflection).
> - **Estimates:** `triangles` is my working budget for the rooftop shot, since no geometry exists yet. `fullscreen_passes` assumes 1 accumulation pass, 12 for bloom, and 1 combined pass for tone mapping, exposure, grain and dithering. The accumulation pass runs once per sample; the other 13 run once per finished frame.
> - **Zeros:** gulls and crowds are instanced meshes, already counted in `triangles`, and the tea steam will be a small mesh with an animated texture. The sky uses a closed-form scattering formula and the clouds are flat noise layers, so nothing is ray-marched.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as an **NVIDIA GeForce RTX 5090**, and not the machine this session is running on. I took it to be a top-end consumer card with 32 GB of video memory, far more than this scene needs.
>
> **How that shaped the plan:** it's why I chose 128 full renders per frame, a 4096 px sun shadow map plus a 2048 px sky-light map, and a reflection pass in every sample. Over 480 frames that comes to 61,440 accumulated samples, each with a main view, a reflection and two shadow maps. On a modest laptop GPU I would have planned far fewer samples.
>
> **What I haven't verified:**
> - **The GPU itself:** I only have the listing. I haven't tested that computer, and Chrome could still fall back to software rendering or pick another GPU. That's why the plan logs the renderer name and stops if it isn't the 5090.
> - **The rest of the machine:** you didn't mention the CPU, memory, disk or operating system. I assumed they are adequate and that Chrome, Playwright and ffmpeg can run there. Saving PNGs and encoding depend more on those parts than on the GPU.
> - **Actual speed:** I have no measured render time. The six test frames will provide one before the full render starts.
>
> If the card turns out slower than expected, the plan's fallback is to drop the ferry and street shots to 64 samples, then halve the reflection resolution.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: *Mesai* ("The Shift")**: A bricklayer leaves home before dawn, crosses the Bosphorus, builds a wall on a Galata rooftop, and crosses back at sunset. Fifteen hours pass in 20 seconds. The city runs as a time-lapse of streaking crowds, racing clouds and sweeping shadows, **but he stays sharp**, moving in short, readable poses.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Style:** stylised realism, with simplified, rounded shapes and believable materials and light. No faceted low-poly look and no photoreal face; we see him from behind or in three-quarter view. - **Colour:** blue-grey and sodium amber at night, pink and pearl at dawn, pale stone and terracotta at noon, copper at sunset. His orange jacket is the one constant accent. - **Place details:** cream [...]
- **Sound**: All sound is synthesised in code. Trowel taps set a 120 BPM pulse (12 frames per beat), so every cut lands on a beat. Beneath it are a low city hum, water and one ferry horn per crossing. At the tea break everything drops out except a spoon against glass. The film ends on the click of a door.

### Technical
- **Technical plan for the final render**: **Core setup** - Three.js on WebGL2, with a pinned version, bundled locally. All geometry and textures are procedural, with no external assets. - Every frame is a pure function of its frame number, with seeded randomness, so any frame can be re-rendered alone. - There are two clocks: a **city clock** for sun, clouds, traffic and wall progress, and a **worker clock** for his poses. An eased curve [...]

### Lines that mention the render machine or graphics hardware
- **Render on the other computer**
- Launch Chrome through Playwright with hardware acceleration, and log the WebGL renderer string. **Stop if it does not report the RTX 5090**, because a silent fallback to software rendering is the main risk.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.964 |
| Triangles | 3,000,000 | 0.750 |
| Particles | 0 | 0.464 |
| Shadow-map pixels | 20,971,520 | 0.750 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 2 | 0.607 |
| Full-screen passes | 14 | 0.821 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 64.1 s | 63.7 s | 42.4 s | 2 | 836 | 0 | 6,922 | 4,344 | $0.1451 |
| 2 | 7.9 s | 7.7 s | 5.3 s | 4 | 7,195 | 836 | 743 | 361 | $0.0726 |
| 3 | 5.8 s | 5.5 s | 1.7 s | 4 | 772 | 8,031 | 485 | 9 | $0.0175 |
| **Total** | 77.8 s | 76.9 s |  | 10 | 8,803 | 8,867 | 8,150 | 4,714 | $0.2352 |
