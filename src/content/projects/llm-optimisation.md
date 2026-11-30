---
title: "LLM-Assisted Mathematical Optimisation"
short: "LLMs and optimisation"
kind: academic
status: in-progress
date: 2026-11-01
authors: ["Priyanshi"]
tldr: "Replicating and benchmarking LLM-assisted interpretation of linear and mixed-integer optimisation models using Pyomo and open-weight models."
why: "Language interfaces could help decision-makers query optimisation models, but incorrect feasibility or sensitivity claims create new risks."
methods: ["Pyomo", "HiGHS", "LP/MILP", "LLM evaluation"]
featured: true
---

## Research direction

I am studying whether language models can correctly interpret constraints, feasibility, sensitivity, and counterfactual changes in mathematical optimisation problems.

## Approach

I recreate LP/MILP examples in Pyomo and HiGHS and compare model responses against computational checks. This work is exploratory and does not yet establish a general-purpose optimisation assistant.
