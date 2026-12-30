# How to Evaluate a Face Verification Prototype

Lab Notes · FaceAuth

## Workflow

1. Set test scope
2. Label pairs
3. Select threshold
4. Report errors

## Exercise

Check both denominators and record acquisition failures separately. Use synthetic pairs for the exercise. Publication figures should disclose uncertainty and the evaluation split.

```text
Illustrative held-out counts at one threshold
Impostor comparisons:   2 matches / 500 pairs = 0.4%
Genuine comparisons:  12 misses  / 200 pairs = 6.0%
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [NIST · FRVT Part 3: Demographic Effects](https://doi.org/10.6028/NIST.IR.8280) — Reports that error rates vary across algorithms and demographic groups under the tested conditions.
- [NIST · Face Recognition Technology Evaluation, 1:1 verification](https://pages.nist.gov/frvt/html/frvt11.html) — Describes one-to-one evaluation and threshold-dependent reporting.
- [OpenCV · Face detection and recognition](https://docs.opencv.org/4.x/d0/dd4/tutorial_dnn_face.html) — Describes the detector and recognizer APIs used in the prototype.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
