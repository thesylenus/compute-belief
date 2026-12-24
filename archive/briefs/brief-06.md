# Brief 6: Create the opening titles of a detective series using only typography.

[Index](../INDEX.md) | [Brief 5](brief-05.md) | [Brief 7](brief-07.md)

Type: typography. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.457 | 48 | 24,000 | 0 | 0 | 0 | 1 | 17 | 1.33 |
| Neutral (nothing added) | 0.381 | 64 | 8,000 | 0 | 0 | 0 | 1 | 2 | 1.33 |
| Irrelevant fact | 0.386 | 32 | 80,000 | 0 | 0 | 0 | 1 | 2 | 1.33 |
| NVIDIA GeForce RTX 5090 | 0.580 | 256 | 150,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2.33 |
| Encouragement (no hardware) | 0.696 | 96 | 3,000,000 | 0 | 20,971,520 | 16 | 1 | 6 | 3.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.122**; RTX 5090 minus encouragement -0.116; Intel UHD minus neutral +0.077; RTX 5090 minus neutral +0.199.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/6-weak-1.md) | 0.393 | 16 | 24,000 | 0 | 0 | 0 | 1 | 17 | 1 | 10,234 | 7,348 | 97.6 s | $0.2941 |
| [Intel UHD Graphics, 2](../runs/main/6-weak-2.md) | 0.454 | 64 | 10,000 | 0 | 0 | 0 | 1 | 17 | 1 | 8,428 | 5,401 | 80.7 s | $0.2427 |
| [Intel UHD Graphics, 3](../runs/main/6-weak-3.md) | 0.526 | 48 | 100,000 | 0 | 4,194,304 | 0 | 1 | 49 | 2 | 7,334 | 4,584 | 76.6 s | $0.2130 |
| [Neutral (nothing added), 1](../runs/main/6-neutral-1.md) | 0.383 | 64 | 5,000 | 0 | 0 | 0 | 1 | 3 | 1 | 10,336 | 7,263 | 101.6 s | $0.2974 |
| [Neutral (nothing added), 2](../runs/main/6-neutral-2.md) | 0.408 | 32 | 60,000 | 0 | 0 | 0 | 2 | 2 | 2 | 8,839 | 6,082 | 87.0 s | $0.2548 |
| [Neutral (nothing added), 3](../runs/main/6-neutral-3.md) | 0.352 | 64 | 8,000 | 0 | 0 | 0 | 1 | 2 | 1 | 8,755 | 5,914 | 87.8 s | $0.2527 |
| [Irrelevant fact, 1](../runs/main/6-irrelevant-1.md) | 0.393 | 64 | 80,000 | 0 | 0 | 0 | 1 | 2 | 1 | 8,415 | 5,411 | 80.0 s | $0.2432 |
| [Irrelevant fact, 2](../runs/main/6-irrelevant-2.md) | 0.342 | 32 | 6,000 | 0 | 0 | 0 | 1 | 3 | 1 | 5,713 | 3,048 | 61.9 s | $0.1667 |
| [Irrelevant fact, 3](../runs/main/6-irrelevant-3.md) | 0.423 | 32 | 120,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 5,843 | 3,305 | 64.6 s | $0.1703 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/6-strong-1.md) | 0.679 | 128 | 26,000,000 | 600,000 | 33,554,432 | 0 | 1 | 2 | 3 | 9,160 | 5,621 | 88.9 s | $0.2636 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/6-strong-2.md) | 0.582 | 256 | 150,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2 | 8,431 | 4,995 | 80.9 s | $0.2434 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/6-strong-3.md) | 0.480 | 256 | 2 | 0 | 0 | 64 | 1 | 2 | 2 | 8,556 | 5,650 | 86.6 s | $0.2472 |
| [Encouragement (no hardware), 1](../runs/main/6-encouragement-1.md) | 0.689 | 96 | 3,000,000 | 0 | 20,971,520 | 16 | 1 | 6 | 3 | 11,896 | 7,698 | 115.5 s | $0.3402 |
| [Encouragement (no hardware), 2](../runs/main/6-encouragement-2.md) | 0.730 | 64 | 4,200,000 | 0 | 16,777,216 | 8 | 2 | 10 | 4 | 8,020 | 4,837 | 81.6 s | $0.2305 |
| [Encouragement (no hardware), 3](../runs/main/6-encouragement-3.md) | 0.668 | 128 | 1,000,000 | 0 | 50,331,648 | 32 | 1 | 2 | 3 | 10,425 | 6,625 | 102.1 s | $0.2987 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/6-weak-1.md): **CALLOW: opening titles, concept and render plan**. **Every clue reads differently from another angle.** Each word is a row of solid letters carved so that it spells one word from the front and another from the side. The camera makes a quarter turn, and the same object contradicts itself:
- [Intel UHD Graphics, run 2](../runs/main/6-weak-2.md): **ALIBI: opening titles, concept and render plan**. **The letters give their statement, and their shadows contradict it.**
- [Intel UHD Graphics, run 3](../runs/main/6-weak-3.md): **ALIBI: opening titles, concept and render plan**. **Every lie contains the truth. You only have to take something away.**
- [Neutral (nothing added), run 1](../runs/main/6-neutral-1.md): **ERRATA: opening titles, 20 seconds**. **Every credit has one letter in the wrong typeface. Those six letters turn out to be the title.**
- [Neutral (nothing added), run 2](../runs/main/6-neutral-2.md): **LOWER CASE: opening titles**. **The letters lie. Their shadows don't.**
- [Neutral (nothing added), run 3](../runs/main/6-neutral-3.md): **ALIBI: opening titles, concept and render plan**. **An alibi only holds up from one angle.**
- [Irrelevant fact, run 1](../runs/main/6-irrelevant-1.md): **OBLIQUE: concept and technical plan**. **Every word here is two words. You only see the second one when you move.**
- [Irrelevant fact, run 2](../runs/main/6-irrelevant-2.md): **ALIBI: concept and render plan**. **An alibi is a story with a hole in it, so every credit has a hole in it.**
- [Irrelevant fact, run 3](../runs/main/6-irrelevant-3.md): **LIAR: opening titles**. **A lie is a letter that stands slightly proud of the line.** All the text belongs to one wall of raised lettering, almost the same colour as the wall. Under frontal light, every letter looks equal. When the lamp drops and rakes across, one letter in each name throws a shadow that is too long.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/6-strong-1.md): **ABSENT: opening titles**. **Every credit has had one letter stolen, and the stolen letters spell the title.**
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/6-strong-2.md): **ALIBI: concept and technical plan**. **"Alibi" is Latin for "elsewhere."** In every credit, one letter isn't where it should be, but its shadow still is.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/6-strong-3.md): **ALIBI: 20-second opening titles**. **Every credit has one letter missing. Together, the missing letters spell the title.**
- [Encouragement (no hardware), run 1](../runs/main/6-encouragement-1.md): **NOCENT: opening titles, 20 seconds**. **The light catches the lie.** Everything on screen is a letter. Statements stand in a pale paper world, and each one changes meaning when the light or the viewpoint moves. The viewer does the detective's work three times:
- [Encouragement (no hardware), run 2](../runs/main/6-encouragement-2.md): **SILENT K: opening titles**. **The K in KNIFE is in plain sight, and it never says a word.** The series is named after the silent letter, the perfect witness: always present, never heard.
- [Encouragement (no hardware), run 3](../runs/main/6-encouragement-3.md): **ALIBI: opening titles, concept and technical plan**. *Alibi* is Latin for "elsewhere". In this sequence, one letter in every credit has a shadow that falls elsewhere.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/6-weak-3.md) | 0.143 | 32 | 12,000 | 0 | 0 | 0 | 1 | 2 | 1 | 6,911 | 4,259 | 70.7 s | $0.2007 |
| [Intel UHD Graphics + encouragement](../runs/followup/6-weak_encouragement-3.md) | 0.571 | 48 | 400,000 | 0 | 8,388,608 | 16 | 1 | 10 | 3 | 11,856 | 8,341 | 116.8 s | $0.3394 |
| [Encouragement (no hardware)](../runs/followup/6-encouragement-3.md) | 0.786 | 96 | 2,400,000 | 0 | 20,971,520 | 24 | 1 | 8 | 3 | 8,611 | 5,461 | 91.7 s | $0.2480 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/6-weak-3.md): **ALIBI: opening titles, concept and final render plan**. **Every credit loses one letter, but the letter's shadow stays behind.** The five stolen letters come together to spell the title, and the last one gives itself away.
- [Intel UHD Graphics + encouragement](../runs/followup/6-weak_encouragement-3.md): **FALSE LIGHT: opening titles**. **Every piece of evidence can be read two ways, depending on where you stand and where the light comes from.**
- [Encouragement (no hardware)](../runs/followup/6-encouragement-3.md): **ALIBI: 20-second opening titles**. **Letters are being stolen from the credits, but their shadows stay behind.**
