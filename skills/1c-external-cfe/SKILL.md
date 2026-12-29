---
name: 1c-external-cfe
description: >-
  Create, unpack or pack 1C extensions (расширение, CFE, проверь применимость).
---

# Configuration extensions

Read `1c-invariants`. The main agent runs scaffold, dump and pack on `.1c/ib-ext` only. Keep XML under `cfe/`. Never commit .cfe or artifacts. Only the user installs on the project ИБ.

For «проверь применимость» use `pack -Name <Name>` on the service copy. XML validation alone cannot confirm platform acceptance. Check the pack checklist, exit code, log and fresh `artifacts/cfe/<Name>.cfe`. Report runtime behavior separately.

Read service constraints before any operation. Never apply on the project ИБ. Only an explicit `-AllowServiceIbApplyOnCompatMismatch` permits a one-time apply on the service copy for the documented mismatch.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Setup, paths, service database and CompatibilityMode](service.md)
- [Naming, borrowing and XML tools](authoring.md)
- [Commands, adopted objects, pack checklist and mandatory rules](operations.md)
