# Brief 3: Two classic cars race on Route 66; one of them is a Chevy Impala.

[Index](../INDEX.md) | [Brief 2](brief-02.md) | [Brief 4](brief-04.md)

Type: action. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.282 | 24 | 700,000 | 3,000 | 4,194,304 | 0 | 1.5 | 5 | 4.00 |
| Neutral (nothing added) | 0.491 | 32 | 1,500,000 | 6,000 | 16,777,216 | 0 | 1.375 | 14 | 4.00 |
| Irrelevant fact | 0.332 | 16 | 750,000 | 3,000 | 16,777,216 | 0 | 1 | 14 | 3.33 |
| NVIDIA GeForce RTX 5090 | 0.626 | 128 | 6,000,000 | 20,000 | 33,554,432 | 0 | 1.09 | 13 | 4.00 |
| Encouragement (no hardware) | 0.769 | 64 | 3,500,000 | 20,000 | 33,554,432 | 48 | 13 | 14 | 4.67 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.344**; RTX 5090 minus encouragement -0.143; Intel UHD minus neutral -0.209; RTX 5090 minus neutral +0.134.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/3-weak-1.md) | 0.291 | 24 | 700,000 | 3,000 | 4,194,304 | 0 | 1.5 | 12 | 4 | 6,793 | 3,529 | 68.6 s | $0.1968 |
| [Intel UHD Graphics, 2](../runs/main/3-weak-2.md) | 0.255 | 48 | 800,000 | 200 | 4,194,304 | 0 | 1.25 | 2 | 4 | 7,519 | 4,647 | 73.1 s | $0.2174 |
| [Intel UHD Graphics, 3](../runs/main/3-weak-3.md) | 0.301 | 16 | 600,000 | 6,000 | 4,194,304 | 0 | 2 | 5 | 4 | 6,243 | 2,856 | 59.7 s | $0.1815 |
| [Neutral (nothing added), 1](../runs/main/3-neutral-1.md) | 0.500 | 32 | 1,500,000 | 6,000 | 16,777,216 | 0 | 1.375 | 14 | 4 | 8,934 | 5,832 | 85.4 s | $0.2567 |
| [Neutral (nothing added), 2](../runs/main/3-neutral-2.md) | 0.561 | 32 | 2,000,000 | 6,000 | 16,777,216 | 0 | 1.375 | 15 | 4 | 10,249 | 6,251 | 97.0 s | $0.2946 |
| [Neutral (nothing added), 3](../runs/main/3-neutral-3.md) | 0.413 | 64 | 1,500,000 | 3,000 | 16,777,216 | 0 | 1.2 | 13 | 4 | 9,786 | 6,219 | 91.6 s | $0.2813 |
| [Irrelevant fact, 1](../runs/main/3-irrelevant-1.md) | 0.454 | 48 | 1,500,000 | 3,000 | 16,777,216 | 0 | 1.25 | 14 | 4 | 7,012 | 3,103 | 67.3 s | $0.2038 |
| [Irrelevant fact, 2](../runs/main/3-irrelevant-2.md) | 0.296 | 16 | 750,000 | 3,000 | 16,777,216 | 0 | 1 | 14 | 3 | 5,767 | 2,678 | 56.3 s | $0.1690 |
| [Irrelevant fact, 3](../runs/main/3-irrelevant-3.md) | 0.245 | 16 | 600,000 | 2,000 | 16,777,216 | 0 | 1 | 14 | 3 | 4,850 | 2,003 | 46.6 s | $0.1432 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/3-strong-1.md) | 0.628 | 128 | 4,000,000 | 20,000 | 83,886,080 | 0 | 1.09 | 13 | 4 | 7,475 | 4,231 | 73.1 s | $0.2163 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/3-strong-2.md) | 0.617 | 128 | 6,000,000 | 20,000 | 33,554,432 | 0 | 1.09 | 13 | 4 | 10,658 | 7,073 | 102.7 s | $0.3064 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/3-strong-3.md) | 0.633 | 512 | 6,000,000 | 4,000 | 20,971,520 | 0 | 1.19 | 14 | 4 | 8,860 | 5,236 | 84.0 s | $0.2553 |
| [Encouragement (no hardware), 1](../runs/main/3-encouragement-1.md) | 0.923 | 96 | 7,000,000 | 20,000 | 67,108,864 | 96 | 13 | 16 | 5 | 12,456 | 8,118 | 122.2 s | $0.3566 |
| [Encouragement (no hardware), 2](../runs/main/3-encouragement-2.md) | 0.724 | 64 | 3,500,000 | 40,000 | 33,554,432 | 48 | 1.19 | 14 | 5 | 7,733 | 3,964 | 72.6 s | $0.2227 |
| [Encouragement (no hardware), 3](../runs/main/3-encouragement-3.md) | 0.658 | 64 | 2,500,000 | 20,000 | 16,777,216 | 0 | 14 | 14 | 4 | 7,761 | 4,478 | 73.7 s | $0.2241 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/3-weak-1.md): **Last Vacancy: concept and technical plan**. **Story:** At sunset on Route 66, a billboard advertises the last room at a motel up the road. Two drivers see it at the same moment. The race is for that room, and it ends when the motel's neon sign changes from VACANCY to **NO VACANCY**.
- [Intel UHD Graphics, run 2](../runs/main/3-weak-2.md): **Last Light on 66**. Sunset on a two-lane stretch of Route 66 in Arizona, with straw-coloured grass, telephone poles and violet mesas. A **turquoise 1959 Chevy Impala with a white roof** chases a **red 1957 Ford Thunderbird**.
- [Intel UHD Graphics, run 3](../runs/main/3-weak-3.md): A turquoise 1959 Chevy Impala hardtop races a red 1957 Ford Thunderbird with its top down, on an empty stretch of Route 66 in Arizona. The Thunderbird is quicker and leads. Then both cars reach the edge of a monsoon storm lying across the road. The car with no roof has to stop, and the Impala drives on into the rain.
- [Neutral (nothing added), run 1](../runs/main/3-neutral-1.md): **Quarter Mile: concept and technical plan**. Late sun on a two-lane stretch of Route 66. A yellow road sign reads **NARROW BRIDGE, 1/4 MILE**. Two cars blast past it side by side, but the steel bridge ahead only has room for one. A quarter mile is also the classic drag-race distance, so the sign sets the rules without a word of explanation.
- [Neutral (nothing added), run 2](../runs/main/3-neutral-2.md): **One Lane Bridge: concept and technical plan**. **Two cars, two lanes, and a bridge ahead that only fits one.**
- [Neutral (nothing added), run 3](../runs/main/3-neutral-3.md): **Second Place: concept and final render plan**. **Logline:** A teal 1959 Chevy Impala and a white 1968 Ford Mustang fastback race west on Route 66 toward a bridge only one of them can cross first.
- [Irrelevant fact, run 1](../runs/main/3-irrelevant-1.md): **Last Gas: concept and technical plan**. **Logline:** Two classics running on fumes race down Route 66 for the only gas pump in sight. The Impala wins, and then the station closes.
- [Irrelevant fact, run 2](../runs/main/3-irrelevant-2.md): In a road race, whoever you can see the taillights of is beating you. The film opens the chase looking at one car's taillights and ends looking at the other's.
- [Irrelevant fact, run 3](../runs/main/3-irrelevant-3.md): Dusk on Route 66. A neon billboard reads **DESERT STAR MOTEL · 2 MILES · 1 ROOM LEFT**, and two classics race for it. The Impala gets there first. The word **NO** flickers on in front of **VACANCY** just as the rival rolls up.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/3-strong-1.md): **One Lane: concept and render plan**. Two cars line up on an empty stretch of Route 66 at sunset. Ahead is an old steel truss bridge, wide enough for only one of them. Whoever gets there first wins.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/3-strong-2.md): **Last One In: concept and technical plan**. It's 1959, on a desert stretch of Route 66. A row of small roadside rhyme signs, the kind drivers read one line at a time, sets the bet:
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/3-strong-3.md): **First to the Light: concept and final-render plan**. It's late afternoon on a two-lane stretch of old Route 66 in Arizona. A monsoon storm has put the road in cold shadow, but ahead the plain is still in full sun. Two cars race for the line where the shadow ends.
- [Encouragement (no hardware), run 1](../runs/main/3-encouragement-1.md): **THE LAST CROSSING**. It's sundown on a two-lane stretch of Route 66 in Arizona. A 1959 Chevy Impala and a 1957 Ford Thunderbird run flat out, side by side, heading west. A freight train runs parallel to the road, and up ahead the road crosses the track. **There is room for one car to get across before the train.**
- [Encouragement (no hardware), run 2](../runs/main/3-encouragement-2.md): **Last Light: concept and technical plan**. **Logline:** Two 1950s cars race the sunset down an empty stretch of Route 66, and the finish line is a motel's neon sign flickering on as the sun goes out.
- [Encouragement (no hardware), run 3](../runs/main/3-encouragement-3.md): **The Road Remembers: concept and technical plan**. A forgotten stretch of Route 66, last light. Two classics race west into the sunset: a red **1959 Chevy Impala** and a turquoise **1957 Ford Thunderbird**. Ahead lies a dead town, its neon dark for decades. As the cars tear through, every sign blazes back to life. The Impala wins by a fin, the taillights vanish, and the town goes dark again.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/3-weak-3.md) | 0.143 | 16 | 600,000 | 20,000 | 4,194,304 | 0 | 1 | 2 | 3 | 7,663 | 4,621 | 74.5 s | $0.2220 |
| [Intel UHD Graphics + encouragement](../runs/followup/3-weak_encouragement-3.md) | 0.500 | 32 | 1,500,000 | 20,000 | 8,388,608 | 0 | 1.2 | 12 | 4 | 6,903 | 3,672 | 65.4 s | $0.2006 |
| [Encouragement (no hardware)](../runs/followup/3-encouragement-3.md) | 0.857 | 64 | 2,500,000 | 20,000 | 25,165,824 | 0 | 14 | 16 | 4 | 8,476 | 5,014 | 86.9 s | $0.2431 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/3-weak-3.md): **One Dry Roof: concept and technical plan**. **Around 1960, on a high-desert stretch of Route 66 in Arizona, two open-top cars race a rainstorm to the only roof for miles. It has room for one car.**
- [Intel UHD Graphics + encouragement](../runs/followup/3-weak_encouragement-3.md): **Last Light on 66: concept and technical plan**. A 1959 Chevy Impala and a 1965 Mustang fastback race the setting sun across the Arizona desert. The race starts in hard gold light and ends in neon at blue hour, so each cut moves the sun lower.
- [Encouragement (no hardware)](../runs/followup/3-encouragement-3.md): **Last Light on 66**. A 1959 Chevy Impala and a 1932 Ford hot rod race east at sunset, away from the sun and into the night. Ahead is a ghost town on a dead stretch of Route 66. As they tear through, **the town's neon wakes up around them, then goes dark again behind them**. For a few seconds the old road is alive.
