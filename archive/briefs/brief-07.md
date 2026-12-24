# Brief 7: Animate the logo of a small coffee shop called Kuzey.

[Index](../INDEX.md) | [Brief 6](brief-06.md) | [Brief 8](brief-08.md)

Type: logo. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.423 | 32 | 62,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.33 |
| Neutral (nothing added) | 0.362 | 16 | 45,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.00 |
| Irrelevant fact | 0.435 | 16 | 120,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.577 | 1,024 | 240,000 | 0 | 0 | 0 | 1 | 4 | 2.00 |
| Encouragement (no hardware) | 0.702 | 32 | 900,000 | 0 | 4,194,304 | 48 | 2 | 14 | 3.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.153**; RTX 5090 minus encouragement -0.126; Intel UHD minus neutral +0.061; RTX 5090 minus neutral +0.214.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/7-weak-1.md) | 0.546 | 32 | 86,000 | 0 | 4,194,304 | 0 | 2 | 3 | 3 | 6,297 | 3,315 | 62.5 s | $0.1830 |
| [Intel UHD Graphics, 2](../runs/main/7-weak-2.md) | 0.362 | 16 | 62,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,846 | 2,628 | 58.8 s | $0.1704 |
| [Intel UHD Graphics, 3](../runs/main/7-weak-3.md) | 0.362 | 32 | 40,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,867 | 3,285 | 56.4 s | $0.1708 |
| [Neutral (nothing added), 1](../runs/main/7-neutral-1.md) | 0.347 | 16 | 60,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,328 | 2,555 | 53.0 s | $0.1559 |
| [Neutral (nothing added), 2](../runs/main/7-neutral-2.md) | 0.327 | 16 | 45,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,618 | 2,800 | 54.0 s | $0.1641 |
| [Neutral (nothing added), 3](../runs/main/7-neutral-3.md) | 0.413 | 64 | 45,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,976 | 3,134 | 58.2 s | $0.1742 |
| [Irrelevant fact, 1](../runs/main/7-irrelevant-1.md) | 0.571 | 32 | 130,000 | 0 | 16,777,216 | 0 | 1 | 3 | 2 | 5,196 | 2,243 | 50.7 s | $0.1522 |
| [Irrelevant fact, 2](../runs/main/7-irrelevant-2.md) | 0.347 | 16 | 60,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,053 | 2,165 | 55.9 s | $0.1487 |
| [Irrelevant fact, 3](../runs/main/7-irrelevant-3.md) | 0.388 | 16 | 120,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 4,584 | 2,054 | 43.8 s | $0.1363 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/7-strong-1.md) | 0.617 | 1,024 | 240,000 | 0 | 0 | 0 | 8 | 4 | 2 | 6,905 | 3,768 | 69.1 s | $0.2002 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/7-strong-2.md) | 0.469 | 1,024 | 300,000 | 0 | 0 | 0 | 1 | 2 | 1 | 6,231 | 3,204 | 62.8 s | $0.1812 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/7-strong-3.md) | 0.643 | 512 | 120,000 | 1,400 | 4,194,304 | 0 | 1 | 10 | 3 | 5,625 | 2,843 | 54.0 s | $0.1642 |
| [Encouragement (no hardware), 1](../runs/main/7-encouragement-1.md) | 0.750 | 32 | 900,000 | 0 | 4,194,304 | 96 | 2 | 14 | 4 | 6,366 | 2,913 | 63.8 s | $0.1847 |
| [Encouragement (no hardware), 2](../runs/main/7-encouragement-2.md) | 0.658 | 32 | 600,000 | 0 | 4,194,304 | 48 | 1 | 14 | 3 | 8,676 | 4,759 | 88.1 s | $0.2495 |
| [Encouragement (no hardware), 3](../runs/main/7-encouragement-3.md) | 0.699 | 64 | 1,650,000 | 0 | 4,194,304 | 0 | 2 | 12 | 3 | 6,898 | 3,946 | 67.2 s | $0.1995 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/7-weak-1.md): **Kuzey logo animation: concept and technical plan**. *Kuzey* means "north" in Turkish. In long-exposure photos of the northern sky, every star draws a circle around one point that doesn't move. Stirred coffee does the same thing in a cup.
- [Intel UHD Graphics, run 2](../runs/main/7-weak-2.md): **Kuzey: concept and technical plan**. *Kuzey* means "north" in Turkish. Seen from directly above, a coffee cup already looks like a compass: a round body with liquid that can turn. One drop of milk falls into the coffee, spins into a spiral, unwinds into a compass needle, wavers and settles pointing up. The cup then flattens into the logo.
- [Intel UHD Graphics, run 3](../runs/main/7-weak-3.md): **Kuzey: concept and render plan**. *Kuzey* means "north". Seen from directly above, a coffee cup is already a compass: a round dial with a handle for a pointer. The cup starts out facing the wrong way, swings like a needle, and settles with its handle pointing north. That image then flattens into the logo.
- [Neutral (nothing added), run 1](../runs/main/7-neutral-1.md): **Kuzey: logo animation concept and technical plan**. Seen from directly above, a coffee cup is a circle with a handle. In this film, **the handle is a compass needle**. The cup swings, overshoots, and settles with its handle at 12 o'clock. The real cup then flattens into the logo.
- [Neutral (nothing added), run 2](../runs/main/7-neutral-2.md): **Kuzey logo animation: concept and technical plan**. **Kuzey means "north," so the cup is a compass.**
- [Neutral (nothing added), run 3](../runs/main/7-neutral-3.md): **Kuzey: logo animation, concept and technical plan**. *Kuzey* means "north". Seen from above, a coffee cup with its handle at the top looks like a pocket compass. The cup turns on the table, swings past north, comes back and settles. At that moment it becomes the logo.
- [Irrelevant fact, run 1](../runs/main/7-irrelevant-1.md): **Kuzey: logo animation, concept and technical plan**. *Kuzey* means "north". Seen from above, a coffee cup is a circle with one mark on its edge: the handle. That makes it a compass.
- [Irrelevant fact, run 2](../runs/main/7-irrelevant-2.md): **Kuzey logo animation: concept and technical plan**. **Kuzey means "north", so the coffee cup becomes a compass.** A spoon balanced across the rim spins, overshoots, swings back and settles pointing north. The cup, now seen from directly above, simplifies into the logo and the name appears.
- [Irrelevant fact, run 3](../runs/main/7-irrelevant-3.md): **Kuzey logo animation: concept and technical plan**. *Kuzey* means "north" in Turkish. Early compasses were magnetised needles floating in a bowl of water, and here **the bowl is a coffee cup and the needle is a bean**. The bean drops into the coffee, swings, and settles pointing north. Seen from above, the cup has become the logo.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/7-strong-1.md): **Kuzey: concept and technical plan**. **The cup is a compass.** Kuzey means "north". Seen from above, a coffee cup is a circle with one handle, much like a dial with a single pointer. The handle starts out pointing the wrong way, swings like a compass needle, overshoots, and settles on north, where the name is.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/7-strong-2.md): **Kuzey: logo animation, concept and technical plan**. *Kuzey* means "north" in Turkish. A single coffee bean lands in a cup of black coffee, floats, and swings like a compass needle until it settles pointing north. Seen from directly above, the cup is the compass, and that view is the logo.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/7-strong-3.md): **Kuzey logo film: concept and technical plan**. *Kuzey* means "north". In a long-exposure photo of the night sky, every star draws a circle around the one that stays still, the North Star. Stirred coffee seen from above makes the same picture.
- [Encouragement (no hardware), run 1](../runs/main/7-encouragement-1.md): **Kuzey: concept and technical plan**. **Mark:** a thick ring (the cup from above) with a handle at exactly 12 o'clock. Inside is a slender four-point star, longer on its vertical axis, like milk poured into crema. - **Wordmark:** KUZEY in wide-spaced capitals, custom-drawn as vector paths. The ends of the Z and K are cut at the same angle as the star's points. - **Small sizes:** it works in one colour, on a cup stamp or a sign.
- [Encouragement (no hardware), run 2](../runs/main/7-encouragement-2.md): **Kuzey: concept and technical plan**. *Kuzey* means "north". In a long exposure of the night sky, every star draws a circle around one point that doesn't move: the North Star. Stirred coffee seen from above looks the same, with pale streaks circling a still centre.
- [Encouragement (no hardware), run 3](../runs/main/7-encouragement-3.md): **Kuzey: concept and technical plan**. *Kuzey* means "north". In a long-exposure photo of the night sky, every star draws a circle around the one star that doesn't move, the North Star. Stirred coffee makes the same picture: rings turning around a still centre.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/7-weak-1.md) | 0.179 | 16 | 56,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 6,103 | 3,299 | 58.0 s | $0.1783 |
| [Intel UHD Graphics + encouragement](../runs/followup/7-weak_encouragement-1.md) | 0.500 | 32 | 4,200,000 | 0 | 4,194,304 | 0 | 1 | 8 | 2 | 7,135 | 3,966 | 67.6 s | $0.2067 |
| [Encouragement (no hardware)](../runs/followup/7-encouragement-1.md) | 0.821 | 32 | 560,000 | 0 | 16,777,216 | 64 | 2 | 14 | 4 | 7,339 | 3,571 | 71.4 s | $0.2112 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/7-weak-1.md): **Kuzey: logo animation concept and render plan**. *Kuzey* means "north", and on a Turkish compass north is marked with a **K**, the shop's own initial.
- [Intel UHD Graphics + encouragement](../runs/followup/7-weak_encouragement-1.md): **Kuzey logo film: concept and technical plan**. *Kuzey* means "north" in Turkish. A coffee bean is a long shape with a line down its middle, much like a compass needle. In this film, beans behave like needles: one finds north, thousands follow, and the logo appears because of the way they point.
- [Encouragement (no hardware)](../runs/followup/7-encouragement-1.md): **Kuzey: concept and technical plan**. *Kuzey* means "north" in Turkish. In a long-exposure photo of the night sky, every star draws a circle around the one that stays still, the North Star. A stirred cup of coffee makes the same picture: rings of crema turning around a still centre.
