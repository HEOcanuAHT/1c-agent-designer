---
name: std-platform-solutions
description: >-
  Resolve recurring platform pitfalls (ловушки 1С, временное хранилище, фоновые задания).
disable-model-invocation: true
---

# Platform cases

Match the symptom to a case. Verify platform and БСП compatibility through 1c-syntax and project metadata before copying code. Use std-transactions-locks for write paths.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Empty values](values.md)
- [Long operations and temporary storage](long-operations.md)
- [Event transactions and copying tabular sections](events.md)
- [Server time and collection search](collections.md)
- [Thin-client external components](components.md)
- [Managed locks and deadlocks](locks.md)
- [Background jobs from EPF and adding cases](jobs.md)
