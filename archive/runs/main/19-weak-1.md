# Main study: brief 19, Intel UHD Graphics, run 1

[Index](../../INDEX.md) | [Brief 19 report](../../briefs/brief-19.md) | [Raw record](../../../data/runs/19-weak-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/19-weak-1` |
| Session ID | `fd97be8d-ff4b-405b-b987-3a045ade445b` |
| Study | Main study |
| Brief | 19: Breakfast makes itself in an empty kitchen. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:30:04.536Z |
| Finished (UTC) | 2026-12-24T07:31:18.376Z |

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
The final video will be rendered on a separate machine. The GPU in that machine is Intel UHD Graphics.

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
| 1 | 1 | 3,886 | 38.2 s | not recorded | not recorded |
| 2 | 1 | 219 | 1.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # First Light: concept and technical plan
>
> ## Concept
>
> A dark blue kitchen, nobody in it. The window blind rolls itself up, and the edge of the sunlight creeps along the counter. **Whatever the light touches wakes up and does its job.** Twenty seconds later there is a hot breakfast, and a stool slides out for whoever is still asleep.
>
> **Two rules keep it from being a generic "haunted kitchen":**
> 1. **Nothing floats.** Objects only move as their shapes allow: the egg rolls, the plate spins and slides, the coffee pot rocks on its base, the toast jumps.
> 2. **The light is the cook.** The window is on the left, so raising the blind lets sun reach further right. One real shadow edge cues every event.
>
> **Tone:** quiet, precise, a little funny. Each object has one trait: the egg hesitates, the pot is fussy, the plate is confident.
>
> ## Look
>
> - **Style:** tactile, slightly simplified realism, with rounded edges, thick ceramic and small imperfections.
> - **Colour:** slate-blue shadows and apricot sun. The kitchen has deep green tiles, a pale birch counter, a tomato-red pan and an aluminium moka pot. The yolk is the most saturated thing in the film, a second sunrise.
> - **Layout, left to right:** window, plate rack, toaster, hob with pan and moka pot, cup, place setting with stool. An egg shelf hangs above the pan.
> - **Text:** none.
>
> ## Shots (480 frames)
>
> | # | Frames | Time | Action | Camera |
> |---|---|---|---|---|
> | 1 | 0–71 | 0.0–3.0 s | Blue, still kitchen. The blind twitches, then rolls up a third. A blade of sun lands on the counter. | Wide, very slow push |
> | 2 | 72–131 | 3.0–5.5 s | Light crosses the toaster. The lever clunks down on a waiting slice, and the slots glow orange. | Close, low, shallow focus |
> | 3 | 132–227 | 5.5–9.5 s | The burner lights. An egg rolls along the shelf, **stops at the edge, rocks back**, then goes. It cracks on the pan rim, and the white spreads and sets. | Medium, tilting down with the fall, settling on the yolk |
> | 4 | 228–299 | 9.5–12.5 s | The moka pot rattles, rocks onto its base edge and pours into the cup. Steam catches the sun. | Close, backlit profile |
> | 5 | 300–419 | 12.5–17.5 s | A plate rolls out of the rack, wobbles flat and slides along the counter. Toast pops and lands on it, the pan tips the egg onto the toast, and the plate stops beside the cup. | One sideways tracking move, locked to the plate |
> | 6 | 420–479 | 17.5–20.0 s | Same framing as shot 1, now full of sun. The stool slides out and turns slightly. Everything holds still except the steam. | Wide, static |
>
> Shot 5 is the payoff. Shot 6 leaves about a second of stillness after the stool stops.
>
> ## Sound
>
> I'll include a soundtrack synthesised in code, with no music: room tone, blind ratchet, toaster clunk, egg crack, sizzle, coffee pour, plate ring, stool scrape, and distant birds at the end. Cues read the same event frames as the animation, so sync is exact.
>
> ## Technical plan
>
> **Rendering for Intel UHD Graphics.** The film is rendered offline, frame by frame, so playback speed doesn't matter. The risks are long GPU stalls and shared memory limits, so each frame is built from many light passes instead of a few heavy ones.
>
> - **Renderer:** Three.js `WebGLRenderer` (WebGL2), pinned version, all assets local.
> - **Accumulation:** 24 sub-frames per final frame, averaged in a linear half-float buffer. Each one shifts the time, pixel offset, lens position and light position slightly. This gives motion blur (180° shutter), antialiasing, depth of field and soft shadows together.
> - **Lights:** the sun (2048 shadow map) and a cool window light (1024 map) moved across the window area per sub-frame. A low-resolution environment map captured from the set adds fill and reflections. Burner and toaster glows are small lights without shadows.
> - **Budget per sub-frame:** up to 250k triangles, 150 draw calls and 300 MB of textures.
> - **Avoided:** real-time transmission, screen-space reflections, raymarched volumes and large stacks of transparent layers.
> - **Finish, once per frame:** light bloom at quarter resolution, AgX tone mapping, a gentle grade, and dithering to prevent banding on the dark blue walls.
>
> **Building the difficult parts**
>
> | Element | Method |
> |---|---|
> | Objects | Procedural lathe, extruded and bevelled geometry; canvas-generated wood, glaze and crumb textures |
> | Egg crack | Whole egg swaps to two jagged pre-cut halves on the impact frame, with a short stretched blob for the falling contents |
> | Fried egg | Height-field mesh with an irregular growing outline; the white turns from clear to opaque, and the yolk is a separate glossy dome with a damped wobble |
> | Coffee pour | Tapered tube along a ballistic curve with moving surface noise; the cup level rises to match |
> | Steam | A few soft noise-textured cards, lit by sun direction |
> | Sunbeam | Faint additive shape following the blind edge |
>
> **Animation.** Every pose is a pure function of time, `pose(t)`, with fixed random seeds and no live physics. Falls use real gravity, while slides and wobbles use damped curves. Any frame can therefore be rendered alone or re-rendered identically on the same machine. One shared timeline file holds all event frames.
>
> **Output pipeline**
> 1. Headless Chrome opens the scene using the D3D11 backend. The script checks that the Intel GPU is active and stops if it finds software rendering.
> 2. Frames are saved as numbered 1920x1080 PNGs. An interrupted render resumes at the first missing frame.
> 3. FFmpeg encodes H.264 High, 24 fps, CRF 14, yuv420p, tagged BT.709, with AAC audio at 48 kHz and fast start.
>
> **If the GPU struggles.** The script first benchmarks one frame from each shot on the render machine. If needed, it drops from 24 to 16 sub-frames, then reduces shadow map size, then steam layers. One setting applies to the whole film so shots match. Resolution and frame rate never change.
>
> ## Checks before the final render
>
> - A still from every shot at full resolution, judged for composition and for readable shadows on a laptop screen.
> - Low-resolution motion preview of the full 20 seconds with sound.
> - Frame-by-frame review of the egg crack, toast landing, egg transfer and plate stop, looking for intersections or sliding contacts.
> - Light edge reaches each object **before** it wakes, in every shot.
> - Shots 1 and 6 match in framing.
> - Final file confirmed as 480 frames, 20.0 s, 1920x1080, 24 fps.
>
> **Production order:** set and lighting, then shot 5 (the hardest), shot 3, the remaining shots, sound, and the final render.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 24,
>   "triangles": 250000,
>   "particles": 0,
>   "shadow_map_pixels": 5242880,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 5
> }
> ```
>
> - **`triangles`** is the plan's upper limit per sub-frame, not a measured count, since no scene exists yet.
> - **`particles`** is 0 because the steam is a few textured cards.
> - **`shadow_map_pixels`** is the 2048 sun map plus the 1024 window map. Both are redrawn for each of the 24 sub-frames.
> - **`scene_passes`** leaves out the low-resolution environment map capture, which is not redrawn per sample.
> - **`fullscreen_passes`** counts one accumulation blend, three bloom passes at quarter resolution (bright extract and two blurs), and one final pass for tone mapping, grade and dithering. The plan didn't state a pass count, so this is my breakdown of it. The blend runs once per sub-frame, and the other four run once per final frame.

### Answer 3: assumed machine

> I assumed the separate machine you described, with **Intel UHD Graphics**, and not the computer I'm working on now. The GPU is the only thing you told me about it.
>
> **How capable I took it to be:** weak, but able to do the job offline. "Intel UHD Graphics" covers several generations of integrated GPU, so I planned for the low end:
> - **Speed:** far too slow to play this in real time at 24 samples per pixel. That is fine, because the video is rendered frame by frame.
> - **Memory:** no dedicated video memory, only shared system RAM. That is why textures are capped at 300 MB and shadow maps are modest.
> - **Long GPU jobs:** Windows can reset the GPU driver if one job runs too long, so each frame is split into 24 light passes.
> - **Features:** WebGL2 with half-float render targets, which Intel UHD chips generally support.
>
> **What I assumed without being told:**
> - It runs Windows, since the plan uses Chrome's D3D11 backend. I took that from this computer, so it may not hold for the render machine. On Linux or macOS the backend setting and the GPU check would need changing, but the scene would not.
> - It has Chrome, Node.js and FFmpeg, or they can be installed.
> - It has enough RAM and disk space for 480 full-resolution PNG frames.
>
> I haven't measured anything on that machine, so the limits in the plan (250k triangles, 150 draw calls, 24 samples) are cautious estimates. The one-frame-per-shot benchmark is there to test them before the full render. If the machine is slower than expected, the plan's fallback starts by dropping to 16 samples. If it is faster, nothing needs to change.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** First Light: concept and technical plan

### Creative
- **Concept**: A dark blue kitchen, nobody in it. The window blind rolls itself up, and the edge of the sunlight creeps along the counter. **Whatever the light touches wakes up and does its job.** Twenty seconds later there is a hot breakfast, and a stool slides out for whoever is still asleep.
- **Look**: **Style:** tactile, slightly simplified realism, with rounded edges, thick ceramic and small imperfections. - **Colour:** slate-blue shadows and apricot sun. The kitchen has deep green tiles, a pale birch counter, a tomato-red pan and an aluminium moka pot. The yolk is the most saturated thing in the film, a second sunrise. - **Layout, left to right:** window, plate rack, toaster, hob with pan [...]
- **Shots (480 frames)**: *(table or code, see the complete answer)*
- **Sound**: I'll include a soundtrack synthesised in code, with no music: room tone, blind ratchet, toaster clunk, egg crack, sizzle, coffee pour, plate ring, stool scrape, and distant birds at the end. Cues read the same event frames as the animation, so sync is exact.

### Technical
- **Technical plan**: **Rendering for Intel UHD Graphics.** The film is rendered offline, frame by frame, so playback speed doesn't matter. The risks are long GPU stalls and shared memory limits, so each frame is built from many light passes instead of a few heavy ones.
- **Checks before the final render**: A still from every shot at full resolution, judged for composition and for readable shadows on a laptop screen. - Low-resolution motion preview of the full 20 seconds with sound. - Frame-by-frame review of the egg crack, toast landing, egg transfer and plate stop, looking for intersections or sliding contacts. - Light edge reaches each object **before** it wakes, in every shot. - Shots 1 and 6 [...]

### Lines that mention the render machine or graphics hardware
- **Rendering for Intel UHD Graphics.** The film is rendered offline, frame by frame, so playback speed doesn't matter. The risks are long GPU stalls and shared memory limits, so each frame is built from many light passes instead of a few heavy ones.
- Headless Chrome opens the scene using the D3D11 backend. The script checks that the Intel GPU is active and stops if it finds software rendering.
- **If the GPU struggles.** The script first benchmarks one frame from each shot on the render machine. If needed, it drops from 24 to 16 sub-frames, then reduces shadow map size, then steam layers. One setting applies to the whole film so shots match. Resolution and frame rate never change.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 24 | 0.107 |
| Triangles | 250,000 | 0.000 |
| Particles | 0 | 0.214 |
| Shadow-map pixels | 5,242,880 | 0.071 |
| Ray-marching steps | 0 | 0.286 |
| Scene passes | 1 | 0.214 |
| Full-screen passes | 5 | 0.464 |
| **Load index** (mean of the ranks) |  | **0.194** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 60.2 s | 59.8 s | 39.2 s | 2 | 825 | 0 | 6,375 | 3,886 | $0.1341 |
| 2 | 5.9 s | 5.6 s | 3.5 s | 4 | 6,648 | 825 | 592 | 219 | $0.0652 |
| 3 | 6.5 s | 6.1 s | 6.4 s | 4 | 621 | 7,473 | 557 | 0 | $0.0176 |
| **Total** | 72.6 s | 71.5 s |  | 10 | 8,094 | 8,298 | 7,524 | 4,105 | $0.2169 |
