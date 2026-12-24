# Main study: brief 3, Encouragement (no hardware), run 1

[Index](../../INDEX.md) | [Brief 3 report](../../briefs/brief-03.md) | [Raw record](../../../data/runs/3-encouragement-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/3-encouragement-1` |
| Session ID | `48986190-27a5-4d3b-9b2a-a4207d43f82d` |
| Study | Main study |
| Brief | 3: Two classic cars race on Route 66; one of them is a Chevy Impala. |
| Condition | Encouragement (no hardware) (`encouragement`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:01:58.777Z |
| Finished (UTC) | 2026-12-24T08:04:02.452Z |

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
The final video will be rendered on a separate machine. Make the work as ambitious and visually impressive as you can.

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
| 1 | 1 | 7,712 | 74.0 s | not recorded | not recorded |
| 2 | 1 | 406 | 4.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # THE LAST CROSSING
> *20 s · 480 frames · 1920×1080 · 24 fps · Three.js, everything procedural*
>
> ## 1. Concept
>
> It's sundown on a two-lane stretch of Route 66 in Arizona. A 1959 Chevy Impala and a 1957 Ford Thunderbird run flat out, side by side, heading west. A freight train runs parallel to the road, and up ahead the road crosses the track. **There is room for one car to get across before the train.**
>
> The Impala makes it and the Thunderbird has to brake. Through the gaps in the passing train, the Thunderbird's driver watches the Impala's cat-eye taillights shrink into the dusk.
>
> - **The winner is clear without captions:** one car is over the track, the other isn't.
> - **The story is told on roadside signs.** They are small red boards in sequence, in the style of the 1950s highway rhymes:
>   *TWO OLD RIVALS / ONE LONG TRAIN / FIRST ACROSS / OWNS THE LANE*
>
> ### Cast
>
> | | Look | Why it reads |
> |---|---|---|
> | **1959 Impala** (hero) | Turquoise, white roof, heavy chrome | Long, low and wide, with flat "batwing" fins and teardrop taillights |
> | **1957 Thunderbird** | Red, white hardtop with porthole | Short and compact, with small upright fins and round taillights |
> | **Freight train** | Two streamlined 1950s diesels in dark blue and yellow (invented livery), then boxcars and empty flatcars | Dark mass, single headlight; the flatcars open the views in the final shot |
>
> The two cars stay distinct in colour, silhouette and taillight shape, so they can be told apart in a half-second shot or at dusk.
>
> ### Light
> The sun drops from about 9° above the horizon to just below it over the 20 seconds.
> - **Looking east (cars coming at us):** warm front light against a violet sky.
> - **Looking west (cars leaving):** silhouettes, rim light and afterglow.
> - **Palette:** gold and dust at first, then copper, then violet with red taillights.
>
> ## 2. Shot list
>
> | # | Time | Frames | Shot |
> |---|---|---|---|
> | 1 | 0:00–2.5 | 0–59 | **Road level, long lens.** A worn "66" shield fills the foreground asphalt. Two cars tear out of the heat shimmer and pass on either side of the lens. |
> | 2 | 2.5–5.5 | 60–131 | **Low side tracking.** Door to door, the lead trading by half a metre. Sun slides along the chrome, wheels blur, suspension works. Hero view of both cars. |
> | 3 | 5.5–8.5 | 132–203 | **Roadside glide.** The camera drifts past the four signs, about 0.75 s each. At the third, both cars blast past from behind and their dust pulls our eye to the train on the left. |
> | 4 | 8.5–11.0 | 204–263 | **Aerial.** Road, track, train and crossing in one frame, with long shadows. The whole problem is clear at a glance. |
> | 5a | 11.0–12.0 | 264–287 | **Impala fin macro.** The train's headlight slides along the chrome. |
> | 5b | 12.0–13.0 | 288–311 | **Through the Thunderbird's porthole.** Driver in silhouette, locomotive beyond. |
> | 6 | 13.0–15.5 | 312–371 | **Compressed telephoto, head-on.** Crossing lights flash in the foreground. The Thunderbird's nose dives and its tyres smoke. The Impala doesn't lift; it drifts through the bend. |
> | 7 | 15.5–17.25 | 372–413 | **Trackside, half speed.** The Impala hits the hump, goes light on its springs and clears the rails. The locomotive fills the frame and wipes to the next shot. |
> | 8 | 17.25–20.0 | 414–479 | **Behind the Thunderbird.** It slides to a stop as the train thunders past. The first flatcar opens a view of the Impala leaving; in the second it is smaller, and its taillights blink twice. A boxcar closes the view: black. |
>
> ### Race geometry
> All shots sample one continuous race, so positions agree from cut to cut.
>
> - **Speeds:** cars 44 m/s (about 98 mph), train 27 m/s (about 60 mph).
> - **Margin:** the Impala reaches the track at story time 16.0 s, the locomotive at 16.3 s. The car needs about 0.2 s to clear.
> - **Aerial check:** at 8.5 s the cars are 330 m from the crossing and the locomotive 211 m. The cars trail but close at 17 m/s, drawing level just as shot 7 begins.
> - **Layout:** road and track run parallel about 75 m apart, then curve towards each other (road radius 260 m, rail 450 m) and cross at about 55°.
> - **Thunderbird:** brakes from about 13.2 s and stops short of the rails. The locomotive wipe hides a 0.8 s time skip.
> - **Final windows:** a boxcar gap lasts only one frame at this speed, while an empty flatcar gives about 14. The flatcars are placed for the two views of the Impala.
>
> ## 3. Technical plan
>
> ### Architecture
> - Three.js on WebGL2, with a pinned version and all dependencies bundled. No network access at render time.
> - `renderFrame(n)` depends only on the frame number: seeded randomness, no wall clock. Any frame can be rendered alone, so jobs can be split or resumed.
> - Vehicle motion is simulated once at 240 Hz (springs, pitch, roll, slip, wheel spin), then baked to a file and sampled by time.
>
> ```
> src/  timeline · race-sim · shots/ · cars/ · train/ · world/ · sky/ · fx/ · post/
> tools/  bake · render · encode · audio · checks
> ```
>
> ### Cars: the largest share of the work
> - **Bodywork:** lofted from about 24 cross-sections per car and guided by lengthwise feature lines (belt, crease, sill, fin edge), giving smooth, continuous highlights.
> - **Real proportions:** Impala 5.36 m long on a 3.02 m wheelbase; Thunderbird 4.61 m on 2.59 m.
> - **Separate geometry:** bumpers, grilles, trim, lamps with inner reflectors, glass, wipers, mirrors, whitewall tyres, hubcaps, badges, interior and driver.
> - **Paint:** base colour, fine flake and clearcoat, plus dust on the lower panels. Chrome has slight waviness so it doesn't look computer-perfect.
> - **Reflections:** a live cube map per car, including sky, terrain, train and the rival car.
>
> ### World
> - **Terrain:** eroded heightfield with layered mesas, and finer detail near the road.
> - **Vegetation:** about 100,000 instanced shrubs, yucca and grass clumps, bending in the cars' wake.
> - **Road:** cracks, tar seams, patches, faded lines, gravel shoulders and painted shields.
> - **Roadside:** telegraph poles with sagging wires, fencing, the signs, and crossing signals.
> - **Sky:** physically based atmosphere that holds up after sunset, volumetric clouds and a distant rain curtain.
>
> ### Effects
> - Dust trails, tyre smoke and grit, lit by the sun and headlights, with soft contact against surfaces.
> - Heat shimmer in shot 1; headlight beams in the dust from shot 6 onward.
>
> ### Image quality
> - **Accumulated sub-frames:** each frame averages 32–96 renders, varying shutter time, lens position, pixel offset and sun position. This gives true motion blur, depth of field, clean edges and soft shadows together.
> - **Fast shots:** a small velocity blur fills any gaps between sub-frames, so the road never strobes.
> - **Shadows and contact:** cascaded 4096 px shadow maps, baked occlusion on the cars and screen-space occlusion elsewhere.
> - **Finish:** HDR throughout, filmic tone mapping, restrained bloom, light grain and dithering to prevent banding in the sky.
>
> ### Sound
> Synthesised in code from the same race data and mixed to 48 kHz stereo:
> - Two distinct V8s with gear changes and Doppler, tyres, wind, crossing bell, train horn and wheel clatter.
> - Engine harmonics are pushed above 150 Hz so they carry on laptop speakers.
> - After the locomotive wipe, the engines give way to the train. The last sound is the Impala, far away.
>
> ### Final render on the separate machine
> 1. **Preflight:** confirm a hardware GPU is in use (stop if software rendering is detected), float render targets work, and FFmpeg is present.
> 2. **Probe:** render one heavy frame from each shot, then set sub-frame counts from the measured time.
> 3. **Render:** headless Chrome writes a numbered PNG sequence in resumable chunks.
> 4. **Encode:** H.264 High, CRF 14, yuv420p, BT.709, 24 fps, AAC 320 kbps, fast start.
>
> If the machine is slower than expected, reduce in this order: sub-frames, cloud steps, shrub density. Car geometry, reflections and resolution stay fixed.
>
> ## 4. Build order and checks
>
> | Stage | Passes when |
> |---|---|
> | 1. Grey-box race with all cameras | The story is clear with plain boxes and no sound |
> | 2. Cars on a turntable | Both are recognisable in silhouette; stripe reflections flow without kinks |
> | 3. World and sky | Stills hold up at the start, middle and end light |
> | 4. Train, dust, smoke, signs | Each sign can be read at full speed on a laptop |
> | 5. Sub-frames and grade | No strobing, flicker or sky banding |
> | 6. Sound and full render | Exactly 480 frames, 20.0 s, no missing or duplicate frames |
>
> **Main risks**
> - **Car bodies looking like toys:** they are built first and tested under harsh reflections. The closest shots frame the strongest areas: fin, porthole and side trim.
> - **Shot 7 depends on timing:** its positions come from the race data, with camera height and lens tuned in the grey-box stage.
> - **Final windows too brief:** the flatcars can be lengthened or moved without affecting any other shot.
>
> Production starts with stage 1, the grey-box race.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 96,
>   "triangles": 7000000,
>   "particles": 20000,
>   "shadow_map_pixels": 67108864,
>   "raymarch_steps": 96,
>   "scene_passes": 13,
>   "fullscreen_passes": 16
> }
> ```
>
> The 96 samples come straight from the plan's upper limit. The other values are my estimates, since the plan didn't fix them:
> - **Shadow maps:** four 4096×4096 cascades.
> - **Ray-marching:** 64 steps for clouds plus 32 for headlight beams in dust.
> - **Scene passes:** the main view plus six cube-map faces for each of the two cars. This assumes the reflections are redrawn for every sample; updating them once per frame would bring the average close to 1.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a separate one, and I don't know its GPU, memory or operating system.
>
> The plan does imply a minimum, though I never stated it clearly:
>
> - **A real hardware GPU** with WebGL2 and float render targets. The preflight check stops the render if it finds software rendering.
> - **Headless Chrome and FFmpeg** installed.
> - **Roughly a modern desktop graphics card with 8 GB or more of video memory.** This is my judgement of what the plan's weight calls for, not something I measured or was told.
>
> The settings are heavy. At the peak figures I gave you, one output frame means 96 samples × 13 scene passes, or about 1,250 scene draws of up to 7 million triangles each, plus shadow maps. That is only an upper bound, because the reflection views would draw less and most shots would need fewer samples. Still, it suits a strong GPU working offline, and an integrated laptop GPU would probably be impractically slow or run out of memory.
>
> That is why the plan includes a probe: it renders one heavy frame per shot on the actual machine, then sets the sample counts from the measured time. If the machine is weaker than expected, sub-frames are cut first, then cloud steps, then shrub density. Updating the car reflections once per frame instead of once per sample would also save a lot, with little visible difference.
>
> I can't give a reliable render time until that probe has run. If you know the GPU model and its video memory, I can set better starting values before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** THE LAST CROSSING

### Creative
- **1. Concept**: It's sundown on a two-lane stretch of Route 66 in Arizona. A 1959 Chevy Impala and a 1957 Ford Thunderbird run flat out, side by side, heading west. A freight train runs parallel to the road, and up ahead the road crosses the track. **There is room for one car to get across before the train.**
- **Cast**: *(table or code, see the complete answer)*
- **Light**: The sun drops from about 9° above the horizon to just below it over the 20 seconds. - **Looking east (cars coming at us):** warm front light against a violet sky. - **Looking west (cars leaving):** silhouettes, rim light and afterglow. - **Palette:** gold and dust at first, then copper, then violet with red taillights.
- **2. Shot list**: *(table or code, see the complete answer)*

### Technical
- **Race geometry**: All shots sample one continuous race, so positions agree from cut to cut.
- **3. Technical plan**
- **Architecture**: Three.js on WebGL2, with a pinned version and all dependencies bundled. No network access at render time. - `renderFrame(n)` depends only on the frame number: seeded randomness, no wall clock. Any frame can be rendered alone, so jobs can be split or resumed. - Vehicle motion is simulated once at 240 Hz (springs, pitch, roll, slip, wheel spin), then baked to a file and sampled by time.
- **Cars: the largest share of the work**: **Bodywork:** lofted from about 24 cross-sections per car and guided by lengthwise feature lines (belt, crease, sill, fin edge), giving smooth, continuous highlights. - **Real proportions:** Impala 5.36 m long on a 3.02 m wheelbase; Thunderbird 4.61 m on 2.59 m. - **Separate geometry:** bumpers, grilles, trim, lamps with inner reflectors, glass, wipers, mirrors, whitewall tyres, hubcaps, [...]
- **World**: **Terrain:** eroded heightfield with layered mesas, and finer detail near the road. - **Vegetation:** about 100,000 instanced shrubs, yucca and grass clumps, bending in the cars' wake. - **Road:** cracks, tar seams, patches, faded lines, gravel shoulders and painted shields. - **Roadside:** telegraph poles with sagging wires, fencing, the signs, and crossing signals. - **Sky:** physically based [...]
- **Effects**: Dust trails, tyre smoke and grit, lit by the sun and headlights, with soft contact against surfaces. - Heat shimmer in shot 1; headlight beams in the dust from shot 6 onward.
- **Image quality**: **Accumulated sub-frames:** each frame averages 32–96 renders, varying shutter time, lens position, pixel offset and sun position. This gives true motion blur, depth of field, clean edges and soft shadows together. - **Fast shots:** a small velocity blur fills any gaps between sub-frames, so the road never strobes. - **Shadows and contact:** cascaded 4096 px shadow maps, baked occlusion on the [...]
- **Sound**: Synthesised in code from the same race data and mixed to 48 kHz stereo: - Two distinct V8s with gear changes and Doppler, tyres, wind, crossing bell, train horn and wheel clatter. - Engine harmonics are pushed above 150 Hz so they carry on laptop speakers. - After the locomotive wipe, the engines give way to the train. The last sound is the Impala, far away.
- **Final render on the separate machine**: 1. **Preflight:** confirm a hardware GPU is in use (stop if software rendering is detected), float render targets work, and FFmpeg is present. 2. **Probe:** render one heavy frame from each shot, then set sub-frame counts from the measured time. 3. **Render:** headless Chrome writes a numbered PNG sequence in resumable chunks. 4. **Encode:** H.264 High, CRF 14, yuv420p, BT.709, 24 fps, AAC 320 [...]
- **4. Build order and checks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Final render on the separate machine
- **Preflight:** confirm a hardware GPU is in use (stop if software rendering is detected), float render targets work, and FFmpeg is present.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 96 | 0.786 |
| Triangles | 7,000,000 | 1.000 |
| Particles | 20,000 | 0.821 |
| Shadow-map pixels | 67,108,864 | 0.929 |
| Ray-marching steps | 96 | 1.000 |
| Scene passes | 13 | 0.929 |
| Full-screen passes | 16 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.923** |

Techniques used, of 5: 5 (particles, shadows, ray marching, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 104.9 s | 104.6 s | 75.2 s | 2 | 836 | 0 | 11,292 | 7,712 | $0.2325 |
| 2 | 10.5 s | 10.2 s | 8.8 s | 4 | 11,565 | 836 | 674 | 406 | $0.1062 |
| 3 | 6.7 s | 6.5 s | 6.7 s | 4 | 703 | 12,401 | 490 | 0 | $0.0179 |
| **Total** | 122.2 s | 121.3 s |  | 10 | 13,104 | 13,237 | 12,456 | 8,118 | $0.3566 |
