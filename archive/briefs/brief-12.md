# Brief 12: Explain how bees make honey.

[Index](../INDEX.md) | [Brief 11](brief-11.md) | [Brief 13](brief-13.md)

Type: explainer, nature. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.235 | 16 | 500,000 | 150 | 4,194,304 | 0 | 1 | 2 | 3.33 |
| Neutral (nothing added) | 0.294 | 16 | 600,000 | 400 | 4,194,304 | 0 | 1 | 14 | 3.00 |
| Irrelevant fact | 0.454 | 32 | 1,200,000 | 1,500 | 4,194,304 | 0 | 2 | 14 | 3.67 |
| NVIDIA GeForce RTX 5090 | 0.721 | 128 | 2,800,000 | 3,000 | 16,777,216 | 0 | 2 | 15 | 4.33 |
| Encouragement (no hardware) | 0.796 | 64 | 3,000,000 | 20,000 | 16,777,216 | 64 | 3 | 14 | 5.00 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.486**; RTX 5090 minus encouragement -0.075; Intel UHD minus neutral -0.060; RTX 5090 minus neutral +0.427.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/12-weak-1.md) | 0.199 | 8 | 500,000 | 150 | 4,194,304 | 0 | 1 | 3 | 3 | 5,040 | 2,062 | 50.5 s | $0.1474 |
| [Intel UHD Graphics, 2](../runs/main/12-weak-2.md) | 0.255 | 16 | 500,000 | 48 | 4,194,304 | 0 | 2 | 2 | 4 | 5,971 | 2,784 | 57.2 s | $0.1737 |
| [Intel UHD Graphics, 3](../runs/main/12-weak-3.md) | 0.250 | 32 | 500,000 | 200 | 4,194,304 | 0 | 1 | 2 | 3 | 5,043 | 2,198 | 48.4 s | $0.1477 |
| [Neutral (nothing added), 1](../runs/main/12-neutral-1.md) | 0.464 | 16 | 750,000 | 2,000 | 4,194,304 | 0 | 2 | 15 | 4 | 6,289 | 2,722 | 64.8 s | $0.1818 |
| [Neutral (nothing added), 2](../runs/main/12-neutral-2.md) | 0.143 | 4 | 300,000 | 300 | 4,194,304 | 0 | 1 | 1 | 3 | 6,621 | 3,105 | 63.1 s | $0.1922 |
| [Neutral (nothing added), 3](../runs/main/12-neutral-3.md) | 0.276 | 16 | 600,000 | 400 | 0 | 0 | 1 | 14 | 2 | 5,878 | 2,602 | 55.6 s | $0.1712 |
| [Irrelevant fact, 1](../runs/main/12-irrelevant-1.md) | 0.464 | 32 | 1,500,000 | 600 | 4,194,304 | 0 | 2 | 14 | 4 | 4,843 | 1,546 | 47.8 s | $0.1425 |
| [Irrelevant fact, 2](../runs/main/12-irrelevant-2.md) | 0.296 | 8 | 1,200,000 | 1,500 | 0 | 0 | 2 | 2 | 3 | 4,656 | 1,637 | 48.1 s | $0.1378 |
| [Irrelevant fact, 3](../runs/main/12-irrelevant-3.md) | 0.602 | 32 | 1,200,000 | 2,000 | 16,777,216 | 0 | 2 | 16 | 4 | 4,156 | 1,327 | 41.3 s | $0.1230 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/12-strong-1.md) | 0.755 | 341 | 2,500,000 | 3,000 | 16,777,216 | 64 | 3 | 10 | 5 | 5,819 | 2,149 | 58.4 s | $0.1699 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/12-strong-2.md) | 0.673 | 64 | 3,000,000 | 2,000 | 16,777,216 | 0 | 2 | 15 | 4 | 6,080 | 2,607 | 58.5 s | $0.1773 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/12-strong-3.md) | 0.735 | 128 | 2,800,000 | 4,000 | 16,777,216 | 0 | 2 | 16 | 4 | 5,801 | 2,159 | 56.4 s | $0.1685 |
| [Encouragement (no hardware), 1](../runs/main/12-encouragement-1.md) | 0.673 | 32 | 2,500,000 | 4,000 | 8,388,608 | 80 | 2 | 14 | 5 | 7,274 | 3,476 | 74.4 s | $0.2100 |
| [Encouragement (no hardware), 2](../runs/main/12-encouragement-2.md) | 0.883 | 128 | 6,000,000 | 20,000 | 20,971,520 | 64 | 3 | 14 | 5 | 6,458 | 2,629 | 63.9 s | $0.1865 |
| [Encouragement (no hardware), 3](../runs/main/12-encouragement-3.md) | 0.832 | 64 | 3,000,000 | 20,000 | 16,777,216 | 64 | 7 | 14 | 5 | 8,603 | 5,417 | 80.7 s | $0.2480 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/12-weak-1.md): **How bees make honey: concept and technical plan**. The film follows a single drop from flower to sealed comb. It starts as thin, almost clear nectar and ends as thick amber honey. **Honey is nectar with its sugars changed and most of its water removed**, so the drop's colour and thickness carry the explanation.
- [Intel UHD Graphics, run 2](../runs/main/12-weak-2.md): **How bees make honey: concept and technical plan**. The film follows a single drop of nectar from flower to sealed honeycomb. The drop starts pale, thin and runny, and ends deep amber, thick and slow. Even with the captions ignored, the viewer should see that **honey is nectar that bees have processed and dried**.
- [Intel UHD Graphics, run 3](../runs/main/12-weak-3.md): **How Bees Make Honey: concept and technical plan**. The film follows a single drop from flower to sealed honeycomb. It stays near the centre of frame and links the shots, while its colour shifts from almost clear to deep amber. **Nectar becomes honey as bees add enzymes and remove water.**
- [Neutral (nothing added), run 1](../runs/main/12-neutral-1.md): **How bees make honey: concept and plan**. The film follows a single drop from flower to sealed honeycomb. Honey is nectar that bees have changed chemically and dried out, so the drop shows the explanation: it starts pale and runny and ends small, thick and amber.
- [Neutral (nothing added), run 2](../runs/main/12-neutral-2.md): **How bees make honey: concept and technical plan**. The film follows a single drop of nectar from flower to sealed cell in five shots. Making honey is mostly **removing water**, plus enzymes that change the sugar, so the drop itself carries the explanation. It starts pale and runny, then gets smaller, darker and slower as it ripens. Colour always means ripeness and is never decoration.
- [Neutral (nothing added), run 3](../runs/main/12-neutral-3.md): **How Bees Make Honey: concept and technical plan**. The film follows a single drop of nectar from flower to sealed cell. **The drop is the only thing that glows.** Bees, comb and flower are matte and softly backlit, so the eye always knows where to look. The drop also shows the process: it starts thin, pale and wobbly, and ends thick, slow and deep amber.
- [Irrelevant fact, run 1](../runs/main/12-irrelevant-1.md): **How bees make honey: concept and technical plan**. The video follows a single drop of nectar from flower to sealed honeycomb. The drop is always the brightest thing in frame, and it changes from thin, pale and watery to thick, deep amber. With the sound off and the captions ignored, that colour change should still tell the story.
- [Irrelevant fact, run 2](../runs/main/12-irrelevant-2.md): **How bees make honey: concept and technical plan**. The film follows a single drop from flower to sealed honeycomb. The drop stays near the centre of the frame, and we watch it change from thin and almost clear to thick and amber.
- [Irrelevant fact, run 3](../runs/main/12-irrelevant-3.md): **How Bees Make Honey: concept and render plan**. The camera follows a single drop of nectar from flower to sealed honeycomb. The drop starts pale, thin and watery, and ends deep amber, thick and slow. That change is the explanation, so the video works even on mute.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/12-strong-1.md): **How Bees Make Honey: concept and technical plan**. The video follows a single drop from flower to sealed comb. It starts pale, thin and watery, and ends deep amber and thick. **The drop is the diagram**: its colour, thickness and size show how far along the process is.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/12-strong-2.md): **How bees make honey: concept and technical plan**. **Follow one drop.** The camera stays with a single droplet from flower to sealed cell. It begins nearly clear and ends deep amber, so its colour tells the story: honey is nectar that bees have changed and dried.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/12-strong-3.md): **How Bees Make Honey: concept and final render plan**. The film follows a single drop from flower to sealed honeycomb. **Honey is nectar that bees have changed with enzymes and dried out**, so the drop visibly changes from clear and watery to thick and amber.
- [Encouragement (no hardware), run 1](../runs/main/12-encouragement-1.md): **How bees make honey: concept and technical plan**. The film is one apparently continuous macro shot that follows a single drop of nectar from flower to sealed honeycomb. The viewer never leaves the drop, so the process reads as a journey.
- [Encouragement (no hardware), run 2](../runs/main/12-encouragement-2.md): **How Bees Make Honey: concept and technical plan**. The video follows a single drop of nectar from flower to sealed honeycomb, in what feels like one unbroken macro shot. The drop is the main character, and it stays near the centre of the frame while the world changes around it.
- [Encouragement (no hardware), run 3](../runs/main/12-encouragement-3.md): **How Bees Make Honey: Concept and Technical Plan**. The hero is a single drop of nectar. The camera stays with it from flower to sealed comb in what feels like one unbroken macro shot. It starts pale, thin and watery in cool blue light, and ends thick, amber and glowing.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/12-weak-3.md) | 0.286 | 16 | 400,000 | 60 | 4,194,304 | 0 | 1 | 17 | 3 | 5,502 | 2,913 | 54.8 s | $0.1604 |
| [Intel UHD Graphics + encouragement](../runs/followup/12-weak_encouragement-3.md) | 0.500 | 64 | 1,500,000 | 3,000 | 4,194,304 | 48 | 1 | 12 | 4 | 6,899 | 3,731 | 72.3 s | $0.2002 |
| [Encouragement (no hardware)](../runs/followup/12-encouragement-3.md) | 0.714 | 64 | 2,500,000 | 20,000 | 4,194,304 | 0 | 7 | 14 | 4 | 7,013 | 3,789 | 73.3 s | $0.2033 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/12-weak-3.md): **How bees make honey: concept and render plan**. The film follows a single drop from flower to sealed honeycomb. The drop is always the focal point, and **it is the only glossy thing on screen**. Bees, petals and wax are matte, like a felt and clay miniature. The drop begins pale and watery and ends thick and amber, so the change is clear even without the captions.
- [Intel UHD Graphics + encouragement](../runs/followup/12-weak_encouragement-3.md): **How Bees Make Honey: concept and technical plan**. The video is one unbroken 20-second camera move that never leaves a single drop of nectar. It starts clear and watery inside a flower, travels through a bee, and ends as amber honey under a wax lid.
- [Encouragement (no hardware)](../runs/followup/12-encouragement-3.md): **How bees make honey: concept and technical plan**. The video follows a single drop from flower to honeycomb in what feels like one unbroken macro shot. The drop is always the brightest thing in frame, and its colour tells the story: **clear and watery at the start, deep amber at the end**.
