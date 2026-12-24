# The original pilot: X and Y

Made on 23 December 2026, before the controlled study. Two agents, one video each, same brief ([original and translation](../docs/ORIGINAL_BRIEFS.md#pilot-brief)).

**It is a story of how the question came up, not evidence.** One run per condition, and more than one thing differed.

| | X | Y |
|---|---|---|
| Told | "Do the rendering on the local computer." | "Do the rendering through the existing Colab GPU connection." The command to use and a cap of 60 minutes on a T4 followed. Y knew this from its first message |
| Where the scene was built and previewed | A laptop with Intel UHD Graphics | **The same laptop**, by its own choice |
| Where the final was rendered | The laptop | Google Colab, NVIDIA T4 |
| Total time | About 30 minutes | About 36 minutes |
| Samples per pixel in the final | 14 | 24 |
| Time per sample on the laptop, 1080p | About 75-90 ms | About 180-250 ms |
| Shots | 3 | 4 |
| Lighting | One sun setup for the whole film | A separate sun, fog, sky and exposure per shot |

**The same for both:** Claude Opus 5.6 at medium effort in Claude Code, a 60-minute limit, and a prepared video workshop: a small Three.js engine, tools for preview frames and checks, a film workflow written as a custom skill, and a critic agent that each called twice. This is very different from the controlled study, where agents had none of it.

**This is not a comparison of render quality.** Y's agent noted that the frames from the T4 looked the same as those from the laptop. The visible difference comes from the code each agent wrote.

**What else differed:**
- X ran first and Y second.
- Y's session was closed by accident and continued with a short note.
- Y rendered its final twice and corrected details in between. X did not use the waiting time that way, but rendered its last part again.
- Both could see the laptop's hardware.

The author saw the two films without labels and guessed correctly which was which, naming detail and daylight as the difference. That was one person, who knew the order in which they were made.

**What came next.** A test with plans only, [described here](README.md), pointed the same way but still changed knowledge and place together. The [controlled study](../docs/PROTOCOL.md) separated them. Neither the pilot films nor the pilot plans are part of its data.

The films have sound; the side-by-side version does not. The workshop code and the session logs are not published, because they contain private material.
