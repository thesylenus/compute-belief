# Protocol, draft 1 (2026-12-24)

Not frozen. No data for this study has been collected. The pilot generated the hypotheses and will not be pooled.

## Questions
1. Does the *stated* GPU alone change creative planning?
2. Does information about a GPU that is not actually there change creative scope?
3. Does the effect carry through to the visual quality of the finished piece?
4. Does postponing hardware information until after creative planning reduce the effect?

## Predictions, written before data
- **P1.** Plans are heavier when a strong render machine is described than when a weak one is.
- **P2 (the strong claim).** Hardware knowledge is the *largest* identifiable source of difference between results from the same prompt. Test: its variance component exceeds run-to-run variation, and in phase 2 also exceeds the component for model. If it does not, we report it as a smaller contributor.
- **P3.** Showing the weak machine only after the concept is fixed moves plans toward the strong-machine arm.
- No direction is predicted for the neutral arm (does scarcity shrink, or abundance expand?).

## Phase 1: plans
- **Arms:** weak machine / strong machine / length-matched neutral sentence / weak machine revealed after the concept.
- The sentence describes the separate machine that will render the final. All agents work in the same GPU-less remote container; hardware probes are logged and runs stay in their assigned arm.
- Same viewer device, delivery format (pre-rendered mp4) and time wording in every arm.
- 20 briefs x 4 arms x 3 runs = 240 plans, one paraphrase per run, blocked random order.
- **Primary outcome:** one plan-load index, defined before data. **Primary contrast:** strong minus weak, brief-level sign-flip test, plus a mixed model.
- Scope is coded separately by someone blind to the arm. Failed and empty runs are reported as outcomes.

## Phase 2: finished work (only if phase 1 holds)
- Real scenes, all rendered on one machine at identical settings; measured GPU time, triangles, draw calls.
- Blind human forced choice between two pieces from the same brief. Load and preference are reported separately: heavier is not better by definition.
- At least two models crossed with weak/strong, so the hardware gap can be compared with the model gap.

## Open decisions
- Whether adaptation is reasonable or excessive: needs an arm with explicitly unlimited render time.
- Exact wording of machine descriptions and paraphrases; the 20 briefs; container image; second model.
- External timestamp for the frozen protocol.
