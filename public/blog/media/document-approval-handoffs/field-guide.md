# Safer Handoffs in Document Approval Workflows

Lab Notes · DocNexa

## Workflow

1. Submit revision
2. Check state
3. Record decision
4. Commit audit

## Exercise

Run the transition matrix against a prototype or test service. Verify the stored revision, returned status, audit count, and repeat request behavior.

```text
Reviewer A views r7 → uploader submits r8
A approves with expected revision r7 → stale revision response
Reviewer B reviews r8 → one committed decision for r8
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Django · Database transactions](https://docs.djangoproject.com/en/stable/topics/db/transactions/) — Covers atomic writes and callbacks that run after successful commit.
- [Django · select_for_update](https://docs.djangoproject.com/en/stable/ref/models/querysets/#select-for-update) — Documents row locking and database-specific behavior.

- [Stripe Engineering · Designing robust and predictable APIs with idempotency](https://stripe.com/blog/idempotency) — Shows how idempotency keys make retries predictable. In the DocNexa exercise, reuse the key for an identical approval request and verify that the original decision and single audit entry survive the retry.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
