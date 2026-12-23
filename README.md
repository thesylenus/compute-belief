# compute-belief

Does what an AI agent *knows about its hardware* change what it creates?

Working draft, not published. Status: pilot done, main study not started.

- [Protocol](docs/PROTOCOL.md): four questions, predictions, design
- [Pilot](pilot/README.md): data and analysis

Prior work already shows that stated resources can change what a model plans or codes (for example [AlphaIdeaBench](https://arxiv.org/abs/2610.33644), [Agrawal 2026](https://arxiv.org/abs/2609.05232), [The Invisible Lottery](https://arxiv.org/abs/2606.04057)), while [MLE-bench](https://arxiv.org/abs/2410.07095) found no score change when the real hardware varied. In our search we did not find a controlled test that changes only the described machine, keeps the real one fixed, and measures open-ended visual work. Reddit and X have not been searched systematically yet.
