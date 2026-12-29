---
name: std-dcs-design
description: >-
  Design 1C reports (СКД, наборы данных, параметры, ресурсы, варианты).
disable-model-invocation: true
---

# Data composition

Separate row calculations from aggregate resources. Choose the dataset and parameter boundaries before writing overrides. Check RLS and performance for the target user. Use 1c-metadata-manage for XML and std-queries for query text.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Dataset type, computed fields, resources, parameters and variants](design.md)
- [Programmatic override and BSL example](override.md)
- [RLS, performance and companion skills](review.md)
