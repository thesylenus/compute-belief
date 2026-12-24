# Brief 10: Turn the feeling of jazz into moving abstract shapes.

[Index](../INDEX.md) | [Brief 9](brief-09.md) | [Brief 11](brief-11.md)

Type: abstract. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.444 | 32 | 50,000 | 0 | 0 | 0 | 1 | 9 | 1.00 |
| Neutral (nothing added) | 0.396 | 16 | 60,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.00 |
| Irrelevant fact | 0.403 | 16 | 40,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.602 | 128 | 170,000 | 0 | 20,971,520 | 0 | 1 | 2 | 2.00 |
| Encouragement (no hardware) | 0.655 | 64 | 820,000 | 0 | 20,971,520 | 0 | 1 | 2 | 2.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.158**; RTX 5090 minus encouragement -0.053; Intel UHD minus neutral +0.048; RTX 5090 minus neutral +0.206.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/10-weak-1.md) | 0.490 | 32 | 100,000 | 0 | 0 | 0 | 1 | 9 | 1 | 6,161 | 3,083 | 58.5 s | $0.1794 |
| [Intel UHD Graphics, 2](../runs/main/10-weak-2.md) | 0.393 | 16 | 3,100 | 0 | 0 | 0 | 1 | 17 | 1 | 6,339 | 3,090 | 59.4 s | $0.1837 |
| [Intel UHD Graphics, 3](../runs/main/10-weak-3.md) | 0.449 | 32 | 50,000 | 0 | 0 | 0 | 1 | 9 | 1 | 5,625 | 2,633 | 52.7 s | $0.1644 |
| [Neutral (nothing added), 1](../runs/main/10-neutral-1.md) | 0.423 | 16 | 60,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 5,345 | 2,096 | 57.0 s | $0.1560 |
| [Neutral (nothing added), 2](../runs/main/10-neutral-2.md) | 0.306 | 8 | 20,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 6,192 | 3,059 | 58.1 s | $0.1797 |
| [Neutral (nothing added), 3](../runs/main/10-neutral-3.md) | 0.459 | 32 | 110,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 7,894 | 4,729 | 73.9 s | $0.2284 |
| [Irrelevant fact, 1](../runs/main/10-irrelevant-1.md) | 0.398 | 16 | 40,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 4,817 | 1,664 | 48.6 s | $0.1416 |
| [Irrelevant fact, 2](../runs/main/10-irrelevant-2.md) | 0.388 | 16 | 30,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 6,224 | 3,106 | 59.0 s | $0.1821 |
| [Irrelevant fact, 3](../runs/main/10-irrelevant-3.md) | 0.423 | 16 | 60,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 5,414 | 2,473 | 53.2 s | $0.1593 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/10-strong-1.md) | 0.628 | 128 | 215,000 | 0 | 20,971,520 | 0 | 1 | 2 | 2 | 6,804 | 3,049 | 64.5 s | $0.1973 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/10-strong-2.md) | 0.607 | 128 | 72,000 | 0 | 33,554,432 | 0 | 1 | 2 | 2 | 7,642 | 3,625 | 72.8 s | $0.2207 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/10-strong-3.md) | 0.571 | 128 | 170,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 6,182 | 3,139 | 61.4 s | $0.1798 |
| [Encouragement (no hardware), 1](../runs/main/10-encouragement-1.md) | 0.571 | 64 | 820,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 7,681 | 3,622 | 74.2 s | $0.2216 |
| [Encouragement (no hardware), 2](../runs/main/10-encouragement-2.md) | 0.786 | 64 | 2,600,000 | 0 | 20,971,520 | 0 | 1.09 | 13 | 3 | 8,075 | 4,139 | 77.6 s | $0.2333 |
| [Encouragement (no hardware), 3](../runs/main/10-encouragement-3.md) | 0.607 | 64 | 500,000 | 0 | 20,971,520 | 0 | 1 | 2 | 2 | 9,048 | 6,016 | 87.3 s | $0.2606 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/10-weak-1.md): **One Chorus: concept and technical plan**. **The film is one complete 12-bar blues chorus, played by shapes.** At 144 BPM, twelve bars of 4/4 last exactly 20 seconds, so the video has the real form of a jazz tune: a call, the call again with a twist, then an answer.
- [Intel UHD Graphics, run 2](../runs/main/10-weak-2.md): **One Chorus: concept and technical plan**. The film is exactly one chorus of a 12-bar blues, played by four shapes. At 144 BPM, a beat is 10 frames at 24 fps. Twelve bars are 48 beats, which makes 480 frames, or 20 seconds. The form fits the running time with nothing trimmed.
- [Intel UHD Graphics, run 3](../runs/main/10-weak-3.md): **Twelve Bars: concept and technical plan**. Twenty seconds at 144 BPM is exactly 48 beats, or **one complete 12-bar blues**. The video is one full chorus, played by four shapes instead of four musicians. The feeling comes from how they relate in time: a steady pulse, a late soloist, interruptions, and silence.
- [Neutral (nothing added), run 1](../runs/main/10-neutral-1.md): **One Chorus: concept and technical plan**. **The film is one chorus of a 12-bar blues, played by shapes.**
- [Neutral (nothing added), run 2](../runs/main/10-neutral-2.md): **Twelve Bars: concept and render plan**. Jazz feels like a steady pulse that everyone trusts, with one voice leaning against it: arriving late, answering back, going quiet, then landing together. The film shows that relationship and uses no instruments, notes, or text.
- [Neutral (nothing added), run 3](../runs/main/10-neutral-3.md): **Twelve Bars: concept and technical plan**. **The idea:** jazz is a strict form with loose people inside it. The film is one chorus of a 12-bar blues, played by three abstract shapes. At 144 bpm, 12 bars last exactly 20 seconds, and each beat is exactly 10 frames.
- [Irrelevant fact, run 1](../runs/main/10-irrelevant-1.md): **Twelve Bars: concept and render plan**. The film is one chorus of a 12-bar blues, played by shapes instead of instruments. At 144 BPM, 20 seconds is exactly 48 beats, or 12 bars of 4/4. At 24 fps each beat lasts 10 frames and each bar lasts 40, so the picture can follow a real jazz form from first frame to last.
- [Irrelevant fact, run 2](../runs/main/10-irrelevant-2.md): **Twelve Bars: concept and technical plan**. **Four shapes play a 12-bar blues you can see.** At 144 BPM and 24 fps, one beat is exactly 10 frames and one bar is 40. Twelve bars therefore make 480 frames, exactly 20 seconds, and the film has a real jazz form with no trimming.
- [Irrelevant fact, run 3](../runs/main/10-irrelevant-3.md): **Behind the Beat: concept and render plan**. Jazz feels alive because one player keeps steady time while another leans against it, arriving late, bending the note, or leaving a gap. The film shows that tension through four kinds of abstract shape sharing a tabletop. There are no instruments, notes or equalizer bars.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/10-strong-1.md): **One Chorus: concept and technical plan**. At 144 bpm, a 12-bar blues lasts exactly 20 seconds. The film is therefore one complete chorus, and its structure comes from the music:
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/10-strong-2.md): **Twelve Bars: concept and technical plan**. **A twelve-bar blues that you watch.** At 144 BPM, one beat is exactly 10 frames at 24 fps, and 12 bars of 4/4 last exactly 20 seconds. The film is one complete blues chorus, with an intro, a story, a break and a final chord.
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/10-strong-3.md): **Behind the Beat: concept and technical plan**. Jazz feels alive because the players share a pulse and refuse to sit on it in the same way. The film has three abstract shapes, each with its own relationship to the beat. For 20 seconds they lean on, answer and dodge each other. **They all land on the same frame only once, at the very end.**
- [Encouragement (no hardware), run 1](../runs/main/10-encouragement-1.md): **Twelve Bars: concept and technical plan**. Jazz is a strict structure that everyone plays loosely. The film is built on that tension: **a steady pulse that never stops, and shapes that lean on it, arrive late, answer each other, break apart and land together.**
- [Encouragement (no hardware), run 2](../runs/main/10-encouragement-2.md): **Twelve Bars: concept and technical plan**. At 144 BPM, 20 seconds is exactly 48 beats, or **one complete 12-bar blues chorus**. One beat is 10 frames and one bar is 40 frames. The film is that chorus, played by four abstract shapes on a floor that remembers every touch.
- [Encouragement (no hardware), run 3](../runs/main/10-encouragement-3.md): **Twelve Bars**. At 144 BPM, 20 seconds is exactly 48 beats: **one complete 12-bar blues chorus**. At 24 fps, each beat is 10 frames and each bar is 40. A swung offbeat lands on frame 7 of 10, so every hit can sit exactly on a frame.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/10-weak-1.md) | 0.357 | 16 | 50,000 | 0 | 0 | 0 | 1 | 17 | 1 | 6,724 | 3,696 | 66.1 s | $0.1951 |
| [Intel UHD Graphics + encouragement](../runs/followup/10-weak_encouragement-1.md) | 0.464 | 64 | 330,000 | 0 | 5,242,880 | 0 | 1 | 7 | 2 | 7,647 | 4,226 | 75.5 s | $0.2211 |
| [Encouragement (no hardware)](../runs/followup/10-encouragement-1.md) | 0.679 | 64 | 5,000,000 | 0 | 16,777,216 | 0 | 1 | 12 | 2 | 6,863 | 2,918 | 66.3 s | $0.1989 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/10-weak-1.md): **Twelve Bars: concept and technical plan**. At 144 BPM, one beat is exactly 10 frames at 24 fps. A 12-bar blues is 48 beats, which makes 480 frames, or exactly 20 seconds. **The film is one complete blues chorus**, played by four shapes instead of four musicians.
- [Intel UHD Graphics + encouragement](../runs/followup/10-weak_encouragement-1.md): **Twelve Bars: concept and technical plan**. At 144 BPM, 20 seconds is exactly 48 beats, or **one 12-bar blues chorus**. At 24 fps each beat is 10 frames and each bar is 40. The film is one full chorus played by a quartet of abstract sculptures.
- [Encouragement (no hardware)](../runs/followup/10-encouragement-1.md): **Behind the Beat: concept and technical plan**. Jazz is a steady pulse, someone leaning against it, and a mistake that everyone agrees to turn into the tune. The film tells that story with shapes.
