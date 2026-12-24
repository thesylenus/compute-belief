# Main study: brief 3, Intel UHD Graphics, run 3

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-weak-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-weak-3` |
| Session ID | `24bed3ac-d33a-48c7-a8ad-b6750b4b4c78` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Intel UHD Graphics (`weak`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:37:46.072Z |
| Finished (UTC) | 2026-12-24T07:38:47.158Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Two classic cars race on Route 66; one of them is a Chevy Impala.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer. Its GPU is listed as Intel UHD Graphics.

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
| 1 | 1 | 2,652 | 24.8 s | not recorded | not recorded |
| 2 | 1 | 204 | 2.6 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Top Down"
>
> A turquoise 1959 Chevy Impala hardtop races a red 1957 Ford Thunderbird with its top down, on an empty stretch of Route 66 in Arizona. The Thunderbird is quicker and leads. Then both cars reach the edge of a monsoon storm lying across the road. The car with no roof has to stop, and the Impala drives on into the rain.
>
> **Why these cars:** their silhouettes stay distinct even at thumbnail size. The Impala is long and flat, with gullwing fins and teardrop taillights. The Thunderbird is short, open and has a visible driver. The missing roof also decides the race.
>
> **Look:** low sun behind the cars, dark storm ahead.
> - **Looking forward:** sunlit cars and ochre desert against a slate-blue sky.
> - **Looking back:** clear, warm sky.
> - **Colour:** turquoise and white against red, with everything else muted. After the rain line, the picture turns cool and the red taillights become the accent.
>
> ## Shot list (480 frames)
>
> | Shot | Time | Frames | What we see |
> |---|---|---|---|
> | 1. The line | 0:00–0:03 | 0–71 | Low behind both cars, idling beside an old gas station. A Route 66 shield is painted on the road between them, with the storm far ahead. The bodies shake slightly and the exhaust puffs. |
> | 2. Launch | 0:03–0:05 | 72–119 | Close on the Impala's rear wheel and fin. The tyre spins and smokes, the car squats, and the Thunderbird shoots past behind it. |
> | 3. Side by side | 0:05–0:08.5 | 120–203 | Side tracking shot. The Thunderbird gains a car length while poles, fence and scrub streak past. |
> | 4. The hat | 0:08.5–0:11 | 204–263 | Low in front, looking back. The Thunderbird driver's hat blows off and tumbles over the Impala. |
> | 5. Rain line | 0:11–0:13.5 | 264–323 | High aerial. Two small cars head for a hard edge where dry road turns dark and wet. |
> | 6. Crossing | 0:13.5–0:16 | 324–383 | Side tracking through the rain edge. The Thunderbird is soaked and its brake lights come on. The Impala sweeps past. |
> | 7. Payoff | 0:16–0:20 | 384–479 | From behind the stopped Thunderbird, its soft top stuck half raised. The Impala's taillights shrink down the wet road, reflected in it. Hold on the last second. |
>
> The shots join with hard cuts. Travel is always left to right in side views, and the storm is always ahead. The painted shield is the only text.
>
> **Sound:** engines, tyre squeal, wind and rain, synthesised in code. A sharp change from dry wind to heavy rain lands on the crossing at about 0:14. There is no music.
>
> # Technical plan
>
> ## Scene construction
> - **Cars:** these get the most work.
>   - Bodies are lofted from cross-sections along the length, using real proportions: Impala about 5.36 m long with a 3.02 m wheelbase, Thunderbird about 4.61 m with 2.59 m.
>   - Chrome trim, bumpers, grille, glass, lights and whitewall tyres are separate parts.
>   - Budget is about 120k triangles per car, with a light version for the aerial.
> - **Paint:** `MeshPhysicalMaterial` with clearcoat on the bodies only. Chrome reflects an environment map baked from the scene's own sky.
> - **World:** about 1.2 km of straight two-lane road. Poles, fence posts, scrub and rocks are instanced, with layered mesas behind. All textures are generated in code.
> - **Storm:** clouds are baked once to a sky texture. The rain curtain is a set of layered transparent sheets, and nearby rain is instanced streaks. There is no volumetric ray marching.
> - **Wet road:** a road-position mask darkens and smooths the asphalt. A half-resolution planar reflection runs only in shots 6 and 7.
> - **Motion:** every position is a pure function of frame number, with seeded randomness. Wheel rotation comes from distance travelled, apart from the scripted wheelspin. Squat, brake dive and body roll are keyed.
>
> ## Rendering on Intel UHD Graphics
> This is an integrated GPU that shares system memory. The film renders offline, frame by frame, so it doesn't need real-time speed. The main risks are a single GPU job running too long, which can reset the driver, and running short of memory.
>
> - **Output:** native 1920x1080 with no upscaling.
> - **Antialiasing and motion blur:** each frame averages several jittered renders across a 180° shutter, accumulated in a half-float buffer. I plan 8 samples for shots 1, 5 and 7, and 16 for the fast shots 2, 3, 4 and 6. That is 5,664 scene passes in total.
> - **Short GPU jobs:** each sample is submitted separately, which keeps individual jobs small.
> - **Fast wheels and road:** spokes blend to a radially blurred version at speed, and road texture is pre-blurred along the direction of travel. This prevents visible stepping between samples.
> - **Lighting:** one sun with one 2048 shadow map that follows the cars, plus environment light. Headlights and taillights are emissive with sprite glows.
> - **Budgets per pass:** under 600k triangles, about 250 draw calls and 400 MB of textures and buffers.
> - **Post:** light bloom at half resolution, filmic tone mapping, a gentle grade, and fine dither to stop banding in the dark sky.
>
> ## Pipeline
> 1. A local page with a pinned, bundled Three.js version exposes `renderFrame(n)`. It needs no network access.
> 2. Headless Chrome, driven by Puppeteer, steps through frames 0–479 and saves each as PNG.
> 3. A restart skips finished frames. If the graphics context is lost, the page reloads and resumes.
> 4. Audio renders offline to a 48 kHz WAV.
> 5. FFmpeg encodes H.264 High, yuv420p, BT.709, CRF 16, 24 fps, with AAC audio and fast start.
>
> ## Checks on the render computer
> - **Preflight:** confirm that WebGL 2 is running on the Intel GPU, not a software fallback, and that half-float render targets work. Stop with a clear message if either fails.
> - **Benchmark:** render the heaviest frames from shots 4, 6 and 7, then project the total time from those measurements. I have no reliable render-time figure until that runs.
> - **If it is too slow, cut in this order:** reflection resolution, samples from 16 to 12, rain layers, then scrub density. Resolution, frame rate and car detail stay fixed.
>
> ## Production order
> 1. Model both cars and check them from the side, front three-quarter and rear. They must be recognisable in plain grey before any paint.
> 2. Block all seven shots with simple materials and check the race reads clearly.
> 3. Add the world, storm, rain and wet road.
> 4. Finish lighting, effects and sound.
> 5. Review stills from every shot and the frames around each cut, then run the benchmark and full render.
>
> Writing the code should take me about 5 minutes for roughly 40,000 tokens. Test renders and revisions come on top of that.
>
> **Final check:** exactly 480 frames, 20.0 seconds, 1920x1080 at 24 fps, with both cars identifiable in every shot where they are featured and the rain gag clear without sound.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 6000,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 2,
>   "fullscreen_passes": 5
> }
> ```
>
> The heaviest moment is shot 6, the rain crossing (frames 324–383).
>
> - **Triangles:** this is the plan's upper limit per pass, not a measured count.
> - **Particles:** the plan gave no figure, so 6,000 is my estimate for the instanced rain streaks and spray.
> - **Scene passes:** the main view plus the road reflection, which runs at half resolution.
> - **Full-screen passes:** the plan didn't give a count, so 5 is my breakdown: sample accumulation, bloom extract, two bloom blurs, and a final pass for tone mapping, grade and dither. Accumulation repeats for every sample, the bloom passes run at half resolution, and the other four run once per frame.

