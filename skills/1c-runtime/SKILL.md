---
name: 1c-runtime
description: >-
  Shared 1C PowerShell runtime and service database (собери служебную ИБ, .1c/ib-ext, Common-*).
disable-model-invocation: true
---

# Service database

Use only this CLI for «собери служебную ИБ» or after dump-full. SkillHome contains this file.

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cServiceIb.ps1" `
  -Action ensure -ProjectRoot "<workspace>"
```

Use `status` to inspect. Default: config save from project → config load in .1c/ib-ext without apply. XML import is fallback. `-Force` or `-RefreshServiceIb` rebuilds. Reserve `-AllowApply` for explicit query validation (different stamp). Never substitute Invoke-1cValidateQuery.ps1 -Action ensure (always applies) or call Ensure-ServiceIb via -Command.

Dot-source from this skill's scripts directory. Common-Project.ps1 merges project.json, paths and designer auth. Common-IbcmdConnection.ps1 handles file/DBMS and 1C login via Get-ConnectionArgs. Common-ServiceIb.ps1 implements Ensure-ServiceIb. Do not copy into pack, Designer, EPF, CFE or query skills. Consumers include 1c-ibcmd-pack, 1c-designer-agent, 1c-external-epf, 1c-external-cfe and 1c-query-validate. Old ibcmd-pack paths are stubs. See .1c/README.md and 1c-ibcmd-auth. SQL auth is separate from 1C CredMgr.
