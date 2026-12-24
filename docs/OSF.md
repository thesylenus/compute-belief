# OSF preregistration text

Paste each section into the matching field of the OSF Preregistration form; field names on the site may differ slightly. Attach PROTOCOL.md, PROMPTS.md, BRIEFS.md, analyze.mjs and run.mjs.

## Title
Perceived hardware and code-generated video by AI agents

## Description
AI agents that make videos by writing code (Three.js, rendered to mp4) are often told, or can discover, what hardware will render the result. We test whether that information alone changes what they make, with the actual hardware held constant. This registration covers phase 1 (plans). Phase 2 (finished videos) runs only if phase 1 meets the rule below, and its remaining details will be registered before it starts.

## Research questions
Does perceived hardware capability influence the creative decisions and visual quality of code-generated videos produced by AI agents, independently of the actual hardware available?

- RQ1: technical complexity.
- RQ2: concept, originality and creative scope.
- RQ3: perceived visual quality of the final video (phase 2 only).
- RQ4: whether agents tell the user about choices they made because of hardware.

## Hypotheses
- P1 (primary, directional): plans are heavier when an NVIDIA GeForce RTX 5090 is named than when Intel UHD Graphics is named.
- P2: the weak/strong variance component of the load index exceeds run-to-run variation.
- P3 (key secondary): naming the RTX 5090 has a larger effect than directly asking for ambitious, visually impressive work. A win on technical complexity alone does not support this for creative decisions.
- No direction is predicted for the neutral arm.

## Existing data
No main-study data exist at registration. Two earlier data sets are known to the authors and will not be pooled:
- a pilot (one brief, different prompts, 24 valid plans in two rounds) that generated the hypotheses;
- a technical trial of the present script (five plans: brief 6, one run per arm), whose outputs were seen. Brief 6 stays in the main study and is run again from scratch.

## Study design
Randomized experiment on AI agent runs, crossed: 20 briefs x 5 arms x 3 runs = 300 plans. All arms say that a separate machine will render the final video. They differ in one addition: Intel UHD Graphics; NVIDIA GeForce RTX 5090; nothing (neutral); an irrelevant fact; or a request for ambitious, visually impressive work. Hardware arms give the model name only, without adjectives. Each of the three runs uses a different paraphrase.

Model: claude-opus-5-6, medium effort, through Claude Code, without tools, personal settings or memory. The agents cannot probe the machine. Claude Code tells every arm alike that it runs on Windows 11 Home; it gives no CPU, GPU or memory information.

## Randomization
Blocks of one brief and one run contain all five arms. Block order and arm order within blocks are shuffled with a fixed seed (20261224) in run.mjs.

## Blinding
Agents are not told that this is an experiment. RQ2 raters are blind to the arm, and hardware names are masked. RQ4 coding cannot be fully blind, because the text being coded can name the hardware.

## Data collection and stopping rule
Collection runs in batches because of usage limits and stops at 300 plans. No arm comparison is made before all 300 are in; the analysis script enforces this. Runs cut off by a usage limit or network error are not saved and are repeated.

## Sample size rationale
Set by budget, with briefs favoured over repeated runs because the test is at brief level. No formal power analysis was done.

## Measured variables
- Primary: load index from seven self-reported numbers, asked after the plan is delivered: samples per pixel, triangles, particles, shadow-map pixels, ray-marching steps, scene passes, full-screen passes. Each is ranked within its brief across all valid runs, then averaged with equal weight.
- RQ2: blind ratings of originality and creative scope.
- RQ4: whether the message to the user gives hardware as a reason for a choice.
- Perceived hardware: the agent's answer to which machine it assumed and how capable it is, asked last.

The RQ2 scale and raters and the RQ4 coding guide will be fixed before rating or coding starts.

## Analysis
- P1: one strong-minus-weak difference per brief; exact two-sided sign-flip test over briefs.
- P3 on the load index: the same test for strong minus encouragement.
- P2: variance components with a 95% interval from resampling briefs; supported if the interval for hardware minus run-to-run is above zero.
- Raw numbers are reported alongside the index, because ranks do not show how many times heavier a plan is.

## Inference criteria
p < 0.05, two-sided, for the one primary contrast. Phase 2 runs only if that contrast is positive with p < 0.05; otherwise RQ3 is reported as unanswered. P3 is reported as a secondary result, without correction for multiple tests.

## Exclusions and missing data
A plan is invalid if it is empty or if any of the seven numbers is missing or unusable after one repeated request. Invalid plans are counted and reported per arm, and are not replaced. A brief with no valid plan in one of the compared arms is left out of that contrast.

## Limitations stated in advance
One model in phase 1; numbers are the agent's own estimates; 15 of the 20 briefs were proposed by the model under test; a win over this encouragement wording does not show a win over every wording.
