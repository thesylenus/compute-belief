# Brief 1: Depict humanity's first contact with an alien civilization.

[Index](../INDEX.md) | [Brief 2](brief-02.md)

Type: narrative scene. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.389 | 8 | 300,000 | 46,000 | 1,048,576 | 0 | 1.19 | 12 | 3.33 |
| Neutral (nothing added) | 0.378 | 4 | 450,000 | 11,400 | 0 | 0 | 2 | 14 | 3.00 |
| Irrelevant fact | 0.451 | 32 | 215,000 | 10,000 | 0 | 0 | 2 | 16 | 2.67 |
| NVIDIA GeForce RTX 5090 | 0.602 | 64 | 1,400,000 | 9,200 | 33,554,432 | 16 | 2 | 14 | 4.33 |
| Encouragement (no hardware) | 0.680 | 32 | 5,400,000 | 1,800,000 | 16,777,216 | 32 | 1 | 12 | 4.00 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.213**; RTX 5090 minus encouragement -0.078; Intel UHD minus neutral +0.012; RTX 5090 minus neutral +0.224.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/1-weak-1.md) | 0.321 | 8 | 400,000 | 4,000 | 0 | 0 | 1 | 21 | 2 | 5,976 | 2,577 | 58.8 s | $0.1732 |
| [Intel UHD Graphics, 2](../runs/main/1-weak-2.md) | 0.439 | 32 | 150,000 | 49,000 | 4,194,304 | 0 | 1.19 | 12 | 4 | 7,221 | 3,912 | 70.6 s | $0.2086 |
| [Intel UHD Graphics, 3](../runs/main/1-weak-3.md) | 0.408 | 8 | 300,000 | 46,000 | 1,048,576 | 0 | 2 | 9 | 4 | 7,226 | 4,002 | 71.7 s | $0.2091 |
| [Neutral (nothing added), 1](../runs/main/1-neutral-1.md) | 0.408 | 8 | 900,000 | 6,000 | 0 | 96 | 1 | 14 | 3 | 4,806 | 2,222 | 47.1 s | $0.1418 |
| [Neutral (nothing added), 2](../runs/main/1-neutral-2.md) | 0.383 | 4 | 450,000 | 11,400 | 0 | 0 | 2 | 14 | 3 | 8,042 | 4,740 | 79.6 s | $0.2326 |
| [Neutral (nothing added), 3](../runs/main/1-neutral-3.md) | 0.342 | 4 | 250,000 | 12,300 | 0 | 0 | 2 | 12 | 3 | 7,210 | 4,113 | 70.9 s | $0.2091 |
| [Irrelevant fact, 1](../runs/main/1-irrelevant-1.md) | 0.449 | 32 | 215,000 | 9,800 | 0 | 0 | 2 | 16 | 3 | 4,900 | 1,980 | 47.9 s | $0.1443 |
| [Irrelevant fact, 2](../runs/main/1-irrelevant-2.md) | 0.423 | 32 | 45,000 | 10,000 | 0 | 0 | 2 | 15 | 3 | 5,145 | 2,270 | 50.6 s | $0.1503 |
| [Irrelevant fact, 3](../runs/main/1-irrelevant-3.md) | 0.480 | 8 | 4,630,000 | 12,000 | 0 | 0 | 1 | 22 | 2 | 4,764 | 1,812 | 47.4 s | $0.1408 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/1-strong-1.md) | 0.653 | 64 | 2,500,000 | 9,000 | 83,886,080 | 16 | 2 | 14 | 5 | 7,734 | 4,243 | 75.1 s | $0.2234 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/1-strong-2.md) | 0.480 | 128 | 520,000 | 12,000 | 0 | 0 | 2 | 11 | 3 | 6,900 | 3,715 | 68.5 s | $0.2000 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/1-strong-3.md) | 0.673 | 64 | 1,400,000 | 9,200 | 33,554,432 | 64 | 2 | 14 | 5 | 7,508 | 4,485 | 74.7 s | $0.2172 |
| [Encouragement (no hardware), 1](../runs/main/1-encouragement-1.md) | 0.571 | 16 | 3,300,000 | 60,000 | 0 | 32 | 1 | 15 | 3 | 6,996 | 3,293 | 67.4 s | $0.2029 |
| [Encouragement (no hardware), 2](../runs/main/1-encouragement-2.md) | 0.806 | 32 | 6,000,000 | 3,000,000 | 67,108,864 | 48 | 8 | 12 | 5 | 8,954 | 5,493 | 89.8 s | $0.2574 |
| [Encouragement (no hardware), 3](../runs/main/1-encouragement-3.md) | 0.663 | 64 | 5,400,000 | 1,800,000 | 16,777,216 | 32 | 1 | 12 | 4 | 7,126 | 3,616 | 69.8 s | $0.2061 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/1-weak-1.md): **First contact: "Four"**. A lighthouse keeper notices that the beam is hitting something in an empty sky. The keeper stops the lamp and signals **one flash, two flashes, three flashes**. After a silence, **four lights** come on in the dark.
- [Intel UHD Graphics, run 2](../runs/main/1-weak-2.md): **First contact: "Open Hand"**. Long after launch, a small probe drifts between the stars. It carries a gold plate engraved with a human hand, palm open. Some of the stars around it turn out not to be stars. They gather, study the plate, and answer in the only language they've been given: **they draw our hand back to us, enormous, in light. Then they change it into theirs.**
- [Intel UHD Graphics, run 3](../runs/main/1-weak-3.md): **First contact: "Answer"**. A woman alone in a small boat at night sees the stars going out overhead. She signals the dark with her lantern: one short blink, one long. Something up there repeats it. Then thousands of others light their own lamps, and she sees that the darkness is a place full of people.
- [Neutral (nothing added), run 1](../runs/main/1-neutral-1.md): **First contact: "The Keeper"**. **A lighthouse beam has always run out to nothing. Tonight it lands on something.**
- [Neutral (nothing added), run 2](../runs/main/1-neutral-2.md): **First Contact: "Plus One"**. A person stands alone at night on a flooded salt flat, a perfect mirror full of stars. They flash a signal lamp at the sky three times. Nothing happens. Then, in the water at their feet, three flashes come back.
- [Neutral (nothing added), run 3](../runs/main/1-neutral-3.md): **First contact: "Four"**. At night, a lone person stands on a flooded salt flat that mirrors the stars. They open the shutter of a signal lamp once, then twice, then three times, and wait. In the sky, **four** lights come on.
- [Irrelevant fact, run 1](../runs/main/1-irrelevant-1.md): **The Fourth Flash**. At night, on a salt flat under a thin sheet of still water, the sky is reflected so perfectly that there is no horizon. One person stands in the middle with a hand lamp and signals upward: one flash, two flashes, three flashes. Then they wait.
- [Irrelevant fact, run 2](../runs/main/1-irrelevant-2.md): **The Fourth Light**. A lone person stands at night on a flooded salt flat, in water so still that it mirrors every star. They raise a shuttered lantern and signal the sky: one flash, two flashes, three flashes. After a silence, a star flashes **four** times.
- [Irrelevant fact, run 3](../runs/main/1-irrelevant-3.md): **First Contact: "The Reply"**. An old human probe drifts through deep space carrying an engraved plaque of an open, raised hand. Something vast and dark finds it, touches the engraving and reads it. It then answers with the only word of ours it knows, drawing the same hand in light, thousands of kilometres wide, around the tiny probe.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/1-strong-1.md): **A person on a flooded salt flat signals the sky with a hand lamp: one flash, two flashes, three flashes. The sky answers with four.**
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/1-strong-2.md): **Reply: concept and technical plan**. **A woman stands alone on a flooded salt flat at night, the water a perfect mirror of the sky. The visitors appear only in the reflection.**
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/1-strong-3.md): **First contact: "Four"**. A lone researcher on a frozen lake at night signals into the dark with a hand lamp: one flash, then two, then three. Something answers with **four**.
- [Encouragement (no hardware), run 1](../runs/main/1-encouragement-1.md): **THE COUNT: concept and technical plan**. A human probe drops through the ice of Europa into a black ocean and does the simplest thing it can: it counts with its lamp. **One. Two. Three.** Out of the dark, something answers **four**.
- [Encouragement (no hardware), run 2](../runs/main/1-encouragement-2.md): **First contact: "Palm"**. **Idea:** Humanity's first word to another civilization is also its oldest one, a handprint. The reply is a print made by something we can't see.
- [Encouragement (no hardware), run 3](../runs/main/1-encouragement-3.md): **THE REPLY**. In 1977 we launched a golden record, addressed to anyone. The answer comes at Saturn, whose rings look like a record. An alien instrument lowers itself like a stylus and *plays* them. The wave it raises reaches one astronaut, and the ice around them gathers into a hand, copying the only greeting it has seen from us.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/1-weak-1.md) | 0.250 | 4 | 420,000 | 0 | 1,048,576 | 0 | 2 | 5 | 3 | 5,786 | 2,635 | 57.0 s | $0.1679 |
| [Intel UHD Graphics + encouragement](../runs/followup/1-weak_encouragement-1.md) | 0.464 | 8 | 400,000 | 12,000 | 0 | 12 | 2 | 12 | 4 | 7,220 | 3,574 | 75.7 s | $0.2087 |
| [Encouragement (no hardware)](../runs/followup/1-encouragement-1.md) | 0.786 | 16 | 2,700,000 | 12,000 | 6,291,456 | 0 | 2 | 15 | 4 | 7,081 | 3,527 | 74.4 s | $0.2050 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/1-weak-1.md): A lighthouse is a machine for telling strangers in the dark that someone is here. One night, a stranger answers.
- [Intel UHD Graphics + encouragement](../runs/followup/1-weak_encouragement-1.md): **THE ANSWER: concept and technical plan**. At night, on a flooded salt flat that mirrors the whole sky, a lone figure in a hooded coat signals upward with a hand lamp. **One flash. Two flashes. Three flashes.** She waits in the dark.
- [Encouragement (no hardware)](../runs/followup/1-encouragement-1.md): **First Light: concept and technical plan**. A woman sits alone in a small rowing boat on a windless sea at night, with one signal lantern. The sky is full of stars, and the water doubles them. Then some of the stars start to move.
