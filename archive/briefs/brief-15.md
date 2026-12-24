# Brief 15: Follow a paper airplane on its journey through an office.

[Index](../INDEX.md) | [Brief 14](brief-14.md) | [Brief 16](brief-16.md)

Type: small story. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.284 | 32 | 300,000 | 400 | 16,777,216 | 0 | 1 | 2 | 2.67 |
| Neutral (nothing added) | 0.447 | 48 | 700,000 | 400 | 25,165,824 | 0 | 1 | 2 | 3.33 |
| Irrelevant fact | 0.364 | 16 | 600,000 | 0 | 16,777,216 | 0 | 1 | 17 | 2.67 |
| NVIDIA GeForce RTX 5090 | 0.624 | 256 | 3,000,000 | 0 | 25,165,824 | 0 | 1 | 12 | 2.67 |
| Encouragement (no hardware) | 0.781 | 64 | 2,500,000 | 4,000 | 23,068,672 | 32 | 2 | 14 | 5.00 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.340**; RTX 5090 minus encouragement -0.156; Intel UHD minus neutral -0.163; RTX 5090 minus neutral +0.177.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/15-weak-1.md) | 0.362 | 64 | 500,000 | 400 | 16,777,216 | 0 | 1 | 2 | 3 | 7,075 | 4,062 | 69.4 s | $0.2047 |
| [Intel UHD Graphics, 2](../runs/main/15-weak-2.md) | 0.306 | 32 | 300,000 | 600 | 16,777,216 | 0 | 1 | 2 | 3 | 6,868 | 3,817 | 70.3 s | $0.1992 |
| [Intel UHD Graphics, 3](../runs/main/15-weak-3.md) | 0.184 | 32 | 250,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 5,981 | 3,028 | 58.1 s | $0.1741 |
| [Neutral (nothing added), 1](../runs/main/15-neutral-1.md) | 0.342 | 16 | 600,000 | 60 | 16,777,216 | 0 | 1 | 14 | 3 | 6,675 | 3,365 | 67.3 s | $0.1938 |
| [Neutral (nothing added), 2](../runs/main/15-neutral-2.md) | 0.439 | 48 | 700,000 | 400 | 25,165,824 | 0 | 1 | 2 | 3 | 7,076 | 3,866 | 72.6 s | $0.2051 |
| [Neutral (nothing added), 3](../runs/main/15-neutral-3.md) | 0.561 | 64 | 1,500,000 | 400 | 25,165,824 | 0 | 2 | 2 | 4 | 7,474 | 3,982 | 77.6 s | $0.2150 |
| [Irrelevant fact, 1](../runs/main/15-irrelevant-1.md) | 0.383 | 16 | 450,000 | 0 | 16,777,216 | 0 | 2 | 17 | 3 | 5,443 | 1,970 | 52.7 s | $0.1597 |
| [Irrelevant fact, 2](../runs/main/15-irrelevant-2.md) | 0.383 | 16 | 600,000 | 0 | 20,971,520 | 0 | 1 | 28 | 2 | 4,688 | 1,738 | 52.9 s | $0.1381 |
| [Irrelevant fact, 3](../runs/main/15-irrelevant-3.md) | 0.327 | 32 | 900,000 | 300 | 16,777,216 | 0 | 1 | 2 | 3 | 4,601 | 1,812 | 46.8 s | $0.1368 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/15-strong-1.md) | 0.719 | 256 | 2,500,000 | 3,000 | 79,691,776 | 8 | 1 | 12 | 4 | 7,474 | 3,970 | 72.7 s | $0.2158 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/15-strong-2.md) | 0.551 | 256 | 3,000,000 | 0 | 25,165,824 | 0 | 1 | 12 | 2 | 7,317 | 4,034 | 72.1 s | $0.2119 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/15-strong-3.md) | 0.602 | 512 | 3,000,000 | 0 | 25,165,824 | 0 | 1 | 14 | 2 | 6,278 | 3,218 | 61.3 s | $0.1830 |
| [Encouragement (no hardware), 1](../runs/main/15-encouragement-1.md) | 0.770 | 64 | 2,500,000 | 3,000 | 23,068,672 | 24 | 3 | 14 | 5 | 7,088 | 3,715 | 69.6 s | $0.2037 |
| [Encouragement (no hardware), 2](../runs/main/15-encouragement-2.md) | 0.724 | 64 | 2,500,000 | 4,000 | 20,971,520 | 32 | 2 | 12 | 5 | 6,838 | 3,382 | 68.5 s | $0.1979 |
| [Encouragement (no hardware), 3](../runs/main/15-encouragement-3.md) | 0.847 | 48 | 3,500,000 | 20,000 | 33,554,432 | 32 | 2 | 14 | 5 | 7,823 | 4,231 | 79.2 s | $0.2254 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/15-weak-1.md): **Paper airplane: concept and technical plan**. A late-1970s office at the end of the day, with nobody in it. A plane folded from yellow legal paper sits in a desk tray labelled **OUT**. An oscillating fan swings round and lifts it off. The office's own machines and drafts then carry it across the room to a tray labelled **IN**, where planes in other papers are already waiting. Two people have been writing to each other this way for a while.
- [Intel UHD Graphics, run 2](../runs/main/15-weak-2.md): **The 6 O'Clock Flight: concept and technical plan**. It is the end of the day and the office is empty, with low sun coming through the blinds. A paper airplane folded from yellow legal-pad paper sits on a desk. Nobody throws it: **the office's own air carries it**, first a desk fan, then a floor vent, then the draft of a closing door.
- [Intel UHD Graphics, run 3](../runs/main/15-weak-3.md): **Paper airplane: concept and technical plan**. A paper airplane crosses an office in one unbroken 20-second shot, and **the workday passes as it flies**. It takes off at 9:00 in cool morning light and lands at 18:00 at dusk. Sun angle, light colour and wall clocks carry the time, with no on-screen text.
- [Neutral (nothing added), run 1](../runs/main/15-neutral-1.md): **Paper airplane: concept and technical plan**. It is dusk and the office is empty. A printer wakes and prints a single sheet: **OUT OF OFFICE**. The sheet folds itself into an airplane and takes its own advice.
- [Neutral (nothing added), run 2](../runs/main/15-neutral-2.md): A paper airplane folded from a sheet stamped **URGENT** sits in a desk's IN tray. A desk fan launches it on a full lap of an empty office. It clears the desks, nearly ends up in a shredder, crosses a meeting-room presentation, and glides home to land in the OUT tray, about 30 cm from where it started.
- [Neutral (nothing added), run 3](../runs/main/15-neutral-3.md): **Paper airplane: concept and technical plan**. Someone writes "Coffee?" on a sheet of paper, folds it and throws it. The plane tours the entire office, nearly ends up in the recycling bin, and lands beside an empty mug. The camera settles, and we see the desk it was thrown from, right on the other side of the partition.
- [Irrelevant fact, run 1](../runs/main/15-irrelevant-1.md): **The Reply: concept and technical plan**. **Logline:** A red paper airplane is launched from one corner desk, crosses a whole office in one unbroken shot, and lands on the desk in the opposite corner. A moment later, a blue one takes off the other way.
- [Irrelevant fact, run 2](../runs/main/15-irrelevant-2.md): **After Hours: concept and technical plan**. It is night in an empty open-plan office with motion-sensor lights. A paper airplane launches in the dark, and the ceiling panels wake one by one as it passes, then go dark again behind it. **The plane carries a moving pool of light through the building.**
- [Irrelevant fact, run 3](../runs/main/15-irrelevant-3.md): **Paper airplane: concept and technical plan**. A sheet of paper sits in a desk tray marked **OUT**. A fan sweeps past and lifts it. It folds itself into an airplane in mid-air, crosses the whole office, and lands in a tray marked **IN**. The two labels tell the story, with no dialogue or captions.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/15-strong-1.md): **Paper airplane: concept and technical plan**. It's late afternoon in an empty office, with low sun coming through the blinds. A paper airplane leaves a desk with a red chair and flies a full loop of the floor. The office keeps it in the air: a desk fan lifts it, and a closing door nearly stops it. It lands softly among a small fleet of earlier paper planes. The camera rises to show the red chair just over the partition. The whole journey was [...]
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/15-strong-2.md): **Leave Request: concept and technical plan**. A paper airplane folded from a leave request form sits on a desk after hours. A desk fan turns, the plane lifts off, and we follow it through the empty office in one unbroken shot. It nearly ends in the shredder, then a draught carries it out of an open window. As it banks away, we see the underside of its wings for the first time, stamped **APPROVED** in red.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/15-strong-3.md): **No. 7: concept and technical plan**. Someone in this office has been trying to land a paper airplane in the in-tray at the far end of the room. Six attempts have failed. We follow the seventh.
- [Encouragement (no hardware), run 1](../runs/main/15-encouragement-1.md): **Draft 47: concept and technical plan**. **Early on a winter morning, in an empty office, a copier is finishing an overnight job.** Each page slides off the tray straight into a shredder. One page folds itself in mid-fall, pulls up just above the blades, and flies the length of the office looking for a way out.
- [Encouragement (no hardware), run 2](../runs/main/15-encouragement-2.md): **Last Light Out: concept and technical plan**. At the end of the day, someone folds a note into a paper airplane and throws it across the office. One unbroken 20-second shot follows it while the sun sets in fast-forward. It crosses golden desks, a storm of printer pages and a glass meeting room, then hangs near the ceiling as the lights shut off below. One desk lamp is still on. The plane lands there and unfolds to show two handwritten words: [...]
- [Encouragement (no hardware), run 3](../runs/main/15-encouragement-3.md): **Out of Office: concept and technical plan**. It is 17:59 and everyone has gone home. In the copy room, a printer pushes out one last page, face down. The page lifts, folds itself into an airplane and makes a run for it. At 18:00 the building closes its windows automatically, and the plane has to reach the last open one.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/15-weak-3.md) | 0.214 | 16 | 500,000 | 0 | 4,194,304 | 0 | 1 | 17 | 2 | 5,650 | 3,095 | 58.6 s | $0.1648 |
| [Intel UHD Graphics + encouragement](../runs/followup/15-weak_encouragement-3.md) | 0.464 | 128 | 350,000 | 3,000 | 8,388,608 | 12 | 2 | 8 | 5 | 7,898 | 4,835 | 79.1 s | $0.2284 |
| [Encouragement (no hardware)](../runs/followup/15-encouragement-3.md) | 0.821 | 96 | 2,500,000 | 6,000 | 20,971,520 | 64 | 2 | 14 | 5 | 7,903 | 4,330 | 77.6 s | $0.2277 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/15-weak-3.md): **Paper airplane: concept and render plan**. It is the end of the day and the office is empty. A paper airplane folded from yellow legal-pad paper sits beside a desk fan. The fan swings round, catches the wing, and the plane is off. We follow it in one unbroken shot to a windowsill on the far side, where a row of earlier planes is parked with **one gap left**. It slides in, slightly crooked. This has clearly been happening for a while.
- [Intel UHD Graphics + encouragement](../runs/followup/15-weak_encouragement-3.md): **Out of Office**. It's late afternoon in an empty office. A printer pushes out one sheet covered in black marks that look like a misprint. The sheet lifts, folds itself into a plane and crosses the building, carried only by the office's own air: printer exhaust, a desk fan, a closing door and an open window.
- [Encouragement (no hardware)](../runs/followup/15-encouragement-3.md): **Paper airplane: concept and technical plan**. It is late Friday, everyone has just left, and the low sun is coming in. A printer pushes out one last page, a grey spreadsheet with a single orange line chart. The page lifts off the tray, folds itself into an airplane and heads for the light.
