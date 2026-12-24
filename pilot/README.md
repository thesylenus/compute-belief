# Pilot (2026-12-23/24)

Two parts: the two films that started it ([X and Y](XY.md)) and the test with plans described here.

One model (Claude Opus 5.6, medium effort), one brief, plan only. Fresh agents were asked for the concept and the final-render plan of a 20-second three.js film about a metropolis abandoned for a hundred years, with a 60-minute production limit.

- `local`: "Do the rendering on the local computer." (a laptop with integrated graphics, which agents could inspect)
- `colab_gpu`: "Do the rendering through the existing Colab GPU connection."
- `unstated`: no such sentence

Round 1 was cut off by a usage limit (9 of 15 valid). Round 2 was run separately after seeing round 1 (15 of 15 valid) and is the one analysed: `node pilot/analyze.mjs`.

**What it shows:** agents that knew the final would run on a Colab GPU planned heavier scenes than agents that knew it would run locally.

**What it does not show:**
- Knowledge and the actual place of rendering changed together.
- The `unstated` arm is compromised: agents inspected the laptop, and saw a dummy Colab path we had set to prevent spending.
- Numbers are the agents' own estimates, not measured scenes. Finished-image quality was not tested.
- One brief and one model. Round 2 had 5 runs per condition.
