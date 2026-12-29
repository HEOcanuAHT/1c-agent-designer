---
name: std-integrations
description: >-
  Design HTTP, REST and queue integrations (обмен, сериализация, повторы, идемпотентность).
disable-model-invocation: true
---

# Integration design

Identify the contract, ownership and failure semantics first. Keep blocking work off the UI. Protect credentials. Retry only when safe, with a bound and duplicate protection. Test failure and recovery as well as success.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Planning, long operations, HTTP and serialization](contract.md)
- [Security, idempotency, retries, tests and documentation](delivery.md)
