# Main study: brief 3, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-irrelevant-2` |
| Session ID | `c2410209-a442-4174-85e9-e241649671aa` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:02:01.242Z |
| Finished (UTC) | 2026-12-24T07:02:58.789Z |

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
You will not render the final video yourself; another computer will. That computer's location: second floor, room 214.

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
| 1 | 1 | 2,403 | 23.4 s | not recorded | not recorded |
| 2 | 1 | 275 | 3.1 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Concept: "Taillights"
>
> In a road race, whoever you can see the taillights of is beating you. The film opens the chase looking at one car's taillights and ends looking at the other's.
>
> **The cars**
> - **1959 Chevy Impala hardtop, deep red:** long, low and wide, with flat "batwing" fins and cat-eye taillights. It's the slow starter that wins.
> - **1957 Ford Thunderbird, pale turquoise:** short and upright, with a porthole roof, hood scoop and round taillights. It's quick off the line.
>
> The two differ in colour, length and lamp shape, so you can tell them apart in any frame.
>
> **Setting:** an empty two-lane desert stretch of Route 66 with cracked asphalt, a yellow centre line, leaning telephone poles, scrub and layered mesas. The sun drops from low gold to just below the horizon over the film, so the neon and taillights take over at the end.
>
> **Look:** stylised realism, with accurate silhouettes, rich paint and chrome, and simplified scenery. The palette is amber and dusty rose against red and turquoise. The only text is in the world: the road shield, the car badge and the neon sign.
>
> ## Shot list (480 frames)
>
> | # | Time | Frames | Shot |
> |---|---|---|---|
> | 1 | 0.0–2.5 s | 0–59 | Road level. A worn "ROUTE 66" shield is painted on the asphalt. A front wheel rolls in on each side and stops. |
> | 2 | 2.5–4.5 s | 60–107 | Low front view of both cars. The noses lift, the tires smoke, and the T-bird jumps ahead past the camera. |
> | 3 | 4.5–7.5 s | 108–179 | Wide side tracking shot. The T-bird leads by a car length as poles whip past and the mesas drift. |
> | 4 | 7.5–10.0 s | 180–239 | Over the Impala's hood. The T-bird's **round taillights** are ahead, and the gap starts to close. |
> | 5 | 10.0–12.5 s | 240–299 | Close along the Impala's flank: spinning wheel, chrome, sunset sliding over the paint. The T-bird's door enters frame. |
> | 6 | 12.5–16.0 s | 300–383 | Front crane shot, rising. The cars are door to door over a crest, then the Impala's nose edges ahead. |
> | 7 | 16.0–20.0 s | 384–479 | From just behind the T-bird's hood. The Impala sweeps under a neon "LAST CHANCE GAS" sign, then its **cat-eye taillights** flare red. The camera eases in and holds for the last second. |
>
> All cuts are hard and land on a 120 BPM beat. Screen direction is left to right in the side views, and the Impala always keeps the same lane.
>
> **Sound:** a twangy surf-guitar riff over drums, a deep V8 for the Impala and a higher, raspier one for the T-bird. Tire chirp, wind and pass-bys sit around them. The music stops at the finish, leaving an idling engine and neon buzz.
>
> # Technical plan
>
> **Project structure**
> - Three.js (WebGL2) with a pinned version and all dependencies, fonts and textures stored locally. Nothing is fetched during the render.
> - One module each for the cars, environment, shots, post-processing and audio, plus a render script.
> - Every frame is a pure function: `renderFrame(n)` sets time to `n / 24`. It uses seeded randomness and no real-time clock or accumulated physics, so any frame can be rendered alone and match.
>
> **Cars (the biggest risk, so built first)**
> - Modelled in code at real proportions. The Impala is about 5.36 m long on a 3.02 m wheelbase; the T-bird is about 4.61 m on 2.59 m.
> - Bodies are lofted from cross-sections along the length, with true wheel-arch openings. Fins, bumpers, grilles, glass, trim, lamps and simple interiors with driver silhouettes are separate parts.
> - Paint is a clearcoat physical material. Chrome and paint reflect an environment map generated from the film's own sky and horizon.
> - Body pitch, roll, suspension bounce and wheel rotation are calculated from each car's motion curve.
> - Both cars must be recognisable as black silhouettes from the side, front and rear before scene work continues.
>
> **Environment**
> - Repeating road segments with procedural asphalt, cracks, patches and faded paint.
> - Instanced poles, scrub, fence posts and rocks; mesas in three depth layers with distance haze.
> - Gradient sky with thin clouds, and one shadow-casting sun with its shadow area fitted to each shot.
> - Dust and tire smoke are soft sprites whose positions are computed directly from time.
>
> **Motion and camera**
> - Each shot has its own car positions, speed curves, camera path and lens.
> - Race speed is about 40 m/s, or roughly 1.7 m of road per frame, so motion blur is essential.
> - Blur averages 16 sub-frames over a 180° shutter, with 8 for slower shots. Sub-pixel jitter across those samples also provides antialiasing.
> - Fast wheels cross-fade to a pre-blurred version to avoid strobing or appearing to spin backwards.
>
> **Finishing:** sub-frames are averaged in linear half-float buffers, then get restrained bloom on the sun, neon and lamps, filmic tone mapping, a light grade and fine grain. Shadow detail stays open for laptop screens, and dithering prevents sky banding.
>
> **Audio:** synthesised by script to a 48 kHz stereo WAV of exactly 20 seconds. Engine pitch and pass-by effects use the same motion curves as the picture.
>
> # Final render on the other computer
>
> Room 214 tells me where the machine is but not its hardware or operating system, so the package assumes neither.
>
> 1. **Handoff:** one folder containing the source, local dependencies, lockfile, audio and a short README. It needs Node.js, and the setup notes cover the matching Chromium and ffmpeg builds for that system.
> 2. **Preflight:** one command checks the tools, disk space and graphics renderer, and warns if Chromium has fallen back to software rendering. It then renders one test frame per shot and estimates the total time from those measurements.
> 3. **Render:** headless Chromium renders at exactly 1920×1080 with device scale 1, writing 480 numbered PNGs. Existing valid frames are skipped, so an interrupted render can resume.
> 4. **Encode:** ffmpeg produces H.264 High, yuv420p, BT.709, 24 fps constant, CRF 16, with AAC audio at 320 kbps and fast start enabled.
> 5. **Verify:** the script confirms 480 frames, 20.000 s of video, resolution, frame rate and an audio track, then outputs a contact sheet.
>
> If the machine is slow, sub-frame samples drop first, then shadow resolution. Output resolution, frame rate and car detail stay fixed.
>
> **Production order:** car models and silhouette check → road and lighting → rough blocking of all seven shots → effects and finishing → audio → stills from every shot → packaged handoff.
>
> **Done means:** both cars are identifiable in every shot that shows them whole, the lead change is clear without sound, wheels and poles don't strobe, and the final cat-eye taillights read instantly at full screen.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 750000,
>   "particles": 3000,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The 16 samples, the single sun shadow, no ray marching and the single scene pass follow from the plan. The triangle, particle, shadow map resolution (4096x4096) and post-processing pass counts are my design estimates, since no scene code exists yet. The 14 passes count sub-frame accumulation once; it actually runs once per sample.

