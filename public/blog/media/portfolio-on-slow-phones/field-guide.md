# Making a Portfolio Readable on Slow Phones

Lab Notes · Portfolio

## Workflow

1. Record baseline
2. Change one asset
3. Repeat conditions
4. Check access

## Exercise

Complete at least five matched runs, record the median and range, and check the same page using keyboard navigation and scripts disabled.

```text
Example comparison protocol
Route: same article, before/after banner change
Cold context, same viewport and throttle profile
Report LCP median, run range, transferred bytes, and keyboard outcome
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [web.dev · Web Vitals](https://web.dev/articles/vitals) — Defines LCP, INP, and CLS and explains the role of field measurements.
- [W3C · Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/) — Defines success criteria for keyboard access, reflow, and visible focus.
- [MDN · Responsive images](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images) — Describes image source selection and how to offer size-appropriate assets.

- [Cloudflare Engineering · Optimizing images on the web](https://blog.cloudflare.com/optimizing-images/) — Discusses image delivery trade-offs. Apply the idea by comparing banner variants using transferred bytes and repeated LCP measurements under the same viewport and connection settings.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
