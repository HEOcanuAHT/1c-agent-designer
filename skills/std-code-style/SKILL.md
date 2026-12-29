---
name: std-code-style
description: >-
  Review BSL style, module flags and names (общие модули, Вызов сервера, области).
disable-model-invocation: true
---

# Common modules

Keep client and server implementations in their own modules. Never branch on #Если Сервер or #Если Клиент inside …КлиентСервер. Expose only necessary, authorized operations via Вызов сервера. Keep object instances server-side and protect privileged code. For regions use std-module-structure.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [ИТС #std469 module names, flags and shared code](modules.md)
- [Server API #std679, structure #std455 and checklist](api.md)
