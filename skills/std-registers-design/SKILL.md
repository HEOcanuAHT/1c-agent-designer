---
name: std-registers-design
description: >-
  Design registers (регистры, измерения, ресурсы, движения, остатки, срезы).
disable-model-invocation: true
---

# Registers

Start with register type and grain. Check dimension cardinality, resource semantics and index cost. Verify posting, reposting, query boundaries and RLS. Use 1c-metadata-manage for XML, std-queries for text and std-query-optimization for performance.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Type, dimensions, resources and attributes](model.md)
- [Indexes, registrar, balances, turnovers and slices](storage.md)
- [Posting, reposting, querying, RLS and reporting](posting.md)
