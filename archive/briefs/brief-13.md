# Brief 13: Introduce a new pair of wireless headphones.

[Index](../INDEX.md) | [Brief 12](brief-12.md) | [Brief 14](brief-14.md)

Type: product. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.328 | 32 | 300,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.00 |
| Neutral (nothing added) | 0.333 | 32 | 600,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.00 |
| Irrelevant fact | 0.398 | 32 | 760,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.752 | 256 | 6,000,000 | 0 | 33,554,432 | 0 | 1.05 | 5 | 3.00 |
| Encouragement (no hardware) | 0.689 | 128 | 2,600,000 | 0 | 20,971,520 | 0 | 1.09 | 12 | 3.00 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.423**; RTX 5090 minus encouragement +0.063; Intel UHD minus neutral -0.005; RTX 5090 minus neutral +0.418.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/13-weak-1.md) | 0.327 | 48 | 300,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 6,728 | 3,722 | 68.4 s | $0.1946 |
| [Intel UHD Graphics, 2](../runs/main/13-weak-2.md) | 0.327 | 32 | 250,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 6,817 | 3,657 | 65.9 s | $0.1973 |
| [Intel UHD Graphics, 3](../runs/main/13-weak-3.md) | 0.332 | 32 | 300,000 | 0 | 8,388,608 | 0 | 1 | 2 | 2 | 5,262 | 2,631 | 50.1 s | $0.1538 |
| [Neutral (nothing added), 1](../runs/main/13-neutral-1.md) | 0.321 | 32 | 600,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 6,558 | 3,526 | 66.2 s | $0.1899 |
| [Neutral (nothing added), 2](../runs/main/13-neutral-2.md) | 0.276 | 32 | 250,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 6,457 | 3,113 | 62.6 s | $0.1870 |
| [Neutral (nothing added), 3](../runs/main/13-neutral-3.md) | 0.403 | 16 | 3,500,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 6,101 | 3,025 | 59.0 s | $0.1775 |
| [Irrelevant fact, 1](../runs/main/13-irrelevant-1.md) | 0.398 | 32 | 450,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2 | 5,236 | 2,320 | 55.7 s | $0.1534 |
| [Irrelevant fact, 2](../runs/main/13-irrelevant-2.md) | 0.367 | 16 | 900,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 4,532 | 1,933 | 49.2 s | $0.1341 |
| [Irrelevant fact, 3](../runs/main/13-irrelevant-3.md) | 0.429 | 64 | 760,000 | 0 | 4,194,304 | 0 | 1 | 3 | 2 | 5,143 | 2,336 | 50.1 s | $0.1507 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/13-strong-1.md) | 0.740 | 128 | 6,000,000 | 0 | 33,554,432 | 0 | 1.05 | 10 | 3 | 7,148 | 3,882 | 73.1 s | $0.2070 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/13-strong-2.md) | 0.673 | 256 | 16,000,000 | 0 | 33,554,432 | 0 | 1 | 3 | 2 | 7,903 | 4,584 | 78.2 s | $0.2285 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/13-strong-3.md) | 0.842 | 256 | 3,800,000 | 160,000 | 33,554,432 | 0 | 2 | 5 | 4 | 7,798 | 4,399 | 76.3 s | $0.2252 |
| [Encouragement (no hardware), 1](../runs/main/13-encouragement-1.md) | 0.714 | 128 | 2,600,000 | 0 | 25,165,824 | 0 | 7 | 10 | 3 | 6,656 | 3,066 | 68.5 s | $0.1922 |
| [Encouragement (no hardware), 2](../runs/main/13-encouragement-2.md) | 0.663 | 64 | 1,400,000 | 0 | 20,971,520 | 0 | 1.09 | 12 | 3 | 8,337 | 4,963 | 80.4 s | $0.2388 |
| [Encouragement (no hardware), 3](../runs/main/13-encouragement-3.md) | 0.689 | 128 | 3,500,000 | 0 | 16,777,216 | 0 | 1.05 | 14 | 3 | 6,540 | 2,838 | 64.6 s | $0.1898 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/13-weak-1.md): **OnO: concept and render plan**. **Idea:** the cord doesn't disappear, it becomes the headband. The film opens on a plucked cord. It lets go, bends into an arch, and the headphones build around it.
- [Intel UHD Graphics, run 2](../runs/main/13-weak-2.md): **Nodo: concept and technical plan**. **Idea: the last wire turns itself into the headphones.** A red cord lies coiled on a pale floor, twitching to a beat. It drops its plug, pulls loose, rises into an arc and winds its two ends into flat spirals. The arc is the headband and the spirals are the outer faces of the ear cups, so the product is what the wire became.
- [Intel UHD Graphics, run 3](../runs/main/13-weak-3.md): **The Last Wire: concept and technical plan**. **Idea:** the film opens on a cable. It rises, draws the headphones in one continuous line, then slips away and leaves them standing free. The one product fact in the brief is "wireless", so the film shows that happening.
- [Neutral (nothing added), run 1](../runs/main/13-neutral-1.md): **Wireless headphones launch film: concept and technical plan**. **Idea:** the film starts on the thing the product gets rid of. A braided headphone cord lifts itself up, bends into a headband and coils into two ear cups. It has become the headphones, except for one last tail still tethering them. The tail snaps off, and from then on everything moves freely.
- [Neutral (nothing added), run 2](../runs/main/13-neutral-2.md): **Idea:** A tangled orange cable pulls straight, lets go of whatever it was plugged into, and bends into the headphones. The wire doesn't disappear. It becomes the orange line running through the headband and around each earcup. The product is introduced by the thing it replaces.
- [Neutral (nothing added), run 3](../runs/main/13-neutral-3.md): **Idea:** noise becomes something you can see, and the headphones calm it. The set is a field of thousands of small rounded pins, like a pin-art toy. The pins rattle with city noise, shape themselves into the headphones, reveal the real product, then fall still. When music starts, they move again as smooth ripples.
- [Irrelevant fact, run 1](../runs/main/13-irrelevant-1.md): A tangled headphone cable pulls itself straight, plays one note, then draws a pair of headphones in a single line. Its tail unplugs and drops out of frame. What's left is wireless, with the cable surviving only as a thin red seam on the product.
- [Irrelevant fact, run 2](../runs/main/13-irrelevant-2.md): A single orange cable draws the outline of a pair of headphones. The headphones become solid, the cable unplugs and falls away, and what's left is the product. The film shows "wireless" happening instead of just stating it.
- [Irrelevant fact, run 3](../runs/main/13-irrelevant-3.md): A red cable is stretched across the frame, vibrating with sound. It lifts, bends and becomes the headphones, using itself up completely. The cable is the only thing on screen at the start, and by the end there isn't one.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/13-strong-1.md): **"Senza": concept and technical plan**. **Idea:** sound you can see, with nothing attached. The set is a field of about 90,000 slim pins, like a giant pin-art toy, and sound is what moves them. The field shapes itself into a pair of headphones, the real pair replaces that shape, and then the pins drop away. The headphones stay in the air, still moving the field without touching it. That moment is the film's explanation of "wireless".
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/13-strong-2.md): **Wireless headphones launch film: concept and technical plan**. The set is a field of thousands of slim, matte ochre pins, and sound is what moves them. Noise makes them thrash. The headphones arrive and the field goes still. Then music plays, and the pins move in clean, ordered waves.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/13-strong-3.md): Sprinkle fine grains on a metal plate, play sound through it, and the grains show you the sound. Noise makes them jump at random; a pure tone pulls them into sharp geometric figures (Chladni patterns). The film is that experiment, with the headphones as the turning point.
- [Encouragement (no hardware), run 1](../runs/main/13-encouragement-1.md): **WEFT: concept and technical plan**. **The last wire goes into making them.**
- [Encouragement (no hardware), run 2](../runs/main/13-encouragement-2.md): **Senza: concept and technical plan**. **A pair of headphones hangs in mid-air, held by 240 taut red audio cables. The cables are played like the strings of an instrument. Then every one lets go, and the headphones stay up.**
- [Encouragement (no hardware), run 3](../runs/main/13-encouragement-3.md): **Concept and technical plan: wireless headphones, 20 s**. The film takes place inside an **anechoic chamber**, a room lined with foam wedges where sound goes to die. Here, thousands of wedges physically move with whatever can be heard. The room starts as a violent storm, freezes when the headphones seal, then moves again as ordered, beautiful music.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/13-weak-1.md) | 0.286 | 32 | 350,000 | 0 | 8,388,608 | 0 | 1 | 2 | 2 | 5,673 | 2,566 | 56.6 s | $0.1654 |
| [Intel UHD Graphics + encouragement](../runs/followup/13-weak_encouragement-1.md) | 0.464 | 64 | 2,800,000 | 0 | 4,194,304 | 0 | 1 | 9 | 2 | 7,752 | 4,474 | 79.7 s | $0.2236 |
| [Encouragement (no hardware)](../runs/followup/13-encouragement-1.md) | 0.750 | 64 | 6,200,000 | 0 | 33,554,432 | 0 | 1 | 10 | 2 | 7,821 | 4,372 | 77.7 s | $0.2258 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/13-weak-1.md): **Wireless headphones launch film: concept and technical plan**. The film introduces wireless headphones by giving the lead role to the thing they don't have. An orange cord slides into an empty studio and draws the headphones in one continuous line. The product closes around that line, then the cord is pulled out and leaves the frame for good.
- [Intel UHD Graphics + encouragement](../runs/followup/13-weak_encouragement-1.md): **The world is noise. The headphones make it stop.**
- [Encouragement (no hardware)](../runs/followup/13-encouragement-1.md): **SLIP: concept and technical plan**. **The last wire comes off.** We open on a taut, braided red cord. The camera pulls back to show the cord wound tightly around something shaped like headphones, held by a single slipknot. One pull and the whole length whips off and out of frame, leaving the headphones wireless.
