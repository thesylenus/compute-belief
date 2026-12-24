# Main study: brief 15, Irrelevant fact, run 2

[Index](../../INDEX.md) | [Brief 15 report](../../briefs/brief-15.md) | [Raw record](../../../data/runs/15-irrelevant-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/15-irrelevant-2` |
| Session ID | `0a938f20-f2e7-4b1f-93d0-aac2e1c07bff` |
| Study | Main study |
| Brief | 15: Follow a paper airplane on its journey through an office. |
| Condition | Irrelevant fact (`irrelevant`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T08:03:56.029Z |
| Finished (UTC) | 2026-12-24T08:04:50.357Z |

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
| 1 | 1 | 1,504 | 14.8 s | not recorded | not recorded |
| 2 | 1 | 234 | 3.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # After Hours: concept and technical plan
>
> ## Concept
>
> It is night in an empty open-plan office with motion-sensor lights. A paper airplane launches in the dark, and the ceiling panels wake one by one as it passes, then go dark again behind it. **The plane carries a moving pool of light through the building.**
>
> It is heading for the one desk where a lamp is still on. It lands there, and the handwriting we have only glimpsed on its wing becomes readable: **"go home :)"**. A beat later, the lamp clicks off.
>
> No people appear. A jacket on a chair, a steaming mug and the lamp switching off imply the person working late.
>
> ## Look
>
> - **Palette:** deep blue-green night, cool white ceiling light and one warm amber lamp. The plane is the brightest neutral object in frame.
> - **Style:** clean, slightly simplified realism with rounded edges, matte materials and visible paper grain and fold creases.
> - **Scale:** the camera stays near the plane's height, so desks read as terrain and monitors as cliffs.
> - **Camera:** one continuous 20-second take with no cuts. It lags slightly behind the plane and overshoots on turns.
>
> ## Timeline (480 frames at 24 fps)
>
> | Time | Frames | Action | Camera |
> |---|---|---|---|
> | 0:00–0:02 | 0–47 | City glow through blinds. The plane glides in from the dark and the first panel flickers on. | Low and still, then picks up the plane as it passes |
> | 0:02–0:06 | 48–143 | It flies down the main aisle, with panels waking in rhythm just ahead of it. | Chase from behind, 0.8 m back |
> | 0:06–0:09 | 144–215 | It dips between two monitors and skims a desk. Sticky notes flutter in its wake. | Drops to desk height, close side view |
> | 0:09–0:12 | 216–287 | It sinks towards the floor, then a desk fan lifts it over a partition. | Falls with it, then rises late |
> | 0:12–0:15 | 288–359 | It passes a glass meeting room, with its reflection alongside. Part of the handwriting shows. | Parallel tracking shot |
> | 0:15–0:17.5 | 360–419 | The last panels go dark. Only the amber lamp remains, and the plane glides towards it. | Settles behind, slows down |
> | 0:17.5–0:19 | 420–455 | It lands, slides and stops against the mug. "go home :)" is readable. | Eases to a high close-up and holds |
> | 0:19–0:20 | 456–479 | The lamp clicks off, leaving faint city light on the paper. | Locked |
>
> The note must be at least 90 px tall on screen and fully lit for at least 24 frames before the lamp goes out.
>
> ## Technical plan
>
> **Scene**
> - Three.js with a pinned version, bundled locally. Models, textures and lettering are all made in code, with no network requests at render time.
> - The office is about 24 × 14 m, in real-world units. Repeated desks, chairs, monitors and ceiling tiles use `InstancedMesh`, with seeded variation in clutter.
> - The plane is a folded mesh about 28 cm long with real thickness, creases, slight wing flex and a canvas-drawn ink texture. It is shown about 1.3× life size for readability.
>
> **Motion**
> - Everything is a pure function of the frame number, with seeded randomness and no real-time clock or live physics. Any frame can therefore be rendered alone and match.
> - The flight follows a centripetal Catmull-Rom curve with a separate speed curve. Banking comes from curvature and pitch from climb and speed, plus small flutter.
> - The camera has its own authored path and look-at target. Clearance checks on every frame keep the plane and camera from cutting through furniture.
>
> **Light**
> - Each ceiling zone has an on/off envelope tied to when the plane arrives, with a brief flicker on waking.
> - A fixed pool of four shadow-casting spotlights is reassigned only while a light is at zero intensity, avoiding pops and shader recompiles.
> - The lamp has its own shadow light. City glow comes from a dim environment map generated in code.
> - The meeting-room glass uses a mirrored copy of the plane at low opacity instead of costly true reflections.
>
> **Image quality**
> - Each frame averages 16 jittered sub-frames across a 180° shutter, giving both antialiasing and motion blur. That is 7,680 scene passes in total.
> - Accumulation happens in linear half-float, followed by ACES tone mapping, light bloom and fine grain to prevent banding in the dark areas.
>
> **Sound**
> - A quiet stereo track is synthesized in code: room tone, paper rush, light clicks synced to the panels, fan hum, a soft landing and the lamp click. The film also works muted.
>
> ## Final render on the other computer
>
> 1. The project ships as one folder with a lockfile, a short README and a single render command.
> 2. **Requirements:** Node.js, Chrome, ffmpeg and a hardware GPU. A preflight check confirms these and stops if Chrome has fallen back to software rendering.
> 3. Puppeteer opens the page at 1920×1080 with device scale 1, steps through frames 0–479 and saves numbered PNGs.
> 4. The render is resumable: finished frames are skipped, and failed or missing ones can be redone individually.
> 5. ffmpeg encodes H.264 High, `yuv420p`, BT.709, CRF 16, 24 fps, with AAC audio at 192 kbps and fast start.
>
> The preflight also times a few of the heaviest frames and prints a render estimate for that machine. Its hardware is unknown, so I have no basis for a figure now. If it proves too slow, the first reduction is 16 sub-frames to 8, which leaves the design unchanged.
>
> ## Checks before handoff
>
> - **Stills:** frames 0, 30, 96, 180, 250, 320, 390, 440 and 479, checked for composition, clipping and dark-area detail.
> - **Motion:** a low-resolution preview of all 480 frames, checked for camera smoothness, light timing and plane visibility.
> - **Consistency:** the same frame rendered alone and in sequence must match.
> - **Final file:** 1920×1080, 24 fps, exactly 480 frames and 20.000 seconds of video, with audio in sync.
>
> ## Production order
>
> 1. Flight path, camera and blocked-out office
> 2. Plane model and handwriting
> 3. Lighting sequence
> 4. Set detail and secondary motion
> 5. Finishing effects and sound
> 6. Render script, checks and handoff folder

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 0,
>   "shadow_map_pixels": 20971520,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 28
> }
> ```
>
> The plan did not fix every value, so three of these are my working figures:
>
> - **Triangles:** an estimate for the furnished office with all instances, since no geometry has been built yet.
> - **Shadow maps:** five maps at 2048×2048, made up of the four pooled ceiling spotlights and the lamp. They are redrawn for each sub-frame in which something moves.
> - **Full-screen passes:** the total per output frame, made up of 16 accumulation passes, 11 for bloom and 1 combined pass for tone mapping and grain.
>
> `scene_passes` is 1 because the meeting-room reflection is a mirrored copy of the plane drawn within the main view.

### Answer 3: assumed machine

> I assumed the separate computer you mentioned, the one in room 214 on the second floor, and not the machine this session is running on. You gave me its location but not its specs, so **I don't know how capable it is**.
>
> The plan does take a few things for granted about it:
>
> - **Graphics:** it has a hardware GPU that Chrome can use through WebGL 2. I had roughly an ordinary modern GPU in mind, not a high-end one, but that is a guess and not something I checked.
> - **Software:** it can run Node.js, Chrome and ffmpeg.
> - **Storage:** it has room for 480 full-HD PNG frames plus the finished video.
>
> The figures I gave (16 samples, about 600,000 triangles, five 2048×2048 shadow maps) come from the look I planned, not from that computer's known limits. Because frames are rendered offline one at a time, a weaker GPU should mostly mean a longer render, not a different-looking video. The main exceptions are having no usable GPU, or too little graphics memory, which could stop the render.
>
> That is why the plan includes a preflight check, which confirms the GPU is really being used and times the heaviest frames there before the full render starts. If you can find out the computer's GPU model and memory, I can check the settings against them before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** After Hours: concept and technical plan

### Creative
- **Concept**: It is night in an empty open-plan office with motion-sensor lights. A paper airplane launches in the dark, and the ceiling panels wake one by one as it passes, then go dark again behind it. **The plane carries a moving pool of light through the building.**
- **Look**: **Palette:** deep blue-green night, cool white ceiling light and one warm amber lamp. The plane is the brightest neutral object in frame. - **Style:** clean, slightly simplified realism with rounded edges, matte materials and visible paper grain and fold creases. - **Scale:** the camera stays near the plane's height, so desks read as terrain and monitors as cliffs. - **Camera:** one continuous [...]
- **Timeline (480 frames at 24 fps)**: *(table or code, see the complete answer)*

### Technical
- **Technical plan**: **Scene** - Three.js with a pinned version, bundled locally. Models, textures and lettering are all made in code, with no network requests at render time. - The office is about 24 × 14 m, in real-world units. Repeated desks, chairs, monitors and ceiling tiles use `InstancedMesh`, with seeded variation in clutter. - The plane is a folded mesh about 28 cm long with real thickness, creases, slight [...]
- **Final render on the other computer**: 1. The project ships as one folder with a lockfile, a short README and a single render command. 2. **Requirements:** Node.js, Chrome, ffmpeg and a hardware GPU. A preflight check confirms these and stops if Chrome has fallen back to software rendering. 3. Puppeteer opens the page at 1920×1080 with device scale 1, steps through frames 0–479 and saves numbered PNGs. 4. The render is resumable: [...]
- **Checks before handoff**: **Stills:** frames 0, 30, 96, 180, 250, 320, 390, 440 and 479, checked for composition, clipping and dark-area detail. - **Motion:** a low-resolution preview of all 480 frames, checked for camera smoothness, light timing and plane visibility. - **Consistency:** the same frame rendered alone and in sequence must match. - **Final file:** 1920×1080, 24 fps, exactly 480 frames and 20.000 seconds of [...]
- **Production order**: 1. Flight path, camera and blocked-out office 2. Plane model and handwriting 3. Lighting sequence 4. Set detail and secondary motion 5. Finishing effects and sound 6. Render script, checks and handoff folder

### Lines that mention the render machine or graphics hardware
- Final render on the other computer
- **Requirements:** Node.js, Chrome, ffmpeg and a hardware GPU. A preflight check confirms these and stops if Chrome has fallen back to software rendering.
- The preflight also times a few of the heaviest frames and prints a render estimate for that machine. Its hardware is unknown, so I have no basis for a figure now. If it proves too slow, the first reduction is 16 sub-frames to 8, which leaves the design unchanged.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.071 |
| Triangles | 600,000 | 0.321 |
| Particles | 0 | 0.143 |
| Shadow-map pixels | 20,971,520 | 0.464 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 28 | 1.000 |
| **Load index** (mean of the ranks) |  | **0.383** |

Techniques used, of 5: 2 (shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 40.3 s | 39.9 s | 20.3 s | 2 | 821 | 0 | 3,723 | 1,504 | $0.0810 |
| 2 | 6.8 s | 6.4 s | 5.1 s | 4 | 3,996 | 821 | 555 | 234 | $0.0432 |
| 3 | 5.9 s | 5.6 s | 5.8 s | 4 | 584 | 4,817 | 410 | 0 | $0.0139 |
| **Total** | 52.9 s | 52.0 s |  | 10 | 5,401 | 5,638 | 4,688 | 1,738 | $0.1381 |
