---
name: 1c-forms
description: >-
  Managed forms, handlers and performance (форма, Form.xml, оптимизация формы, Асинх, Ждать).
---

# Managed forms

Local guides adapted from [ai_rules_1c](https://github.com/comol/ai_rules_1c).
Edit Form.Module.bsl as BSL. For Form.xml use `1c-metadata-manage` (docs/form-manage.md, form-compile DSL), for sync `1c-dump`.

- [Layout](docs/form-patterns.md) and [creation and Form-Presentation Rules](docs/forms-add.md). For structural changes add std-metadata-xml.
- [Module logic, event binding and reserved names](docs/form-module.md), including ПараметрыВыбора. Regions: std-module-structure.
- [Async handlers](docs/async-methods.md). Adopted forms: std-extension-patterns.
- Slow forms: identify the slow action. Check calls, context transfers and loop queries via std-client-server and std-anti-patterns. Compare the same action before and after if runnable.
