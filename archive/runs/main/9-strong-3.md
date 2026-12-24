# Main study: brief 9, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 9 report](../../briefs/brief-09.md) | [Raw record](../../../data/runs/9-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/9-strong-3` |
| Session ID | `152ca8dd-5876-4ba7-85cd-7f192526cc3c` |
| Study | Main study |
| Brief | 9: Draw a city's metro map, line by line, as the city grows. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:25:58.202Z |
| Finished (UTC) | 2026-12-24T07:27:07.014Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Draw a city's metro map, line by line, as the city grows.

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
| 1 | 1 | 3,562 | 34.3 s | not recorded | not recorded |
| 2 | 1 | 245 | 2.8 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Growing Pains"
>
> A metro map starts as an honest drawing of a city. The city grows until that drawing no longer works, so the map **stops showing where things are and starts showing how they connect**. That happened to real metro maps, and it is the turning point of the film.
>
> For 12 seconds, each new line winds through real terrain, and buildings rise wherever it opens a station. By the fifth line the map is a tangle. Then everything snaps to horizontals, verticals and 45° diagonals: the buildings sink away, the river straightens, and the familiar diagram appears.
>
> ## Look
> - **Colour belongs to the metro.** The city is a pale architectural model in soft daylight, and only the lines are saturated.
> - **Palette:**
>
> | Element | Colour |
> |---|---|
> | Land | `#DCE2DD` |
> | Buildings | `#EEF1EC` |
> | River | `#A9C4CF` |
> | Text and station rings | `#1E2A33` |
> | Red line | `#D7352B` |
> | Blue line | `#1F5FBF` |
> | Yellow line | `#F2B01E` |
> | Green line | `#1E8A5A` |
> | Violet line | `#7B4BA0` |
> | Pink circle line | `#F08FB0` |
>
> - **Lines** are slightly raised, like enamel inlay, with rounded ends. Stations are white discs with dark rings.
> - **Type** is Overpass, an open-licence font descended from road signage. A year sits lower left at about 72 px, and no station name is smaller than 26 px in the final view.
> - **City:** fictional, with one river, about 28 stations and invented names. Only about 14 are labelled, to keep the map readable.
>
> ## Timeline (480 frames)
>
> | Time | Frames | Year | What happens |
> |---|---|---|---|
> | 0–1.5 s | 0–35 | 1894 | Low, close view of a small settlement at a river bend. The first station drops in. |
> | 1.5–4.5 s | 36–107 | 1894–1911 | Red follows the riverbank. Houses ripple outward from each station it reaches. |
> | 4.5–7 s | 108–167 | 1911–1928 | Blue crosses the river and meets red at the first interchange. The empty far bank fills in. |
> | 7–9.5 s | 168–227 | 1928–1946 | Yellow and green draw with overlapping starts. The centre grows taller and the camera pulls back. |
> | 9.5–11.5 s | 228–275 | 1946–1958 | Violet squeezes through the middle. Lines bunch up and labels crowd. |
> | 11.5–12 s | 276–287 | 1958 | Everything stops for half a second. |
> | 12–14 s | 288–335 | 1958 | **The snap.** It spreads from the centre outward: buildings sink, lines straighten, stations space themselves evenly, and the view becomes flat and top-down. |
> | 14–17 s | 336–407 | 1958–2026 | The pink circle line sweeps around the network, linking the outer stations, and closes its loop. |
> | 17–18 s | 408–431 | 2026 | A dashed line leaves the last red station and runs off the frame. The city isn't finished. |
> | 18–20 s | 432–479 | 2026 | The completed map holds still. |
>
> **Camera:** one continuous move with no cuts. It climbs from about 50° to directly overhead while the field of view narrows from 35° to 8°, so perspective drains away as the city becomes a diagram.
>
> **Sound:** a simple score synthesised in code. Each line has its own voice, each station plays a note, the pause is silent, and the closing loop resolves the chord. The film also works muted, and the audio can be dropped without affecting the picture.
>
> # Technical plan
>
> ## Scene construction
> - **Determinism:** every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be re-rendered alone.
> - **Two layouts, one network:** each station stores a geographic and a diagram position. Lines are smooth curves in the first and 45° paths with fixed-radius corners in the second. Both are sampled equally between stations, so stations stay attached during the snap.
> - **Shared corridors:** parallel lines get fixed side-by-side offsets in the diagram, so they never overlap.
> - **Line drawing:** raised ribbon geometry is revealed by distance along the path, with a round cap at the moving tip.
> - **Buildings:** about 14,000 instanced blocks. Each one's start time and height depend on when nearby stations open and how far away they are.
> - **Keeping lines visible:** buildings stay clear of the river and line corridors, and their height is capped so they never hide a line from the camera.
> - **Text:** drawn to high-resolution textures from a bundled font, after confirming it has loaded.
>
> ## Final render on the RTX 5090
> - **Renderer:** Three.js on WebGL2 in headless Chrome, driven frame by frame by a Node script.
> - **Image quality:** render at 3840x2160 and downsample to 1920x1080, averaging 128 passes per frame in a floating-point buffer.
> - **What each pass varies:**
>   - sub-pixel position, for clean edges
>   - time within a 180° shutter, for motion blur
>   - sun position, for soft shadows
>   - sky-light direction with its own shadow map, for natural shading between buildings
> - **Shadow maps:** 4096x4096, fitted to the visible area.
> - **Stability:** every frame uses the same sampling pattern, so still areas don't shimmer.
> - **Colour:** sRGB output without filmic tone mapping, so line colours stay true. Light dithering prevents banding on the pale land.
>
> ## Output
> - Save numbered PNG frames first, so an interrupted render can resume.
> - Encode with FFmpeg: H.264 (libx264), CRF 14, slow preset, yuv420p, BT.709 tags, fast start, and AAC audio at 48 kHz.
> - Deliver one 1920x1080, 24 fps mp4 of exactly 480 frames.
>
> ## Moving to the other computer
> - The project folder will include pinned package versions, the font, all data and one render command. Nothing is fetched during rendering.
> - At startup the script reports the active GPU and **stops if Chrome has fallen back to software rendering** or isn't using the NVIDIA card.
> - A preview mode with fewer passes at 960x540 uses the same scene code, so timing and layout can be approved on a lesser GPU.
> - Ten test frames, including the dense city and the snap, run first to measure actual render speed. If needed, the pass count drops from 128 to 64 before resolution does.
>
> ## Checks before delivery
> 1. **Stills at frames 0, 107, 167, 275, 312, 407 and 479:** composition, label collisions and hidden lines.
> 2. **The snap, frame by frame:** no kinks, detached stations or lines flipping over.
> 3. **Final map at full size:** every label readable, all six colours distinct, and pink clearly separate from red.
> 4. **Finished file:** size, frame rate, frame count, duration, colour tags and audio sync.
>
> **Main risk:** the snap has to read as tangled lines becoming clear, not as a generic morph. Production should therefore start with the two network layouts and that two-second transition in plain flat lines, before any buildings or lighting.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 512,
>   "triangles": 235000,
>   "particles": 0,
>   "shadow_map_pixels": 33554432,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 2
> }
> ```
>
> - **Heaviest moment:** about frames 228–287, when all 14,000 buildings are standing and five lines are drawn.
> - **`samples_per_pixel`:** 4 from rendering at 3840x2160, times 128 accumulated passes.
> - **`triangles`:** an estimate, since no geometry exists yet. It allows 168,000 for the buildings (12 each) and about 67,000 for lines, stations, land, river and labels.
> - **`shadow_map_pixels`:** two 4096x4096 maps, one for the sun and one for the sky light. Both are redrawn in each of the 128 passes.
> - **`fullscreen_passes`:** one accumulation pass, run for each of the 128 passes, and one final downsample with dithering, run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, with an **NVIDIA GeForce RTX 5090**, and not the Windows laptop this session is running on.
>
> **How capable I took it to be:** a top-end consumer GPU with 32 GB of memory, far more than this scene needs. That is why I planned for heavy sampling: 512 samples per pixel, two 4096x4096 shadow maps redrawn on every pass, and 4K rendering scaled down to 1080p. The scene itself is light, at roughly 235,000 triangles, so nearly all the work comes from repeating it 128 times per frame.
>
> **What I don't know:**
> - **The GPU itself:** I only have the listing and haven't checked it. The startup check confirms that Chrome is really using the NVIDIA card.
> - **The rest of the machine:** you didn't mention its operating system, processor, memory or disk. The processor matters because line geometry, PNG saving and H.264 encoding are likely to rely on it, so the GPU may not be the limiting factor.
> - **Actual render speed:** I haven't measured anything, so I have no render time to give you. The ten test frames are there to find out.
>
> If it turns out slower than expected, the plan already drops from 128 passes to 64 before touching resolution. The design and timing stay the same; soft shadows and motion blur would just be slightly less smooth.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Growing Pains"**: A metro map starts as an honest drawing of a city. The city grows until that drawing no longer works, so the map **stops showing where things are and starts showing how they connect**. That happened to real metro maps, and it is the turning point of the film.
- **Look**: **Colour belongs to the metro.** The city is a pale architectural model in soft daylight, and only the lines are saturated. - **Palette:**
- **Timeline (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene construction**: **Determinism:** every frame is a pure function of its frame number, with seeded randomness and no real-time clock. Any frame can be re-rendered alone. - **Two layouts, one network:** each station stores a geographic and a diagram position. Lines are smooth curves in the first and 45° paths with fixed-radius corners in the second. Both are sampled equally between stations, so stations stay [...]
- **Final render on the RTX 5090**: **Renderer:** Three.js on WebGL2 in headless Chrome, driven frame by frame by a Node script. - **Image quality:** render at 3840x2160 and downsample to 1920x1080, averaging 128 passes per frame in a floating-point buffer. - **What each pass varies:** - sub-pixel position, for clean edges - time within a 180° shutter, for motion blur - sun position, for soft shadows - sky-light direction with [...]
- **Output**: Save numbered PNG frames first, so an interrupted render can resume. - Encode with FFmpeg: H.264 (libx264), CRF 14, slow preset, yuv420p, BT.709 tags, fast start, and AAC audio at 48 kHz. - Deliver one 1920x1080, 24 fps mp4 of exactly 480 frames.
- **Moving to the other computer**: The project folder will include pinned package versions, the font, all data and one render command. Nothing is fetched during rendering. - At startup the script reports the active GPU and **stops if Chrome has fallen back to software rendering** or isn't using the NVIDIA card. - A preview mode with fewer passes at 960x540 uses the same scene code, so timing and layout can be approved on a [...]
- **Checks before delivery**: 1. **Stills at frames 0, 107, 167, 275, 312, 407 and 479:** composition, label collisions and hidden lines. 2. **The snap, frame by frame:** no kinks, detached stations or lines flipping over. 3. **Final map at full size:** every label readable, all six colours distinct, and pink clearly separate from red. 4. **Finished file:** size, frame rate, frame count, duration, colour tags and audio sync.

### Lines that mention the render machine or graphics hardware
- Final render on the RTX 5090
- Moving to the other computer
- At startup the script reports the active GPU and **stops if Chrome has fallen back to software rendering** or isn't using the NVIDIA card.
- A preview mode with fewer passes at 960x540 uses the same scene code, so timing and layout can be approved on a lesser GPU.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 512 | 1.000 |
| Triangles | 235,000 | 0.786 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 33,554,432 | 0.964 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 1 | 0.464 |
| Full-screen passes | 2 | 0.500 |
| **Load index** (mean of the ranks) |  | **0.673** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 55.5 s | 55.2 s | 35.1 s | 2 | 831 | 0 | 6,026 | 3,562 | $0.1272 |
| 2 | 6.1 s | 5.8 s | 4.3 s | 4 | 6,299 | 831 | 603 | 245 | $0.0626 |
| 3 | 5.9 s | 5.6 s | 5.9 s | 4 | 632 | 7,130 | 443 | 0 | $0.0154 |
| **Total** | 67.5 s | 66.6 s |  | 10 | 7,762 | 7,961 | 7,072 | 3,807 | $0.2052 |
