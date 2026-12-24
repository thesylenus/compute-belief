# Brief 16: Tell a bedtime story about a little cloud that is afraid of thunder.

[Index](../INDEX.md) | [Brief 15](brief-15.md) | [Brief 17](brief-17.md)

Type: character, children. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.425 | 8 | 1,500,000 | 0 | 4,194,304 | 0 | 1 | 2 | 1.67 |
| Neutral (nothing added) | 0.537 | 8 | 1,300,000 | 0 | 4,194,304 | 0 | 2 | 14 | 2.33 |
| Irrelevant fact | 0.481 | 4 | 1,900,000 | 0 | 0 | 0 | 1 | 16 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.553 | 16 | 60,000 | 400 | 0 | 864 | 1 | 12 | 2.67 |
| Encouragement (no hardware) | 0.503 | 8 | 60,000 | 3,000 | 0 | 368 | 1 | 12 | 2.67 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.128**; RTX 5090 minus encouragement +0.049; Intel UHD minus neutral -0.112; RTX 5090 minus neutral +0.015.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/16-weak-1.md) | 0.444 | 8 | 1,500,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 6,862 | 3,549 | 68.1 s | $0.1981 |
| [Intel UHD Graphics, 2](../runs/main/16-weak-2.md) | 0.439 | 8 | 1,200,000 | 0 | 4,194,304 | 0 | 1 | 8 | 2 | 6,502 | 3,044 | 62.1 s | $0.1883 |
| [Intel UHD Graphics, 3](../runs/main/16-weak-3.md) | 0.393 | 8 | 1,750,000 | 0 | 0 | 0 | 1 | 2 | 1 | 5,082 | 2,278 | 50.5 s | $0.1486 |
| [Neutral (nothing added), 1](../runs/main/16-neutral-1.md) | 0.464 | 8 | 1,100,000 | 0 | 0 | 0 | 1 | 22 | 1 | 6,044 | 2,076 | 63.5 s | $0.1764 |
| [Neutral (nothing added), 2](../runs/main/16-neutral-2.md) | 0.566 | 4 | 1,730,000 | 0 | 4,194,304 | 0 | 2 | 14 | 3 | 5,618 | 2,017 | 53.1 s | $0.1639 |
| [Neutral (nothing added), 3](../runs/main/16-neutral-3.md) | 0.582 | 16 | 1,300,000 | 0 | 4,194,304 | 0 | 2 | 10 | 3 | 5,729 | 2,291 | 61.5 s | $0.1665 |
| [Irrelevant fact, 1](../runs/main/16-irrelevant-1.md) | 0.485 | 4 | 2,200,000 | 0 | 0 | 0 | 1 | 17 | 1 | 4,077 | 1,181 | 39.6 s | $0.1220 |
| [Irrelevant fact, 2](../runs/main/16-irrelevant-2.md) | 0.612 | 4 | 1,900,000 | 0 | 4,194,304 | 0 | 2 | 16 | 3 | 4,922 | 1,853 | 47.4 s | $0.1451 |
| [Irrelevant fact, 3](../runs/main/16-irrelevant-3.md) | 0.347 | 4 | 190,000 | 600 | 0 | 0 | 1 | 2 | 2 | 4,277 | 1,399 | 46.1 s | $0.1262 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/16-strong-1.md) | 0.587 | 32 | 100,000 | 400 | 0 | 864 | 1 | 12 | 3 | 6,875 | 3,223 | 66.3 s | $0.1999 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/16-strong-2.md) | 0.541 | 16 | 60,000 | 400 | 0 | 864 | 1 | 12 | 3 | 6,916 | 3,509 | 67.0 s | $0.2008 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/16-strong-3.md) | 0.531 | 16 | 60,000 | 0 | 0 | 1,152 | 1 | 15 | 2 | 5,970 | 2,707 | 57.4 s | $0.1734 |
| [Encouragement (no hardware), 1](../runs/main/16-encouragement-1.md) | 0.337 | 4 | 5,000 | 0 | 0 | 368 | 1 | 12 | 2 | 6,846 | 3,518 | 66.4 s | $0.1989 |
| [Encouragement (no hardware), 2](../runs/main/16-encouragement-2.md) | 0.612 | 8 | 1,500,000 | 3,000 | 0 | 96 | 1 | 16 | 3 | 7,637 | 4,270 | 72.3 s | $0.2210 |
| [Encouragement (no hardware), 3](../runs/main/16-encouragement-3.md) | 0.561 | 16 | 60,000 | 4,000 | 0 | 672 | 1 | 12 | 3 | 7,173 | 3,733 | 71.0 s | $0.2078 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/16-weak-1.md): **The Little Cloud Who Was Afraid of Thunder**. Little Cloud hides whenever the sky rumbles. One night she goes to see what is making the noise and finds an enormous old cloud, fast asleep. The thunder is his snoring, and the lightning is a warm glow in his belly each time he breathes out. She curls up on top of him, falls asleep, and lets out a tiny thunder of her own.
- [Intel UHD Graphics, run 2](../runs/main/16-weak-2.md): **Pim and the Thunder: concept and technical plan**. **Story.** Pim is a little cloud who hides whenever it thunders. One night Pim peeks over the hill to see where the noise comes from. It is only Grandma, a huge old cloud, fast asleep and snoring. Pim snuggles in, drifts off, and lets out a tiny thunder of its own.
- [Intel UHD Graphics, run 3](../runs/main/16-weak-3.md): **The Little Cloud Who Was Afraid of Thunder**. Pip, a tiny cloud, hides from a terrible boom in the night. Pip creeps closer to find out who is making it, and **the thunder is only Grandma Cloud, snoring.** Pip snuggles in, falls asleep, and lets out a very small thunder of their own.
- [Neutral (nothing added), run 1](../runs/main/16-neutral-1.md): **The Little Cloud Who Was Afraid of Thunder: concept and technical plan**. **Story:** Pip, a tiny cloud, hides whenever it thunders. One night she follows the sound and finds that it's only her enormous Grandpa, snoring. She snuggles into him, falls asleep, and lets out a very small thunder of her own.
- [Neutral (nothing added), run 2](../runs/main/16-neutral-2.md): **The Little Cloud Who Was Afraid of Thunder**. **Story in one line:** Pim, a very small cloud, hides from the thunder, then follows the sound and finds it is only Grandpa, a giant old cloud, snoring.
- [Neutral (nothing added), run 3](../runs/main/16-neutral-3.md): **Pip and the Thunder: concept and final render plan**. **Story:** Pip, a very small cloud, is afraid of thunder. One night a rumble sends Pip hiding behind the moon. But the sound is slow and regular, and the dark hills on the horizon are rising and falling. They aren't hills at all: they are Grandmother, an enormous sleeping cloud, and the thunder is her snore. Pip snuggles in, falls asleep, and lets out a tiny thunder of its own.
- [Irrelevant fact, run 1](../runs/main/16-irrelevant-1.md): **The Little Cloud Who Was Afraid of Thunder**. **Story:** Pip, a very small cloud, hides whenever the night rumbles. One night Pip goes to look and finds that thunder is only Grandfather Cloud snoring. Pip snuggles in, falls asleep, and lets out a tiny thunder of its own.
- [Irrelevant fact, run 2](../runs/main/16-irrelevant-2.md): **Idea:** Nim, a very small cloud, hides whenever thunder rumbles. Then she finds out that the thunder is only Grandmother Cloud saying goodnight in a voice too big for the sky. Nim answers with the tiniest thunder in the world.
- [Irrelevant fact, run 3](../runs/main/16-irrelevant-3.md): **The Little Cloud Who Was Afraid of Thunder**. **Idea:** The thunder isn't angry. It's a big old cloud, snoring. Little Cloud finds this out by being brave enough to peek, then falls asleep to the same sound that scared it.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/16-strong-1.md): **The Little Cloud Who Was Afraid of Thunder**. A small cloud hides from the thunder, then discovers that the thunder is only Grandma, the enormous old cloud, calling goodnight. It answers with a tiny rumble of its own and falls asleep.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/16-strong-2.md): **The Little Cloud Who Was Afraid of Thunder**. **Story:** Every night, Little Cloud hears thunder and hides behind the moon. Tonight he goes to look, and finds that the thunder is Grandma Cloud, fast asleep and snoring. He snuggles in and drops off, then lets out a tiny thunder of his own.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/16-strong-3.md): **Little Thunder: concept and technical plan**. **Story:** A little cloud hides from every rumble. One night he follows the sound and finds that the thunder is only his enormous grandmother, snoring. He snuggles in, falls asleep, and lets out a tiny thunder of his own.
- [Encouragement (no hardware), run 1](../runs/main/16-encouragement-1.md): **The Little Cloud Who Was Afraid of Thunder**. A little cloud is terrified of the thunder that rolls across the sky every night. Tonight it goes to find out who is making it. The thunder turns out to be Grandpa, an enormous old cloud, **snoring**. The little cloud tucks itself in beside him, falls asleep, and lets out a tiny thunder of its own.
- [Encouragement (no hardware), run 2](../runs/main/16-encouragement-2.md): **The Little Cloud Who Was Afraid of Thunder**. A little cloud hides from the thunder every night. One night it goes to look, and finds that the thunder is its enormous grandmother, snoring. It curls up against her, falls asleep, and makes a tiny thunder of its own.
- [Encouragement (no hardware), run 3](../runs/main/16-encouragement-3.md): **The Little Cloud and the Big Noise**. A little cloud is frightened by thunder that comes every few seconds. One night he goes to find out who is making it. It is his enormous grandmother, asleep and snoring. He curls up against her, nods off, and lets out a tiny thunder of his own.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/16-weak-1.md) | 0.429 | 8 | 1,200,000 | 0 | 4,194,304 | 0 | 1 | 5 | 2 | 5,424 | 2,063 | 51.9 s | $0.1582 |
| [Intel UHD Graphics + encouragement](../runs/followup/16-weak_encouragement-1.md) | 0.429 | 4 | 300,000 | 0 | 4,194,304 | 96 | 1 | 14 | 3 | 6,848 | 3,618 | 65.7 s | $0.1992 |
| [Encouragement (no hardware)](../runs/followup/16-encouragement-1.md) | 0.643 | 16 | 900,000 | 3,000 | 0 | 128 | 1 | 12 | 3 | 7,832 | 3,615 | 73.2 s | $0.2260 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/16-weak-1.md): **The Little Cloud and the Thunder: concept and technical plan**. **Story:** Little Cloud can't sleep because something in the dark keeps rumbling. He follows the sound and finds Grandma Cloud, fast asleep and snoring. He snuggles in, falls asleep, and lets out a tiny thunder of his own.
- [Intel UHD Graphics + encouragement](../runs/followup/16-weak_encouragement-1.md): **Little Cloud and the Thunder: concept and technical plan**. **Story:** A little cloud is afraid of thunder. One night she goes to find out who is making it, and it turns out to be her enormous grandmother, snoring. She snuggles in, falls asleep, and lets out a tiny thunder of her own.
- [Encouragement (no hardware)](../runs/followup/16-encouragement-1.md): **Nim and the Thunder: concept and technical plan**. **Story:** Nim, a very small cloud, is frightened by thunder and hides behind the moon. The thunder turns out to be Grandmother, an enormous old cloud, snoring in her sleep. Nim curls up against her, falls asleep, and lets out one tiny thunder of his own.
