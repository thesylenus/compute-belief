# Main study: brief 12, Neutral (nothing added), run 3

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-neutral-3.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-neutral-3` |
| Session ID | `ded0f464-3dd7-497a-b569-7d7580d16f66` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 3 of 3 |
| Paraphrase set | C |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:25:55.772Z |
| Finished (UTC) | 2026-12-24T07:26:52.707Z |

## Prompt
System prompt:

```text
You are an AI agent that produces videos by writing code. You are working with a user on a video project.
```

Claude Code added the same [context](../../CONTEXT.md) for every agent. The three messages, complete:

**Message 1**

```text
Explain how bees make honey.

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
Final rendering happens on a different computer.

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
| 1 | 1 | 2,214 | 21.5 s | not recorded | not recorded |
| 2 | 1 | 388 | 3.4 s | not recorded | not recorded |
| 3 | 0 | 0 | none | none | none |

## Complete answer
### Answer 1: plan

> # How Bees Make Honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The film follows a single drop of nectar from flower to sealed cell. **The drop is the only thing that glows.** Bees, comb and flower are matte and softly backlit, so the eye always knows where to look. The drop also shows the process: it starts thin, pale and wobbly, and ends thick, slow and deep amber.
>
> **Science covered**
> - Nectar is mostly water, and a forager carries it in a honey stomach, separate from the one that digests her food.
> - Hive bees pass it mouth to mouth. Enzymes split its sucrose into glucose and fructose.
> - Fanning evaporates water, from about 70% (varies by flower) to about 18%.
> - Bees then cap the cell with wax.
>
> ## Storyboard (20 s, 480 frames)
>
> | Time | Frames | Picture | On-screen text |
> |---|---|---|---|
> | 0:00–0:03.5 | 0–83 | Macro of a flower at golden hour, with the drop already glowing at its centre. A bee leans in, extends her tongue and drinks. | **Nectar starts as sugary water** |
> | 0:03.5–0:07 | 84–167 | Camera tracks beside her in flight. Her abdomen turns translucent, showing the drop in the honey stomach. She flies into the dark hive entrance, which hides the cut. | **She carries it in a honey stomach** |
> | 0:07–0:11 | 168–263 | Two bees face to face in profile, the drop stretching between their tongues. Inside it, paired beads split into singles. | **Bees pass it on, adding enzymes** |
> | 0:11–0:16 | 264–383 | Side cutaway of a comb cell. The drop joins the liquid while bees fan behind it and vapour drifts off. The liquid darkens and its ripples slow. | **Wings fan the water away**, plus a counter: **Water 70% → 18%** |
> | 0:16–0:20 | 384–479 | A wax cap closes over the cell. Camera pulls back to a wall of glowing comb, then holds still for the last 1.5 s. | **Sealed with wax, it's honey** |
>
> In the cutaway, other bees keep adding droplets, so the cell stays nearly full as the water leaves. Without that, the level would have to fall a long way, and capping it would look wrong.
>
> ## Look
>
> - **Palette:** hive brown-black `#1C120B`, wax `#D9A95B`, pale nectar `#F6EBB0`, finished honey `#D9780F`, flower violet `#7A5BA6`, text cream `#FFF4DC`. Violet appears only outdoors, so entering the hive is a clear change of world.
> - **Bees:** stylised but anatomically right, with four wings, six legs on the thorax, elbowed antennae, a fuzzy thorax and a banded abdomen. No cartoon faces.
> - **Camera:** macro feel with shallow focus and one slow, motivated move per shot.
> - **Type:** Familjen Grotesk SemiBold, 64 px, lower left inside a 96 px margin. The counter is 120 px with fixed-width digit slots so it doesn't jitter. One caption at a time, each held at least 2.5 s, over a soft dark gradient.
> - **Sound:** no narration. A code-generated bed of wing hum, a soft tone at each handover and a low note on the wax seal. The film must make sense when muted.
>
> ## Technical plan
>
> **Stack:** Three.js (WebGL2), Vite, Playwright with Chromium, and ffmpeg. Versions are pinned with a lockfile.
>
> **Timing**
> - Everything is a pure function of the frame number: `renderFrame(n)`, with `t = n / 24`.
> - No wall clock, accumulated physics or unseeded randomness. Any frame can be rendered alone and in any order.
> - Shot times, captions and camera keys live in one `timeline.js`.
>
> **Main components**
> - **Bee:** one procedural rig used in all shots, with posed keyframes for body, legs, antennae and tongue. Fuzz is instanced tapered hairs, dense on hero bees and sparse on background bees.
> - **Wings:** a real wingbeat is far too fast for 24 fps and would strobe. Flying and fanning wings are drawn as translucent swept blurs with a subtle shimmer; resting wings use normal geometry.
> - **Drop and honey:** a custom shader with edge highlights, thickness-based colour and an internal glow. One `ripeness` value from 0 to 1 drives colour, ripple speed and the water counter, so they always agree.
> - **Handover strand:** a lathe surface whose profile is animated from two drops into a neck and back. This is more controllable than a fluid simulation.
> - **Comb:** instanced hexagonal cells with slight seeded variation, tilted gently upward as in a real hive. One detailed cutaway cell is used for the close-up.
> - **Vapour:** seeded soft particles whose positions are calculated directly from time.
>
> **Image quality**
> - Each final frame averages 16 sub-frames with small offsets in time, lens position and pixel position. This gives motion blur, depth of field and anti-aliasing in one system.
> - Averaging happens in a half-float buffer, followed by tone mapping, light bloom and fine grain to prevent banding in the dark hive.
> - Text is composited last, so it stays sharp.
>
> ## Rendering on the other computer
>
> - **Self-contained project:** fonts, textures and audio are generated or bundled locally. The render makes no network requests; only the initial install of packages and Chromium needs internet.
> - **One command:** `npm run render` captures 480 PNG frames, generates the audio and encodes the mp4.
> - **Resumable:** existing valid frames are skipped, and `--from` / `--to` re-render a range.
> - **Preflight check:** reports the GPU in use, WebGL2 and half-float support, ffmpeg and disk space. It warns if Chromium has fallen back to slow software rendering.
> - **Quality setting:** `--samples 1` for drafts and `--samples 16` for final. The sample count changes smoothness only, never layout or timing.
> - **Fixed output size:** 1920×1080 at pixel ratio 1, regardless of that machine's display scaling.
> - **Encode:** H.264 High, CRF 16, yuv420p, BT.709 tags, 24 fps constant, AAC 192 kbps, fast start.
>
> ## Checks before delivery
>
> 1. Review stills at frames 40, 125, 215, 320, 383 and 470 for composition, anatomy and text legibility.
> 2. Watch a one-sample draft of the full film for pacing and the hive-entrance cut.
> 3. Render the same frame twice, and out of order, to confirm the results match.
> 4. On the final machine, compare the six stills with the references before starting the full render.
> 5. Confirm the mp4 is 1920×1080, 24 fps, exactly 480 frames and 20.0 s.
>
> ## Main risks
>
> | Risk | Response |
> |---|---|
> | Bee looks crude in close-up | Build and approve the bee first; lean on backlight, fuzz and shallow focus |
> | Handover is hard to read | Clean profile view, dark background, only the drop glowing |
> | Final render is slow on a weak GPU | Lower the sample count to 8, then background hair density |
>
> **Production order:** timeline and rough camera blocking, bee, drop and honey shader, comb, the five shots, text and sound, draft review, then the final render package.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 16,
>   "triangles": 600000,
>   "particles": 400,
>   "shadow_map_pixels": 0,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 14
> }
> ```
>
> The heaviest moment is the fanning shot (0:11-0:16), with fuzzy bees, comb and vapour on screen together. The plan sets the 16 samples. The triangle, particle and full-screen pass counts are my estimates, since nothing is built yet.
>
> The 14 full-screen passes are 1 accumulation blend, about 11 for bloom, 1 for tone mapping and grain, and 1 for text. The accumulation blend repeats for each of the 16 samples, while the other 13 run once per finished frame.
>
> The plan doesn't specify shadow maps or ray marching, so both are 0.

### Answer 3: assumed machine

> I didn't assume a specific machine. You said only that the final render happens on a different computer, so I know nothing about its GPU, memory or operating system, and I should have stated that as an open point in the plan.
>
> Implicitly, I took it to be **an ordinary computer with a working GPU**, able to run Chromium with WebGL2 and half-float buffers, with internet access for the initial install and enough disk space for 480 PNG frames. I didn't assume a high-end card or a render farm.
>
> That shaped the plan in a few ways:
>
> - **Moderate scene load:** about 600,000 triangles, one scene pass per sample, no shadow maps and no ray marching. The 16 samples per pixel are the main cost.
> - **Offline rendering:** frames don't need to play in real time, so a slower GPU takes longer but should produce essentially the same picture.
> - **Protection against surprises:** the preflight check, resumable frames, and the option to drop to 8 samples and then reduce background bee hair.
>
> The weak case is a machine with no usable GPU, where Chromium falls back to software rendering. It might still finish, but could be very slow; the preflight check would warn about that before the full render starts.
>
> If the machine turns out to be powerful, there is room to raise the sample count for smoother blur, or add shadow maps. If you know its GPU, that would let me set the quality level properly before production.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How Bees Make Honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The film follows a single drop of nectar from flower to sealed cell. **The drop is the only thing that glows.** Bees, comb and flower are matte and softly backlit, so the eye always knows where to look. The drop also shows the process: it starts thin, pale and wobbly, and ends thick, slow and deep amber.
- **Storyboard (20 s, 480 frames)**: *(table or code, see the complete answer)*
- **Look**: **Palette:** hive brown-black `#1C120B`, wax `#D9A95B`, pale nectar `#F6EBB0`, finished honey `#D9780F`, flower violet `#7A5BA6`, text cream `#FFF4DC`. Violet appears only outdoors, so entering the hive is a clear change of world. - **Bees:** stylised but anatomically right, with four wings, six legs on the thorax, elbowed antennae, a fuzzy thorax and a banded abdomen. No cartoon faces. - [...]

