---
name: std-extension-patterns
description: >-
  Review extension BSL (перехватчики, &Перед, &После, ПродолжитьВызов, заимствование).
disable-model-invocation: true
---

# Extension code

Prefer narrow interceptors. Distinguish extension aliases from metadata prefixes. Check the original signature and the directive before deciding how the original executes. Do not call ПродолжитьВызов manually for &Перед or &После. Verify platform-specific semantics with 1c-syntax. For applicability use 1c-external-cfe pack.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Alias rules and interceptor examples](interceptors.md)
- [Continuation, change markers and adopted objects](changes.md)
- [Anti-patterns and extension purpose](review.md)
