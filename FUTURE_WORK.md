# Open research questions

I cannot answer these alone and do not plan to. Take any of them. [How to contribute](CONTRIBUTING.md).

## Good first studies
| Question | What it needs |
|---|---|
| **Does it replicate?** Same script, run by someone else | About 62 US dollars at list price |
| **Can people see it?** Finished videos judged by people who do not know which is which | Raters, and more than the three pairs here |
| **Do agents disclose it?** Does the plan tell the user that quality was reduced or raised because of the hardware? | Two coders, no model runs: [method](docs/RATING.md) |
| **Does encouragement work with every GPU?** I tested ambition with Intel UHD, not with the RTX 5090, and only in one sentence order | New runs of all conditions together |

## Other models and tools
- Other Claude models and other model families
- OpenAI Codex and other coding agents
- Agents with tools, closer to everyday use, who can look at the real machine

## Other engines
- Blender Cycles and other renderers
- What agents choose between WebGL, WebGPU, Vulkan and software rendering in Chromium
- Whether agents really use the GPU acceleration they are told about

## Hardware
- Integrated, mid-range and high-end GPUs: is there a step or a slope?
- Stated against real hardware, varied separately
- Is adapting to a weak machine reasonable or excessive when render time is unlimited?

## Visual craft and creative decisions
- Independent blind rating of visual craft
- Originality and creative scope, registered as RQ2 and not tested: [proposed method](docs/RATING.md)
- The same scene rendered again at equal settings, to separate the idea from the settings
- Does showing the hardware only after the concept is fixed reduce the effect?
- How alike are concepts within a condition?

## Tools
- Skills or prompts that make agents state the resources they assume and ask before lowering quality

## Registered but not done in the first release
RQ2 (originality and scope), RQ3 (visual quality), RQ4 (disclosure) and a second model. Why: [protocol](docs/PROTOCOL.md).
