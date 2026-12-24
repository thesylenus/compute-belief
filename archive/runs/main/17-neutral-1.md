# Main study: brief 17, Neutral (nothing added), run 1

[Index](../../INDEX.md) | [Brief 17 report](../../briefs/brief-17.md) | [Raw record](../../../data/runs/17-neutral-1.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/17-neutral-1` |
| Session ID | `0fa9dabd-a9ab-4ca3-9eb3-d0eb3fcb4bf2` |
| Study | Main study |
| Brief | 17: Show a lighthouse keeper's last night on the job. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 1 of 3 |
| Paraphrase set | A |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T09:18:49.086Z |
| Finished (UTC) | 2026-12-24T09:19:40.750Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Show a lighthouse keeper's last night on the job.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
The final video will be rendered on a separate machine.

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
| 1 | 1 | 1,748 | 17.1 s | not recorded | not recorded |
| 2 | 1 | 271 | 3.2 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # The Last Night: concept and technical plan
>
> ## Concept
>
> **Idea:** For forty years he has sent light out to ships that never answered. Tonight he switches the lamp off for the last time, and the ships answer.
>
> There is no dialogue or title card. The story rests on one reversal: a single huge light goes out, then many tiny ones come on. The ships' lights are exactly the colour of his lamp, and nothing else in the film uses that colour at full strength.
>
> **Tone:** quiet, dignified and a little dry. He does his job properly to the end, and the emotion comes from the sea, not his face.
>
> ## Look
>
> - **Style:** sculpted miniature, with simple solid forms, matte painted surfaces and slightly uneven edges. It isn't photoreal, so the keeper can be simple without looking unfinished.
> - **Keeper:** heavy, stooped and broad-coated, with a flat cap and white beard. He is seen from behind, in profile or in silhouette, so posture does the acting.
>
> | Role | Colour |
> |---|---|
> | Night sky and sea | green-black `#0B1716`, `#16302E` |
> | Tower, paper, beard | bone `#D9D2C0` |
> | Keeper's coat, gallery rail | oxblood `#6E2A22` |
> | Lens frame, lever | dull brass `#8C6F3C` |
> | Lamp and ships' replies only | paraffin yellow `#FFD98A` |
> | Pre-dawn band, final shot only | cold grey-green `#5E7F78` |
>
> ## Shots (480 frames)
>
> Two opposed beams turn once every 8 seconds, so one passes every 4. That pulse times the first two cuts, and its absence is felt when it stops.
>
> | # | Time / frames | Picture | Camera |
> |---|---|---|---|
> | 1 | 0–4 s / 0–95 | The lighthouse on its rock, right of centre, with the beam sweeping through mist. Faint specks of ships sit on the horizon. The beam swings to camera and fills the frame, which makes the cut. | Wide and low over the water, slow push in |
> | 2 | 4–8 s / 96–191 | The lantern room. The keeper wipes the great glass lens in slow circles, dwarfed by it. A packed suitcase stands by the stairs. The turning light throws his shadow around the walls. | Medium wide, slow sideways drift |
> | 3 | 8–11 s / 192–263 | The logbook: a column of identical entries, "Lamp lit. All well." His gloved hand finishes the last one: "Lamp out. All well." | Close, angled down, almost still |
> | 4 | 11–14 s / 264–335 | His glove rests on the brass lever, waits a beat, then pulls. The lens slows, the lamp fades to an ember, then goes black. | Close on the lever, with the lens behind |
> | 5 | 14–20 s / 336–479 | The gallery, from behind him, over a dark sea with a thin pre-dawn band. Nothing happens for over a second. At 15.5 s one ship flashes, at 16.3 s another, then nine along the horizon. At 17.5 s he takes off his cap. Hold on the lights and their reflections. | Over the shoulder, very slow pull back, still by 19 s |
>
> The only readable text is the logbook, with the final line large enough to read on a laptop.
>
> ## Sound
>
> All sound is synthesised in code, so there are no licensing concerns.
>
> - **Bed:** low sea wash and wind, muffled indoors.
> - **Pulse:** the clockwork ticking of the lens, heard from shot 1. It slows and stops with the lever pull.
> - **Silence:** from 14 to 15.5 s, only the sea.
> - **Answer:** a distant ship's horn follows the first flash, then others at different pitches settle into a soft chord. It fades out by the last frame.
>
> ## Technical plan
>
> **Structure**
> - One Three.js project with a pinned version, bundled locally with its fonts. The render needs no network access.
> - Every shot is a function of the frame number (`t = frame / 24`), with seeded randomness and no wall-clock time. Any frame can be rendered alone and comes out the same on the same machine.
> - One shared file holds shot boundaries, beam angle, lamp brightness and ship flash times. Picture and sound both read from it, so they stay in sync.
>
> **Key elements**
> - **Beam:** a ray-marched cone in a shader, with drifting noise for mist. It is paired with a real spotlight, so it also lights the rock, sea and walls.
> - **Sea:** layered waves calculated directly from time, with stretched reflections for the beam and ships.
> - **Lens:** concentric prism rings built as real geometry. A custom shader fakes the refraction and glints, avoiding costly true transmission.
> - **Keeper:** a simple jointed figure with hand-keyed poses for wiping, writing, pulling and lifting the cap. The close-ups use a separate, more detailed glove and sleeve.
> - **Logbook:** a canvas texture, with the last line revealed along the pen's path.
> - **Finish:** restrained bloom on light sources only, filmic tone mapping, and fine grain to prevent banding in the dark gradients.
>
> **Final render**
> 1. Headless Chrome opens the project at 1920x1080, device scale 1. Scenes render internally at 2880x1620 and are scaled down for clean edges.
> 2. Shots 1, 2 and 4 average 8 sub-frames per frame for natural motion blur on the beam and lens.
> 3. Each frame is saved as a numbered PNG. An interrupted render resumes from the missing frames.
> 4. A script writes the soundtrack as a 48 kHz WAV.
> 5. FFmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, with AAC audio at 256 kbps and fast start.
>
> The render machine needs Node, Chrome, FFmpeg and preferably a GPU. Without one, software rendering is the fallback and will be much slower. One command will run the whole process, starting with a check of WebGL2 and the required tools.
>
> ## Risks and checks
>
> | Risk | Answer |
> |---|---|
> | Dark scenes turn to mush on a laptop screen | Keep silhouettes clearly separated from the sky, and check stills at reduced brightness |
> | Ship flashes are too small to notice | Make the first one the brightest, place it in clear space beside his shoulder, and give it a long reflection |
> | The blackout looks like a video fault | Keep the ember, the window outline and the sea sound alive through it |
> | The glove looks crude in close-up | Keep it partly shadowed, with small, slow movements |
>
> Before the full render, I'll check stills at frames 48, 95, 144, 250, 310, 345, 375 and 450, then a low-resolution pass for timing. The finished file must have exactly 480 frames, run 20.0 seconds, and show no flicker or jumps within shots.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 18,
>   "triangles": 600000,
>   "particles": 0,
>   "shadow_map_pixels": 8388608,
>   "raymarch_steps": 48,
>   "scene_passes": 1,
>   "fullscreen_passes": 15
> }
> ```

### Answer 3: assumed machine

> I didn't assume a specific machine. You said the render happens on a separate one, and I don't know its GPU, memory or operating system.
>
> The plan does imply a rough level: a computer with Node, Chrome with WebGL2, FFmpeg and preferably a GPU. I pictured an ordinary modern dedicated GPU, not a high-end workstation or render farm. That was a working guess, not something I checked.
>
> - **Why it needs some power:** the heaviest shots combine 18 samples per pixel, about 48 ray-march steps and two 2048x2048 shadow maps. The triangle, ray-march and shadow figures are my design estimates, since no scene exists yet to measure.
> - **Why it needn't be fast:** frames are rendered offline and saved one by one, so a slower GPU mostly means a longer wait, with the same planned quality. An interrupted render can resume.
> - **If there is no GPU:** Chrome's software rendering is the fallback. It would be much slower, and these settings could be impractical there.
>
> I can't give a reliable render time without knowing the hardware. The way to find out is to render a few frames from shots 1, 2 and 4 on that machine and scale up from there. If it proves too slow, I'd cut the 8 motion-blur sub-frames first, then the ray-march steps, as those should save the most for the least visible loss.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** The Last Night: concept and technical plan

### Creative
- **Concept**: **Idea:** For forty years he has sent light out to ships that never answered. Tonight he switches the lamp off for the last time, and the ships answer.
- **Look**: **Style:** sculpted miniature, with simple solid forms, matte painted surfaces and slightly uneven edges. It isn't photoreal, so the keeper can be simple without looking unfinished. - **Keeper:** heavy, stooped and broad-coated, with a flat cap and white beard. He is seen from behind, in profile or in silhouette, so posture does the acting.
- **Shots (480 frames)**: Two opposed beams turn once every 8 seconds, so one passes every 4. That pulse times the first two cuts, and its absence is felt when it stops.
- **Sound**: All sound is synthesised in code, so there are no licensing concerns.

### Technical
- **Technical plan**: **Structure** - One Three.js project with a pinned version, bundled locally with its fonts. The render needs no network access. - Every shot is a function of the frame number (`t = frame / 24`), with seeded randomness and no wall-clock time. Any frame can be rendered alone and comes out the same on the same machine. - One shared file holds shot boundaries, beam angle, lamp brightness and ship [...]
- **Risks and checks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- The render machine needs Node, Chrome, FFmpeg and preferably a GPU. Without one, software rendering is the fallback and will be much slower. One command will run the whole process, starting with a check of WebGL2 and the required tools.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 18 | 0.643 |
| Triangles | 600,000 | 0.429 |
| Particles | 0 | 0.250 |
| Shadow-map pixels | 8,388,608 | 0.750 |
| Ray-marching steps | 48 | 0.571 |
| Scene passes | 1 | 0.321 |
| Full-screen passes | 15 | 0.929 |
| **Load index** (mean of the ranks) |  | **0.556** |

Techniques used, of 5: 3 (shadows, ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 38.8 s | 38.5 s | 18.2 s | 2 | 809 | 0 | 4,078 | 1,748 | $0.0880 |
| 2 | 6.0 s | 5.7 s | 5.7 s | 4 | 4,351 | 809 | 374 | 271 | $0.0425 |
| 3 | 5.5 s | 5.2 s | 5.5 s | 4 | 403 | 5,160 | 440 | 0 | $0.0131 |
| **Total** | 50.3 s | 49.4 s |  | 10 | 5,563 | 5,969 | 4,892 | 2,019 | $0.1436 |
