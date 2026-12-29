---
name: std-logging
description: >-
  Design requested 1C event logging (журнал регистрации, ЖР, ошибки интеграции).
disable-model-invocation: true
---

# Event log

Add logging only when explicitly requested. Do not swallow exceptions. Redact secrets and personal data even in detailed messages. Record identifiers, counts and metadata instead of raw payloads, attachments or whole tables. Check project data classification.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [When to log, severity and category names](events.md)
- [Structured payloads and exception handling](payload.md)
- [Prohibited data, rotation, retention and review](privacy.md)
