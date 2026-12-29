---
name: std-client-server
description: >-
  Reduce client/server traffic (серверные вызовы, открытие и запись формы, подбор).
disable-model-invocation: true
---

# Client/server calls

Minimize round trips and payload (#std487). Prepare data in ПриСозданииНаСервере. Never call the server in client ПриОткрытии or ПриПовторномОткрытии. Aim for at most one call per local command. Prefer notifications to polling. Verify call counts on the same user action.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Startup, cached parameters, polling and notifications](startup.md)
- [Opening, commands, selection and large lists](forms.md)
- [Saving, payload, context and review checklist](transfer.md)