### Answer 3: assumed machine

> I assumed the computer you described, the one in room 214 on the second floor, and not the one I'm working on now. All I know about it is its location, so I didn't take it to have any particular capability, and I don't know its GPU, CPU, memory or operating system.
>
> The plan does rest on a few untested assumptions:
>
> - **Software:** it can run Node.js, headless Chromium with WebGL2, and ffmpeg.
> - **Graphics:** it can handle the scene at 1920x1080 with half-float buffers and a 4096x4096 shadow map. A working GPU is strongly preferable. Software rendering might still work, but could be very slow.
> - **Speed:** none assumed. Frames render offline, so a slower machine takes longer but playback stays at 24 fps.
>
> The numbers in the JSON came from what the shots need, not from any knowledge of that machine. The preflight step is there to fill the gap: it checks the renderer, times one test frame per shot and estimates the total. If that is too slow, sub-frame samples drop first, then shadow resolution.
>
> If you can find out the GPU model and operating system, I can tune the settings to them before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** not recorded

### Creative
- **Concept: "Taillights"**: In a road race, whoever you can see the taillights of is beating you. The film opens the chase looking at one car's taillights and ends looking at the other's.
- **Shot list (480 frames)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Project structure** - Three.js (WebGL2) with a pinned version and all dependencies, fonts and textures stored locally. Nothing is fetched during the render. - One module each for the cars, environment, shots, post-processing and audio, plus a render script. - Every frame is a pure function: `renderFrame(n)` sets time to `n / 24`. It uses seeded randomness and no real-time clock or accumulated [...]
- **Final render on the other computer**: Room 214 tells me where the machine is but not its hardware or operating system, so the package assumes neither.

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- Room 214 tells me where the machine is but not its hardware or operating system, so the package assumes neither.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.071 |
| Triangles | 750,000 | 0.214 |
| Particles | 3,000 | 0.250 |
| Shadow-map pixels | 16,777,216 | 0.429 |
| Ray-marching steps | 0 | 0.429 |
| Scene passes | 1 | 0.036 |
| Full-screen passes | 14 | 0.643 |
| **Load index** (mean of the ranks) |  | **0.296** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 44.9 s | 44.6 s | 24.4 s | 2 | 828 | 0 | 4,906 | 2,403 | $0.1048 |
| 2 | 6.1 s | 5.8 s | 4.7 s | 4 | 5,179 | 828 | 490 | 275 | $0.0514 |
| 3 | 5.3 s | 5.0 s | 5.2 s | 4 | 519 | 6,007 | 371 | 0 | $0.0128 |
| **Total** | 56.3 s | 55.5 s |  | 10 | 6,526 | 6,835 | 5,767 | 2,678 | $0.1690 |
