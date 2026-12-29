---
name: std-security
description: >-
  Review server entry points and dynamic code (безопасность, пароли, Выполнить, Вычислить).
disable-model-invocation: true
---

# Server trust boundary

Treat client input as untrusted. Authorize and validate on the server, including form methods with or without context. Keep the callable API narrow. Return final permitted results only. Protect privileged operations. Never expose secrets in code, logs or messages. Do not execute arbitrary user code or queries.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Threat model and server entry points #std678](server.md)
- [External components, dynamic code, prohibitions and review](dynamic.md)
