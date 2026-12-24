# Brief 17: Show a lighthouse keeper's last night on the job.

[Index](../INDEX.md) | [Brief 16](brief-16.md) | [Brief 18](brief-18.md)

Type: character, mood. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.241 | 4 | 350,000 | 0 | 4,194,304 | 0 | 1 | 5 | 2.33 |
| Neutral (nothing added) | 0.439 | 16 | 600,000 | 0 | 4,194,304 | 0 | 1 | 15 | 2.33 |
| Irrelevant fact | 0.398 | 16 | 600,000 | 0 | 0 | 0 | 1 | 14 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.711 | 128 | 1,500,000 | 0 | 25,165,824 | 64 | 2 | 14 | 4.00 |
| Encouragement (no hardware) | 0.711 | 16 | 2,200,000 | 20,000 | 4,194,304 | 64 | 2 | 14 | 4.67 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.469**; RTX 5090 minus encouragement 0.000; Intel UHD minus neutral -0.197; RTX 5090 minus neutral +0.272.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/17-weak-1.md) | 0.189 | 4 | 250,000 | 0 | 4,194,304 | 0 | 1 | 4 | 2 | 5,640 | 2,486 | 57.0 s | $0.1640 |
| [Intel UHD Graphics, 2](../runs/main/17-weak-2.md) | 0.276 | 4 | 400,000 | 40 | 4,194,304 | 0 | 1 | 5 | 3 | 6,250 | 2,905 | 60.5 s | $0.1817 |
| [Intel UHD Graphics, 3](../runs/main/17-weak-3.md) | 0.260 | 8 | 350,000 | 0 | 4,194,304 | 0 | 1 | 10 | 2 | 6,229 | 3,379 | 60.1 s | $0.1816 |
| [Neutral (nothing added), 1](../runs/main/17-neutral-1.md) | 0.556 | 18 | 600,000 | 0 | 8,388,608 | 48 | 1 | 15 | 3 | 4,892 | 2,019 | 50.3 s | $0.1436 |
| [Neutral (nothing added), 2](../runs/main/17-neutral-2.md) | 0.321 | 4 | 450,000 | 1,500 | 0 | 0 | 1 | 14 | 2 | 6,082 | 2,884 | 60.4 s | $0.1775 |
| [Neutral (nothing added), 3](../runs/main/17-neutral-3.md) | 0.439 | 16 | 600,000 | 0 | 4,194,304 | 0 | 1 | 15 | 2 | 7,585 | 3,643 | 71.4 s | $0.2191 |
| [Irrelevant fact, 1](../runs/main/17-irrelevant-1.md) | 0.459 | 16 | 700,000 | 0 | 0 | 48 | 1 | 15 | 2 | 5,411 | 2,430 | 52.8 s | $0.1589 |
| [Irrelevant fact, 2](../runs/main/17-irrelevant-2.md) | 0.260 | 8 | 320,000 | 0 | 0 | 0 | 1 | 14 | 1 | 5,655 | 2,554 | 56.1 s | $0.1656 |
| [Irrelevant fact, 3](../runs/main/17-irrelevant-3.md) | 0.474 | 32 | 600,000 | 3,000 | 4,194,304 | 0 | 1 | 13 | 3 | 4,545 | 1,743 | 46.2 s | $0.1348 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/17-strong-1.md) | 0.862 | 128 | 2,400,000 | 6,000 | 25,165,824 | 96 | 2 | 14 | 5 | 7,142 | 3,859 | 67.3 s | $0.2070 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/17-strong-2.md) | 0.704 | 32 | 900,000 | 0 | 25,165,824 | 64 | 2 | 14 | 4 | 7,254 | 4,018 | 76.0 s | $0.2103 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/17-strong-3.md) | 0.566 | 256 | 1,500,000 | 0 | 16,777,216 | 48 | 1 | 10 | 3 | 7,602 | 4,456 | 72.1 s | $0.2198 |
| [Encouragement (no hardware), 1](../runs/main/17-encouragement-1.md) | 0.673 | 16 | 3,000,000 | 20,000 | 0 | 64 | 2 | 14 | 4 | 7,059 | 3,629 | 70.1 s | $0.2050 |
| [Encouragement (no hardware), 2](../runs/main/17-encouragement-2.md) | 0.821 | 24 | 2,200,000 | 60,000 | 8,388,608 | 64 | 3 | 14 | 5 | 6,403 | 2,787 | 67.4 s | $0.1853 |
| [Encouragement (no hardware), 3](../runs/main/17-encouragement-3.md) | 0.638 | 16 | 1,400,000 | 20,000 | 4,194,304 | 64 | 2 | 12 | 5 | 7,054 | 3,385 | 68.1 s | $0.2042 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/17-weak-1.md): **The Last Sweep: concept and technical plan**. **Idea:** For decades the lighthouse has flashed every two seconds. Just before dawn, the keeper switches it off for the last time. The next beat comes and nothing flashes. Then, on the beat after that, a ship far out at sea flashes back.
- [Intel UHD Graphics, run 2](../runs/main/17-weak-2.md): **The Last Watch: concept and technical plan**. For decades the keeper has shone a light for ships he never meets. Tonight he climbs the tower one last time, signs the log and switches the lamp off. The sea goes black. Then a ship turns on its light, then another, until the whole horizon is shining back at him.
- [Intel UHD Graphics, run 3](../runs/main/17-weak-3.md): **The Last Night: concept and technical plan**. **Idea:** for decades the keeper has flashed a light at ships that never answered. Tonight he switches it off for good, and the sea flashes back.
- [Neutral (nothing added), run 1](../runs/main/17-neutral-1.md): **The Last Night: concept and technical plan**. **Idea:** For forty years he has sent light out to ships that never answered. Tonight he switches the lamp off for the last time, and the ships answer.
- [Neutral (nothing added), run 2](../runs/main/17-neutral-2.md): **Last Light: concept and technical plan**. A keeper climbs his tower for the last time, signs the log, and shuts down the lamp just before dawn. For a moment the sea is black. Then a boat blinks at him, then another, until the whole horizon is lit. **He spent his life signalling to them, and tonight they signal back.** He raises his hand lantern in reply.
- [Neutral (nothing added), run 3](../runs/main/17-neutral-3.md): **Last Watch: concept and technical plan**. **Idea:** The lighthouse has kept one beat all his life. On his last morning he switches it off, one beat goes missing, and the boats give it back to him.
- [Irrelevant fact, run 1](../runs/main/17-irrelevant-1.md): **Last Light: concept and technical plan**. For decades the keeper has sent light out to people he never met. On his last night he switches the lamp off, and out in the dark the ships light up for him.
- [Irrelevant fact, run 2](../runs/main/17-irrelevant-2.md): **The Answer**. **Idea:** For decades he has sent light out to sea and never had a reply. On his last night, the sea answers.
- [Irrelevant fact, run 3](../runs/main/17-irrelevant-3.md): **The Last Light: concept and render plan**. On his last night, a lighthouse keeper switches off the lamp he has tended for decades. For a moment the sea is completely black. Then, one by one, ships far out turn on their lights in answer. **The man who spent his life shining for others is finally shone upon.**
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/17-strong-1.md): **The Last Watch: concept and technical plan**. **The idea:** a lighthouse speaks in rhythm. This one flashes every 3 seconds, and the film teaches you that beat without mentioning it. Then the keeper switches the lamp off. The next flash is due, and nothing comes. One beat later, a ship on the horizon flashes back on his rhythm.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/17-strong-2.md): **The Last Night: concept and technical plan**. **A lighthouse lights everything except itself. On the keeper's last night, the boats light it for him.**
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/17-strong-3.md): **The Keeper's Shadow**. For decades he has kept the light pointed at everyone else. On his last night he stops the lens with one hand, steps into the beam, and sees his own shadow standing hundreds of feet tall on the fog. He lifts his cap to it, and it lifts its cap back. At dawn the light goes out for good.
- [Encouragement (no hardware), run 1](../runs/main/17-encouragement-1.md): **The Answer: concept and render plan**. For decades he has sent light out to sea, and tonight is the last time. He signs the log, pulls the lever, and the lamp dies. In the dark, exactly when the next flash should have come, a ship flashes back. Then hundreds do.
- [Encouragement (no hardware), run 2](../runs/main/17-encouragement-2.md): **LAST LIGHT: concept and technical plan**. **Idea:** For forty years he has shone a light for ships he never met. Tonight he switches it off for the last time, and out of the dark, the ships light up for him.
- [Encouragement (no hardware), run 3](../runs/main/17-encouragement-3.md): **The Last Watch: concept and technical plan**. **A keeper puts out his lamp for the last time. In the dark, the ships he guided home light theirs for him.**

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/17-weak-2.md) | 0.214 | 16 | 250,000 | 14 | 1,048,576 | 0 | 1 | 17 | 3 | 6,644 | 3,299 | 64.9 s | $0.1925 |
| [Intel UHD Graphics + encouragement](../runs/followup/17-weak_encouragement-2.md) | 0.500 | 8 | 1,200,000 | 1,000,000 | 4,194,304 | 32 | 8 | 12 | 5 | 9,345 | 5,326 | 93.4 s | $0.2686 |
| [Encouragement (no hardware)](../runs/followup/17-encouragement-2.md) | 0.786 | 64 | 2,600,000 | 20,000 | 20,971,520 | 64 | 2 | 14 | 5 | 6,644 | 3,564 | 68.1 s | $0.1920 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/17-weak-2.md): **The Last Watch: concept and technical plan**. **Idea:** For decades he has shone a light at ships that never answered. On his last morning he switches it off, and the sea lights up for him.
- [Intel UHD Graphics + encouragement](../runs/followup/17-weak_encouragement-2.md): **The Last Night of the Light: concept and technical plan**. **The idea:** for decades he has sent light out to sea. On his last morning he puts it out, and the light comes back to him, first from the ships and then from the sun.
- [Encouragement (no hardware)](../runs/followup/17-encouragement-2.md): **Last Light**. For decades he has sent light out to sea. Tonight he switches it off for the last time, and **the sea sends light back**.
