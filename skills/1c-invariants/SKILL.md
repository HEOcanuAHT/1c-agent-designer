---
name: 1c-invariants
description: >-
  Read first for 1C projects (.1c/ or src/Configuration.xml) and explicit 1С tasks
  including bootstrap, dump/load, ibcmd, meta-compile, новый справочник.
---

# 1C invariants

Apply only to 1C work. This file is authoritative even when plugin rules are missing.
Keep BSL and metadata names intact. Reply in the user's language.

## Paths

ProjectRoot is the configuration workspace. SkillHome is the directory of the relevant SKILL.md.
Resolve sibling skills at `../<name>/SKILL.md` and rules at `../../rules/<name>.mdc`.
Never copy skills into the project.

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/<Script>.ps1" -ProjectRoot "<workspace>"
```

Fallback SkillHome: `%USERPROFILE%\.cursor\plugins\…\1c-agent-designer\skills\<name>` or `<workspace>/skills/<name>` in the plugin repo.

## Processes and databases

- Never kill user `1cv8`, Конфигуратор or Предприятие processes. No bulk taskkill. Report the locked ИБ path and PID for the user to decide. Only a verified orphan `ibcmd` for `.1c/ib-ext` may be stopped individually.
- Use `1c-dump` with `tools.preferredDump` (ibcmd or agent) for the main configuration only. Leave КБД to the user. Never run `update-db-cfg`, `/UpdateDBCfg` or `config apply` against the project ИБ.
- See `.1c/README.md` for project.json fields and `1c-ibcmd-auth` for separate SQL and 1C identities. Windows SQL auth uses the process identity.
- Prepare `.1c/ib-ext` via `1c-runtime/scripts/Invoke-1cServiceIb.ps1 -Action ensure` with `-File`, without apply. Never call Ensure-ServiceIb via -Command or use Invoke-1cValidateQuery -Action ensure for EPF (it applies).

## New metadata

For a live dump (`src/Configuration.xml`), list types and names for the user to create empty objects in Конфигуратор. Then run `dump-objects` or `dump-update`. Fill the stubs via `meta-edit`, forms, modules and СКД. Preserve Configuration.xml.

Avoid `meta-compile`, `role-compile`, `subsystem-compile`, `cf-init` and `cf-edit add-childObject` here. They rewrite the root, including namespaces and mobile flags, risking restructuring. Exceptions per `1c-metadata-manage`: empty bootstrap without a dump, or explicit insistence on meta-compile after one warning about the rewrite.

## Queries and platform API

COM validation is opt-in only (e.g. «проверяй запросы»). Follow `1c-query-validate`.
Use `1c-syntax` and MCP `bsl-syntax` (bsl-ctx from shcntx_ru.hbk). Avoid HTML dumps. Missing SQLite → `/1c-syntax-index`. Never guess signatures. Continue independent coding.

Use `feature/…` or `fix/…` branches per `docs/WORKFLOW.md`, never work directly on main.
