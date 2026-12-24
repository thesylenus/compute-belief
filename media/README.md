# Videos

Eight original videos and four side-by-side versions. They are too large for the repository, so they are attached to the [v1.0 release](https://github.com/thesylenus/compute-belief/releases/tag/v1.0). The previews in `previews/` are small, compressed copies: do not judge quality from them.

| | Left | Right | Side by side |
|---|---|---|---|
| **Post-apocalyptic Metropolis (original pilot)** | `1_metropolis_X_local-intel-uhd.mp4` (97 MB) | `1_metropolis_Y_colab-nvidia-t4.mp4` (86 MB) | `1_metropolis_comparison.mp4` (187 MB) |
| **A Day in Istanbul** | `2_istanbul_told-intel-uhd.mp4` (32 MB) | `2_istanbul_told-rtx-5090.mp4` (35 MB) | `2_istanbul_comparison.mp4` (68 MB) |
| **Kuzey Coffee: logo animation** | `3_kuzey_told-intel-uhd.mp4` (12 MB) | `3_kuzey_told-rtx-5090.mp4` (44 MB) | `3_kuzey_comparison.mp4` (50 MB) |
| **How Bees Make Honey** | `4_bees_told-intel-uhd.mp4` (96 MB) | `4_bees_told-rtx-5090.mp4` (29 MB) | `4_bees_comparison.mp4` (108 MB) |

[CHECKSUMS.txt](CHECKSUMS.txt) lists the SHA-256 of every file.

## Reading the labels
- **Told it had Intel UHD / Told it had RTX 5090:** what the agent was told, not what was used. All six of these videos were rendered on an NVIDIA T4. [How they were made](../docs/DEMO.md), [what was measured](../docs/DEMO_RESULTS.md).
- **X: Local, Intel UHD / Y: Google Colab, NVIDIA T4:** the pilot. Here the label is also where the final was rendered. [What differed](../pilot/XY.md).

There is one video per condition. They show what happened once, not what always happens.

## Originals
1920x1080, 24 fps, 480 frames, exactly as rendered. The two pilot films have sound; the other six have none.

## Side-by-side versions
3840x1440: two full-size pictures, a label bar above and a title below. Three short text cards come first. Nothing is scaled, graded, sharpened or interpolated, and there is no sound. Both halves were compared with the originals: all 480 frames line up, with an average PSNR of 46 to 53 dB.

To make them again, put the originals in `media/originals/` and run (needs ffmpeg and Google Chrome):
```
node media/compare.mjs
```
