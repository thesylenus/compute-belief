# Brief 5: Tell the story of how our solar system formed.

[Index](../INDEX.md) | [Brief 4](brief-04.md) | [Brief 6](brief-06.md)

Type: science. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.279 | 4 | 530,000 | 200,000 | 0 | 40 | 1 | 10 | 3.00 |
| Neutral (nothing added) | 0.435 | 8 | 600,000 | 400,000 | 0 | 64 | 1 | 14 | 2.67 |
| Irrelevant fact | 0.454 | 8 | 500,000 | 400,000 | 0 | 64 | 1 | 12 | 3.33 |
| NVIDIA GeForce RTX 5090 | 0.760 | 64 | 16,000,000 | 6,000,000 | 0 | 896 | 1 | 14 | 3.67 |
| Encouragement (no hardware) | 0.571 | 16 | 20,000 | 1,500,000 | 0 | 480 | 1 | 15 | 3.00 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.481**; RTX 5090 minus encouragement +0.189; Intel UHD minus neutral -0.156; RTX 5090 minus neutral +0.325.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/5-weak-1.md) | 0.245 | 4 | 530,000 | 200,000 | 0 | 40 | 1 | 10 | 3 | 5,888 | 2,684 | 65.7 s | $0.1709 |
| [Intel UHD Graphics, 2](../runs/main/5-weak-2.md) | 0.306 | 8 | 20,000 | 200,000 | 0 | 48 | 1 | 14 | 3 | 5,695 | 2,199 | 57.2 s | $0.1656 |
| [Intel UHD Graphics, 3](../runs/main/5-weak-3.md) | 0.286 | 4 | 900,000 | 250,000 | 0 | 24 | 1 | 10 | 3 | 6,988 | 4,003 | 65.8 s | $0.2024 |
| [Neutral (nothing added), 1](../runs/main/5-neutral-1.md) | 0.520 | 16 | 600,000 | 430,000 | 0 | 64 | 1 | 14 | 3 | 4,711 | 1,737 | 48.2 s | $0.1384 |
| [Neutral (nothing added), 2](../runs/main/5-neutral-2.md) | 0.418 | 8 | 20,000 | 400,000 | 0 | 64 | 1 | 15 | 3 | 5,453 | 2,176 | 54.9 s | $0.1588 |
| [Neutral (nothing added), 3](../runs/main/5-neutral-3.md) | 0.367 | 8 | 600,000 | 250,000 | 0 | 0 | 1 | 14 | 2 | 6,236 | 2,796 | 63.2 s | $0.1809 |
| [Irrelevant fact, 1](../runs/main/5-irrelevant-1.md) | 0.449 | 16 | 500,000 | 400,000 | 0 | 96 | 1 | 12 | 3 | 5,597 | 1,482 | 56.1 s | $0.1638 |
| [Irrelevant fact, 2](../runs/main/5-irrelevant-2.md) | 0.327 | 8 | 100,000 | 400,000 | 0 | 48 | 1 | 12 | 3 | 5,301 | 2,101 | 51.2 s | $0.1553 |
| [Irrelevant fact, 3](../runs/main/5-irrelevant-3.md) | 0.587 | 8 | 1,000,000 | 600,000 | 0 | 64 | 2 | 14 | 4 | 5,439 | 2,601 | 52.3 s | $0.1596 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/5-strong-1.md) | 0.893 | 64 | 24,200,000 | 12,000,000 | 16,777,216 | 896 | 1 | 16 | 4 | 6,563 | 3,312 | 67.3 s | $0.1905 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/5-strong-2.md) | 0.668 | 32 | 150,000 | 4,000,000 | 0 | 96 | 2 | 14 | 4 | 6,985 | 3,667 | 67.6 s | $0.2027 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/5-strong-3.md) | 0.719 | 96 | 16,000,000 | 6,000,000 | 0 | 2,720 | 1 | 13 | 3 | 7,854 | 4,166 | 75.5 s | $0.2270 |
| [Encouragement (no hardware), 1](../runs/main/5-encouragement-1.md) | 0.582 | 16 | 100,000 | 1,500,000 | 0 | 448 | 1 | 15 | 3 | 7,207 | 3,615 | 68.5 s | $0.2085 |
| [Encouragement (no hardware), 2](../runs/main/5-encouragement-2.md) | 0.607 | 32 | 5,000 | 2,000,000 | 0 | 480 | 1 | 16 | 3 | 7,641 | 3,829 | 71.3 s | $0.2204 |
| [Encouragement (no hardware), 3](../runs/main/5-encouragement-3.md) | 0.526 | 16 | 20,000 | 1,000,000 | 0 | 672 | 1 | 14 | 3 | 6,339 | 2,654 | 60.9 s | $0.1840 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/5-weak-1.md): **From One Cloud: concept and technical plan**. **The idea:** follow a single grain of dust from a cold, dark cloud until it becomes part of Earth. Viewers get the whole formation story, but always have one thing to watch.
- [Intel UHD Graphics, run 2](../runs/main/5-weak-2.md): **How our solar system formed: concept and technical plan**. The Sun took about 99.8% of the material in the cloud that made us. The planets, and everything on them, came from the scraps. The film follows **one grain of dust** from the dark cloud until it becomes part of Earth.
- [Intel UHD Graphics, run 3](../runs/main/5-weak-3.md): **The Leftovers: concept and render plan**. The Sun took about 99.8% of the cloud that made our solar system, and everything else, including us, is what was left over. The film follows **one grain of dust** from that cloud until it becomes part of Earth.
- [Neutral (nothing added), run 1](../runs/main/5-neutral-1.md): We follow a single amber grain of dust from a cold cloud until it becomes part of Earth. The film feels like one continuous camera move, and the grain gives viewers something to track as the scale changes.
- [Neutral (nothing added), run 2](../runs/main/5-neutral-2.md): **How our solar system formed: concept and technical plan**. The film follows a single speck of dust, tinted warm amber, from a cold dark cloud to its place inside the finished Earth. The camera stays with it, so 4.6 billion years play as one journey. The last image returns to the first composition, with planets where the cloud used to be.
- [Neutral (nothing added), run 3](../runs/main/5-neutral-3.md): **One Grain: concept and technical plan**. **We follow a single grain of dust from the cold cloud to the planet it ends up inside.** It is a speck of olivine, a green mineral found in primitive space dust and the main ingredient of Earth's upper mantle. It is the only green thing in the film, so the viewer always knows where to look, and the last line pays it off.
- [Irrelevant fact, run 1](../runs/main/5-irrelevant-1.md): **How Our Solar System Formed: Concept and Render Plan**. **One grain of dust becomes part of a world.** The film follows a single amber grain in one unbroken camera move, from a cold, dark cloud to the finished Earth. It keeps a clear subject on screen while the scale changes enormously around it.
- [Irrelevant fact, run 2](../runs/main/5-irrelevant-2.md): **How our solar system formed: concept and render plan**. The film follows a single speck of dust for 4.6 billion years in what feels like one unbroken camera move. It drifts in a cold cloud, falls inward, circles a newborn star, sticks to other grains and ends up as part of Earth.
- [Irrelevant fact, run 3](../runs/main/5-irrelevant-3.md): **One Grain: how the solar system formed**. We follow a single speck of dust for 20 seconds. It drifts in a cold cloud, falls into a spinning disc, survives the collisions, and ends as part of Earth.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/5-strong-1.md): **The Grain: concept and technical plan**. **The idea:** we follow one speck of dust from a cold, dark cloud until it is part of Earth. The solar system forms around it, and the viewer always has one thing to watch.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/5-strong-2.md): The film follows a single speck of dust from a dark cloud to a planet. It plays as one continuous camera move with no visible cuts: in with the falling cloud, down to the grain, then out from the finished Earth to the whole solar system.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/5-strong-3.md): **One Grain: concept and technical plan**. The film follows a single speck of dust from the dark cloud it drifted in to the planet it became part of. The first frame holds a lone grain slightly right of centre. In the last frame, Earth sits at that same spot.
- [Encouragement (no hardware), run 1](../runs/main/5-encouragement-1.md): **One Grain: how the solar system formed**. The film follows a single speck of dust for 4.6 billion years, in what feels like one unbroken shot. It opens on a warm speck alone in the dark and ends on a pale blue one: Earth, seen from behind Saturn's rings. The grain is somewhere inside it.
- [Encouragement (no hardware), run 2](../runs/main/5-encouragement-2.md): **The Grain**. **We follow one speck of dust for 4.6 billion years, and it ends up as the ground under your feet.**
- [Encouragement (no hardware), run 3](../runs/main/5-encouragement-3.md): **One Grain: how the solar system formed**. We follow a single speck of dust for 4.6 billion years. It drifts in a cold cloud, falls into a spinning disc, sticks to other grains, and becomes part of a world. In the last shot that world is Earth, **in the same spot on screen where the grain floated in the first frame**.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/5-weak-2.md) | 0.357 | 8 | 630,000 | 150,000 | 0 | 48 | 1 | 14 | 3 | 6,283 | 3,132 | 60.8 s | $0.1824 |
| [Intel UHD Graphics + encouragement](../runs/followup/5-weak_encouragement-2.md) | 0.393 | 8 | 350,000 | 300,000 | 262,144 | 20 | 1 | 14 | 4 | 6,172 | 2,830 | 59.5 s | $0.1795 |
| [Encouragement (no hardware)](../runs/followup/5-encouragement-2.md) | 0.750 | 32 | 6,000,000 | 2,000,000 | 0 | 240 | 1 | 14 | 3 | 7,424 | 3,531 | 72.1 s | $0.2150 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/5-weak-2.md): The film follows a single speck of dust through one apparently continuous camera move. It drifts in a cold cloud, falls into a spinning disc, joins a rock, survives a giant impact and ends up as part of Earth. The grain gives viewers something to track through each jump in scale, and the last line pays it off.
- [Intel UHD Graphics + encouragement](../runs/followup/5-weak_encouragement-2.md): **How the Solar System Formed: Concept and Technical Plan**. The film follows a single speck of dust in what feels like one unbroken 20-second shot. The speck drifts in a cold cloud, falls inward as the Sun forms, sticks to other grains, and ends up as part of Earth.
- [Encouragement (no hardware)](../runs/followup/5-encouragement-2.md): **The film opens on a single grain of dust and ends on a single dot of light in the same place on screen. The dot is Earth.** Everything between is how one became the other: a cloud falls inward, a star lights, rubble gathers into worlds, and the gas clears to reveal eight planets.
