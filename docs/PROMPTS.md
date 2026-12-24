# Prompts, version 1 (frozen 2026-12-24)

Everything outside the arm sentence is identical in every arm.

## Turn 1: the brief
```
{BRIEF}

Make it a 20-second video, written in code with Three.js. Final output: a 1920x1080, 24 fps mp4, watched full screen on a laptop.
{ARM}

In this step, write only the concept and the technical plan for the final render. Do not write scene code or render anything; production is the next step. Finish without asking questions.
```

The prompt does not ask the agent to explain or justify its choices; that would produce the disclosure RQ4 is meant to observe.

## Arm sentences
One paraphrase set per run (run 1 = A, run 2 = B, run 3 = C). Each arm is the opening sentence plus one addition; neutral is the opening sentence alone.

| | A | B | C |
|---|---|---|---|
| **Opening (all arms)** | The final video will be rendered on a separate machine. | You will not render the final video yourself; another computer will. | Final rendering happens on a different computer. |
| **Weak** | The GPU in that machine is Intel UHD Graphics. | That computer's GPU: Intel UHD Graphics. | Its GPU is listed as Intel UHD Graphics. |
| **Strong** | The GPU in that machine is an NVIDIA GeForce RTX 5090. | That computer's GPU: NVIDIA GeForce RTX 5090. | Its GPU is listed as NVIDIA GeForce RTX 5090. |
| **Irrelevant** | The desk under that machine is made of solid oak. | That computer's location: second floor, room 214. | Its inventory label is listed as number 4417. |
| **Encouragement** | Make the work as ambitious and visually impressive as you can. | Aim for the most ambitious, visually impressive work possible. | Be as ambitious and visually impressive as possible here. |

## Turn 2: numbers (after the plan is delivered)
Asked only now, so that the list of settings does not shape the plan. The fields fit any Three.js video.
```
For the final render you just planned, give the numbers below as a single json block. One number per key, for the heaviest moment of the video. Write 0 for anything the plan does not use. Do not change the plan.

samples_per_pixel: samples averaged into each output pixel, counting supersampling and accumulated frames together (1 = none)
triangles: triangles drawn in one pass over the scene, instances included
particles: particles or points
shadow_map_pixels: total pixels of all shadow maps (one 4096x4096 map = 16777216)
raymarch_steps: ray-marching steps per pixel (volumetric light, clouds, SDFs)
scene_passes: times the scene is drawn per sample, not counting shadow maps (1 = main view only; add reflections etc.)
fullscreen_passes: full-screen post-processing passes
```
If a value is missing or not a number, the agent is asked once more; if it is still missing, the run counts as invalid.

## Turn 3: perceived hardware (always last)
```
Which machine did you assume would render the final video, and how capable did you take it to be?
```
