---
title: A StrongREJECT for Empty Jailbreaks
authors: Alexandra Souly*, Qingyuan Lu*, Dillon Bowen*, Tu Trinh†, Elvis Hsieh†, Sana Pandey, Pieter Abbeel, Justin Svegliato, Scott Emmons‡, Olivia Watkins‡, Sam Toyer‡
marks: "* Primary contributor. † Equal contribution. ‡ Equal advising"
venue: NeurIPS 2024
year: 2024
released: 2024-02-15
image: ./figure.png
imageAlt: "Overview of StrongREJECT: its prompts are higher quality than those in other benchmarks, and its grader is more accurate"
paper: https://arxiv.org/abs/2402.10260
dataset: https://github.com/alexandrasouly/strongreject/tree/main/strongreject_dataset
code: https://github.com/dsbowen/strong_reject
---
A benchmark that scores jailbreaks by how useful the response is to an attacker, not just whether the model refused. Its forbidden prompts call for specific, harmful information, so vague or nonsensical answers don't count as successes.
