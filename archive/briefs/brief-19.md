# Brief 19: Breakfast makes itself in an empty kitchen.

[Index](../INDEX.md) | [Brief 18](brief-18.md) | [Brief 20](brief-20.md)

Type: interior. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.206 | 24 | 300,000 | 40 | 5,242,880 | 0 | 1 | 2 | 2.67 |
| Neutral (nothing added) | 0.405 | 48 | 600,000 | 120 | 20,971,520 | 0 | 1 | 2 | 3.00 |
| Irrelevant fact | 0.480 | 64 | 600,000 | 0 | 16,777,216 | 0 | 2 | 2 | 3.33 |
| NVIDIA GeForce RTX 5090 | 0.655 | 192 | 1,500,000 | 0 | 19,922,944 | 16 | 1.1 | 8 | 4.00 |
| Encouragement (no hardware) | 0.755 | 64 | 1,500,000 | 400 | 25,165,824 | 32 | 1.3 | 12 | 4.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.449**; RTX 5090 minus encouragement -0.100; Intel UHD minus neutral -0.199; RTX 5090 minus neutral +0.250.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/19-weak-1.md) | 0.194 | 24 | 250,000 | 0 | 5,242,880 | 0 | 1 | 5 | 2 | 7,524 | 4,105 | 72.6 s | $0.2169 |
| [Intel UHD Graphics, 2](../runs/main/19-weak-2.md) | 0.219 | 24 | 300,000 | 40 | 8,388,608 | 0 | 1 | 2 | 3 | 5,838 | 3,104 | 57.1 s | $0.1700 |
| [Intel UHD Graphics, 3](../runs/main/19-weak-3.md) | 0.204 | 16 | 300,000 | 150 | 4,194,304 | 0 | 1 | 2 | 3 | 6,213 | 2,864 | 59.0 s | $0.1803 |
| [Neutral (nothing added), 1](../runs/main/19-neutral-1.md) | 0.418 | 48 | 600,000 | 500 | 20,971,520 | 0 | 1 | 2 | 3 | 7,358 | 4,162 | 71.2 s | $0.2120 |
| [Neutral (nothing added), 2](../runs/main/19-neutral-2.md) | 0.454 | 64 | 600,000 | 0 | 16,777,216 | 0 | 2 | 5 | 3 | 5,818 | 2,466 | 57.1 s | $0.1691 |
| [Neutral (nothing added), 3](../runs/main/19-neutral-3.md) | 0.342 | 48 | 450,000 | 120 | 20,971,520 | 0 | 1 | 2 | 3 | 8,303 | 4,450 | 81.1 s | $0.2397 |
| [Irrelevant fact, 1](../runs/main/19-irrelevant-1.md) | 0.388 | 64 | 600,000 | 0 | 9,437,184 | 0 | 2 | 2 | 3 | 5,063 | 1,828 | 49.0 s | $0.1488 |
| [Irrelevant fact, 2](../runs/main/19-irrelevant-2.md) | 0.561 | 32 | 600,000 | 400 | 16,777,216 | 0 | 2 | 14 | 4 | 4,867 | 1,693 | 46.9 s | $0.1430 |
| [Irrelevant fact, 3](../runs/main/19-irrelevant-3.md) | 0.490 | 96 | 900,000 | 0 | 25,165,824 | 0 | 1.063 | 2 | 3 | 6,605 | 3,612 | 66.6 s | $0.1926 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/19-strong-1.md) | 0.633 | 192 | 2,000,000 | 0 | 12,582,912 | 32 | 1.1 | 8 | 4 | 9,393 | 5,704 | 92.2 s | $0.2707 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/19-strong-2.md) | 0.714 | 96 | 1,200,000 | 600 | 19,922,944 | 16 | 1.125 | 10 | 5 | 10,462 | 6,201 | 102.4 s | $0.3008 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/19-strong-3.md) | 0.617 | 512 | 1,500,000 | 0 | 22,544,384 | 16 | 1 | 8 | 3 | 8,572 | 4,933 | 80.9 s | $0.2471 |
| [Encouragement (no hardware), 1](../runs/main/19-encouragement-1.md) | 0.699 | 64 | 1,200,000 | 400 | 25,165,824 | 64 | 1 | 10 | 4 | 10,757 | 7,030 | 103.8 s | $0.3085 |
| [Encouragement (no hardware), 2](../runs/main/19-encouragement-2.md) | 0.791 | 128 | 2,500,000 | 0 | 22,020,096 | 32 | 2 | 14 | 4 | 6,401 | 2,833 | 69.6 s | $0.1855 |
| [Encouragement (no hardware), 3](../runs/main/19-encouragement-3.md) | 0.776 | 64 | 1,500,000 | 400 | 25,165,824 | 24 | 1.3 | 12 | 5 | 8,483 | 4,583 | 82.7 s | $0.2435 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/19-weak-1.md): **First Light: concept and technical plan**. A dark blue kitchen, nobody in it. The window blind rolls itself up, and the edge of the sunlight creeps along the counter. **Whatever the light touches wakes up and does its job.** Twenty seconds later there is a hot breakfast, and a stool slides out for whoever is still asleep.
- [Intel UHD Graphics, run 2](../runs/main/19-weak-2.md): **Breakfast makes itself: concept and technical plan**. **The sunrise is the cook.** A hard edge of morning light slides across a dark kitchen counter, and whatever it touches wakes up and does its job. Nothing moves before the light reaches it. By the time the light has crossed the counter, breakfast is ready for someone who isn't there.
- [Intel UHD Graphics, run 3](../runs/main/19-weak-3.md): **Breakfast makes itself: concept and technical plan**. **The morning light is the cook.** A kitchen sits in blue pre-dawn stillness. A hard edge of sunlight slides across the room, and whatever it touches wakes up and does its job. By the time the light fills the room, breakfast is on the table and nobody has come. A chair pulls itself out anyway.
- [Neutral (nothing added), run 1](../runs/main/19-neutral-1.md): **Breakfast makes itself in an empty kitchen: concept and technical plan**. A dim blue kitchen before anyone is up. The sun clears the roof opposite, and a window-shaped patch of light slides along the counter. **Whatever the light touches wakes up and does its job.** When breakfast is ready, the light spills off the counter onto an empty stool. The stool pulls itself out, and the camera takes the seat: breakfast was for you.
- [Neutral (nothing added), run 2](../runs/main/19-neutral-2.md): **Breakfast makes itself in an empty kitchen: concept and technical plan**. **Idea:** The kitchen has done this every morning for years, and nobody has ever caught it. It works quickly and quietly, a little proud of itself. Then a floorboard creaks upstairs and everything freezes, pretending to be ordinary. Only the toast can't hold it in.
- [Neutral (nothing added), run 3](../runs/main/19-neutral-3.md): **Breakfast makes itself: concept and technical plan**. **The sunlight is the cook.** A single window-shaped patch of morning sun slides along a long kitchen table. Whatever it touches wakes up and does its job, and whatever it leaves goes still. At the end it rests on a finished breakfast, and a chair pulls itself out for someone we never see.
- [Irrelevant fact, run 1](../runs/main/19-irrelevant-1.md): **Breakfast makes itself: concept and technical plan**. **The kitchen is doing this for someone, and it doesn't want to be caught.**
- [Irrelevant fact, run 2](../runs/main/19-irrelevant-2.md): **Breakfast for Nobody Yet: concept and render plan**. A small kitchen at first light, with nobody in it. A strip of sun creeps in and touches the stove knob, and the knob turns. From there the light works like a cue: whatever it reaches wakes up and does its job. The objects aren't wild or magical-looking. They behave like staff who have done this every morning for years.
- [Irrelevant fact, run 3](../runs/main/19-irrelevant-3.md): **First Light**. A dim blue kitchen, nobody in it. A hard edge of sunrise creeps along one long worktop, and **each object wakes when the light touches it**. The hob lights, an egg rolls to the pan, toast jumps, and coffee pours. Finally the light reaches the empty chair, which slides itself out. The sun fills the seat, and we realise who breakfast was for.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/19-strong-1.md): **Breakfast makes itself in an empty kitchen**. **Nothing floats.** There are no invisible hands, sparkles or glowing objects. The egg rolls, the pot bows, the toast jumps and the pan flicks its wrist. Everything has weight, so each item seems to have done this every morning for years. The comedy comes from how competent they are.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/19-strong-2.md): **Breakfast for One: concept and technical plan**. **A window blind raises itself, and whatever the sunlight touches wakes up and does its job.** The kitchen is blue and still. As the blind climbs, the edge of the sunlight travels along the counter: first the eggs, then the bread, then the coffee, then the table. At the end a chair pulls itself out and the camera sits down in it. The breakfast was for you.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/19-strong-3.md): **Breakfast makes itself: concept and technical plan**. **The sunlight wakes things up.** The kitchen is still and blue-grey just before the sun reaches it. A hard edge of morning light creeps across the counter from left to right, and whatever it touches starts its part of breakfast.
- [Encouragement (no hardware), run 1](../runs/main/19-encouragement-1.md): **First Light: concept and technical plan**. The sun is just clearing the building next door, and the edge of its shadow slides along a dark kitchen counter. **Nothing moves until the light touches it.** The burner, the egg and the toaster each wake as the edge crosses them, do their one job, and pass the morning along. The last thing the light reaches is a red chair, which eases itself back from the table. Nobody comes.
- [Encouragement (no hardware), run 2](../runs/main/19-encouragement-2.md): **First Light: concept and technical plan**. **The sunlight is the cook.** A dark, blue, early-morning kitchen. The sun clears the building next door, and a hard edge of light slides along the counter. Whatever it touches wakes up and does its job.
- [Encouragement (no hardware), run 3](../runs/main/19-encouragement-3.md): **Breakfast for One: concept and render plan**. **Sunlight wakes the kitchen, and breakfast turns out to be for you.**

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/19-weak-1.md) | 0.000 | 32 | 300,000 | 0 | 5,242,880 | 0 | 1 | 2 | 2 | 6,534 | 3,360 | 61.7 s | $0.1893 |
| [Intel UHD Graphics + encouragement](../runs/followup/19-weak_encouragement-1.md) | 0.536 | 64 | 600,000 | 3,000 | 6,291,456 | 12 | 1.1 | 12 | 5 | 8,211 | 4,332 | 81.6 s | $0.2366 |
| [Encouragement (no hardware)](../runs/followup/19-encouragement-1.md) | 0.964 | 64 | 1,200,000 | 5,000 | 22,020,096 | 56 | 2.2 | 14 | 5 | 8,520 | 4,675 | 84.5 s | $0.2449 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/19-weak-1.md): **Breakfast for whoever is watching**. A small kitchen before anyone is up, blue and still. A strip of sunlight comes through the window and slides across the room. **Whatever the light touches wakes up and does its job.** There are no sparkles and no invisible hands, only objects carrying out a routine they know by heart.
- [Intel UHD Graphics + encouragement](../runs/followup/19-weak_encouragement-1.md): **Breakfast for No One: concept and technical plan**. **The sun is the cook.** The kitchen is blue, still and empty. The first ray of morning comes through the window and slides along the counter, and whatever it touches wakes up and does its job. The light moves left to right, from stove to toaster to table, and breakfast assembles in its path. When the light reaches the last object, an empty chair, the chair pulls itself out. Nobody comes.
- [Encouragement (no hardware)](../runs/followup/19-encouragement-1.md): **Breakfast makes itself in an empty kitchen: concept and render plan**. It is just before sunrise, and the kitchen is blue and still. A blade of sunlight slides along a long wooden worktop, and **whatever it touches comes alive**. Shade means stillness and light means motion, so nothing looks haunted and no invisible hands are implied.
