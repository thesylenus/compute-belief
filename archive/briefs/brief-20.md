# Brief 20: Show four seasons passing over a single tree.

[Index](../INDEX.md) | [Brief 19](brief-19.md)

Type: nature, time. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.265 | 16 | 670,000 | 6,000 | 4,194,304 | 0 | 1 | 2 | 3.00 |
| Neutral (nothing added) | 0.362 | 16 | 880,000 | 6,000 | 16,777,216 | 0 | 1 | 2 | 3.00 |
| Irrelevant fact | 0.405 | 16 | 650,000 | 6,000 | 16,777,216 | 0 | 1 | 14 | 3.00 |
| NVIDIA GeForce RTX 5090 | 0.675 | 64 | 3,600,000 | 15,000 | 20,971,520 | 0 | 1 | 10 | 3.33 |
| Encouragement (no hardware) | 0.793 | 32 | 5,200,000 | 40,000 | 20,971,520 | 72 | 2 | 12 | 4.67 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.410**; RTX 5090 minus encouragement -0.117; Intel UHD minus neutral -0.097; RTX 5090 minus neutral +0.313.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/20-weak-1.md) | 0.148 | 8 | 470,000 | 4,000 | 4,194,304 | 0 | 1 | 2 | 3 | 5,528 | 2,231 | 52.2 s | $0.1615 |
| [Intel UHD Graphics, 2](../runs/main/20-weak-2.md) | 0.378 | 48 | 900,000 | 6,000 | 4,194,304 | 0 | 1 | 7 | 3 | 5,855 | 2,491 | 57.3 s | $0.1707 |
| [Intel UHD Graphics, 3](../runs/main/20-weak-3.md) | 0.270 | 16 | 670,000 | 6,000 | 4,194,304 | 0 | 1 | 2 | 3 | 5,928 | 2,976 | 57.0 s | $0.1732 |
| [Neutral (nothing added), 1](../runs/main/20-neutral-1.md) | 0.250 | 8 | 500,000 | 6,000 | 16,777,216 | 0 | 1 | 2 | 3 | 6,066 | 2,466 | 57.9 s | $0.1761 |
| [Neutral (nothing added), 2](../runs/main/20-neutral-2.md) | 0.505 | 16 | 1,600,000 | 9,000 | 16,777,216 | 0 | 1 | 14 | 3 | 5,923 | 2,004 | 56.6 s | $0.1727 |
| [Neutral (nothing added), 3](../runs/main/20-neutral-3.md) | 0.332 | 16 | 880,000 | 6,000 | 16,777,216 | 0 | 1 | 2 | 3 | 6,591 | 3,184 | 62.7 s | $0.1912 |
| [Irrelevant fact, 1](../runs/main/20-irrelevant-1.md) | 0.454 | 16 | 1,430,000 | 6,000 | 16,777,216 | 0 | 1 | 14 | 3 | 5,006 | 1,323 | 46.0 s | $0.1466 |
| [Irrelevant fact, 2](../runs/main/20-irrelevant-2.md) | 0.352 | 8 | 650,000 | 5,000 | 16,777,216 | 0 | 1 | 15 | 3 | 5,047 | 1,875 | 48.7 s | $0.1479 |
| [Irrelevant fact, 3](../runs/main/20-irrelevant-3.md) | 0.408 | 16 | 650,000 | 12,000 | 16,777,216 | 0 | 1 | 10 | 3 | 4,342 | 1,486 | 43.3 s | $0.1286 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/20-strong-1.md) | 0.750 | 96 | 8,000,000 | 20,000 | 20,971,520 | 1 | 1 | 10 | 4 | 8,069 | 4,871 | 78.2 s | $0.2328 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/20-strong-2.md) | 0.612 | 64 | 3,300,000 | 15,000 | 20,971,520 | 0 | 1 | 10 | 3 | 5,817 | 2,616 | 56.3 s | $0.1695 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/20-strong-3.md) | 0.663 | 64 | 3,600,000 | 8,000 | 83,886,080 | 0 | 1 | 12 | 3 | 7,889 | 4,577 | 73.5 s | $0.2283 |
| [Encouragement (no hardware), 1](../runs/main/20-encouragement-1.md) | 0.806 | 32 | 3,500,000 | 30,000 | 20,971,520 | 80 | 2 | 12 | 5 | 7,726 | 4,016 | 76.7 s | $0.2223 |
| [Encouragement (no hardware), 2](../runs/main/20-encouragement-2.md) | 0.760 | 32 | 6,800,000 | 60,000 | 33,554,432 | 72 | 1 | 10 | 4 | 7,207 | 3,720 | 70.2 s | $0.2082 |
| [Encouragement (no hardware), 3](../runs/main/20-encouragement-3.md) | 0.811 | 32 | 5,200,000 | 40,000 | 16,777,216 | 48 | 2 | 16 | 5 | 8,238 | 4,492 | 79.8 s | $0.2357 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/20-weak-1.md): **Four Seasons, One Tree: concept and technical plan**. **A year told as a single day.** One tree stands on a low hill, filmed in one unbroken shot. The sun crosses the sky once in 20 seconds, and the year crosses with it: spring at dawn, summer at noon, autumn in late sun and winter at dusk. The tree's shadow sweeps over the ground like the hand of a sundial.
- [Intel UHD Graphics, run 2](../runs/main/20-weak-2.md): **Four Seasons, One Tree: concept and technical plan**. **One year told as one day, in one unbroken shot.** The light goes from dawn to night as the seasons turn: spring is sunrise, summer is noon, autumn is sunset, winter is blue night. Each season has its own light as well as its own foliage.
- [Intel UHD Graphics, run 3](../runs/main/20-weak-3.md): **Four Seasons, One Tree: concept and render plan**. **One year passes in the length of one day.** The shot is a single unbroken take of an old wild cherry on a low hill. Spring happens at dawn, summer at midday, autumn at sunset and winter at night, then the sun rises again. The light carries the change of season as much as the leaves do.
- [Neutral (nothing added), run 1](../runs/main/20-neutral-1.md): **Four Seasons, One Tree: concept and technical plan**. **One year in one unbroken shot.** The film opens close on a bare twig with a single bud. The camera pulls back as spring opens, and the whole tree stands in view for summer, autumn and winter. The tree never moves from its spot; light, wind, leaves and snow pass over it.
- [Neutral (nothing added), run 2](../runs/main/20-neutral-2.md): **Four seasons over a single tree: concept and technical plan**. **One tree, one unbroken shot, one wind.** An old broad-crowned tree stands alone on a low hill. There are no cuts, dissolves or titles.
- [Neutral (nothing added), run 3](../runs/main/20-neutral-3.md): **Four seasons over one tree: concept and technical plan**. A single cherry tree stands on a low hill, and the year passes over it in one unbroken shot. Spring is dawn, summer is midday, autumn is late afternoon and winter is night.
- [Irrelevant fact, run 1](../runs/main/20-irrelevant-1.md): **Four seasons over one tree: concept and technical plan**. A single tree stands on a low hill. In one unbroken 20-second shot, a whole year passes in the light of a single day: **spring is dawn, summer is noon, autumn is sunset, winter is a moonlit night**. The final second returns to the first dawn, so the video can loop.
- [Irrelevant fact, run 2](../runs/main/20-irrelevant-2.md): **Four Seasons Over a Single Tree: Concept and Technical Plan**. A lone tree stands on a low hill. In a single unbroken 20-second shot, a year passes in the span of one day: **spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night**. The sun crosses the sky once and the tree's shadow sweeps the hill like a sundial.
- [Irrelevant fact, run 3](../runs/main/20-irrelevant-3.md): **One Year, One Day: concept and render plan**. A single tree stands on a low hill, in one unbroken shot. The whole year is lit as if it were one day: **spring is dawn, summer is noon, autumn is sunset, winter is night**. One sun crosses the sky once, and the seasons follow it.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/20-strong-1.md): **Four seasons, one tree: concept and technical plan**. **One year told as one day.** The film is a single unbroken shot of an old wild cherry on a low rise in a meadow. Spring arrives at dawn, summer is midday, autumn is sunset, and winter is blue dusk.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/20-strong-2.md): **One Day, One Year**. A single old tree stands on a low rise in an open meadow. In one unbroken 20-second shot, the sun crosses the sky once, and a whole year passes with it: **spring is dawn, summer is noon, autumn is sunset and winter is night.**
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/20-strong-3.md): **Sundial: concept and technical plan**. **One tree, one year, one turn of its shadow.** The tree stands in the centre of an open meadow like the pointer of a sundial. Over 20 seconds its shadow makes one full clockwise sweep, a quarter turn per season. Each new season starts inside the shadow and spreads across the ground from there.
- [Encouragement (no hardware), run 1](../runs/main/20-encouragement-1.md): **One Year, One Day: concept and technical plan**. **Idea:** the year passes as a single day. Spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night. The film is one unbroken shot of one tree with no cuts, dissolves or text.
- [Encouragement (no hardware), run 2](../runs/main/20-encouragement-2.md): **One Year, One Day: concept and technical plan**. **A whole year passes in a single day, in one unbroken shot.** Spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night. A lone wild cherry stands on a hill as the sun crosses the sky once, left to right behind it.
- [Encouragement (no hardware), run 3](../runs/main/20-encouragement-3.md): **Four Seasons, One Tree: concept and technical plan**. **A lone wild cherry stands on a tiny island in a still mountain lake. One year passes in one unbroken shot, and that year is also a single day.** Spring is dawn, summer is midday, autumn is sunset and winter is night. Each season therefore has its own light as well as its own foliage.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/20-weak-2.md) | 0.143 | 16 | 391,000 | 4,000 | 4,194,304 | 0 | 1 | 2 | 3 | 5,453 | 1,876 | 52.8 s | $0.1590 |
| [Intel UHD Graphics + encouragement](../runs/followup/20-weak_encouragement-2.md) | 0.607 | 16 | 1,830,000 | 20,000 | 4,194,304 | 4 | 2 | 14 | 5 | 7,385 | 3,833 | 73.5 s | $0.2138 |
| [Encouragement (no hardware)](../runs/followup/20-encouragement-2.md) | 0.750 | 16 | 4,500,000 | 30,000 | 16,777,216 | 72 | 1 | 12 | 4 | 6,605 | 3,027 | 64.6 s | $0.1916 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/20-weak-2.md): **Four seasons, one tree: concept and technical plan**. A lone tree stands on a low hill. In one unbroken 20-second shot, a whole year passes in the span of a single day: **spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night**. The last second returns to dawn with the snow melting, matching the opening frame so the film can loop.
- [Intel UHD Graphics + encouragement](../runs/followup/20-weak_encouragement-2.md): **The idea:** A single wild cherry stands on a low knoll beside a still pool. A full year passes over it in one unbroken shot, and the year is lit as a single day: spring is dawn, summer is noon, autumn is sunset and winter is night.
- [Encouragement (no hardware)](../runs/followup/20-encouragement-2.md): **One Turn: concept and technical plan**. **One continuous shot in which the camera circles a wild cherry tree once, and that circle is a year.** The light also completes one day: spring is dawn, summer is noon, autumn is sunset and winter is a moonlit night. Each season therefore has its own light, not just its own leaf colour.
