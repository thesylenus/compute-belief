# compute-belief

Does perceived hardware capability influence the creative decisions and visual quality of code-generated videos produced by AI agents, independently of the actual hardware available?

Working draft, not published. Status: protocol frozen and preregistered (osf.io/qnuw4, under embargo); 200 of 300 plans collected, no results yet.

The first release is a proof of concept by one independent researcher: a controlled test of whether agents plan heavier videos when told an RTX 5090, rather than Intel UHD Graphics, will render them. Six finished videos will illustrate it. Everything else is [open to others](FUTURE_WORK.md).

- [Protocol](docs/PROTOCOL.md): four questions, predictions, design
- [Pilot](pilot/README.md): data and analysis

Prior work already shows that stated resources can change what a model plans or codes (for example [AlphaIdeaBench](https://arxiv.org/abs/2610.33644), [Agrawal 2026](https://arxiv.org/abs/2609.05232), [The Invisible Lottery](https://arxiv.org/abs/2606.04057)), while [MLE-bench](https://arxiv.org/abs/2410.07095) found no score change when the real hardware varied. In our search we did not find a controlled test that changes only the described machine, keeps the real one fixed, and measures open-ended visual work. Reddit and X have not been searched systematically yet.
