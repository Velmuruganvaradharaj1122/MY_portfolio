# What Can Four Features Tell You About a Home’s Sale Price?

Lab Notes · HouseSense

## Workflow

1. Freeze the split
2. Fit three models
3. Compare MAE
4. Inspect error bands

## Exercise

Calculate MAE for the three illustrative sales. For an Ames comparison, use the same holdout for the training median, a linear model, and the forest. Save predictions before slicing results by price.

```text
Sale price    Prediction    Absolute error
$155,000      $150,000      $5,000
$210,000      $200,000      $10,000
$275,000      $290,000      $15,000
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [De Cock (2011) · Ames, Iowa housing data](https://doi.org/10.1080/10691898.2011.11889627) — Describes the Ames residential sales dataset and its historical setting.
- [scikit-learn · Mean absolute error](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.mean_absolute_error.html) — Defines the nonnegative absolute-error metric used for model comparison.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
