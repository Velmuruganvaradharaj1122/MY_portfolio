# When Spam Accuracy Hides Costly Mistakes

Lab Notes · SpamShield

## Workflow

1. Group duplicates
2. Train the pipeline
3. Tune on validation
4. Test once

## Exercise

Use validation predictions with labels and compare thresholds using 5 × false positives + false negatives. Replace the example costs with values that reflect your product, then report test results separately.

```text
Threshold    False positives    False negatives    Cost
0.50         20                 10                 110
0.75          5                 25                  50
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Almeida & Hidalgo (2011) · UCI SMS Spam Collection](https://doi.org/10.24432/C5CC84) — Provides the historical labeled messages behind the project.
- [scikit-learn · Tuning the decision threshold](https://scikit-learn.org/stable/modules/classification_threshold.html) — Explains scoring and cross-validated selection of a decision threshold.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
