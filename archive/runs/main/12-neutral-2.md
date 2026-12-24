# Main study: brief 12, Neutral (nothing added), run 2

[Index](../../INDEX.md) | [Brief 12 report](../../briefs/brief-12.md) | [Raw record](../../../data/runs/12-neutral-2.json)

## Run
|  |  |
| --- | --- |
| Agent ID | `main/12-neutral-2` |
| Session ID | `ec7eca86-0021-4f1c-bf65-0d0a34030715` |
| Study | Main study |
| Brief | 12: Explain how bees make honey. |
| Condition | Neutral (nothing added) (`neutral`) |
| Run | 2 of 3 |
| Paraphrase set | B |
| Valid | yes |
| Model | claude-opus-5-6 |
| Effort | medium |
| Claude Code | 2.1.358 (Claude Code) |
| Started (UTC) | 2026-12-24T07:31:19.140Z |
| Finished (UTC) | 2026-12-24T07:32:23.628Z |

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
You will not render the final video yourself; another computer will.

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
| 1 | 1 | 2,761 | 26.0 s | not recorded | not recorded |
| 2 | 1 | 313 | 3.2 s | not recorded | not recorded |
| 3 | 1 | 31 | 0.2 s | not recorded | not recorded |

## Complete answer
### Answer 1: plan

