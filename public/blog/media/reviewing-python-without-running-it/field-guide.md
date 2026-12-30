# Reviewing Python Without Running It

Lab Notes · CodeLens

## Workflow

1. Paste source
2. Parse Python
3. Walk the tree
4. Report review prompts

## Exercise

Test the same branch count with a guard clause and compare maximum depth. Then add a string containing 'if' and confirm it contributes no branch. Treat the score as a prompt for human review.

```text
def eligible(active, verified):
    if active:
        if verified:
            return True
    return False

# Two branches, maximum nested-if depth: 2
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Python documentation · ast](https://docs.python.org/3/library/ast.html) — Defines the node types and traversal functions used in a static scan.
- [Pyodide documentation · Web workers](https://pyodide.org/en/stable/usage/webworker.html) — Explains how to keep Python runtime work off the page’s main thread.
- [Buse & Weimer (2010) · Learning a Metric for Code Readability](https://doi.org/10.1109/TSE.2009.70) — Studies the relationship between code features and human readability judgments.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
