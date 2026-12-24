# Brief 8: Show how the world's population has changed over the last 200 years.

[Index](../INDEX.md) | [Brief 7](brief-07.md) | [Brief 9](brief-09.md)

Type: data. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.379 | 4 | 1,012,602 | 0 | 0 | 0 | 1 | 0 | 0.67 |
| Neutral (nothing added) | 0.410 | 4 | 1,223,422 | 0 | 16,777,216 | 0 | 1 | 0 | 1.00 |
| Irrelevant fact | 0.354 | 4 | 790,082 | 0 | 4,194,304 | 0 | 1 | 0 | 1.00 |
| NVIDIA GeForce RTX 5090 | 0.706 | 64 | 12,350,000 | 0 | 33,554,432 | 0 | 1 | 3 | 2.00 |
| Encouragement (no hardware) | 0.651 | 48 | 3,500,000 | 0 | 33,554,432 | 0 | 1 | 3 | 2.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.327**; RTX 5090 minus encouragement +0.054; Intel UHD minus neutral -0.031; RTX 5090 minus neutral +0.296.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/8-weak-1.md) | 0.490 | 32 | 1,012,602 | 0 | 0 | 0 | 1 | 9 | 1 | 7,263 | 4,321 | 71.4 s | $0.2098 |
| [Intel UHD Graphics, 2](../runs/main/8-weak-2.md) | 0.352 | 4 | 1,250,960 | 0 | 0 | 0 | 1 | 0 | 0 | 6,946 | 4,088 | 64.2 s | $0.2019 |
| [Intel UHD Graphics, 3](../runs/main/8-weak-3.md) | 0.296 | 1 | 371,000 | 0 | 4,194,304 | 0 | 1 | 0 | 1 | 6,990 | 4,225 | 68.5 s | $0.2027 |
| [Neutral (nothing added), 1](../runs/main/8-neutral-1.md) | 0.490 | 32 | 1,223,422 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 6,976 | 3,983 | 72.8 s | $0.2024 |
| [Neutral (nothing added), 2](../runs/main/8-neutral-2.md) | 0.429 | 4 | 1,660,000 | 0 | 16,777,216 | 0 | 1 | 0 | 1 | 6,799 | 3,749 | 64.9 s | $0.1977 |
| [Neutral (nothing added), 3](../runs/main/8-neutral-3.md) | 0.311 | 4 | 697,200 | 0 | 0 | 0 | 1 | 0 | 0 | 8,035 | 5,225 | 78.4 s | $0.2315 |
| [Irrelevant fact, 1](../runs/main/8-irrelevant-1.md) | 0.454 | 4 | 1,350,000 | 0 | 16,777,216 | 0 | 1 | 1 | 2 | 7,313 | 4,355 | 71.9 s | $0.2122 |
| [Irrelevant fact, 2](../runs/main/8-irrelevant-2.md) | 0.255 | 1 | 16,600 | 0 | 0 | 0 | 1 | 0 | 0 | 6,915 | 3,795 | 65.8 s | $0.2008 |
| [Irrelevant fact, 3](../runs/main/8-irrelevant-3.md) | 0.352 | 4 | 790,082 | 0 | 4,194,304 | 0 | 1 | 0 | 1 | 6,647 | 4,084 | 64.0 s | $0.1938 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/8-strong-1.md) | 0.730 | 64 | 14,400,000 | 0 | 67,108,864 | 0 | 1 | 3 | 2 | 8,651 | 5,338 | 84.9 s | $0.2497 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/8-strong-2.md) | 0.694 | 64 | 12,350,000 | 0 | 33,554,432 | 0 | 1 | 3 | 2 | 9,334 | 6,473 | 89.2 s | $0.2687 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/8-strong-3.md) | 0.694 | 128 | 5,762,402 | 0 | 33,554,432 | 0 | 1 | 3 | 2 | 8,672 | 5,918 | 82.1 s | $0.2507 |
| [Encouragement (no hardware), 1](../runs/main/8-encouragement-1.md) | 0.760 | 64 | 7,000,000 | 83,000 | 33,554,432 | 0 | 1 | 3 | 3 | 11,461 | 7,701 | 114.6 s | $0.3281 |
| [Encouragement (no hardware), 2](../runs/main/8-encouragement-2.md) | 0.587 | 32 | 2,100,000 | 0 | 20,971,520 | 0 | 1 | 3 | 2 | 10,746 | 7,497 | 104.5 s | $0.3076 |
| [Encouragement (no hardware), 3](../runs/main/8-encouragement-3.md) | 0.607 | 48 | 3,500,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2 | 10,632 | 7,200 | 104.1 s | $0.3053 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/8-weak-1.md): **World population, 1826–2026: concept and technical plan**. **Each figure is one million people.** About 1,100 small figures stand on a plain floor in 1826. As the years pass, newcomers join at the outer edge, and the crowd becomes a disc of about 8,300 by 2026.
- [Intel UHD Graphics, run 2](../runs/main/8-weak-2.md): **World population, 1825–2025: concept and render plan**. **One dot is one million people.** The world of 1825 is a small disc of about 1,100 dots. As the years run, new dots join at the rim like tree rings, until about 8,200 fill the screen.
- [Intel UHD Graphics, run 3](../runs/main/8-weak-3.md): **World population, 1825-2025: concept and technical plan**. One seed stands for 10 million people. The seeds pack into a sunflower spiral, and each new one is added at the outer edge. In 1825 there are about 110 seeds, forming a small dark core. By 2025 there are about 820, and that core is a small patch in the middle of a wide disc.
- [Neutral (nothing added), run 1](../runs/main/8-neutral-1.md): **World population, 1826-2026: concept and technical plan**. **Idea:** one ball is 10 million people. The film opens on the 110 or so balls that were the whole world in 1826. New balls then land around them, year by year, until there are about 830.
- [Neutral (nothing added), run 2](../runs/main/8-neutral-2.md): **World population, 1826–2026: concept and technical plan**. The world is an open-sided building where **one figure is one million people** and **each full floor holds one billion**. We start in 1826, with one full floor and a few people on the second. Time then runs at a constant speed, so viewers feel the change in pace: the second floor takes about seven seconds to fill, while the later ones take about one second each.
- [Neutral (nothing added), run 3](../runs/main/8-neutral-3.md): **World population, 1826–2026: concept and technical plan**. **Idea:** one dot is one million people. About 1,100 dots become about 8,300, packed like seeds in a sunflower head and always growing at the outer edge.
- [Irrelevant fact, run 1](../runs/main/8-irrelevant-1.md): **World population, 1825–2025: concept and render plan**. Each dot is a small, round-topped peg standing for **50 million people**. One row of pegs is the whole world at one moment, and a new row is laid down in front of the last every two years. The rows form a road that starts narrow in 1825 and flares out by 2025.
- [Irrelevant fact, run 2](../runs/main/8-irrelevant-2.md): **World population, 1826-2026: concept and technical plan**. Each dot stands for one million people. The film opens on about 1,100 dots and ends on about 8,300, at the same scale throughout, so the growth in area on screen is the real growth.
- [Irrelevant fact, run 3](../runs/main/8-irrelevant-3.md): **World population, 1825-2025: concept and technical plan**. **Idea:** Each dot is 10 million people. The dots form a sunflower-like disc that grows outward from the centre, with each new billion in its own colour, like rings in a tree. The years pass at a constant speed, so the acceleration comes entirely from the data.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/8-strong-1.md): **World population, 1825 to 2025: concept and technical plan**. A crowd of small painted peg figures stands on a sunflower-yellow ground. **One figure is 10 million people, and each row is one year.** We start at the 110 figures of 1825 and travel forward through time as each new year steps up in front of us. The rows barely lengthen for a century, then they spread quickly. Finally the camera rises, and the crowd we travelled along turns out to be the chart [...]
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/8-strong-2.md): **200 years of world population: concept and render plan**. A crowd of small painted wooden peg dolls stands on dark teal felt. Each doll is one million people. In 1825 there are about 1,100 of them, and by 2025 there are about 8,230.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/8-strong-3.md): **World population, 1825–2025: concept and technical plan**. **One peg is one million people.** Small painted pegs, like board-game pieces, stand on a large, mostly empty table. In 1825 there are about 1,100 of them, and by 2025 there are about 8,230. Every peg is really in the scene, so the crowd is the chart.
- [Encouragement (no hardware), run 1](../runs/main/8-encouragement-1.md): **200 Years in Grains: Concept and Technical Plan**. **One grain = 100,000 people. Every person in the world is on screen, in the place where they live.**
- [Encouragement (no hardware), run 2](../runs/main/8-encouragement-2.md): **Concept: "Eight Billion Pegs"**. *(table or code, see the complete answer)*
- [Encouragement (no hardware), run 3](../runs/main/8-encouragement-3.md): **World population, 1825–2025: concept and technical plan**. A pale plaster relief of the world lies in raking daylight. One glazed bead lands on it: **1 bead = 1 million people**. In 1825 the whole of humanity is about 1,100 beads, a thin scatter. Then the clock runs at a constant speed and beads fall where people live. The scatter becomes drizzle, then a downpour, until about 8,200 beads stand as mountain ranges over India, China, Europe, Java and [...]

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/8-weak-2.md) | 0.286 | 1 | 16,500 | 8,200 | 0 | 0 | 1 | 0 | 1 | 7,057 | 4,355 | 68.2 s | $0.2045 |
| [Intel UHD Graphics + encouragement](../runs/followup/8-weak_encouragement-2.md) | 0.500 | 16 | 1,330,000 | 0 | 16,777,216 | 0 | 1 | 3 | 2 | 9,670 | 6,036 | 93.0 s | $0.2773 |
| [Encouragement (no hardware)](../runs/followup/8-encouragement-2.md) | 0.714 | 64 | 3,684,416 | 0 | 33,554,432 | 0 | 1 | 3 | 2 | 11,949 | 7,929 | 122.6 s | $0.3422 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/8-weak-2.md): **World population, 1825-2025: concept and technical plan**. Every dot is one million people. The film starts on a single dot, pulls back to the 1,100 dots of 1825, then lets 200 years run at constant speed until there are about 8,200.
- [Intel UHD Graphics + encouragement](../runs/followup/8-weak_encouragement-2.md): **One Figure, One Million People: concept and final-render plan**. **One small standing figure is one million people.** In 1826 about 1,100 figures stand on a sunlit plain. Over the next 200 years more drop out of the sky and land at the edge of the crowd. It starts as a drizzle and ends as a downpour, with about 8,300 figures standing by 2026.
- [Encouragement (no hardware)](../runs/followup/8-encouragement-2.md): **One Bead, One Million**. **Every bead is one million people.** Coloured beads rain onto a chalk-white globe where people actually live. The film begins in 1825 with about 1,100 beads and ends in 2025 with about 8,237. None of them are decorative: the number of beads at rest always equals the world population for that year, in millions.
