---
name: std-access-rights
description: >-
  Check 1C permissions, marker roles and RLS (права, роли, ПравоДоступа).
disable-model-invocation: true
---

# Access rights

Follow #std737. Check metadata permissions with `ПравоДоступа`. Reserve `РольДоступна` or БСП `Пользователи.РолиДоступны` for marker roles. Avoid fake RLS `ГДЕ ЛОЖЬ` for privileged reads. Prefer actual rights over per-role visibility flags for UI, commands and home pages. Different RLS filters on one permission can introduce OR. See std-query-optimization #std658 §7.

For exceptions, examples or detailed review see:

- [ИТС sources, UI cases, role exceptions and review checklist](permissions.md)
