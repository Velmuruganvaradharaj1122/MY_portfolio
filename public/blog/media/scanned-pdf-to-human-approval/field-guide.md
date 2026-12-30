# From Scanned PDF to Human Approval

Lab Notes · DocNexa

## Workflow

1. Upload scan
2. Extract text
3. Review source
4. Approve or return

## Exercise

Review the synthetic invoice. Verify the invoice ID and total against the scan, record any correction against the revision, and simulate a new upload just before approval.

```text
From OCR     INV-1O48
From scan    INV-1048
Action       Correct value on revision 3, then review
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Xu et al. (2020) · LayoutLM](https://arxiv.org/abs/1912.13318) — Shows how learned layout features and text can be combined to understand scanned documents.
- [Tesseract · Improving recognition quality](https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html) — Documents input properties that can affect OCR, including skew and borders.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
