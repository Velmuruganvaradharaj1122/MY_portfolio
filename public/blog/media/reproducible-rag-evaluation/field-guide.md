# A Small RAG Evaluation You Can Reproduce

Lab Notes · DocNexa

## Workflow

1. Freeze corpus
2. Label evidence
3. Rank passages
4. Score or abstain

## Exercise

Run the companion with Python 3. Compare the lexical ranking to a proposed embedding ranker on the same passages and add finer-grained citation annotations before scoring generated answers.

```text
Synthetic lexical baseline · 2 of 3 answerable questions hit at rank 1
Unanswerable question: travel meal allowance
Top passage mentions travel approval, but provides no allowance.
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Lewis et al. (2020) · Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) — Introduces a research architecture that combines retrieval with generation.
- [Thakur et al. (2021) · BEIR](https://arxiv.org/abs/2104.08663) — Benchmarks retrieval across tasks and provides context for establishing lexical baselines.

- [GitHub Engineering · Improving GitHub code search](https://github.blog/engineering/improving-github-code-search/) — Offers a production example of a specialized search system. For this document experiment, use the public example to frame ranking as an engineering decision and evaluate the chosen ranker against your own labeled passages.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
