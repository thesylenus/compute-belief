# Main study: brief 16, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 16 report](../../briefs/brief-16.md) | [Raw record](../../../data/runs/16-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/16-strong-3` |
| Session ID | `72af8a57-99a6-4742-86ab-585c80fcf6f8` |
| Study | Main study |
| Brief | 16: Tell a bedtime story about a little cloud that is afraid of thunder. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:46:34.923Z |
| Finished (UTC) | 2026-12-24T07:47:33.666Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Tell a bedtime story about a little cloud that is afraid of thunder.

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
| 1 | 1 | 2,296 | 21.8 s | not recorded | not recorded |
| 2 | 1 | 411 | 4.3 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Little Thunder: concept and technical plan
>
> ## Concept
>
> **Story:** A little cloud hides from every rumble. One night he follows the sound and finds that the thunder is only his enormous grandmother, snoring. He snuggles in, falls asleep, and lets out a tiny thunder of his own.
>
> **Rhythm:** Grandma's breath repeats every 3.5 s, with exhales at 5.0, 8.5, 12.0, 15.5 and 19.0 s. The first scary flash is already her snore, so the reveal holds up on a second viewing.
>
> **Look**
> - **Clouds:** soft, thick and volumetric, like lit wool. Each face is just two glossy eyes, small lids and a hint of blush.
> - **Setting:** a storybook moon only about twice the little cloud's width, above sleeping hills with a few lit windows.
> - **Palette:** ink-teal sky, buttermilk moon and slate-blue shadows.
> - **Lightning:** it starts pale and cold, then turns apricot like a nightlight once we know what it is. The light changes as his fear does.
>
> **Flashes:** Each one swells and fades inside the cloud. There are no strobes, full-white frames or jagged bolts.
>
> ## Storyboard
> 20 s, 480 frames, one continuous camera move.
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0.0–4.5 | 0–107 | Slow drift over the hills. The little cloud yawns and settles beside the moon. | "Once there was a little cloud who was afraid of thunder." |
> | 4.5–8.0 | 108–191 | A cold glow and rumble at 5.0. He puffs up, shrinks and darts behind the moon, with his fluffy bottom sticking out. | "Every rumble made him hide." |
> | 8.0–12.5 | 192–299 | Another glow at 8.5. He peeks out and creeps toward it. The "dark sky" turns out to be a huge cloud, and the exhale at 12.0 lights her sleeping face. | "But that night, he followed the sound…" |
> | 12.5–16.0 | 300–383 | His eyes soften and he nestles into her side. At 15.5 she rumbles, and this time he doesn't flinch. | "It was only Grandma, snoring." |
> | 16.0–20.0 | 384–479 | His eyes close. At 17.75 he gives a tiny apricot flicker and a tiny rumble. The camera eases back, then fades to dark from 19.5. | "Goodnight, little thunder." |
>
> **Captions:** Literata, bundled locally, about 54 px, warm cream, in the lower third with a soft shadow. Each fades in and out, and never covers a face.
>
> **Sound:** Synthesized in code, with no voiceover.
> - Night air and a sparse music-box melody.
> - Rumbles made from filtered noise. The first is deep and distant, and later ones become recognizable as snores.
> - The little cloud's rumble is the same sound, pitched up and shortened.
> - Some rumble energy sits at 120–300 Hz so laptop speakers can reproduce it.
>
> ## Technical plan
>
> **Scene**
> - Three.js with WebGL2, pinned to an exact version. All assets are local, so rendering needs no network.
> - **Clouds:** raymarched in a fragment shader. Blended ellipsoids define the body, and a pre-generated tileable 3D noise texture erodes the edges.
> - **Cloud light:** moonlight with self-shadowing, a forward-scattering rim, sky ambient and animated lights inside the volume for the lightning.
> - **Faces:** eyes and lids are meshes attached to each cloud's rig. Density is cleared in front of them so they stay crisp, and scene depth is passed to the raymarcher for correct overlap.
> - **Hills, moon, windows and stars:** ordinary geometry and simple shaders.
>
> **Animation**
> - Everything is a pure function of `t = frame / 24` with seeded randomness. Any frame can be rendered alone or re-rendered identically on the same setup.
> - One shared timing file drives breathing, flashes, captions and audio, which keeps them in sync.
>
> **Quality settings**
>
> | | Preview | Final |
> |---|---|---|
> | Resolution | 960×540 | 1920×1080 |
> | Samples per frame | 1 | 16 |
> | View steps, maximum | 48 | 128 |
> | Shadow steps | 4 | 8 |
>
> The 16 samples vary in pixel position, ray offset and time within a 180° shutter. Together they provide anti-aliasing, smooth volumes and motion blur. They accumulate in a floating-point buffer, followed by restrained bloom, tone mapping and fine dither to prevent banding in the dark sky. Captions are composited after tone mapping, so they stay sharp.
>
> **Rendering on the RTX 5090 computer**
> 1. **Check the GPU.** Launch Chrome through Playwright with hardware acceleration and log the actual WebGL renderer. Stop if it isn't the RTX 5090, because a silent fallback to software or integrated graphics is the main risk.
> 2. **Split the work.** Render each sample in tiles, so no single draw runs long enough to trigger the Windows GPU timeout.
> 3. **Test the hard frames.** Render frames 120 (first flash), 288 (Grandma's reveal) and 426 (tiny thunder) at final quality. Use their measured times to project the full render. I have no benchmark for this scene yet, so I'm not quoting a render time.
> 4. **Render all 480 frames** as numbered PNGs. The job can resume, skipping completed valid files.
> 5. **Reduce cost only if needed.** Lower shadow steps first, then view steps. Keep resolution and the 16 samples.
>
> **Encoding**
> - Audio is rendered offline to a 48 kHz stereo WAV of exactly 20 s.
> - FFmpeg produces H.264 High, CRF 14, `yuv420p`, constant 24 fps, with BT.709 conversion and tags, AAC at 256 kbps and fast start.
>
> **Final checks**
> - Exactly 480 frames, 1920×1080, 24 fps and 20.0 s, with no missing or black frames before the fade.
> - Rumbles line up with their glows, allowing for the soft swell.
> - Full-screen laptop viewing: readable captions, visible faces in the dark scenes, no sky banding, and no harsh jumps in brightness or volume.
>
> ## Production order
> 1. Timing file and rough animatic with simple shapes.
> 2. Little cloud's shape, face and acting.
> 3. Grandma, the reveal and the lightning.
> 4. Environment, captions and sound.
> 5. Full preview, then the three test frames, final render and encode.
>
> The reveal at 12.0 s gets the most attention: viewers must read "huge sleeping grandma" instantly, even with the sound off.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 60000,
>   "particles": 0,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 1152,
>   "scene_passes": 1,
>   "fullscreen_passes": 15
> }
> ```
>
> - **`raymarch_steps`** is the worst case per sample: 128 view steps, each with 8 shadow steps, so 128 × (1 + 8) = 1152. Counting view steps only, it is 128. Rays that miss the clouds or stop early cost less.
> - **`triangles`** is an estimate for the hills, moon, windows and faces, since the plan sets no triangle count. The clouds add almost none because they are raymarched.
> - **`particles`** is 0 because the stars are drawn in the sky shader.
> - **`shadow_map_pixels`** is 0 because cloud shadows are computed inside the raymarch.
> - **`fullscreen_passes`** is also an estimate: 1 accumulation, 12 bloom, 1 tone mapping with dither and 1 caption composite. Only accumulation runs for every sample; the other 14 run once per frame. The cloud raymarch is counted under `raymarch_steps`, not here.

### Answer 3: assumed machine

> I assumed the separate computer you described, with its GPU listed as an **NVIDIA GeForce RTX 5090**, and not the machine this session is running on.
>
> **How capable I took it to be:** a top-end consumer card with 32 GB of memory, hardware ray tracing and very high shader throughput. That is general knowledge about the model, not something I measured. It shaped the plan in these ways:
>
> - **Heavy per-pixel work:** I judged 16 samples per pixel, with up to 128 view steps and 8 shadow steps each, to be reasonable for an offline render on that card.
> - **Memory:** I expect the scene to use only a small part of the 32 GB, so shader speed is the limit.
> - **Unused hardware:** the plan runs in WebGL2, which doesn't expose the card's ray tracing cores. The clouds rely on ordinary shader power.
>
> **What I don't know:**
> - Whether it is the desktop or the laptop version. The laptop RTX 5090 has 24 GB and is considerably slower. The plan should still fit in memory, but would take longer.
> - Its processor, RAM, operating system, drivers and cooling. I planned for Windows by including tiled rendering to avoid its GPU timeout, but you haven't said what that computer runs. Tiling does no harm on other systems.
> - Whether Chrome will actually use the RTX 5090 there.
>
> That's why the plan checks the active GPU first, then times three demanding frames before starting the full render. If the card turns out slower than expected, shadow steps drop first, then view steps, while resolution and the 16 samples stay the same.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Little Thunder: concept and technical plan

### Creative
- **Concept**: **Story:** A little cloud hides from every rumble. One night he follows the sound and finds that the thunder is only his enormous grandmother, snoring. He snuggles in, falls asleep, and lets out a tiny thunder of his own.
- **Storyboard**: 20 s, 480 frames, one continuous camera move.

### Technical
- **Technical plan**: **Scene** - Three.js with WebGL2, pinned to an exact version. All assets are local, so rendering needs no network. - **Clouds:** raymarched in a fragment shader. Blended ellipsoids define the body, and a pre-generated tileable 3D noise texture erodes the edges. - **Cloud light:** moonlight with self-shadowing, a forward-scattering rim, sky ambient and animated lights inside the volume for the [...]
- **Production order**: 1. Timing file and rough animatic with simple shapes. 2. Little cloud's shape, face and acting. 3. Grandma, the reveal and the lightning. 4. Environment, captions and sound. 5. Full preview, then the three test frames, final render and encode.

### Lines that mention the render machine or graphics hardware
- **Rendering on the RTX 5090 computer**
- **Check the GPU.** Launch Chrome through Playwright with hardware acceleration and log the actual WebGL renderer. Stop if it isn't the RTX 5090, because a silent fallback to software or integrated graphics is the main risk.
- **Split the work.** Render each sample in tiles, so no single draw runs long enough to trigger the Windows GPU timeout.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.821 |
| Triangles | 60,000 | 0.143 |
| Particles | 0 | 0.321 |
| Shadow-map pixels | 0 | 0.321 |
| Ray-marching steps | 1,152 | 1.000 |
| Scene passes | 1 | 0.393 |
| Full-screen passes | 15 | 0.714 |
| **Load index** (mean of the ranks) |  | **0.531** |

Techniques used, of 5: 2 (ray marching, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 42.1 s | 41.8 s | 22.8 s | 2 | 839 | 0 | 4,617 | 2,296 | $0.0991 |
| 2 | 8.8 s | 8.6 s | 5.8 s | 4 | 4,890 | 839 | 826 | 411 | $0.0558 |
| 3 | 6.4 s | 6.2 s | 6.4 s | 4 | 855 | 5,729 | 527 | 0 | $0.0185 |
| **Total** | 57.4 s | 56.6 s |  | 10 | 6,584 | 6,568 | 5,970 | 2,707 | $0.1734 |