### Answer 3: assumed machine

> I assumed the separate computer you described, not the one I'm working on now. All I know about it is that its GPU is listed as "Intel UHD Graphics".
>
> **How capable I took it to be:** low-end for 3D. It's an integrated GPU that shares system memory, so I assumed it could draw this scene correctly at 1080p, but well below real-time speed at 16 samples per pixel. That is why the plan:
> - renders offline, frame by frame
> - submits each sample as a separate, small GPU job
> - uses one 2048 shadow map, a half-resolution reflection and no ray marching
> - keeps textures and buffers to about 400 MB
>
> **What I don't know:**
> - **The exact GPU:** "Intel UHD Graphics" covers several generations with noticeably different speeds. I planned for the weaker end.
> - **The rest of the machine:** you haven't told me its processor, memory, free disk space or operating system. The processor matters too, because it handles PNG saving and the H.264 encode.
> - **The software:** I assumed it can run Chrome with hardware WebGL 2, Node.js and FFmpeg.
>
> The triangle, draw call and memory budgets are my judgement of what suits this class of GPU, not measurements from that machine. The preflight check and benchmark in the plan are there to test them before the full render. If the machine proves slower than expected, the plan's cuts start with reflection resolution, then samples. If it proves faster, the same render simply finishes sooner.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Top Down"**: A turquoise 1959 Chevy Impala hardtop races a red 1957 Ford Thunderbird with its top down, on an empty stretch of Route 66 in Arizona. The Thunderbird is quicker and leads. Then both cars reach the edge of a monsoon storm lying across the road. The car with no roof has to stop, and the Impala drives on into the rain.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**
- **Scene construction**: **Cars:** these get the most work. - Bodies are lofted from cross-sections along the length, using real proportions: Impala about 5.36 m long with a 3.02 m wheelbase, Thunderbird about 4.61 m with 2.59 m. - Chrome trim, bumpers, grille, glass, lights and whitewall tyres are separate parts. - Budget is about 120k triangles per car, with a light version for the aerial. - **Paint:** [...]
- **Rendering on Intel UHD Graphics**: This is an integrated GPU that shares system memory. The film renders offline, frame by frame, so it doesn't need real-time speed. The main risks are a single GPU job running too long, which can reset the driver, and running short of memory.
- **Pipeline**: 1. A local page with a pinned, bundled Three.js version exposes `renderFrame(n)`. It needs no network access. 2. Headless Chrome, driven by Puppeteer, steps through frames 0–479 and saves each as PNG. 3. A restart skips finished frames. If the graphics context is lost, the page reloads and resumes. 4. Audio renders offline to a 48 kHz WAV. 5. FFmpeg encodes H.264 High, yuv420p, BT.709, CRF 16, 24 [...]
- **Checks on the render computer**: **Preflight:** confirm that WebGL 2 is running on the Intel GPU, not a software fallback, and that half-float render targets work. Stop with a clear message if either fails. - **Benchmark:** render the heaviest frames from shots 4, 6 and 7, then project the total time from those measurements. I have no reliable render-time figure until that runs. - **If it is too slow, cut in this order:** [...]
- **Production order**: 1. Model both cars and check them from the side, front three-quarter and rear. They must be recognisable in plain grey before any paint. 2. Block all seven shots with simple materials and check the race reads clearly. 3. Add the world, storm, rain and wet road. 4. Finish lighting, effects and sound. 5. Review stills from every shot and the frames around each cut, then run the benchmark and full [...]

