---
name: std-data-exchange
description: >-
  Review exchange handlers and subscriptions (ОбменДанными.Загрузка, планы обмена, EnterpriseData).
disable-model-invocation: true
---

# Exchange writes

In ПередЗаписью, ПриЗаписи, ПередУдалением and subscriptions, return before business logic when ОбменДанными.Загрузка is true (#std773). The caller owns integrity. Complete EnterpriseData conversions before writing. Preserve intentional forwarding to other nodes. Document any other exception in code.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Guard examples and exact handling of unmodified loads](exchange.md)
- [Exceptions, БСП registration switch and checklist](registration.md)
