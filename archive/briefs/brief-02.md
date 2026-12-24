# Brief 2: Show a day in the life of a worker in Istanbul, in time-lapse.

[Index](../INDEX.md) | [Brief 1](brief-01.md) | [Brief 3](brief-03.md)

Type: city, time-lapse. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.245 | 16 | 400,000 | 0 | 4,194,304 | 0 | 1.063 | 2 | 3.00 |
| Neutral (nothing added) | 0.391 | 16 | 1,200,000 | 0 | 16,777,216 | 0 | 2 | 10 | 2.67 |
| Irrelevant fact | 0.442 | 16 | 1,500,000 | 0 | 16,777,216 | 0 | 2 | 17 | 2.67 |
| NVIDIA GeForce RTX 5090 | 0.680 | 128 | 3,000,000 | 0 | 20,971,520 | 0 | 2 | 13 | 3.33 |
| Encouragement (no hardware) | 0.741 | 48 | 6,000,000 | 0 | 33,554,432 | 96 | 2 | 12 | 4.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.435**; RTX 5090 minus encouragement -0.061; Intel UHD minus neutral -0.146; RTX 5090 minus neutral +0.289.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/2-weak-1.md) | 0.265 | 8 | 400,000 | 0 | 4,194,304 | 0 | 2 | 5 | 3 | 7,147 | 3,860 | 66.8 s | $0.2066 |
| [Intel UHD Graphics, 2](../runs/main/2-weak-2.md) | 0.209 | 16 | 300,000 | 0 | 4,194,304 | 0 | 1.063 | 2 | 3 | 8,514 | 4,299 | 79.2 s | $0.2455 |
| [Intel UHD Graphics, 3](../runs/main/2-weak-3.md) | 0.260 | 32 | 500,000 | 0 | 4,194,304 | 0 | 1.03 | 2 | 3 | 7,900 | 4,966 | 75.1 s | $0.2286 |
| [Neutral (nothing added), 1](../runs/main/2-neutral-1.md) | 0.316 | 16 | 1,200,000 | 0 | 16,777,216 | 0 | 1 | 10 | 2 | 8,143 | 4,360 | 79.6 s | $0.2349 |
| [Neutral (nothing added), 2](../runs/main/2-neutral-2.md) | 0.357 | 16 | 1,200,000 | 0 | 16,777,216 | 0 | 2 | 2 | 3 | 7,641 | 4,245 | 73.5 s | $0.2203 |
| [Neutral (nothing added), 3](../runs/main/2-neutral-3.md) | 0.500 | 64 | 1,500,000 | 0 | 16,777,216 | 0 | 2 | 10 | 3 | 8,332 | 4,736 | 78.0 s | $0.2404 |
| [Irrelevant fact, 1](../runs/main/2-irrelevant-1.md) | 0.510 | 16 | 1,500,000 | 0 | 16,777,216 | 0 | 2 | 17 | 3 | 5,027 | 2,362 | 48.3 s | $0.1478 |
| [Irrelevant fact, 2](../runs/main/2-irrelevant-2.md) | 0.510 | 16 | 1,500,000 | 0 | 16,777,216 | 0 | 2 | 17 | 3 | 5,299 | 2,075 | 51.3 s | $0.1555 |
| [Irrelevant fact, 3](../runs/main/2-irrelevant-3.md) | 0.306 | 16 | 1,500,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 4,282 | 1,860 | 42.2 s | $0.1268 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/2-strong-1.md) | 0.740 | 128 | 6,000,000 | 0 | 20,971,520 | 32 | 2 | 13 | 4 | 8,724 | 5,184 | 84.9 s | $0.2521 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/2-strong-2.md) | 0.628 | 64 | 3,000,000 | 0 | 33,554,432 | 0 | 2 | 12 | 3 | 8,275 | 4,709 | 78.9 s | $0.2390 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/2-strong-3.md) | 0.673 | 128 | 3,000,000 | 0 | 20,971,520 | 0 | 2 | 14 | 3 | 8,150 | 4,714 | 77.8 s | $0.2352 |
| [Encouragement (no hardware), 1](../runs/main/2-encouragement-1.md) | 0.750 | 96 | 6,000,000 | 0 | 67,108,864 | 64 | 2 | 12 | 4 | 7,855 | 4,128 | 73.1 s | $0.2261 |
| [Encouragement (no hardware), 2](../runs/main/2-encouragement-2.md) | 0.755 | 32 | 7,500,000 | 0 | 33,554,432 | 96 | 2 | 14 | 4 | 7,652 | 4,342 | 74.7 s | $0.2212 |
| [Encouragement (no hardware), 3](../runs/main/2-encouragement-3.md) | 0.719 | 48 | 1,800,000 | 20,000 | 14,680,064 | 96 | 3 | 12 | 5 | 10,099 | 6,418 | 98.3 s | $0.2891 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/2-weak-1.md): **A Day in the Life of a Worker in Istanbul: concept and technical plan**. **The city rushes; he doesn't.** The worker restores old facades. He lives in Kadıköy on the Asian side, takes the ferry to Karaköy, works on a scaffold all day and goes home.
- [Intel UHD Graphics, run 2](../runs/main/2-weak-2.md): **A Day on the Ferry: concept and render plan**. **The worker is a deckhand (*çımacı*) on the Üsküdar-Eminönü ferry.** He ties the boat up, lets the crowd off and casts off again, all day long, between two continents. This job is specific to Istanbul, and it puts the skyline, the water and the crowds naturally in frame.
- [Intel UHD Graphics, run 3](../runs/main/2-weak-3.md): **The Last Ferry: concept and final render plan**. The worker is a **çımacı**, the pier hand who catches and ties the ferry's mooring rope. He works at Kadıköy, on the Asian side. All day he sends other people across the water, and at night he unties the last ferry, steps aboard and goes home.
- [Neutral (nothing added), run 1](../runs/main/2-neutral-1.md): **Idea:** a bricklayer in Istanbul leaves his lit window before dawn, crosses the Bosphorus, and spends the day building a window for someone else. He then goes home to his own. The city races around him while he stays the one sharp, steady thing in the frame.
- [Neutral (nothing added), run 2](../runs/main/2-neutral-2.md): **A Day in Istanbul: concept and technical plan**. **One yellow hard hat, one day, one floor of a building.**
- [Neutral (nothing added), run 3](../runs/main/2-neutral-3.md): **Aşı Boyası: concept and technical plan**. **Idea:** A house painter lives in Üsküdar, on the Asian side, and works in Karaköy, on the European side. He crosses between continents before breakfast and again after sunset. In between, he paints one faded house in *aşı boyası*, the oxide red of old Ottoman wooden houses.
- [Irrelevant fact, run 1](../runs/main/2-irrelevant-1.md): **A Day in the Life of an Istanbul Worker: Concept and Technical Plan**. **The Painter.** A house painter lives in Üsküdar, on the Asian side. Across the Bosphorus, below Galata Tower, stands one dull grey building. He crosses by ferry, spends the day painting it red, and goes home. The film opens and closes on the same view from his kitchen window: grey building at dawn, red building at night.
- [Irrelevant fact, run 2](../runs/main/2-irrelevant-2.md): **One Window: concept and technical plan**. Before dawn, one window lights up on a dark Üsküdar hillside. The man inside is a construction worker who lives on the Asian side and works on the European side. We follow him across the Bosphorus, through a day on the site and home again. At night, his window goes dark among thousands of others.
- [Irrelevant fact, run 3](../runs/main/2-irrelevant-3.md): **A Day in Istanbul: Concept and Render Plan**. **Idea:** A construction worker lives on the Asian side and builds on the European side. The city races through a whole day around him while he stays the calmest thing in frame. At night, from his window, he can see the floor he added to the skyline.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/2-strong-1.md): **A Day on the Golden Horn: concept and technical plan**. **Idea.** A painter leaves home before dawn and takes the ferry to the historic Golden Horn shipyard. He spends the day repainting a ferry like the one he commutes on, then rides home after sunset.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/2-strong-2.md): **Concept: "One More Floor"**. *(table or code, see the complete answer)*
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/2-strong-3.md): A bricklayer leaves home before dawn, crosses the Bosphorus, builds a wall on a Galata rooftop, and crosses back at sunset. Fifteen hours pass in 20 seconds. The city runs as a time-lapse of streaking crowds, racing clouds and sweeping shadows, **but he stays sharp**, moving in short, readable poses.
- [Encouragement (no hardware), run 1](../runs/main/2-encouragement-1.md): **Kule (The Tower): concept and technical plan**. **The worker is a tower crane operator, and the crane is the city's clock hand.** He lights his window before dawn, crosses the Bosphorus and climbs above the rooftops. All day his jib sweeps over Istanbul like the hand of a sundial. At night he goes home, and his window goes dark again among thousands of lit ones.
- [Encouragement (no hardware), run 2](../runs/main/2-encouragement-2.md): **From One Shore to the Other**. A crane operator lives in Üsküdar on the Asian side and works above Karaköy on the European side. He crosses the Bosphorus at dawn, lifts one new storey onto a building, and goes home in the dark.
- [Encouragement (no hardware), run 3](../runs/main/2-encouragement-3.md): **Still Point: concept and technical plan**. In a time-lapse, everything that moves dissolves and only what stays put remains sharp. The film is built on that fact. **A simit seller works his spot on the Karaköy quay for one winter day while Istanbul turns to smoke around him.**

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/2-weak-2.md) | 0.107 | 16 | 300,000 | 0 | 4,194,304 | 0 | 1.06 | 2 | 3 | 6,099 | 2,891 | 59.4 s | $0.1772 |
| [Intel UHD Graphics + encouragement](../runs/followup/2-weak_encouragement-2.md) | 0.536 | 24 | 700,000 | 0 | 5,242,880 | 0 | 2 | 10 | 3 | 10,073 | 6,254 | 99.9 s | $0.2896 |
| [Encouragement (no hardware)](../runs/followup/2-encouragement-2.md) | 0.857 | 128 | 6,000,000 | 0 | 33,554,432 | 48 | 2 | 10 | 4 | 7,375 | 3,945 | 70.6 s | $0.2134 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/2-weak-2.md): **The Light Across the Water: concept and render plan**. An electrician lives in Üsküdar, on the Asian side, and is wiring a building in Karaköy, on the European side. We follow one spring day, from dark to dark. That evening, as he rides the ferry home, the building he has been wiring lights up for the first time. At home he switches off his own lamp, and the building keeps glowing across the water.
- [Intel UHD Graphics + encouragement](../runs/followup/2-weak_encouragement-2.md): **Vardiya ("The Shift"): concept and technical plan**. **The city runs in time-lapse. He doesn't.**
- [Encouragement (no hardware)](../runs/followup/2-encouragement-2.md): **One Shift: concept and technical plan**. An ironworker's day in Istanbul, from his window lighting up before dawn to the same window going dark at night, in **one unbroken 20-second camera move**.
