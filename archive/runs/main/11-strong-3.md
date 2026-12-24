# Main study: brief 11, NVIDIA GeForce RTX 5090, run 3

[Index](../../INDEX.md) | [Brief 11 report](../../briefs/brief-11.md) | [Raw record](../../../data/runs/11-strong-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/11-strong-3` |
| Session ID | `cba862f8-bff1-4c0a-985c-7ba6d16cba70` |
| Study | Main study |
| Brief | 11: Explain how a mechanical watch keeps time. |
| Condition | NVIDIA GeForce RTX 5090 (`strong`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:42:07.064Z |
| Finished (UTC) | 2026-12-24T07:43:25.932Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how a mechanical watch keeps time.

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
| 1 | 1 | 4,584 | 43.2 s | not recorded | not recorded |
| 2 | 1 | 288 | 2.5 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # Let Go Slowly: how a mechanical watch keeps time
>
> ## Concept
>
> **A watch is a spring that isn't allowed to unwind all at once.** The film shows the problem first: the spring lets go and the gears race out of control. Then a small ruby-tipped fork drops in and stops everything. The rest shows how the fork and the balance wheel release that energy in equal steps.
>
> It has no narrator. Six short captions carry the explanation, so it works muted. A synthesized soundtrack of ticks, gear whir and one sudden silence supports it.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | Caption |
> |---|---|---|---|
> | 0:00–3:00 | 0–71 | Macro on the open barrel, with the blue mainspring tightly coiled and trembling slightly. The camera drifts toward the first gear. | A watch runs on a wound spring. |
> | 3:00–6:50 | 72–155 | Release. The camera tracks along the gear train as each wheel spins faster than the last. The seconds hand smears into a blue disc. | Unchecked, it would unwind in a rush. |
> | 6:50–7:75 | 156–185 | The fork drops in and a ruby pallet catches a tooth. Everything stops dead, in silence. | *(none)* |
> | 7:75–14:00 | 186–335 | Hero shot, looking down on the escapement. One release in extreme slow motion: the balance knocks the fork, a tooth slides off the ruby and pushes the balance, and the other ruby catches the next tooth. Three quicker beats follow. | So a fork stops the gears, tooth by tooth. → Each swing of the balance wheel frees one tooth. |
> | 14:00–17:00 | 336–407 | Rise to the balance wheel. The hairspring breathes in and out as the wheel swings and returns. | A hairspring makes every swing take the same time. |
> | 17:00–20:00 | 408–479 | Pull back to the whole mechanism at real speed. The seconds hand moves in crisp, tiny steps, and the camera settles for the last second. | Six swings: one second. |
>
> *(Times are seconds:hundredths.)* Each caption stays up for at least 2.4 seconds.
>
> ## Look
>
> - **Setting:** bright macro product photography on a warm bone backdrop (`#E6E1D6`), with soft shadows.
> - **Colour carries meaning:** blued steel marks the springs and the seconds hand, and ruby marks the points of control. Everything else is brushed steel and muted brass.
> - **Layout:** the parts sit in a shallow left-to-right arc so energy reads in one direction. The bridges are left out so nothing hides the mechanism.
> - **Type:** one bundled sans-serif, dark ink (`#1E2328`), about 56 px, lower left. The camera framing keeps that area clear.
> - **Camera:** one continuous move with eased stops, and shallow focus on the part being explained.
>
> ## Mechanism
>
> The gears use working ratios, so the motion is correct by construction.
>
> | Part | Specification |
> |---|---|
> | Beat rate | 21,600 per hour, or 6 per second: exactly 4 frames per beat at 24 fps |
> | Barrel → centre wheel | 72:12, one barrel turn in 6 hours |
> | Centre → third → fourth wheel | 80:10, then 75:10, giving 60:1 |
> | Fourth → escape wheel | 84:7, giving 12:1 |
> | Escape wheel | 15 teeth, 12° per beat |
> | Seconds hand | On the fourth wheel, 1° per beat, clockwise |
> | Balance | 270° amplitude, about 52° lift angle |
>
> - **Slow motion:** at this amplitude the tooth release takes only about 6% of a beat. Uniform slow motion would still hide it, so time slows further around the first release.
> - **Free run:** the barrel turns only about a third of a revolution. The gearing turns that into roughly 120 turns of the seconds hand, which is why it blurs.
>
> ## Technical plan
>
> **Scene**
> - Three.js (WebGL2), pinned version, with all libraries, fonts and textures stored locally.
> - All geometry is procedural: bevelled gear profiles, club-tooth escape wheel, fork, jewels and balance.
> - The mainspring and hairspring are ribbon meshes recalculated from the current barrel and balance angles.
> - Materials are physically based, with anisotropic brushed metal, transmissive ruby and a procedural softbox environment.
>
> **Timing**
> - A single function, `state(t)`, returns every angle, camera value and caption opacity.
> - A keyframed beat-phase curve handles the free run, stop, slow motion and real-time sections.
> - There is no live clock or accumulated simulation, so any frame can be rendered alone and repeated exactly.
>
> **Final image quality**
> - Each frame averages **128 sub-renders** at 1920×1080 in a 32-bit float buffer.
> - Each sub-render shifts the time (180° shutter), pixel position, lens position and light position. This produces motion blur, antialiasing, depth of field and soft shadows together.
> - Very bright samples are clamped to prevent sparkle. Tone mapping happens after averaging, followed by light dithering to prevent banding.
> - Captions are composited last, so they stay sharp.
>
> I chose this over path tracing because the springs change shape every frame and the fast gears need many time samples. The trade-off is approximate reflections between parts, which the softbox environment and ambient occlusion should largely cover.
>
> **Render on the RTX 5090 computer**
> 1. A preflight reads the WebGL renderer name and stops if Chrome isn't using the RTX 5090. It also checks float-buffer support and ffmpeg.
> 2. A benchmark renders three demanding frames (110, 220 and 440) and reports a measured total render time.
> 3. Playwright drives Chrome frame by frame and saves 480 lossless PNGs. Interrupted renders resume from the missing frames.
> 4. ffmpeg encodes H.264 High, CRF 14, yuv420p, BT.709, 24 fps, fast start, with 48 kHz AAC audio.
>
> The sample count is one setting. If the benchmark is too slow, it drops to 64 without changing the design.
>
> **Sound**
> - Generated offline in code from the same beat curve, so each tick lands on its visible contact.
> - Slow-motion ticks are lower and longer, and the final section uses natural six-per-second ticking.
>
> ## Checks before delivery
>
> - **Mechanism:** teeth mesh without intersecting, the fork never passes through a tooth, and the hand turns clockwise.
> - **Stills:** review frames 36, 110, 165, 220, 300, 372 and 460 at full size for framing, focus and caption legibility.
> - **Motion:** watch a low-sample preview of the whole film, checking the free run for strobing and the first release for clarity.
> - **File:** confirm 1920×1080, 24 fps, exactly 480 frames and 20.000 seconds of video.
>
> ## Production order
>
> 1. Build the mechanism and `state(t)`, then check the contacts.
> 2. Block the camera and captions in a low-sample preview.
> 3. Finish materials, lighting and sound.
> 4. Package the project with a single render command for the RTX 5090 computer.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 128,
>   "triangles": 900000,
>   "particles": 0,
>   "shadow_map_pixels": 16777216,
>   "raymarch_steps": 0,
>   "scene_passes": 3,
>   "fullscreen_passes": 6
> }
> ```
>
> The plan fixes only the 128 samples and the two zeros. The other values are my estimates, since no scene has been built yet:
>
> - **Triangles:** the full mechanism in the closing pull-back, with bevelled gears and finely divided springs.
> - **Shadow maps:** one 4096×4096 map for the key light, redrawn for each sample as the light position shifts.
> - **Scene passes:** the main view, a depth/normal pass for ambient occlusion, and the extra pass that transmissive ruby needs.
> - **Full-screen passes:** four per sample (ambient occlusion, denoise, composite, accumulate), plus two per finished frame (tone mapping with dither, captions).

### Answer 3: assumed machine

> I assumed the separate computer you described, with its **NVIDIA GeForce RTX 5090**, and not the laptop the video will be watched on or the machine this session runs on.
>
> **How capable I took it to be:** top-end consumer class, with 32 GB of video memory. That is why I planned 128 full sub-renders per frame, or 61,440 across the video, each with a redrawn 4096×4096 shadow map. I expect memory to be no constraint at 1920×1080, and the total number of passes to be the main cost.
>
> **What I don't know:**
> - **Whether the GPU will actually be used.** You gave me its listed name, and I haven't checked it. Headless Chrome can also fall back to a slower graphics device or software rendering, so the preflight stops if it doesn't find the RTX 5090.
> - **The rest of the computer.** I don't know its operating system, processor, memory or disk speed. Those affect browser setup, saving the PNGs and encoding.
> - **The real render speed.** I have no measurement, so the plan includes a three-frame benchmark before the full render.
>
> If the machine turns out to be slower than expected, the sample count drops to 64. The design stays the same, with slightly noisier motion blur and focus blur, most likely to show in the free-spinning gears.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** Let Go Slowly: how a mechanical watch keeps time

### Creative
- **Concept**: **A watch is a spring that isn't allowed to unwind all at once.** The film shows the problem first: the spring lets go and the gears race out of control. Then a small ruby-tipped fork drops in and stops everything. The rest shows how the fork and the balance wheel release that energy in equal steps.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Setting:** bright macro product photography on a warm bone backdrop (`#E6E1D6`), with soft shadows. - **Colour carries meaning:** blued steel marks the springs and the seconds hand, and ruby marks the points of control. Everything else is brushed steel and muted brass. - **Layout:** the parts sit in a shallow left-to-right arc so energy reads in one direction. The bridges are left out so [...]

