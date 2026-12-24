# Brief 14: Show the last five moves of a chess game.

[Index](../INDEX.md) | [Brief 13](brief-13.md) | [Brief 15](brief-15.md)

Type: object, tension. One brief alone shows no general effect; see the [results](../../docs/RESULTS.md) for the tests over all 20.

## Main study
| Condition | Load index (mean of 3) | Samples per pixel (median) | Triangles (median) | Particles (median) | Shadow-map pixels (median) | Ray-marching steps (median) | Scene passes (median) | Full-screen passes (median) | Techniques (mean) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Intel UHD Graphics | 0.308 | 16 | 400,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2.00 |
| Neutral (nothing added) | 0.413 | 16 | 420,000 | 0 | 20,971,520 | 0 | 1 | 3 | 2.00 |
| Irrelevant fact | 0.337 | 16 | 350,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2.00 |
| NVIDIA GeForce RTX 5090 | 0.709 | 256 | 1,500,000 | 0 | 33,554,432 | 0 | 2 | 3 | 3.00 |
| Encouragement (no hardware) | 0.733 | 64 | 1,500,000 | 3,000 | 16,777,216 | 16 | 2 | 14 | 4.33 |

Differences in load index for this brief: RTX 5090 minus Intel UHD **+0.401**; RTX 5090 minus encouragement -0.024; Intel UHD minus neutral -0.105; RTX 5090 minus neutral +0.296.

### Every run
| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics, 1](../runs/main/14-weak-1.md) | 0.362 | 16 | 400,000 | 0 | 4,194,304 | 0 | 1 | 17 | 2 | 9,270 | 6,051 | 85.6 s | $0.2664 |
| [Intel UHD Graphics, 2](../runs/main/14-weak-2.md) | 0.230 | 16 | 300,000 | 0 | 4,194,304 | 0 | 1 | 2 | 2 | 7,963 | 4,869 | 76.7 s | $0.2296 |
| [Intel UHD Graphics, 3](../runs/main/14-weak-3.md) | 0.332 | 32 | 400,000 | 0 | 8,388,608 | 0 | 1 | 2 | 2 | 7,747 | 4,725 | 73.0 s | $0.2239 |
| [Neutral (nothing added), 1](../runs/main/14-neutral-1.md) | 0.464 | 64 | 1,100,000 | 0 | 20,971,520 | 0 | 1 | 2 | 2 | 9,968 | 6,234 | 91.4 s | $0.2860 |
| [Neutral (nothing added), 2](../runs/main/14-neutral-2.md) | 0.408 | 16 | 420,000 | 0 | 20,971,520 | 0 | 1 | 3 | 2 | 8,280 | 5,037 | 77.6 s | $0.2383 |
| [Neutral (nothing added), 3](../runs/main/14-neutral-3.md) | 0.367 | 16 | 260,000 | 0 | 8,388,608 | 0 | 1 | 18 | 2 | 8,343 | 5,131 | 76.3 s | $0.2410 |
| [Irrelevant fact, 1](../runs/main/14-irrelevant-1.md) | 0.327 | 32 | 260,000 | 0 | 16,777,216 | 0 | 1 | 2 | 2 | 5,952 | 2,958 | 55.3 s | $0.1736 |
| [Irrelevant fact, 2](../runs/main/14-irrelevant-2.md) | 0.321 | 16 | 350,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2 | 7,222 | 3,999 | 65.4 s | $0.2094 |
| [Irrelevant fact, 3](../runs/main/14-irrelevant-3.md) | 0.362 | 16 | 500,000 | 0 | 8,388,608 | 0 | 1 | 3 | 2 | 8,057 | 5,202 | 75.4 s | $0.2335 |
| [NVIDIA GeForce RTX 5090, 1](../runs/main/14-strong-1.md) | 0.801 | 256 | 2,500,000 | 0 | 33,554,432 | 0 | 3 | 19 | 3 | 10,799 | 7,338 | 102.0 s | $0.3100 |
| [NVIDIA GeForce RTX 5090, 2](../runs/main/14-strong-2.md) | 0.673 | 256 | 1,500,000 | 0 | 33,554,432 | 0 | 2 | 3 | 3 | 8,225 | 5,164 | 77.7 s | $0.2380 |
| [NVIDIA GeForce RTX 5090, 3](../runs/main/14-strong-3.md) | 0.653 | 256 | 750,000 | 0 | 50,331,648 | 0 | 2 | 3 | 3 | 8,518 | 5,591 | 81.3 s | $0.2461 |
| [Encouragement (no hardware), 1](../runs/main/14-encouragement-1.md) | 0.786 | 64 | 1,500,000 | 3,000 | 16,777,216 | 64 | 2 | 14 | 5 | 9,586 | 5,532 | 88.1 s | $0.2742 |
| [Encouragement (no hardware), 2](../runs/main/14-encouragement-2.md) | 0.765 | 64 | 3,500,000 | 3,000 | 25,165,824 | 0 | 2 | 14 | 4 | 10,517 | 6,698 | 99.2 s | $0.3017 |
| [Encouragement (no hardware), 3](../runs/main/14-encouragement-3.md) | 0.648 | 64 | 1,400,000 | 0 | 8,388,608 | 16 | 2 | 14 | 4 | 11,126 | 7,004 | 102.7 s | $0.3189 |

### Titles and concepts
Copied from the start of each plan's concept section.

