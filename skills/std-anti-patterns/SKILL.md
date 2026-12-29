---
name: std-anti-patterns
description: >-
  Review BSL performance and design defects (антипаттерны, запросы в цикле, ревью).
disable-model-invocation: true
---

# Performance review

Start with the review checklist and confidence criteria. Report concrete locations, impact and evidence. Use the relevant examples to confirm a finding and preserve behavior when suggesting fixes.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Critical — loop queries, dot access and correlated subqueries](critical.md)
- [High — virtual table filters, limits, joins, server calls, form context and notifications](high.md)
- [Medium — DISTINCT, caching, quadratic loops and nesting](medium.md)
- [Coupling, duplication and premature optimization](architecture.md)
- [Temporary tables and bulk БСП access](solutions.md)
- [Confidence and quick checklist](review.md)