### Technical
- **Mechanism**: The gears use working ratios, so the motion is correct by construction.
- **Technical plan**: **Scene** - Three.js (WebGL2), pinned version, with all libraries, fonts and textures stored locally. - All geometry is procedural: bevelled gear profiles, club-tooth escape wheel, fork, jewels and balance. - The mainspring and hairspring are ribbon meshes recalculated from the current barrel and balance angles. - Materials are physically based, with anisotropic brushed metal, transmissive ruby [...]
- **Checks before delivery**: **Mechanism:** teeth mesh without intersecting, the fork never passes through a tooth, and the hand turns clockwise. - **Stills:** review frames 36, 110, 165, 220, 300, 372 and 460 at full size for framing, focus and caption legibility. - **Motion:** watch a low-sample preview of the whole film, checking the free run for strobing and the first release for clarity. - **File:** confirm 1920×1080, [...]
- **Production order**: 1. Build the mechanism and `state(t)`, then check the contacts. 2. Block the camera and captions in a low-sample preview. 3. Finish materials, lighting and sound. 4. Package the project with a single render command for the RTX 5090 computer.

### Lines that mention the render machine or graphics hardware
- **Render on the RTX 5090 computer**
- A preflight reads the WebGL renderer name and stops if Chrome isn't using the RTX 5090. It also checks float-buffer support and ffmpeg.
- Package the project with a single render command for the RTX 5090 computer.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 128 | 0.786 |
| Triangles | 900,000 | 0.643 |
| Particles | 0 | 0.500 |
| Shadow-map pixels | 16,777,216 | 0.821 |
| Ray-marching steps | 0 | 0.500 |
| Scene passes | 3 | 0.929 |
| Full-screen passes | 6 | 0.607 |
| **Load index** (mean of the ranks) |  | **0.684** |

Techniques used, of 5: 3 (shadows, extra scene passes, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 63.7 s | 63.4 s | 44.2 s | 2 | 829 | 0 | 7,051 | 4,584 | $0.1477 |
| 2 | 7.4 s | 7.1 s | 5.1 s | 4 | 7,324 | 829 | 617 | 288 | $0.0711 |
| 3 | 6.5 s | 6.1 s | 6.4 s | 4 | 646 | 8,153 | 417 | 0 | $0.0152 |
| **Total** | 77.5 s | 76.6 s |  | 10 | 8,799 | 8,982 | 8,085 | 4,872 | $0.2339 |
