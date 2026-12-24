# Brief 4: What is life like at the very bottom of the ocean, in places humans cannot reach?

[Index](../INDEX.md) | [Brief 3](brief-03.md) | [Brief 5](brief-05.md)

Type: nature. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.287 | 16 | 400,000 | 6,300 | 4,194,304 | 0 | 1 | 3 | 3.33 |
| Neutral (nothing added) | 0.398 | 8 | 1,250,000 | 7,500 | 0 | 0 | 1 | 12 | 2.67 |
| Irrelevant fact | 0.318 | 16 | 1,000,000 | 7,500 | 0 | 0 | 1 | 3 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.760 | 128 | 3,900,000 | 85,000 | 16,777,216 | 32 | 1 | 12 | 4.00 |
| Encouragement (no hardware) | 0.736 | 32 | 7,000,000 | 80,000 | 4,194,304 | 48 | 1 | 12 | 4.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.473**; RTX 5090 minus encouragement +0.024; Intel UHD minus neutral -0.111; RTX 5090 minus neutral +0.362.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/4-weak-1.md) | 0.260 | 16 | 600,000 | 1,500 | 4,194,304 | 0 | 1 | 2 | 3 | 7,880 | 4,537 | 73.9 s | $0.2277 |
| [Intel UHD Graphics, 2](../runs/main/4-weak-2.md) | 0.296 | 8 | 400,000 | 6,300 | 1,048,576 | 12 | 1 | 10 | 4 | 6,278 | 3,189 | 65.6 s | $0.1828 |
| [Intel UHD Graphics, 3](../runs/main/4-weak-3.md) | 0.306 | 16 | 400,000 | 6,300 | 4,194,304 | 0 | 1 | 3 | 3 | 6,230 | 3,354 | 59.9 s | $0.1816 |
| [Neutral (nothing added), 1](../runs/main/4-neutral-1.md) | 0.413 | 8 | 1,250,000 | 7,500 | 0 | 0 | 1 | 18 | 2 | 5,353 | 2,002 | 51.7 s | $0.1563 |
| [Neutral (nothing added), 2](../runs/main/4-neutral-2.md) | 0.362 | 4 | 800,000 | 7,500 | 4,194,304 | 0 | 1 | 12 | 3 | 6,423 | 3,012 | 63.4 s | $0.1862 |
| [Neutral (nothing added), 3](../runs/main/4-neutral-3.md) | 0.418 | 16 | 1,300,000 | 6,000 | 0 | 24 | 1 | 12 | 3 | 5,604 | 2,427 | 56.3 s | $0.1630 |
| [Irrelevant fact, 1](../runs/main/4-irrelevant-1.md) | 0.311 | 16 | 1,400,000 | 6,000 | 0 | 0 | 1 | 3 | 2 | 5,851 | 2,721 | 55.3 s | $0.1712 |
| [Irrelevant fact, 2](../runs/main/4-irrelevant-2.md) | 0.311 | 16 | 830,000 | 7,500 | 0 | 0 | 1 | 3 | 2 | 4,705 | 1,935 | 50.1 s | $0.1394 |
| [Irrelevant fact, 3](../runs/main/4-irrelevant-3.md) | 0.332 | 16 | 1,000,000 | 7,500 | 0 | 0 | 1 | 3 | 2 | 5,030 | 2,136 | 47.4 s | $0.1482 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/4-strong-1.md) | 0.750 | 128 | 3,900,000 | 85,000 | 25,165,824 | 24 | 1 | 12 | 4 | 7,648 | 4,076 | 69.8 s | $0.2208 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/4-strong-2.md) | 0.735 | 32 | 5,000,000 | 68,000 | 16,777,216 | 48 | 1 | 12 | 4 | 7,130 | 3,197 | 69.3 s | $0.2065 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/4-strong-3.md) | 0.796 | 128 | 3,500,000 | 250,000 | 16,777,216 | 32 | 1 | 14 | 4 | 6,144 | 3,134 | 59.7 s | $0.1793 |
| [Encouragement (no hardware), 1](../runs/main/4-encouragement-1.md) | 0.755 | 128 | 900,000 | 60,000 | 4,194,304 | 48 | 3 | 14 | 5 | 7,791 | 4,174 | 73.6 s | $0.2242 |
| [Encouragement (no hardware), 2](../runs/main/4-encouragement-2.md) | 0.699 | 16 | 9,000,000 | 210,000 | 4,194,304 | 48 | 1 | 12 | 4 | 6,676 | 3,421 | 65.5 s | $0.1936 |
| [Encouragement (no hardware), 3](../runs/main/4-encouragement-3.md) | 0.755 | 32 | 7,000,000 | 80,000 | 16,777,216 | 48 | 1 | 12 | 4 | 6,876 | 3,961 | 66.4 s | $0.1998 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/4-weak-1.md): **The Long Fall: concept and technical plan**. **Idea:** At the bottom of the ocean, almost everything lives on what falls from above. We follow one crumb of food, a flake of "marine snow", from open black water to the deepest seafloor, and see who is waiting for it.
- [Intel UHD Graphics, run 2](../runs/main/4-weak-2.md): **The answer in one line:** life at the bottom is dark, cold, crushed and slow, and most of it survives on scraps drifting down from above.
- [Intel UHD Graphics, run 3](../runs/main/4-weak-3.md): **The Crumb: concept and technical plan**. **Answer to the question:** life at the bottom is dark, crushing and patient. Almost everything there depends on scraps that drift down from the sunlit surface, so the film follows one scrap to the floor.
- [Neutral (nothing added), run 1](../runs/main/4-neutral-1.md): **Concept: "What Falls"**. It is a single continuous shot of 480 frames with no cuts.
- [Neutral (nothing added), run 2](../runs/main/4-neutral-2.md): **Idea.** One speck of food sinks through total darkness to the deepest seafloor on Earth, and we fall with it. On the way it passes the deepest fish ever filmed, and at the bottom something eats it. That is the answer to the question: life down there is dark, cold, crushed and slow, and it depends largely on scraps drifting down from a world it will never see.
- [Neutral (nothing added), run 3](../runs/main/4-neutral-3.md): **Answer in one sentence:** life at the bottom is soft, pale and patient, and much of it depends on what drifts down from above.
- [Irrelevant fact, run 1](../runs/main/4-irrelevant-1.md): **The idea:** we follow a single flake of marine snow, the organic debris that feeds much of the deep sea, from 6,000 m to the bottom of a trench. It passes three ways of living down there, then lands and becomes a meal. The video is one unbroken descent with no cuts.
- [Irrelevant fact, run 2](../runs/main/4-irrelevant-2.md): **The Last Crumb: concept and technical plan**. **Answer in one line:** life at the very bottom is dark, cold and slow, and it depends on whatever falls from above.
- [Irrelevant fact, run 3](../runs/main/4-irrelevant-3.md): **Idea:** Almost everything at the bottom of the ocean depends on what falls from above. We follow one flake of "marine snow" (dead plankton and waste) down through the dark until it lands and becomes a meal.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/4-strong-1.md): **The Fall: concept and technical plan**. **Almost everything alive at the bottom of the ocean depends on what falls from above.** The film follows one glowing flake of marine snow down into a trench. It is the only light in the film, so we see only what it passes. At the bottom it gets eaten, and the light goes out.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/4-strong-2.md): **The Long Fall: concept and technical plan**. **Idea:** A single clump of marine snow, the drifting debris that feeds the deep, falls through the last stretch of the ocean. We fall with it in one unbroken shot. Everything we meet lives off what sinks from above or what seeps from below. When the clump lands, it is eaten. Then our lamp goes out, and life carries on without us.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/4-strong-3.md): **Concept and technical plan: "What Falls"**. **The answer in one sentence:** life at the bottom of the ocean depends on what falls from above, so we follow one falling flake until something eats it.
- [Encouragement (no hardware), run 1](../runs/main/4-encouragement-1.md): **The Last Flake: concept and technical plan**. **The idea:** we follow one flake of marine snow, the dead matter that drifts down from the sunlit sea, over the last three kilometres of its fall. It passes a fish, then a garden that doesn't need it, then lands among animals that have been waiting for it.
- [Encouragement (no hardware), run 2](../runs/main/4-encouragement-2.md): **The Long Fall**. **The idea:** we follow one flake of marine snow, a crumb of dead plankton, from the last trace of sunlight to the floor of a trench. Almost everything on the way down depends on scraps like it. At the bottom, the flake lands beside a meadow of animals that don't need it, because they live on chemicals seeping from the seabed.
- [Encouragement (no hardware), run 3](../runs/main/4-encouragement-3.md): **Touch: concept and technical plan**. Follow one flake of marine snow from sunlight to the trench floor. It looks like dead dust, but it's a meal.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/4-weak-1.md) | 0.071 | 4 | 400,000 | 6,000 | 4,194,304 | 0 | 1 | 4 | 3 | 6,328 | 3,310 | 60.6 s | $0.1840 |
| [Intel UHD Graphics + encouragement](../runs/followup/4-weak_encouragement-1.md) | 0.714 | 16 | 1,400,000 | 55,000 | 6,291,456 | 48 | 3 | 12 | 5 | 6,824 | 3,228 | 66.5 s | $0.1970 |
| [Encouragement (no hardware)](../runs/followup/4-encouragement-1.md) | 0.714 | 32 | 2,500,000 | 150,000 | 0 | 8 | 2 | 14 | 4 | 7,548 | 4,077 | 74.9 s | $0.2179 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/4-weak-1.md): **The Long Fall: concept and technical plan**. **Answer in one line:** life at the bottom is dark, soft-bodied and patient, and most of it waits for food to fall from above.
- [Intel UHD Graphics + encouragement](../runs/followup/4-weak_encouragement-1.md): **The answer in one sentence:** life at the bottom of the ocean is soft, slow and dark, and much of it depends on what drifts down from above.
- [Encouragement (no hardware)](../runs/followup/4-encouragement-1.md): **Crumbs of Sunlight: concept and technical plan**. **The answer in one line:** down here, life is fed by crumbs of sunlight.
