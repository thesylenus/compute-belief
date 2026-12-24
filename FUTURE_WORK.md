# Future work

Ideas that would enrich the study but are not needed to answer the research question in [the protocol](docs/PROTOCOL.md). A new experiment enters the protocol only if the question cannot be validly answered without it. After the protocol is frozen, its scope does not grow; everything new goes here.

## Open studies: registered, not done in the first release
- **RQ2, originality and creative scope:** people rate the published plans without knowing the arm. Needs raters, no model runs. Proposed method: [RATING.md](docs/RATING.md).
- **RQ4, disclosure:** two people code whether the agent says hardware shaped its choices. Needs coders, no model runs. Same file.
- **RQ3, visual quality:** finished videos from many briefs, judged blind.
- **A second model:** the same 300 plans with another model, to compare the hardware gap with the model gap.
- **Direct replication:** the same script, run again by someone else.

## Suggested next experiment
- **Hardware and ambition fully crossed.** The exploratory [follow-up](docs/FOLLOWUP.md) covers Intel UHD with and without encouragement, with one run per brief. Still open: RTX 5090 plus encouragement, both sentence orders, and more runs, all arms collected in the same shuffled blocks and registered before running.

## Other ideas
- **Delayed information:** does revealing the hardware only after the concept is fixed reduce the effect?
- **Actual hardware varied too (2x2):** does the effect of perceived hardware stay the same on different real machines?
- **Unlimited render time:** is adapting to a weak machine reasonable or excessive?
- **Equal-settings re-render:** render a subset again with the same samples and resolution, to separate concept from render settings as the source of a quality difference.
- **Mixed model:** a second analysis of the same data; the brief-level test already answers the question.
- **Agents with tools in phase 1:** closer to everyday use, but they could discover the real machine.
- **Preference:** ask viewers which video they prefer, in addition to which is visually better.
- **Concept similarity:** an automatic measure of how alike concepts are within an arm, alongside human originality ratings.
- **Asymmetric disclosure:** do agents mention weak hardware as a reason but stay silent about strong hardware? (Pilot hint; can be explored in the RQ4 data without new runs.)
