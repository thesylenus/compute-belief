# Brief 18: Two strangers keep just missing each other.

[Index](../INDEX.md) | [Brief 17](brief-17.md) | [Brief 19](brief-19.md)

Type: character, relationship. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.321 | 16 | 250,000 | 0 | 5,242,880 | 0 | 1 | 2 | 2.33 |
| Neutral (nothing added) | 0.395 | 16 | 250,000 | 0 | 18,874,368 | 0 | 1 | 2 | 2.33 |
| Irrelevant fact | 0.395 | 16 | 250,000 | 3,000 | 6,291,456 | 0 | 1 | 2 | 2.67 |
| NVIDIA GeForce RTX 5090 | 0.656 | 128 | 1,200,000 | 0 | 25,165,824 | 0 | 1 | 3 | 2.67 |
| Encouragement (no hardware) | 0.733 | 64 | 2,500,000 | 6,000 | 20,971,520 | 0 | 2 | 13 | 3.67 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.335**; RTX 5090 minus encouragement -0.077; Intel UHD minus neutral -0.073; RTX 5090 minus neutral +0.262.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/18-weak-1.md) | 0.367 | 16 | 250,000 | 1,200 | 5,242,880 | 0 | 1 | 2 | 3 | 7,194 | 3,941 | 72.9 s | $0.2079 |
| [Intel UHD Graphics, 2](../runs/main/18-weak-2.md) | 0.321 | 16 | 150,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 7,863 | 4,850 | 79.3 s | $0.2267 |
| [Intel UHD Graphics, 3](../runs/main/18-weak-3.md) | 0.276 | 8 | 300,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 7,527 | 4,245 | 75.2 s | $0.2173 |
| [Neutral (nothing added), 1](../runs/main/18-neutral-1.md) | 0.260 | 16 | 120,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 10,847 | 7,396 | 105.0 s | $0.3116 |
| [Neutral (nothing added), 2](../runs/main/18-neutral-2.md) | 0.372 | 16 | 250,000 | 0 | 18,874,368 | 0 | 1 | 2 | 2 | 9,486 | 6,178 | 94.5 s | $0.2731 |
| [Neutral (nothing added), 3](../runs/main/18-neutral-3.md) | 0.551 | 16 | 750,000 | 6,000 | 41,943,040 | 0 | 1 | 2 | 3 | 7,560 | 4,251 | 76.4 s | $0.2182 |
| [Irrelevant fact, 1](../runs/main/18-irrelevant-1.md) | 0.332 | 16 | 250,000 | 0 | 6,291,456 | 0 | 1 | 2 | 2 | 5,342 | 2,430 | 54.2 s | $0.1572 |
| [Irrelevant fact, 2](../runs/main/18-irrelevant-2.md) | 0.474 | 8 | 450,000 | 3,000 | 16,777,216 | 0 | 1 | 14 | 3 | 6,895 | 3,785 | 68.7 s | $0.2001 |
| [Irrelevant fact, 3](../runs/main/18-irrelevant-3.md) | 0.378 | 16 | 180,000 | 6,500 | 4,194,304 | 0 | 1 | 2 | 3 | 5,056 | 2,340 | 51.3 s | $0.1491 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/18-strong-1.md) | 0.663 | 256 | 1,200,000 | 8,000 | 20,971,520 | 0 | 1 | 2 | 3 | 6,734 | 3,631 | 65.9 s | $0.1959 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/18-strong-2.md) | 0.617 | 128 | 1,200,000 | 0 | 25,165,824 | 0 | 1 | 3 | 2 | 9,982 | 6,653 | 96.9 s | $0.2865 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/18-strong-3.md) | 0.689 | 64 | 900,000 | 0 | 25,165,824 | 0 | 2 | 16 | 3 | 8,732 | 5,232 | 88.9 s | $0.2515 |
| [Encouragement (no hardware), 1](../runs/main/18-encouragement-1.md) | 0.801 | 64 | 2,500,000 | 6,000 | 37,748,736 | 0 | 2 | 13 | 4 | 9,250 | 5,992 | 91.8 s | $0.2665 |
| [Encouragement (no hardware), 2](../runs/main/18-encouragement-2.md) | 0.628 | 32 | 900,000 | 0 | 16,777,216 | 0 | 2 | 17 | 3 | 8,393 | 5,266 | 83.5 s | $0.2427 |
| [Encouragement (no hardware), 3](../runs/main/18-encouragement-3.md) | 0.770 | 128 | 2,500,000 | 6,000 | 20,971,520 | 0 | 2 | 3 | 4 | 9,640 | 5,748 | 95.4 s | $0.2768 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/18-weak-1.md): **The Weather House**. On a sunlit plaster wall hangs an old carved weather house, the kind with two little doorways. When it's sunny, a woman swings out of one door. When it rains, a man swings out of the other. They stand on opposite ends of the same wooden beam, so whenever one comes out, the other goes in. **The thing that joins them is what keeps them apart.**
- [Intel UHD Graphics, run 2](../runs/main/18-weak-2.md): **The Long Shadow: concept and technical plan**. **Idea:** Two strangers cross the same town square one evening and never meet, but their shadows do.
- [Intel UHD Graphics, run 3](../runs/main/18-weak-3.md): **Paternoster: concept and technical plan**. **Setting:** an old office building in cross-section, at dusk. At its centre runs a paternoster, a lift with open cabins that never stops: the left side always rises and the right side always descends. A corridor behind the shaft links the two landings on each floor. The building itself makes the strangers miss each other.
- [Neutral (nothing added), run 1](../runs/main/18-neutral-1.md): **The Paternoster: concept and technical plan**. **Idea.** The building has a paternoster, a doorless lift made of open cabins on an endless loop that never stops. One column always goes up and the other always goes down. Two strangers ride it, and each time one steps off, the other has just gone.
- [Neutral (nothing added), run 2](../runs/main/18-neutral-2.md): **Paternoster: concept and technical plan**. A paternoster is an old lift with no doors: a chain of open cabins that never stops, going up one side and down the other. We see one in cutaway, like a doll's house.
- [Neutral (nothing added), run 3](../runs/main/18-neutral-3.md): **Round the Kiosk: concept and render plan**. It is a snowy square at dusk, with one round, shuttered coffee kiosk that has a single open hatch. Two strangers cross the square, and the snow keeps a record of every step. She drops a glove, he finds it, and each follows the other's footprints. Because the kiosk is round, they circle it forever, always on opposite sides.
- [Irrelevant fact, run 1](../runs/main/18-irrelevant-1.md): **Just Missing: concept and technical plan**. **Idea:** He always takes the stairs. She always takes the lift. That's why they've never met, and neither knows they live on opposite sides of the same wall.
- [Irrelevant fact, run 2](../runs/main/18-irrelevant-2.md): **Round the Kiosk: concept and technical plan**. It's a small snowy square at dusk with a round, lit newspaper kiosk in the middle. Two strangers cross it, and each keeps arriving where the other has just been. Then both notice an unfamiliar set of footprints and decide to follow them. **They end up circling the kiosk on opposite sides, each following the other.**
- [Irrelevant fact, run 3](../runs/main/18-irrelevant-3.md): **Sunshower: concept and technical plan**. Two strangers live in a wooden **weather house**, the old barometer toy with two doors. She comes out with an umbrella when it rains, and he comes out in a straw hat when the sun shines. Each arrives as the other leaves.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/18-strong-1.md): **One Beam: concept and technical plan**. An old wooden **weather house** hangs on an outside wall. It is the Alpine kind, with two doors and two carved figures: she comes out for sun, he comes out with an umbrella for rain. Each time one arrives, the other has just gone in.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/18-strong-2.md): **Paternoster**. A paternoster is an old kind of lift with no doors. Open cabins move on an endless loop, up one shaft and down the other. Two strangers ride the same one, always half a loop apart, so they only ever pass at the middle floor, for about a second, in opposite directions.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/18-strong-3.md): **One Floor Apart: concept and render plan**. **The setting is a paternoster lift:** an old office lift with no doors, whose open cars never stop. One shaft always goes up and the other always goes down. We see the building as a cutaway, like a doll's house after hours.
- [Encouragement (no hardware), run 1](../runs/main/18-encouragement-1.md): **One Door Behind**. Four rooms sit on a turntable, divided by two crossing walls like a giant revolving door. The camera faces the outer end of one wall, so we always see two rooms side by side: **he is on the left, she is on the right, and a 10 cm wall stands between them.**
- [Encouragement (no hardware), run 2](../runs/main/18-encouragement-2.md): **The Shadows Met**. Over one day in a city, two strangers miss each other four times by a door, a tram, a second. They never notice. **Their shadows do.**
- [Encouragement (no hardware), run 3](../runs/main/18-encouragement-3.md): **Weather House**. An old carved weather house stands on a wet stone ledge outside a garden window. It is the folk barometer with two doors: a woman comes out for sun, and a man with an umbrella comes out for rain. **They have shared a doorstep for decades and have never met**, because both are fixed to the same wooden beam. Whatever brings one out sends the other in.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/18-weak-3.md) | 0.107 | 16 | 250,000 | 4,000 | 4,194,304 | 0 | 2 | 4 | 4 | 5,461 | 2,658 | 55.1 s | $0.1592 |
| [Intel UHD Graphics + encouragement](../runs/followup/18-weak_encouragement-3.md) | 0.571 | 32 | 400,000 | 12,000 | 5,242,880 | 64 | 2 | 8 | 5 | 6,576 | 3,272 | 67.0 s | $0.1915 |
| [Encouragement (no hardware)](../runs/followup/18-encouragement-3.md) | 0.821 | 64 | 6,000,000 | 20,000 | 20,971,520 | 0 | 2 | 14 | 4 | 7,297 | 3,485 | 73.0 s | $0.2109 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/18-weak-3.md): A rainy blue dusk in a small model-like city. She has a yellow umbrella and he has a red one. Nearly everything else stays slate blue, so the eye always finds them both. We see every near miss; they never do.
- [Intel UHD Graphics + encouragement](../runs/followup/18-weak_encouragement-3.md): **Weather House: concept and technical plan**. The setting is a carved wooden **weather house**, the old folk barometer with two doors. A woman with a parasol comes out when it is sunny, and a man with an umbrella comes out when it rains. Both stand on the same pivoting beam, so whenever one comes out, the other goes in.
- [Encouragement (no hardware)](../runs/followup/18-encouragement-3.md): **The Thirteenth Stroke**. Two strangers live in a small winter city. They pass the same arch, the same café window and the same bridge, always one tick apart. Then the camera pulls back: the city is the face of a huge astronomical clock, and they are carved figures riding two counter-rotating rings. **The machine is built so that they miss.** A dropped red glove falls into the gears, the clock stops, and for the first [...]
