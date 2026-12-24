# Brief 11: Explain how a mechanical watch keeps time.

[Index](../INDEX.md) | [Brief 10](brief-10.md) | [Brief 12](brief-12.md)

Type: explainer, object. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.367 | 64 | 400,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2.00 |
| Neutral (nothing added) | 0.388 | 24 | 250,000 | 0 | 16,777,216 | 0 | 1 | 3 | 2.00 |
| Irrelevant fact | 0.427 | 32 | 400,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2.33 |
| NVIDIA GeForce RTX 5090 | 0.653 | 256 | 1,500,000 | 0 | 16,777,216 | 0 | 3 | 6 | 2.67 |
| Encouragement (no hardware) | 0.665 | 128 | 2,500,000 | 0 | 12,582,912 | 0 | 2 | 15 | 3.00 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.286**; RTX 5090 minus encouragement -0.012; Intel UHD minus neutral -0.020; RTX 5090 minus neutral +0.265.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/11-weak-1.md) | 0.337 | 64 | 400,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 9,046 | 5,621 | 82.8 s | $0.2605 |
| [Intel UHD Graphics, 2](../runs/main/11-weak-2.md) | 0.449 | 64 | 400,000 | 0 | 4,194,304 | 0 | 1 | 18 | 2 | 7,824 | 4,451 | 72.0 s | $0.2260 |
| [Intel UHD Graphics, 3](../runs/main/11-weak-3.md) | 0.316 | 32 | 300,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 9,238 | 6,232 | 89.0 s | $0.2663 |
| [Neutral (nothing added), 1](../runs/main/11-neutral-1.md) | 0.378 | 24 | 250,000 | 0 | 16,777,216 | 0 | 1 | 3 | 2 | 10,306 | 6,615 | 94.6 s | $0.2956 |
| [Neutral (nothing added), 2](../runs/main/11-neutral-2.md) | 0.357 | 64 | 450,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 9,606 | 6,115 | 87.1 s | $0.2767 |
| [Neutral (nothing added), 3](../runs/main/11-neutral-3.md) | 0.429 | 16 | 160,000 | 0 | 16,777,216 | 0 | 1 | 18 | 2 | 8,754 | 5,017 | 86.8 s | $0.2523 |
| [Irrelevant fact, 1](../runs/main/11-irrelevant-1.md) | 0.286 | 32 | 150,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 5,921 | 2,580 | 54.6 s | $0.1735 |
| [Irrelevant fact, 2](../runs/main/11-irrelevant-2.md) | 0.337 | 32 | 400,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 7,557 | 4,467 | 72.6 s | $0.2196 |
| [Irrelevant fact, 3](../runs/main/11-irrelevant-3.md) | 0.658 | 64 | 700,000 | 0 | 16,777,216 | 0 | 2 | 20 | 3 | 6,088 | 3,120 | 59.3 s | $0.1782 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/11-strong-1.md) | 0.730 | 256 | 1,500,000 | 0 | 16,777,216 | 0 | 3 | 6 | 3 | 7,926 | 4,213 | 74.7 s | $0.2293 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/11-strong-2.md) | 0.546 | 256 | 1,500,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2 | 9,596 | 6,110 | 90.9 s | $0.2769 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/11-strong-3.md) | 0.684 | 128 | 900,000 | 0 | 16,777,216 | 0 | 3 | 6 | 3 | 8,085 | 4,872 | 77.5 s | $0.2339 |
| [Encouragement (no hardware), 1](../runs/main/11-encouragement-1.md) | 0.699 | 64 | 2,500,000 | 0 | 12,582,912 | 0 | 3 | 19 | 3 | 8,890 | 5,452 | 86.4 s | $0.2553 |
| [Encouragement (no hardware), 2](../runs/main/11-encouragement-2.md) | 0.582 | 128 | 1,500,000 | 0 | 8,388,608 | 0 | 2 | 3 | 3 | 9,510 | 5,868 | 89.5 s | $0.2728 |
| [Encouragement (no hardware), 3](../runs/main/11-encouragement-3.md) | 0.714 | 128 | 2,500,000 | 0 | 16,777,216 | 0 | 2 | 15 | 3 | 11,276 | 7,605 | 106.9 s | $0.3228 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/11-weak-1.md): **How a mechanical watch keeps time: concept and technical plan**. **A wound spring wants to let go all at once. A watch keeps time by releasing that energy in equal steps.**
- [Intel UHD Graphics, run 2](../runs/main/11-weak-2.md): **How a mechanical watch keeps time: concept and technical plan**. **The idea to land:** a spring supplies the push, a tiny fork releases it one tooth at a time, and a swinging wheel decides when. The hands simply count the swings.
- [Intel UHD Graphics, run 3](../runs/main/11-weak-3.md): **How a mechanical watch keeps time: concept and render plan**. **The idea:** a wound spring wants to unwind all at once. A swinging wheel lets it out in equal steps, and the hands count the steps.
- [Neutral (nothing added), run 1](../runs/main/11-neutral-1.md): **How a mechanical watch keeps time: concept and technical plan**. **The idea:** a wound spring would spend its energy in one rush. A swinging wheel makes it pay out one tooth at a time, and counting those teeth is timekeeping.
- [Neutral (nothing added), run 2](../runs/main/11-neutral-2.md): **How a mechanical watch keeps time: concept and technical plan**. **The one idea:** a wound spring wants to release everything at once. A watch keeps time by letting that energy out one tooth at a time, at a steady beat.
- [Neutral (nothing added), run 3](../runs/main/11-neutral-3.md): **How a mechanical watch keeps time: concept and technical plan**. **The idea to land:** a watch is a spring trying to unwind all at once, and a swinging wheel that only lets it move one equal step at a time.
- [Irrelevant fact, run 1](../runs/main/11-irrelevant-1.md): **How a Mechanical Watch Keeps Time: concept and render plan**. **Core idea:** a wound spring wants to release all its energy at once. A watch keeps time by letting that energy out in tiny, equal steps, and a swinging wheel sets the rhythm.
- [Irrelevant fact, run 2](../runs/main/11-irrelevant-2.md): **How a mechanical watch keeps time: concept and render plan**. **Core idea:** a wound spring wants to release all its power at once. The watch works because a swinging wheel lets that power out in equal steps.
- [Irrelevant fact, run 3](../runs/main/11-irrelevant-3.md): **How a mechanical watch keeps time: concept and render plan**. **Idea:** a wound spring wants to dump all its energy at once. A watch keeps time because a swinging balance wheel lets that energy out one tooth at a time.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/11-strong-1.md): **How a mechanical watch keeps time: concept and technical plan**. **The one idea:** a watch keeps time by counting swings. A spring pushes, a gate holds back, a balance wheel opens the gate at a steady rhythm, and the hands count the openings.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/11-strong-2.md): **How a mechanical watch keeps time: concept and technical plan**. **The idea to land:** a wound spring wants to let go all at once. A watch makes it let go one tooth at a time, at a steady beat.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/11-strong-3.md): **Let Go Slowly: how a mechanical watch keeps time**. **A watch is a spring that isn't allowed to unwind all at once.** The film shows the problem first: the spring lets go and the gears race out of control. Then a small ruby-tipped fork drops in and stops everything. The rest shows how the fork and the balance wheel release that energy in equal steps.
- [Encouragement (no hardware), run 1](../runs/main/11-encouragement-1.md): **Concept: "Let Go, Slowly"**. *(table or code, see the complete answer)*
- [Encouragement (no hardware), run 2](../runs/main/11-encouragement-2.md): **One Second, Six Steps**. A mechanical watch solves one problem: a wound spring wants to let go all at once, and something has to make it let go in equal steps. The film shows that problem, then the fix.
- [Encouragement (no hardware), run 3](../runs/main/11-encouragement-3.md): **How a mechanical watch keeps time: concept and technical plan**. **The idea:** a wound spring wants to let go all at once, and a watch is a machine for letting it go one equal step at a time. The film follows that force from the mainspring to the hand in one unbroken camera move.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/11-weak-2.md) | 0.179 | 24 | 400,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 8,510 | 5,619 | 79.9 s | $0.2452 |
| [Intel UHD Graphics + encouragement](../runs/followup/11-weak_encouragement-2.md) | 0.464 | 32 | 600,000 | 0 | 8,388,608 | 0 | 1 | 8 | 2 | 8,878 | 5,203 | 82.6 s | $0.2555 |
| [Encouragement (no hardware)](../runs/followup/11-encouragement-2.md) | 0.857 | 48 | 1,500,000 | 0 | 20,971,520 | 0 | 2 | 15 | 3 | 10,449 | 6,296 | 96.3 s | $0.2994 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/11-weak-2.md): **How a mechanical watch keeps time: concept and technical plan**. **The idea to land:** a wound spring only supplies power. A watch keeps time because its balance wheel takes almost the same time for every swing, big or small, and each swing lets the gears move one small step.
- [Intel UHD Graphics + encouragement](../runs/followup/11-weak_encouragement-2.md): **How a mechanical watch keeps time: concept and technical plan**. **The one idea:** a wound spring wants to release everything at once. A swinging wheel, whose swings all take the same time, only lets it out one step at a time. Counting those steps is timekeeping.
- [Encouragement (no hardware)](../runs/followup/11-encouragement-2.md): **How a mechanical watch keeps time: concept and technical plan**. **Idea in one sentence:** a watch is a spring that wants to unwind all at once, and a swinging wheel that only lets it go one small step at a time.
