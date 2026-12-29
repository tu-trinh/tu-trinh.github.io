---
title: A StrongREJECT for Empty Jailbreaks
authors: Alexandra Souly*, Qingyuan Lu*, Dillon Bowen*, Tu Trinh†, Elvis Hsieh†, Sana Pandey, Pieter Abbeel, Justin Svegliato, Scott Emmons‡, Olivia Watkins‡, Sam Toyer‡
marks: "* Primary contributor. † Equal contribution. ‡ Equal advising"
venue: NeurIPS 2024
year: 2024
released: 2024-02-15
image: ./strongreject.png
imageAlt: "Overview of StrongREJECT: its prompts are higher quality than those in other benchmarks, and its grader is more accurate"
links:
  - label: Paper
    url: https://arxiv.org/abs/2402.10260
  - label: Code and data
    url: https://strong-reject.readthedocs.io/en/latest/
---
Many jailbreaks that claim near-perfect success don't get anything useful out of the model. StrongREJECT measures how much harmful help a response really gives, and it shows that breaking a model's safety training often makes the model less capable too.
