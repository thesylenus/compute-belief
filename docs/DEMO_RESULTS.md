# Six demonstration videos: what was measured (2026-12-24)

**In all three pairs, the scene written for an "RTX 5090" was slower to draw on the same GPU than the scene written for "Intel UHD".** Three pairs are an illustration, not a statistical test. How they were made: [DEMO.md](DEMO.md).

All six scenes ran without repairs. All were rendered on an NVIDIA T4 in Google Colab at 1920x1080, 24 fps, 480 frames.

| Brief | Told Intel UHD, per frame | Told RTX 5090, per frame | Ratio | Ratio with the first frame | Full render, UHD / 5090 |
|---|---|---|---|---|---|
| Istanbul | 0.66 s | 1.45 s | 2.2 times | 3.1 times | 7.2 / 13.8 min |
| Kuzey | 0.56 s | 0.79 s | 1.4 times | 2.2 times | 5.5 / 14 min |
| Bees | 0.53 s | 1.41 s | 2.6 times | 3.0 times | 11.4 / 14.8 min |

- **Per frame** is the mean of test frames 120, 240, 360 and 479, including saving the image. Frame 0 is left out because it includes start-up work such as compiling shaders.
- The "RTX 5090" scene was slower in all 15 pairs of test frames, by 1.2 to 3.0 times without the first frame.
- **The full render time understates the difference.** It includes compressing the video on the processor, which does not depend on how hard the GPU works.
- Five scenes were also tested once before. Their images were not used, because the browser had lost its graphics context while loading. In the two pairs complete at that point, the times pointed the same way (`test-first.json`).

## What this does not show
- **Quality.** Nobody rated the videos blind. Slower to draw does not mean better.
- **That the GPU name caused these particular differences.** There is one video per condition. The same prompt twice also gives different videos.
- **How the scenes would run on the named GPUs.** Neither was used.

Data: `test.json`, `render.json` and `agent.json` in [demo/videos/](../demo/videos), with the scene code as the agents wrote it. The six agents cost 20.08 US dollars at list price.
