# A Small RAG Evaluation You Can Reproduce

Lab Notes · DocNexa

## Workflow

1. Freeze corpus
2. Normalize and rank
3. Check evidence
4. Cite or abstain

## Exercise

Run the companion with Python 3. Add new supported and unsupported policy questions, then test whether the frozen vocabulary and evidence annotations still work.

```text
Same four synthetic questions
Hit@1:                 2/3 (66.7%) → 3/3 (100.0%)
Correct evidence:       2/3         → 3/3
Correct abstentions:    0/1         → 1/1

Travel approval paraphrase: p2 (invoice retention) → p1 (travel approval)
Meal allowance: p1 (no allowance stated) → abstain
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
