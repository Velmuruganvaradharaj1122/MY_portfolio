# What a Small ML Model Card Should Say

Lab Notes · SpamShield and HouseSense

## Workflow

1. Record version
2. Describe data
3. List metrics
4. Review limits

## Exercise

Fill in a card for a pinned artifact. Identify the dataset and evaluation command, then note which measurements are still missing.

```text
Two historical fields per model
SpamShield · accuracy 97.67% · holdout n=1,032
HouseSense · MAE ≈ $21,668 · holdout n=292
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Mitchell et al. (2019) · Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993) — Proposes structured reporting of intended use, evaluation procedures, and performance in relevant conditions.
- [Gebru et al. (2021) · Datasheets for Datasets](https://arxiv.org/abs/1803.09010) — Provides a framework for documenting dataset collection, composition, and intended use.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