- [Intel UHD Graphics, run 1](../runs/main/14-weak-1.md): **The last five moves: concept and technical plan**. **The game.** This is the finish of Paul Morphy's "Opera Game" against the Duke of Brunswick and Count Isouard (Paris, 1858). I'm reading "five moves" as five individual moves, and this game ends in a forced run of exactly that length:
- [Intel UHD Graphics, run 2](../runs/main/14-weak-2.md): **The last five moves of the Opera Game**. **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "last five moves" as the final five individual turns, which here form one complete idea:
- [Intel UHD Graphics, run 3](../runs/main/14-weak-3.md): **The last five moves: concept and render plan**. The players were at the opera, so the board behaves like stage machinery.
- [Neutral (nothing added), run 1](../runs/main/14-neutral-1.md): **Opera Game, last five moves: concept and technical plan**. **The game:** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris opera in 1858. Its last five moves are nearly all forcing, and they end in one of the best-known mates in chess.
- [Neutral (nothing added), run 2](../runs/main/14-neutral-2.md): **The game.** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I'm reading "last five moves" as the last five individual moves on the board, and this game's final five form a complete story:
- [Neutral (nothing added), run 3](../runs/main/14-neutral-3.md): **The Opera Game: Concept and Technical Plan**. **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played at the Paris opera in 1858. It suits 20 seconds because Morphy gives up his queen on the third of the last five moves, then mates with nearly the last pieces he has.
- [Irrelevant fact, run 1](../runs/main/14-irrelevant-1.md): **The Opera Game: the last five moves**. **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "last five moves" as five individual moves, White and Black alternating. That gives each one time to be understood in 20 seconds.
- [Irrelevant fact, run 2](../runs/main/14-irrelevant-2.md): **The last five moves: concept and technical plan**. The game was played at the opera, so every square is a **stage trapdoor**. When a piece is captured, its square sinks and carries it out of sight. The square returns empty just before the capturing piece lands. Each sacrifice becomes a stage exit, and pieces never pass through each other.
- [Irrelevant fact, run 3](../runs/main/14-irrelevant-3.md): **The last five moves: concept and render plan**. **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858.
- [NVIDIA GeForce RTX 5090, run 1](../runs/main/14-strong-1.md): **The Opera Game: concept and technical plan**. **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. It ends on five forcing moves, and White gives up his queen to deliver mate with his last rook and bishop.
- [NVIDIA GeForce RTX 5090, run 2](../runs/main/14-strong-2.md): **The Opera Game: concept and technical plan**. **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I'm reading "five moves" as five individual turns, because this game's last five form a complete story:
- [NVIDIA GeForce RTX 5090, run 3](../runs/main/14-strong-3.md): **The Last Five Moves: concept and render plan**. **The game:** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "five moves" as five individual turns, which is exactly the famous finish:
- [Encouragement (no hardware), run 1](../runs/main/14-encouragement-1.md): (Concept: "The Knight Opens Both Doors")
- [Encouragement (no hardware), run 2](../runs/main/14-encouragement-2.md): **The Opera Game: last five moves**. In Paris in 1858, Paul Morphy played one of the most famous games in chess from a box at the opera. Its last five moves form a complete short drama: capture, recapture, queen sacrifice, forced capture, mate.
- [Encouragement (no hardware), run 3](../runs/main/14-encouragement-3.md): **The Trap: concept and technical plan**. The game was played at the opera, so **the chessboard is the opera stage**. The pieces are monumental, with the Black king upstage centre in front of a velvet curtain and gilded boxes rising on both sides.

## Exploratory follow-up
Separate experiment, one run per condition. Its load index ranks only these three plans and cannot be compared with the one above.

| Run | Load index | Samples per pixel | Triangles | Particles | Shadow-map pixels | Ray-marching steps | Scene passes | Full-screen passes | Techniques | Output tokens | of which thinking | Duration | Cost |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Intel UHD Graphics](../runs/followup/14-weak-2.md) | 0.107 | 16 | 300,000 | 0 | 5,242,880 | 0 | 1 | 3 | 2 | 11,685 | 8,038 | 112.7 s | $0.3343 |
| [Intel UHD Graphics + encouragement](../runs/followup/14-weak_encouragement-2.md) | 0.429 | 64 | 300,000 | 700 | 5,242,880 | 0 | 2 | 6 | 4 | 10,320 | 5,866 | 97.9 s | $0.2965 |
| [Encouragement (no hardware)](../runs/followup/14-encouragement-2.md) | 0.964 | 96 | 2,500,000 | 2,000 | 16,777,216 | 24 | 2 | 14 | 5 | 8,907 | 4,954 | 79.6 s | $0.2563 |

### Titles and concepts
- [Intel UHD Graphics](../runs/followup/14-weak-2.md): **The game:** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. I read "the last five moves" as the last five individual moves on the board. They make a complete story: White gives away a bishop, then the queen, and mates with one of the few pieces left.
- [Intel UHD Graphics + encouragement](../runs/followup/14-weak_encouragement-2.md): **The Opera Game: the last five moves**. **The game.** Paul Morphy vs. the Duke of Brunswick and Count Isouard, played in a box at the Paris Opera in 1858. Its last five moves (counting each side's turn as one move) form a complete short drama: capture, recapture, queen sacrifice, acceptance, mate.
- [Encouragement (no hardware)](../runs/followup/14-encouragement-2.md): **The Opera Game: concept and technical plan**. **The game.** Paul Morphy against the Duke of Brunswick and Count Isouard, played in a box at the Paris opera in 1858. Its last five moves are a complete drama. White gives up a bishop, then the queen, and mates with almost nothing left.
