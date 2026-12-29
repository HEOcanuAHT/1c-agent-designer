---
name: 1c-query-validate
description: >-
  Opt-in COM query checks (проверяй запросы, проверь синтаксис запроса, query-validate.mode on).
---

# COM query validation

Main agent only, Windows with ibcmd and V83.COMConnector. Use QuerySchema / FindParameters, without ENTERPRISE, HTTP or extensions. Default off. Follow `1c-query-validate` rule. «Проверяй запросы» persists `on` in `.1c/query-validate.mode`. A one-off request stays one-off.

In ongoing mode skip unchanged queries, comments and style-only changes. For one-off checks use the requested text. Batch UTF-8 files in .1c/qv-batch. Always validate with `-ReuseOnly`. Only exit 2 (NEED_ENSURE) calls for a separate ensure, then repeat validation. Ensure applies only to `.1c/ib-ext`. Never use it to prepare EPF or CFE, use `1c-runtime` instead. Never apply to the project ИБ or kill 1cv8.

Exit 0 confirms success. On exit 1 fix errors, retry and stop if the same failure repeats without progress. For formatting use std-queries, for speed std-query-optimization.

## Commands

`SkillHome` = каталог этого SKILL.md. `-ProjectRoot` = workspace.

Run ensure separately from validation. Use -File without -ExecutionPolicy Bypass.

```powershell
# редко (ibcmd) — раз за сессию / после обновления src
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cValidateQuery.ps1" -Action ensure -ProjectRoot "<workspace>"

# часто: без ibcmd, пачка в одном COM
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cValidateQuery.ps1" -ReuseOnly -BatchDir .1c/qv-batch -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cValidateQuery.ps1" -ReuseOnly -QueryFile .1c/qv-batch/01.txt -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cValidateQuery.ps1" -Action health -ProjectRoot "<workspace>"
```

Success markers: VALID=true or SUMMARY fail=0. VALID=false indicates a query error. NEED_ENSURE=true requires preparation.
