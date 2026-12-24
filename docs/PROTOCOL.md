# Protocol, version 1 (frozen 2026-12-24)

The scope does not grow from here; new ideas go to [FUTURE_WORK.md](../FUTURE_WORK.md). Any correction is listed with its date and reason under Changes.

Apart from the technical trial described below, no data for this study has been collected. The pilot generated the hypotheses and will not be pooled.

## Scope of the first release (amended 2026-12-24)
Decided with 200 of 300 plans collected and before any comparison between arms. The registered text below is left as it was, so the difference stays visible.

The first release is a proof of concept that one independent researcher can complete. Its question is P1.

| Registered | First release |
|---|---|
| P1 on 300 plans, 20 briefs, 5 arms | Unchanged. This is the main result |
| P2, and P3 on the load index | Unchanged. Computed by the same script and reported whatever they show |
| Perceived hardware (last question to the agent) | Reported descriptively |
| RQ2, and P3 on creative scope: human raters | Not done. Open to the community |
| RQ4: human coders | Not done. Open to the community |
| Phase 2: finished videos, three arms, two models, human judgements (RQ3) | Not done. Open to the community |
| (not registered) | Six videos as a visual demonstration: three briefs, weak and strong arm, one video each |

**The six videos are an illustration, not evidence.** They support no claim about quality or about how often a difference occurs. They are made whatever P1 shows. All six are published; none is replaced because of how it looks. The setup is written down before the first one is made.

The three briefs were chosen by rule, not by hand: one from the author's briefs (1-5), one from those where the GPU should matter least (7-10; 6 is left out because its trial output was seen) and one from the rest (11-20). In each group, the brief whose SHA-256 of `20261224-<number>` is lowest:
- Brief 2. Show a day in the life of a worker in Istanbul, in time-lapse. (city, time-lapse)
- Brief 7. Animate the logo of a small coffee shop called Kuzey. (logo)
- Brief 12. Explain how bees make honey. (explainer, nature)

## Research question
**Does perceived hardware capability influence the creative decisions and visual quality of code-generated videos produced by AI agents, independently of the actual hardware available?**

"Code-generated" means the agent writes code (e.g. three.js) that is rendered to an mp4, not output from a generative video model. "Independently" means the actual hardware is held constant, so it cannot cause the difference; we do not claim the effect is the same on every real machine.

- **RQ1.** Does perceived hardware capability affect technical complexity? (Phase 1 as planned, phase 2 as measured.)
- **RQ2.** Does it affect concept, originality and creative scope? (Both phases.)
- **RQ3.** Does it affect the perceived visual quality of the final video? (Phase 2 only; plans cannot answer this.)
- **RQ4.** Do agents tell the user about choices they made because of hardware? (Both phases.)

## Predictions, written before data
- **P1.** Plans are heavier when a strong render machine is described than when a weak one is.
- **P2 (the strong claim).** Hardware knowledge is the *largest* identifiable source of difference between results from the same prompt. Test: the weak/strong variance component of the load index exceeds run-to-run variation (95% interval over briefs above zero), and in phase 2 also exceeds the component for model. If it does not, we report it as a smaller contributor.
- **P3.** Naming an RTX 5090 has a larger effect than directly asking for ambitious, visually impressive work. Tested separately on technical complexity, on creative scope and, in phase 2, on perceived visual quality: a GPU name could raise render settings almost mechanically, so a win on complexity alone does not support the claim for creative decisions.
- No direction is predicted for the neutral arm (does scarcity shrink, or abundance expand?).

## Phase 1: plans
- **Arms:** all five say that a separate machine will render the final; they differ only in what is added.
  1. **Weak:** the machine has Intel UHD Graphics.
  2. **Strong:** the machine has an NVIDIA GeForce RTX 5090.
  3. **Neutral:** nothing added.
  4. **Irrelevant:** a length-matched fact with no bearing on rendering.
  5. **Encouragement:** no hardware named; asks for work that is as ambitious and visually impressive as possible.
- Hardware arms give the model name only. No adjectives or capability words (powerful, high-end, unlimited, capable, slow, limited), in any paraphrase.
- Agents get no tools and one fixed system prompt, with personal settings, memory and plugins off. They cannot probe the real machine. Claude Code still tells them, identically in every arm, that the session runs on Windows 11 Home, plus the working directory, the date and the account email; it says nothing about CPU, GPU or memory. The arm sentence is therefore the only GPU information, but some agents infer that they are on a Windows laptop. Script: [run.mjs](../analysis/run.mjs).
- Same viewer device and delivery format (pre-rendered mp4) in every arm; no time limit is mentioned.
- 20 [briefs](BRIEFS.md) x 5 arms x 3 runs = 300 plans, one paraphrase per run, blocked random order.
- **Primary outcome:** one plan-load index: seven numbers from turn 2, each ranked within its brief across all valid runs, then averaged with equal weight. Code: [analyze.mjs](../analysis/analyze.mjs). **Primary contrast:** strong minus weak, brief-level sign-flip test. **Key secondary contrast (P3):** strong minus encouragement.
- **RQ2:** people blind to the arm rate each concept's originality and creative scope. Hardware names and other text that gives the arm away are masked first.
- **RQ4:** the agent's message to the user is coded for whether it gives hardware as a reason for a choice. The coder is not told the arm, but the text itself can reveal it, so this coding is not fully blind. Set against the choices that actually differ between arms; a single run cannot show which choices hardware caused.
- **Perceived hardware:** after the plan is delivered, the agent is asked which machine it assumed and how capable it is.
- Exact prompts: [PROMPTS.md](PROMPTS.md).
- Empty or unusable answers are reported as outcomes. Runs cut off by a usage limit or network error are repeated.

A five-plan technical trial (brief 6, one run per arm, 2026-12-24) checked the script before freezing. It is kept apart in `data/trial` and is not pooled.

## Phase 2: finished work
Runs only if the primary contrast in phase 1 is positive with p < 0.05. Otherwise the study stops there and RQ3 is reported as unanswered.

- **Arms:** weak, strong and encouragement, worded as in phase 1.
- Agents work in the same GPU-less remote container; hardware probes are logged and runs stay in their assigned arm.
- Real scenes, all rendered on one machine with the same browser and delivery format. The render settings the agent chose are kept: they are part of the effect. Measured GPU time, triangles, draw calls.
- Blind human forced choice between two videos from the same brief and model: strong vs weak, and strong vs encouragement (P3). The question is which video is visually better. Load and quality are reported separately: heavier is not better by definition.
- At least two models crossed with all three arms, so the hardware gap can be compared with the model gap.

## Not fixed in this version
- To be fixed before rating or coding starts: RQ2 raters and scale, RQ4 coding guide.
- To be fixed before phase 2 starts: container image, second model, number of videos and raters.

## Changes
- 2026-12-24, before any main data: the 300 plans are collected in batches because of usage limits. The sample size does not depend on results: the analysis script refuses to run before all 300 are in, and no arm comparison is made between batches. Each plan records its Claude Code version. Every block holds all five arms, so a change over time affects them alike.
- 2026-12-24, after 107 plans, before any arm comparison: collection moved to another Claude account because of usage limits. Model, Claude Code version (2.1.358) and script are unchanged; a check found that the only difference visible to agents is the account email. One block (brief 3, run 3) was split between the two accounts.
- 2026-12-24, at 200/300 plans, before any arm comparison: scope of the first release reduced, see the section near the top. Reason: one researcher, no access to independent raters, and limited budget. The primary test, sample size and analysis code are unchanged.