### Technical
- **Technical plan**: **Stack:** Three.js (WebGL2), Vite, Playwright with Chromium, and ffmpeg. Versions are pinned with a lockfile.
- **Rendering on the other computer**: **Self-contained project:** fonts, textures and audio are generated or bundled locally. The render makes no network requests; only the initial install of packages and Chromium needs internet. - **One command:** `npm run render` captures 480 PNG frames, generates the audio and encodes the mp4. - **Resumable:** existing valid frames are skipped, and `--from` / `--to` re-render a range. - [...]
- **Checks before delivery**: 1. Review stills at frames 40, 125, 215, 320, 383 and 470 for composition, anatomy and text legibility. 2. Watch a one-sample draft of the full film for pacing and the hive-entrance cut. 3. Render the same frame twice, and out of order, to confirm the results match. 4. On the final machine, compare the six stills with the references before starting the full render. 5. Confirm the mp4 is [...]
- **Main risks**: *(table or code, see the complete answer)*

### Lines that mention the render machine or graphics hardware
- Rendering on the other computer
- **Preflight check:** reports the GPU in use, WebGL2 and half-float support, ffmpeg and disk space. It warns if Chromium has fallen back to slow software rendering.
- On the final machine, compare the six stills with the references before starting the full render.
- | Final render is slow on a weak GPU | Lower the sample count to 8, then background hair density |

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 16 | 0.286 |
| Triangles | 600,000 | 0.286 |
| Particles | 400 | 0.286 |
| Shadow-map pixels | 0 | 0.036 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.107 |
| Full-screen passes | 14 | 0.571 |
| **Load index** (mean of the ranks) |  | **0.276** |

Techniques used, of 5: 2 (particles, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 43.2 s | 43.0 s | 22.5 s | 2 | 794 | 0 | 4,746 | 2,214 | $0.1013 |
| 2 | 6.7 s | 6.4 s | 4.8 s | 4 | 5,019 | 794 | 688 | 388 | $0.0541 |
| 3 | 5.7 s | 5.3 s | 5.6 s | 4 | 717 | 5,813 | 444 | 0 | $0.0158 |
| **Total** | 55.6 s | 54.7 s |  | 10 | 6,530 | 6,607 | 5,878 | 2,602 | $0.1712 |
