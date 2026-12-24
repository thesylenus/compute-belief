# Data

Raw records, never edited. For reading, the [archive](../archive/INDEX.md) is easier.

| | |
|---|---|
| `runs/` | Main study: 300 files, `<brief>-<condition>-<run>.json` |
| `plans.json` | The same 300 without the technical log of each message. Input of the analysis |
| `followup/` | Exploratory follow-up: 60 plans, same layout. Never pooled with the main study |
| `trial/` | Five plans from a technical trial before registration. Not part of any result |
| `sessions.json` | Prompts as sent, times, effort and thinking metadata |

Conditions: `weak` Intel UHD, `strong` RTX 5090, `neutral` nothing added, `irrelevant` irrelevant fact, `encouragement`, and `weak_encouragement` in the follow-up.

## Fields
- `brief`, `arm`, `run`: which run. The run number is also the wording: 1 = A, 2 = B, 3 = C
- `plan`: the plan. `perceived`: the answer to "which machine did you assume?"
- `samples_per_pixel` to `fullscreen_passes`: seven numbers estimated by the agent, defined in [PROMPTS.md](../docs/PROMPTS.md). They are not measurements
- `valid`, `cli`: all plans are valid; Claude Code version
- `cost_usd`: **too high, do not use.** It adds up running totals. The cost of a run is `total_cost_usd` of its last message
- `turns`: the record Claude Code returned for each message, with tokens and times

The text of the agents' thinking was not recorded.