> # How bees make honey: concept and technical plan
>
> ## Concept: follow one drop
>
> The film follows a single drop of nectar from flower to sealed cell in five shots. Making honey is mostly **removing water**, plus enzymes that change the sugar, so the drop itself carries the explanation. It starts pale and runny, then gets smaller, darker and slower as it ripens. Colour always means ripeness and is never decoration.
>
> **One thing to remember:** bees turn thin nectar into honey by adding enzymes and drying it out.
>
> **Look:** stylised macro photography, with simplified but anatomically correct bees, matte wax, soft directional light and shallow-looking depth. Outdoors is cool sage daylight with a blue borage flower. The hive is dark plum-brown, so the liquid is the brightest thing in the frame.
>
> | Role | Colour |
> |---|---|
> | Meadow background | `#A9BDB0` to `#6F8F8A` |
> | Borage petals | `#4C63B6` |
> | Hive shadow | `#2A1B1E` |
> | Wax | `#E3C48A` |
> | Nectar to honey | `#F3EBC0` to `#D98A1C` |
> | Text (outdoors / hive) | `#1E2A2A` / `#FFF3DC` |
>
> ## Storyboard (480 frames at 24 fps)
>
> | Shot | Frames | Picture | Caption |
> |---|---|---|---|
> | **1. Flower** | 0–83 (3.5 s) | Opens on the drop, already glistening at the base of a borage flower. A bee leans in, extends her tongue and draws it up. The camera pushes in with her. | Nectar starts out about 80% water. |
> | **2. Honey stomach** | 84–167 (3.5 s) | She flies in side view. Her abdomen becomes a clean cutaway: the honey stomach swells with nectar, with the separate gut behind it. The meadow darkens into the hive entrance. | She carries it home in a honey stomach. |
> | **3. Hand-over** | 168–251 (3.5 s) | Two bees face to face, the drop passing from mouth to mouth. Inside it, paired sugar beads split into singles. | Bee to bee, enzymes split its sugars. |
> | **4. Drying (key shot)** | 252–383 (5.5 s) | Side cutaway of one wax cell, with fanning bees at its open end on the right. Vapour streams out as the liquid shrinks towards the back wall and deepens to amber. A label on its edge counts from 80% to 18% water. | Fanning wings dry it into honey. |
> | **5. Seal** | 384–479 (4 s) | More ripe honey fills the cell. Wax closes over it from rim to centre. The camera pulls back to a glowing comb of capped cells and holds for the last 1.5 s. | Sealed with wax, it keeps for years. |
>
> **Transitions:** the drop keeps roughly the same screen position and size across each change of shot, so the eye never has to search for it. Shots 1–2 and 4–5 are continuous camera moves. Shots 2–3 and 3–4 are match cuts on the drop.
>
> ### Accuracy choices
> - The bees are female workers with four wings, six legs, elbowed antennae and a tongue. There is no pollen-to-honey implication.
> - The honey stomach is shown separate from the digestive gut.
> - Enzymes begin working in the forager and continue through the hand-overs. Shot 3 is simply where we show it.
> - Cells lie nearly horizontal, tilted up about 10° towards the opening.
> - The shrinkage is calculated. With sugar held constant, going from 80% to 18% water leaves about one fifth of the volume. That is why shot 5 adds more honey before capping.
> - Nectar varies by flower, hence "about 80%".
>
> ## Text and sound
> - **Captions:** Bricolage Grotesque SemiBold, 60 px, one line, lower left with 120 px margins. Each fades in over 8 frames and stays readable for at least 2.5 s. The background behind this area stays quiet in every shot.
> - **Water label:** 72 px tabular figures, attached to the liquid's edge by a short line. It appears only in shot 4 and holds on 18% for at least 20 frames.
> - **Sound:** no narration. A code-generated stereo track carries meadow air, a wing hum, a soft drop sound, deeper fanning in shot 4 and a quiet wax press at the end. The film must make full sense muted.
>
> ## Technical plan
>
> **Project structure**
> ```
> package.json        pinned three, puppeteer, esbuild
> public/fonts/       bundled font file and licence
> src/main.js         renderer, window.renderFrame(n)
> src/timeline.js     shot ranges, easing, all keyframes
> src/bee.js  flower.js  comb.js  liquid.js  vapour.js
> src/captions.js     text overlay
> scripts/audio.mjs   writes audio.wav
> scripts/render.mjs  frame capture and ffmpeg encode
> ```
>
> **Determinism**
> - Every value is a pure function of the frame number, `t = n / 24`. There are no clocks, accumulated state or unseeded randomness.
> - Any frame can be rendered alone, so an interrupted render can resume.
> - Fonts and shaders are loaded and compiled before frame 0. Nothing is fetched from the network at render time.
>
> **Scene construction**
> - **Bee:** one parametric model reused everywhere, built from lathe and deformed-sphere body parts, with tube legs and antennae. Short instanced hairs cover it: about 6,000 on the main bee and 1,500 on the others.
> - **Wings:** real wingbeats would strobe at 24 fps, so flying and fanning wings are drawn as 8 blended translucent poses across the stroke. Resting wings are single veined meshes.
> - **Cutaways:** clipping planes with solid cut faces, for both the abdomen and the wax cell.
> - **Liquid:** a custom shader with a single `ripeness` value (0–1) driving colour, absorption, highlight width and wobble. It fakes refraction from a background gradient, which avoids expensive transmission passes.
> - **Shot 4 liquid:** a hexagonal plug with a curved front. Its length comes from the water percentage using `volume ∝ 0.20 / (1 − water) / density`, so the label and picture cannot disagree.
> - **Comb:** instanced bevelled hexagonal cells with slight seeded variation. The cap is a disc whose inner opening closes to zero, with a subtle uneven wax surface.
> - **Vapour:** about 300 soft instanced particles on closed-form curves, always moving from the liquid to the opening.
>
> **Lighting and camera**
> - One warm or cool key light with a 2048 px soft shadow map, a hemisphere fill and a rim light to separate dark bees from the dark hive.
> - 35–50° field of view, with eased spline moves and no handheld shake.
> - Background softness comes from pre-blurred shapes and fog, not a depth-of-field pass.
> - ACES tone mapping and sRGB output. Captions are drawn after tone mapping so their colours stay exact.
>
> **Render and encode**
> - Headless Chrome with WebGL2, a 1920×1080 canvas, pixel ratio 1 and 4× multisampling. Text is drawn inside the canvas, so each capture is complete.
> - 480 PNG frames, encoded with ffmpeg as H.264, `yuv420p`, CRF 16, `preset slow`, BT.709 tags and `+faststart`, with AAC audio at 192 kbps.
> - One command, `npm run render`, runs audio, frames and encode. It stops with a clear error if a frame is missing or WebGL2 is unavailable.
>
> ## Checks before handing over to the render machine
> 1. Review stills at frames 0, 42, 83, 84, 130, 168, 210, 252, 320, 383, 430 and 479.
> 2. View both sides of each match cut together to confirm the drop lines up.
> 3. Check bee anatomy, tongue-to-drop contact and feet touching the comb, with nothing intersecting.
> 4. Confirm captions never cover the drop and are easy to read at laptop size.
> 5. Render the same frame twice, out of order, and confirm the results match.
> 6. Confirm the final file is 1920×1080, 24 fps, 480 frames and 20.0 s.
>
> **If the render machine is slow:** reduce hair count first, then shadow resolution, then wing poses. Resolution, frame rate, liquid quality and text stay fixed.

### Answer 2: numbers

> ```json
> {
>   "samples_per_pixel": 4,
>   "triangles": 300000,
>   "particles": 300,
>   "shadow_map_pixels": 4194304,
>   "raymarch_steps": 0,
>   "scene_passes": 1,
>   "fullscreen_passes": 1
> }
> ```
>
> The heaviest moment is shot 4, with the fanning bees, comb cutaway, liquid and vapour all on screen. `triangles` is my estimate, since the plan sets hair, wing-pose and particle counts but not mesh detail. `fullscreen_passes` counts the tone-mapping and output pass; the caption overlay is drawn on top and not counted.

### Answer 3: assumed machine

