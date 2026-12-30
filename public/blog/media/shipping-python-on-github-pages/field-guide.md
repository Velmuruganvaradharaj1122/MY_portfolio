# Shipping Python on GitHub Pages

Lab Notes · CodeLens

## Workflow

1. Open demo
2. Start worker
3. Load runtime
4. Return analysis

## Exercise

Use a fixed code sample, record several runs per device and cache condition, and report the median and range. Example times are illustrative.

```text
Illustrative trace (milliseconds)
0 request 17 → 880 worker ready → 905 result 17
0 warm request start → 30 warm result (separate trace)
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Pyodide web worker guide](https://pyodide.org/en/stable/usage/webworker.html) — Explains module workers, asynchronous initialization, and message passing.
- [MDN · Performance API](https://developer.mozilla.org/en-US/docs/Web/API/Performance_API) — Describes high-resolution marks and measures for browser instrumentation.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
