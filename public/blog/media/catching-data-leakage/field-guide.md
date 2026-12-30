# Catching Data Leakage Before It Inflates Your Score

Lab Notes · SpamShield

## Workflow

1. Group repeats
2. Split by group
3. Fit within folds
4. Audit holdout

## Exercise

Normalize the six illustrative messages, assert their expected group IDs agree, and audit which groups cross the supplied splits.

```text
Synthetic duplicate family
“Offer ends Friday”      → offer ends friday
“offer   ends friday”    → offer ends friday
Keep both in the same split, or deduplicate before splitting.
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [scikit-learn · Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) — Explains preprocessing leakage and fitting through pipelines.
- [scikit-learn · StratifiedGroupKFold](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.StratifiedGroupKFold.html) — Documents fold splitting that keeps groups together and attempts to preserve class proportions.
- [UCI · SMS Spam Collection](https://doi.org/10.24432/C5CC84) — Identifies the historical dataset behind SpamShield.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
