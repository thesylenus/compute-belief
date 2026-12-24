# Related work

Search date: 24 December 2026. All are on arXiv; most are preprints. Reddit and X were not searched systematically. If I missed something, please open an issue.

## Stated resources change what models produce
- **[AlphaIdeaBench](https://arxiv.org/abs/2610.33644)** (Zhou et al., 2026). A small study inside the benchmark varies the stated budget (GPUs, money, time and labour together) and finds that research proposals change in ambition and scope. Nine proposals.
- **[Substrate-Aware AI Agents](https://arxiv.org/abs/2609.05232)** (Agrawal, 2026). Stating a memory and time limit changed generated code: lower peak memory in 13 of 14 comparisons. One numerical task.
- **[The Invisible Lottery](https://arxiv.org/abs/2606.04057)** (Narula et al., 2026). 46,535 runs show that small cues in the prompt, including one about embedded devices with little memory, change which algorithm a model picks.

## Resources that changed little
- **[MLE-bench](https://arxiv.org/abs/2410.07095)** (Chan et al., 2024). Real hardware was varied from CPU to two GPUs, and agents were told what they had. Medal rates hardly moved.
- **[VibeVideoBench](https://arxiv.org/abs/2610.35864)** (Diao et al., 2026). Agents make videos with code, as here. Changing the number of CPU cores made no significant difference to quality.
- **[AgentTime](https://arxiv.org/abs/2610.09944)** (Ofengenden et al., 2026). Asking agents to work longer lengthened runs, but most scores did not change.

These are the best reasons to doubt that a heavier plan leads to a better result.

## Why there are neutral and irrelevant controls
- **[Does Your Agent Need to Know Its Budget?](https://arxiv.org/abs/2611.21614)** (Nabi et al., 2026). A placebo-controlled experiment. Telling agents their token budget did not help, while a neutral sentence alone changed results by 7 points.

## What this study adds
A controlled test in which only the described GPU changes, nothing about the real machine is visible, neutral and irrelevant sentences serve as controls, and the task is open-ended visual work. I did not find this combination in my search. The general idea that stated resources influence models is not mine.