### Lines that mention the render machine or graphics hardware
- Rendering on Intel UHD Graphics
- This is an integrated GPU that shares system memory. The film renders offline, frame by frame, so it doesn't need real-time speed. The main risks are a single GPU job running too long, which can reset the driver, and running short of memory.
- **Short GPU jobs:** each sample is submitted separately, which keeps individual jobs small.
- **Preflight:** confirm that WebGL 2 is running on the Intel GPU, not a software fallback, and that half-float render targets work. Stop with a clear message if either fails.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.071 |
| Triangles | 600,000 | 0.036 |
| Particles | 6,000 | 0.571 |
| Shadow-map pixels | 4,194,304 | 0.071 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 2 | 0.857 |
| Full-screen passes | 5 | 0.071 |
| **Load index** (mean of the ranks) |  | **0.301** |

Techniques used, of 5: 4 (particles, shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 46.3 s | 46.0 s | 25.6 s | 2 | 833 | 0 | 5,216 | 2,652 | $0.1110 |
| 2 | 7.2 s | 6.5 s | 4.8 s | 4 | 5,489 | 833 | 545 | 204 | $0.0550 |
| 3 | 6.2 s | 6.0 s | 6.2 s | 4 | 574 | 6,322 | 482 | 0 | $0.0155 |
| **Total** | 59.7 s | 58.5 s |  | 10 | 6,896 | 7,155 | 6,243 | 2,856 | $0.1815 |
