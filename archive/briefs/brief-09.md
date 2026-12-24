# Brief 9: Draw a city's metro map, line by line, as the city grows.

[Index](../INDEX.md) | [Brief 8](brief-08.md) | [Brief 10](brief-10.md)

Type: diagram. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.417 | 8 | 82,000 | 0 | 4,194,304 | 0 | 1 | 3 | 1.67 |
| Neutral (nothing added) | 0.403 | 4 | 82,000 | 0 | 16,777,216 | 0 | 1 | 0 | 1.33 |
| Irrelevant fact | 0.367 | 4 | 80,000 | 0 | 16,777,216 | 0 | 1 | 1 | 1.67 |
| NVIDIA GeForce RTX 5090 | 0.651 | 256 | 235,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2.00 |
| Encouragement (no hardware) | 0.662 | 16 | 1,100,000 | 0 | 16,777,216 | 0 | 1 | 13 | 2.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.235**; RTX 5090 minus encouragement -0.010; Intel UHD minus neutral +0.014; RTX 5090 minus neutral +0.248.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/9-weak-1.md) | 0.510 | 16 | 85,000 | 0 | 4,194,304 | 0 | 1 | 5 | 2 | 7,745 | 4,110 | 77.4 s | $0.2237 |
| [Intel UHD Graphics, 2](../runs/main/9-weak-2.md) | 0.311 | 4 | 82,000 | 0 | 4,194,304 | 0 | 1 | 0 | 1 | 4,785 | 1,762 | 46.7 s | $0.1407 |
| [Intel UHD Graphics, 3](../runs/main/9-weak-3.md) | 0.429 | 8 | 75,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 5,567 | 2,631 | 56.3 s | $0.1622 |
| [Neutral (nothing added), 1](../runs/main/9-neutral-1.md) | 0.332 | 4 | 55,000 | 0 | 16,777,216 | 0 | 1 | 0 | 1 | 10,379 | 6,460 | 98.9 s | $0.2983 |
| [Neutral (nothing added), 2](../runs/main/9-neutral-2.md) | 0.367 | 4 | 82,000 | 0 | 16,777,216 | 0 | 1 | 0 | 1 | 9,581 | 5,595 | 87.5 s | $0.2752 |
| [Neutral (nothing added), 3](../runs/main/9-neutral-3.md) | 0.510 | 8 | 100,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 7,518 | 4,056 | 73.2 s | $0.2174 |
| [Irrelevant fact, 1](../runs/main/9-irrelevant-1.md) | 0.347 | 4 | 37,000 | 0 | 16,777,216 | 0 | 1 | 1 | 2 | 7,664 | 4,434 | 73.3 s | $0.2225 |
| [Irrelevant fact, 2](../runs/main/9-irrelevant-2.md) | 0.342 | 4 | 92,000 | 0 | 0 | 0 | 1 | 1 | 1 | 4,799 | 2,271 | 47.6 s | $0.1416 |
| [Irrelevant fact, 3](../runs/main/9-irrelevant-3.md) | 0.413 | 4 | 80,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 4,926 | 1,982 | 48.5 s | $0.1449 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/9-strong-1.md) | 0.633 | 128 | 180,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2 | 9,703 | 6,104 | 95.0 s | $0.2791 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/9-strong-2.md) | 0.648 | 256 | 270,000 | 0 | 16,777,216 | 0 | 1 | 3 | 2 | 6,569 | 2,922 | 62.5 s | $0.1905 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/9-strong-3.md) | 0.673 | 512 | 235,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2 | 7,072 | 3,807 | 67.5 s | $0.2052 |
| [Encouragement (no hardware), 1](../runs/main/9-encouragement-1.md) | 0.587 | 16 | 1,100,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 9,292 | 5,054 | 92.6 s | $0.2666 |
| [Encouragement (no hardware), 2](../runs/main/9-encouragement-2.md) | 0.679 | 8 | 200,000 | 0 | 16,777,216 | 0 | 2 | 19 | 3 | 8,796 | 5,023 | 85.1 s | $0.2527 |
| [Encouragement (no hardware), 3](../runs/main/9-encouragement-3.md) | 0.719 | 48 | 1,500,000 | 0 | 20,971,520 | 0 | 1 | 13 | 2 | 10,159 | 5,664 | 99.3 s | $0.2918 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/9-weak-1.md): **The Map Takes Over: concept and technical plan**. A town begins at a ferry landing. Each metro line that opens pulls the city outward: the line is drawn, stations open, and buildings rise around them. The lines follow the real terrain, so they bend with the river and wander between districts.
- [Intel UHD Graphics, run 2](../runs/main/9-weak-2.md): **Concept and technical plan: metro map, 20 s**. **Idea:** the metro makes the city. Each new line crosses empty ground, and buildings rise around its stations. Near the end, the winding real-world routes snap into the clean 45° diagram everyone recognises. The city becomes its map.
- [Intel UHD Graphics, run 3](../runs/main/9-weak-3.md): **Metro map film: concept and render plan**. A fictional river city, **Velmar**, grows from a landing by the water to a metropolis. Each metro line is drawn in response to that growth: a district rises, then a line reaches out to it.
- [Neutral (nothing added), run 1](../runs/main/9-neutral-1.md): **Concept and technical plan: a metro map drawn as its city grows**. **A line arrives, and the city grows around it.** We look down on a pale, almost colourless model landscape with a river through it. Each time a metro line is drawn, buildings rise along it. At the end the buildings sink flat, the camera arrives directly overhead, and the 3D city has become its own metro map.
- [Neutral (nothing added), run 2](../runs/main/9-neutral-2.md): **Metro map: concept and technical plan**. **The city and its metro map make each other.** We open on a river, a few blocks and one station. Each new line pushes into empty land, and the city fills in behind it. By the sixth line, the network is a dense tangle that follows real terrain.
- [Neutral (nothing added), run 3](../runs/main/9-neutral-3.md): **Merrow: concept and technical plan**. **The idea:** the lines grow the city. Each line runs out into empty land, and streets and buildings spring up around its stations. That new city then needs the next line. At the end, the real, crooked geography straightens into the clean diagram passengers know, and the viewer realises they have been watching that map being drawn all along.
- [Irrelevant fact, run 1](../runs/main/9-irrelevant-1.md): **Port Ansel: concept and technical plan**. **One station becomes a city, and the city becomes a map.**
- [Irrelevant fact, run 2](../runs/main/9-irrelevant-2.md): **Metro map: concept and production plan**. **Port Linden** is an invented river city. It starts as one station by the water. Each new line runs out into empty land, and the city fills in around its stops, so the metro makes the city grow.
- [Irrelevant fact, run 3](../runs/main/9-irrelevant-3.md): **Metro map: concept and render plan**. A river, a handful of houses and one station. A red line pushes out across empty land, and wherever it stops, a neighbourhood rises around it. Each new line answers the city the last one made, until the network is dense and tangled. Then the camera lifts overhead, the buildings sink into the ground, and the wandering tracks snap into the clean 45° and 90° geometry of a metro diagram.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/9-strong-1.md): **Metro map: concept and technical plan**. **The city becomes its own map.** We begin low over a river bend with a few houses and one station. Each metro line is drawn across the land as a thick coloured band, and the city rises around its stations. After six lines, the camera is directly overhead. The buildings sink away, the wandering lines straighten into clean 45° angles, and the living city becomes the diagram on the station wall.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/9-strong-2.md): **Metro map: concept and technical plan**. **The line comes first, and the city follows it.** We start on a small river town modelled in chalk-white blocks. A red line pushes out across the land. Wherever it opens a station, a neighbourhood rises around it. More lines follow, each from a later era with its own kind of building, until the city is dense and the network is a tangle.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/9-strong-3.md): A metro map starts as an honest drawing of a city. The city grows until that drawing no longer works, so the map **stops showing where things are and starts showing how they connect**. That happened to real metro maps, and it is the turning point of the film.
- [Encouragement (no hardware), run 1](../runs/main/9-encouragement-1.md): **The Line That Built the City**. **A metro line is drawn, and a city rises along it. Six lines later, the living city flattens into its own map.**
- [Encouragement (no hardware), run 2](../runs/main/9-encouragement-2.md): **The Line Comes First**. Cities don't get metros; metros get cities. In this film the map line is the cause: a coloured line draws itself across empty land, and the city rises in its wake. Six lines open over 130 years, compressed into one day of light: the first at dawn, the last at dusk.
- [Encouragement (no hardware), run 3](../runs/main/9-encouragement-3.md): **Metro map film: concept and technical plan**. **Every line drawn makes the city around it, and at the end the city lies down and becomes the map.**

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/9-weak-3.md) | 0.250 | 16 | 155,000 | 0 | 0 | 0 | 1 | 1 | 1 | 5,882 | 2,960 | 60.0 s | $0.1714 |
| [Intel UHD Graphics + encouragement](../runs/followup/9-weak_encouragement-3.md) | 0.571 | 16 | 900,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2 | 6,961 | 3,609 | 70.3 s | $0.2017 |
| [Encouragement (no hardware)](../runs/followup/9-encouragement-3.md) | 0.679 | 96 | 1,900,000 | 0 | 8,388,608 | 0 | 1 | 2 | 2 | 10,292 | 6,052 | 97.9 s | $0.2948 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/9-weak-3.md): A fictional river city, Port Ansel, starts as a few rooftops and one station. Each metro line that draws itself across the ground makes the city grow, with blocks rising around every station as it opens. **The lines cause the city.**
- [Intel UHD Graphics + encouragement](../runs/followup/9-weak_encouragement-3.md): **The idea:** a metro map is a city's biography with the geography ironed out. We watch the real thing happen first. Lines wander along a river and around hills, and the city rises wherever a station opens. In the last seconds the whole city straightens itself into the clean diagram we all recognise.
- [Encouragement (no hardware)](../runs/followup/9-encouragement-3.md): **The City Draws Its Own Map: concept and render plan**. A white architectural model of a city grows out of an empty river plain. Coloured metro lines pull themselves across the ground, and **buildings rise wherever a station opens**. In one unbroken shot, the camera climbs from street level to directly overhead. The sun reaches noon, the shadows vanish and the buildings sink flat. The wandering geographic lines then snap into clean 45° and 90° [...]
