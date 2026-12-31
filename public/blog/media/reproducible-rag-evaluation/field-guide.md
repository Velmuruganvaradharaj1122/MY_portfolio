# A Small RAG Evaluation You Can Reproduce

Lab Notes · DocNexa

## Workflow

1. Freeze corpus
2. Normalize and rank
3. Check evidence
4. Cite or abstain

## Exercise

Run the Python companion to reproduce all sixteen sets. Compare the evidence decisions for usual-wait versus lead-time wording and worn versus slipping feed rollers.

```text
Same four synthetic questions
Hit@1:                 2/3 (66.7%) → 3/3 (100.0%)
Correct evidence:       2/3         → 3/3
Correct abstentions:    0/1         → 1/1

Travel approval paraphrase: p2 (invoice retention) → p1 (travel approval)
Meal allowance: p1 (no allowance stated) → abstain

Ten new questions · same corpus, frozen rules
                           Token overlap   Evidence gate
Hit@1                          4/5             5/5
Correct evidence               4/5             3/5
Correct abstentions            0/5             3/5

Evidence gate before → after revision
Set                     Hit@1       Correct evidence  Correct abstentions
Original fixture        3/3 → 3/3   3/3 → 3/3         1/1 → 1/1
Ten-question follow-up  5/5 → 5/5   3/5 → 5/5         3/5 → 5/5
Fresh eight questions   4/4 → 4/4   0/4 → 3/4         3/4 → 3/4

Sign-off and availability revision · before → after
Set                     Hit@1       Correct evidence  Correct abstentions
Original fixture        3/3 → 3/3   3/3 → 3/3         1/1 → 1/1
Ten-question follow-up  5/5 → 5/5   5/5 → 5/5         5/5 → 5/5
Prior eight questions   4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
New eight questions     4/4 → 4/4   1/4 → 2/4         3/4 → 3/4

Green-light, badge, and rejection revision · before → after
Set                     Hit@1       Correct evidence  Correct abstentions
Original fixture        3/3 → 3/3   3/3 → 3/3         1/1 → 1/1
Ten-question follow-up  5/5 → 5/5   5/5 → 5/5         5/5 → 5/5
First eight questions   4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Second eight questions  4/4 → 4/4   2/4 → 4/4         3/4 → 4/4
Fresh eight questions   4/4 → 4/4   1/4 → 3/4         3/4 → 3/4

Clearance and weekend revision · before → after
Set                     Hit@1       Correct evidence  Correct abstentions
Original fixture        3/3 → 3/3   3/3 → 3/3         1/1 → 1/1
Ten-question follow-up  5/5 → 5/5   5/5 → 5/5         5/5 → 5/5
First eight questions   4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Second eight questions  4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Third eight questions   4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions   4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Granted-clearance and public-holiday revision · before → after
Set                        Hit@1       Correct evidence  Correct abstentions
Original fixture           3/3 → 3/3   3/3 → 3/3         1/1 → 1/1
Ten-question follow-up     5/5 → 5/5   5/5 → 5/5         5/5 → 5/5
First eight questions      4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Second eight questions     4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Third eight questions      4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Clearance and weekend set  4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions      4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Authorization and office-shutdown revision · before → after
Set                        Hit@1       Correct evidence  Correct abstentions
Original fixture           3/3 → 3/3   3/3 → 3/3         1/1 → 1/1
Ten-question follow-up     5/5 → 5/5   5/5 → 5/5         5/5 → 5/5
First eight questions      4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Second eight questions     4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Third eight questions      4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Clearance and weekend set  4/4 → 4/4   4/4 → 4/4         4/4 → 4/4
Granted-clearance set      4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions      4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Permission and help-desk revision · before → after
Set                              Hit@1       Correct evidence  Correct abstentions
Seven earlier sets, combined    28/28→28/28 28/28 → 28/28     26/26 → 26/26
Authorization and shutdown       4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions            4/4 → 4/4   3/4 → 4/4         2/4 → 3/4

Ticketing portal revision · before → after
Set                         Hit@1       Correct evidence  Correct abstentions
Eight earlier sets combined 32/32→32/32 32/32 → 32/32     30/30 → 30/30
Permission and help desk     4/4 → 4/4   4/4 → 4/4         3/4 → 4/4
Fresh eight questions        4/4 → 4/4   3/4 → 3/4         2/4 → 3/4

Working-day and printer-jam revision · before → after
Set                         Hit@1       Correct evidence  Correct abstentions
Nine earlier sets combined  36/36→36/36 36/36 → 36/36     34/34 → 34/34
Ticketing portal set         4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions        4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Business-day and printer-ink revision · before → after
Set                          Hit@1       Correct evidence  Correct abstentions
Ten earlier sets combined    40/40→40/40 40/40 → 40/40     38/38 → 38/38
Working-day and printer set   4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions         4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Turnaround and disconnected-printer revision · before → after
Set                             Hit@1       Correct evidence  Correct abstentions
Eleven earlier sets combined    44/44→44/44 44/44 → 44/44     42/42 → 42/42
Business-day and ink set         4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions            4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Badge readiness and printer paper revision · before → after
Set                               Hit@1       Correct evidence  Correct abstentions
Twelve earlier sets combined      48/48→48/48 48/48 → 48/48     46/46 → 46/46
Turnaround and disconnected set    4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions              4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Expected receipt and broken-tray revision · before → after
Set                                Hit@1       Correct evidence  Correct abstentions
Thirteen earlier sets combined     52/52→52/52 52/52 → 52/52     50/50 → 50/50
Readiness and paper set             4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions               4/4 → 4/4   2/4 → 3/4         2/4 → 3/4

Usual wait and worn-feed-roller revision · before → after
Set                                Hit@1       Correct evidence  Correct abstentions
Fourteen earlier sets combined     56/56→56/56 56/56 → 56/56     54/54 → 54/54
Receipt and paper-tray set          4/4 → 4/4   3/4 → 4/4         3/4 → 4/4
Fresh eight questions               4/4 → 4/4   2/4 → 3/4         2/4 → 3/4
```

## Review checklist

- Record your input, environment, and what you expected to observe.
- Label illustrative, historical, and newly measured results separately.
- Save enough evidence for somebody else to repeat your result.

## References

- [Lewis et al. (2020) · Retrieval-Augmented Generation](https://arxiv.org/abs/2005.11401) — Introduces a research architecture that combines retrieval with generation.
- [Thakur et al. (2021) · BEIR](https://arxiv.org/abs/2104.08663) — Benchmarks retrieval across tasks and provides context for establishing lexical baselines.
- [GitHub Engineering · Improving GitHub code search](https://github.blog/engineering/improving-github-code-search/) — Offers a production example of a specialized search system. For this document experiment, use the public example to frame ranking as an engineering decision and evaluate the chosen ranker against your own labeled passages.

Original companion materials are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
