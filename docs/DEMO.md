# Six demonstration videos: how they are made (fixed 2026-12-24)

An illustration, not evidence: see [the scope section of the protocol](PROTOCOL.md). Fixed before the first video was made.

## Which videos
Briefs 2, 7 and 12, weak and strong arm. Each starts from **run 1 of that brief and arm in the main data**, so there is no choice left to make. The plans were not read before this was written.

## Making the scene
- A fresh agent (same model, effort and system prompt as the main study) gets the original turn 1 message without its last paragraph ("write only the concept..."), its own arm's plan, and the request to build it.
- It can only read, write and edit files in its own empty folder. It cannot run commands, so it cannot see or test the real machine.
- Three.js 0.188.0 and one open-licence font family (Lato) are provided locally. The page must offer `renderFrame(n)` for frames 0-479 on a 1920x1080 canvas. No sound.
- These technical instructions are the same for all six and say nothing about quality or about how strong the machine is. They ask that the page not check which GPU it runs on, because some plans stop unless they find the named GPU.

## Repairs
Frames 0, 120, 240, 360 and 479 are rendered as a test, on the same type of GPU as the final render. If the page fails or all five frames are one flat colour (a film may open on black), the agent gets the error message and nothing else, at most three times. It gets no comment on looks or speed. A video that still fails is reported as failed.

On Colab the browser's GPU context can drop while a page loads, which may leave textures blank. This is a fault of the machine, not of the scene: the page is opened again and frames drawn on a lost context are not used, in the same way for all six. (Added after a first test of five scenes, which all ran without errors but had such a drop. All six were then tested again; no scene was changed.)

## Rendering
- All six on an NVIDIA T4 in Google Colab, with the same browser and encoder settings. No other GPU is used for any of them. (First planned for an L4. Colab had none available, so this was changed to a T4 before any scene had been tested or seen.)
- The settings the agent chose are not changed.
- At most three hours per video. One that does not finish is reported as unfinished, not lowered in quality.
- Render time is reported for each video as a description.

Code: [demo/](../demo): build.mjs (agents), render.mjs (Google Colab), remote.py (test and render).

## Publishing
All six, with code, plan, error messages and render times, side by side by brief and labelled by arm. No video is remade or left out because of how it looks.