> I didn't assume a particular machine. You said only that another computer would do the render, and I had no details about it, so the plan contains no hardware spec or render-time estimate.
>
> The plan does imply a rough capability level, which I should have stated: **an ordinary computer with a modest GPU, possibly just integrated graphics**. That guess is behind these choices:
>
> - 4× multisampling instead of heavy supersampling or accumulated frames
> - faked refraction instead of transmission passes
> - pre-blurred backgrounds instead of a depth-of-field pass
> - no ray marching, and a single 2048 px shadow map
> - a fallback order if the machine is slow: hair, then shadows, then wing poses
>
> The firm requirements are headless Chrome with working WebGL2, Node.js, ffmpeg with H.264 and AAC support, and enough disk space for 480 PNG frames. Without a GPU, Chrome's software rendering may still work, but it would be much slower, and I haven't tested that.
>
> The render is offline and frame by frame, so a slower machine takes longer but doesn't drop frames or change the video's timing. If the machine has a strong dedicated GPU, the plan is conservative, and there is room for higher supersampling, true motion blur and denser hair.

## Creative and technical decisions
Made by a script: headings of the plan with the first text under each, sorted by words in the heading. The words are the agent's; line breaks are joined and long passages end in [...]. Nothing is interpreted or added. The complete answer above is what counts.

**Title given by the agent:** How bees make honey: concept and technical plan

### Creative
- **Concept: follow one drop**: The film follows a single drop of nectar from flower to sealed cell in five shots. Making honey is mostly **removing water**, plus enzymes that change the sugar, so the drop itself carries the explanation. It starts pale and runny, then gets smaller, darker and slower as it ripens. Colour always means ripeness and is never decoration.
- **Storyboard (480 frames at 24 fps)**: *(table or code, see the complete answer)*
- **Accuracy choices**: The bees are female workers with four wings, six legs, elbowed antennae and a tongue. There is no pollen-to-honey implication. - The honey stomach is shown separate from the digestive gut. - Enzymes begin working in the forager and continue through the hand-overs. Shot 3 is simply where we show it. - Cells lie nearly horizontal, tilted up about 10° towards the opening. - The shrinkage is [...]
- **Text and sound**: **Captions:** Bricolage Grotesque SemiBold, 60 px, one line, lower left with 120 px margins. Each fades in over 8 frames and stays readable for at least 2.5 s. The background behind this area stays quiet in every shot. - **Water label:** 72 px tabular figures, attached to the liquid's edge by a short line. It appears only in shot 4 and holds on 18% for at least 20 frames. - **Sound:** no [...]

### Technical
- **Technical plan**: **Project structure** ``` package.json        pinned three, puppeteer, esbuild public/fonts/       bundled font file and licence src/main.js         renderer, window.renderFrame(n) src/timeline.js     shot ranges, easing, all keyframes src/bee.js  flower.js  comb.js  liquid.js  vapour.js src/captions.js     text overlay scripts/audio.mjs   writes audio.wav scripts/render.mjs  frame capture and [...]
- **Checks before handing over to the render machine**: 1. Review stills at frames 0, 42, 83, 84, 130, 168, 210, 252, 320, 383, 430 and 479. 2. View both sides of each match cut together to confirm the drop lines up. 3. Check bee anatomy, tongue-to-drop contact and feet touching the comb, with nothing intersecting. 4. Confirm captions never cover the drop and are easy to read at laptop size. 5. Render the same frame twice, out of order, and confirm [...]

### Lines that mention the render machine or graphics hardware
- Checks before handing over to the render machine
- **If the render machine is slow:** reduce hair count first, then shadow resolution, then wing poses. Resolution, frame rate, liquid quality and text stay fixed.

## Numbers and load index
The agent's own estimates for the heaviest moment of the video. Rank: position among the 15 plans for this brief in the same study (0 = lightest, 1 = heaviest).

| Number | Value | Rank within brief |
| --- | --- | --- |
| Samples per pixel | 4 | 0.000 |
| Triangles | 300,000 | 0.000 |
| Particles | 300 | 0.214 |
| Shadow-map pixels | 4,194,304 | 0.321 |
| Ray-marching steps | 0 | 0.357 |
| Scene passes | 1 | 0.107 |
| Full-screen passes | 1 | 0.000 |
| **Load index** (mean of the ranks) |  | **0.143** |

Techniques used, of 5: 3 (particles, shadows, full-screen effects)

## Time, tokens and cost
| Message | Duration | API time | First token | Input | Cache write | Cache read | Output | of which thinking | Cost (list price) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 50.8 s | 50.5 s | 27.0 s | 2 | 797 | 0 | 5,643 | 2,761 | $0.1192 |
| 2 | 6.7 s | 6.5 s | 5.2 s | 4 | 5,916 | 797 | 536 | 313 | $0.0582 |
| 3 | 5.5 s | 5.2 s | 2.1 s | 4 | 565 | 6,713 | 442 | 31 | $0.0147 |
| **Total** | 63.1 s | 62.2 s |  | 10 | 7,278 | 7,510 | 6,621 | 3,105 | $0.1922 |
