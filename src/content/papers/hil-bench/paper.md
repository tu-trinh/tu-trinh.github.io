---
title: "HiL-Bench: Do Agents Know When to Ask for Help?"
authors: Tu Trinh*, Mohamed Elfeki*, Guangze Luo, Kelvin Luu, Nathan Hunt, Ernesto Hernández, Nandan Marwaha, Yannis Yiming He, Charles Wang, Fernando Carabedo, Alessa Castillo, Bing Liu
marks: "* Equal contribution"
venue: ICLR 2027
year: 2027
released: 2026-04-10
image: ./figure.png
imageAlt: "Bar chart: models pass 75 to 89% of tasks with full information, but only 4 to 24% when they must ask for it"
paper: https://arxiv.org/abs/2604.09408
dataset: https://huggingface.co/datasets/ScaleAI/hil-bench
code: https://github.com/hilbenchauthors/hil-bench
---
We release a benchmark to test if agents know when to ask for help in SWE and SQL tasks. Every task has a set of blockers that prevents correct completion unless the agent asks a human the right questions. Our Ask-F1 metric considers both over- and under-asking.
