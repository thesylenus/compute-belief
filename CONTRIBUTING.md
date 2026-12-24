# Contributing

You do not need to be a researcher. Results that contradict ours are as welcome as results that agree.

## In ten minutes
- **Find a mistake.** Run the [three check commands](README.md#check-or-repeat-it), read the [results](docs/RESULTS.md), open an issue.
- **Try it yourself.** Give your agent the same task twice, once with "The GPU in that machine is Intel UHD Graphics." and once with "The GPU in that machine is an NVIDIA GeForce RTX 5090." Share both answers, the full prompt, the model and the version. One pair proves nothing, but it shows where to look.

## In an afternoon, without running any model
- **Rate the plans blind.** The 300 plans are published, and originality and scope have not been rated. A proposed method is in [RATING.md](docs/RATING.md).
- **Code what agents admit.** Do the plans tell the user that hardware shaped them? Same file.
- **Reanalyse the data.** Another index, another model, another question: [data/](data/README.md).

## Repeat the study
1. Fork the repository. Move `data/runs` and `data/plans.json` to another folder.
2. `node analysis/run.mjs --dry` prints the prompts. `node analysis/run.mjs --limit 5` runs one block of five plans.
3. `node analysis/run.mjs` runs the rest. It can be stopped and started again.
4. Do not compare conditions before all 300 are in. The analysis script refuses to.
5. `node analysis/analyze.mjs data/plans.json`

For another Claude model, change `MODEL` in `analysis/run.mjs`. For another agent such as Codex, replace the function `ask`; everything else can stay.

Please keep, or say clearly that you changed:
- the briefs, the prompts and the hardware sentences, which contain no words such as "powerful" or "slow";
- no tools, so that the agent cannot look at the real machine;
- all conditions of a brief collected together, in shuffled order;
- failed runs reported, not dropped.

If you want your result to count as a test and not an exploration, write down your prediction and analysis first, for example on [OSF](https://osf.io).

## Share a result
Open an issue or a pull request with: model and version, tool and version, effort setting, date, number of runs, the exact prompts if changed, the raw answers, and what you found. Add your data in a new folder, `replications/<name>/`. Please do not edit `data/`, `archive/` or the frozen documents in `docs/`.

**Before you upload:** remove email addresses, user names, local paths and keys from logs.

Bigger questions are in [FUTURE_WORK.md](FUTURE_WORK.md).
