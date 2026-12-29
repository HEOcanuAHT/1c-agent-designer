---
name: 1c-syntax
description: >-
  Check platform APIs, query syntax and compatibility via bsl-syntax (справка 1С, обнови индекс).
---

# Platform help

Use bsl-syntax for BSL API calls, constructors and query language. Search, then inspect the returned ref. Never invent signatures. Check since against the workspace CompatibilityMode in src/Configuration.xml, not the executable version. Never set BSL_CTX_TARGET_VERSION on the shared MCP process or trust available_in_target without a target.

If MCP is unavailable check status and registration first. Missing SQLite → offer `/1c-syntax-index`. Continue independent work. Only the main agent builds the index. Rebuild only on explicit request.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [MCP tools, compatibility filtering and missing database](lookup.md)
- [Status, index commands, prerequisites and rebuild policy](index.md)
