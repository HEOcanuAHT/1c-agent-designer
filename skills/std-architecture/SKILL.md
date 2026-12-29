---
name: std-architecture
description: >-
  Choose where to place 1C logic and metadata (архитектура, подписки, расширения).
disable-model-invocation: true
---

# Placement

Use common modules for business logic. Prefer subscriptions, then extensions, then vendor edits. Follow project policy for new objects (often main_configuration). See [patterns](docs/patterns.md) for NEW_OBJECTS_IN, Result-Structure, Early Return and БСП attributes.

Avoid loop queries and reference traversal. Use std-queries or БСП `ЗначениеРеквизита*`. Consult only relevant skills: std-client-server, std-query-optimization, std-anti-patterns, std-platform-solutions, std-extension-patterns, 1c-forms (docs/async-methods.md), std-security, std-logging or std-transactions-locks.
