---
name: std-query-optimization
description: >-
  Optimize 1C queries (индексы, отборы, ВТ, RLS, медленный запрос).
disable-model-invocation: true
---

# Query performance

Apply #std658. Start with a selective index-compatible predicate. Combine extra filters via И. Prefer existing platform indexes. Check leading columns and RLS before proposing indexes. Keep arithmetic and ВЫБОР out of the primary predicate. Check result equivalence before replacing ИЛИ with ОБЪЕДИНИТЬ ВСЕ. Runtime validation remains opt-in.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Index rules, ИЛИ, ПОДОБНО, МЕЖДУ and RLS](predicates.md)
- [Related topics, practices and checklist](review.md)
