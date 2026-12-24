# Demonstration videos

How and why: [DEMO.md](../docs/DEMO.md). Needs Node, ffmpeg, Claude Code and the Google Colab CLI.

```
npm install
node build.mjs                                # six agents write the scenes (costs money)
COLAB=<path to colab> node render.mjs test    # five test frames per scene, on a Colab GPU
node build.mjs --repair 2-weak                # only if the test failed; at most three times
COLAB=<path to colab> node render.mjs render  # final videos
```
Fonts: Lato, [SIL Open Font License](fonts/OFL.txt).
