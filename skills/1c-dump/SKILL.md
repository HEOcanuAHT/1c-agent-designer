---
name: 1c-dump
description: >-
  Main 1C configuration XML export/import (выгрузи, загрузи изменения в ИБ,
  dump-full, dump-update, load-changed). Route «собери служебную ИБ» to 1c-runtime.
---

# XML dump and load

Read `1c-invariants` first. Main configuration only. No apply, update-db-cfg or КБД.
Use the wrapper below. Never construct raw Designer or ibcmd commands.
For .cf packaging use `1c-ibcmd-pack/scripts/Invoke-1cIbcmdPack.ps1`.

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cDump.ps1" -Action dump-update -ProjectRoot "<workspace>"
```

SkillHome contains this SKILL.md. ProjectRoot is the workspace. Check `.1c/README.md` and `1c-ibcmd-auth`. Keep SQL credentials separate from 1C Credential Manager entries.

`tools.preferredDump` selects ibcmd (default, `1c-ibcmd-pack` / Invoke-1cIbcmdDump.ps1) or agent (`1c-designer-agent` / Invoke-1cDesignerAgent.ps1). Override with `-Tool ibcmd` or `-Tool agent`.

| -Action | ibcmd | agent |
|---|---|---|
| dump-full | export | dump-full |
| dump-update | export --sync | dump-update |
| dump-objects | invalidate + sync | dump-objects |
| load-files / load-changed | import files | load-changed |
| ping | export info | ping |

Use `-Objects` or `-ListFile` as appropriate. For agent loads see `-BaseRef` and `-HeadRef`.
For ibcmd loads list anchors only (`Catalogs/X.xml`, `Catalogs/X/Forms/Y.xml`). The script maps modules and Form.xml to anchors. Never enumerate Ext/* for ibcmd. Designer-agent may require Ext/ entries.

Only ibcmd supports `-OutDir`, `-NoStaging` and `-WipeOutDir`. For dump-full into nonempty src, require explicit confirmation in chat before wiping. A dump request alone is insufficient.

## Service database

For «собери служебную ИБ», including after dump-full, use this separate command without apply. No -Command, scratch scripts or -AllowApply. Rebuild only when needed via -Force or -RefreshServiceIb.

```powershell
powershell -NoProfile -File "<SkillHome>/../1c-runtime/scripts/Invoke-1cServiceIb.ps1" -Action ensure -ProjectRoot "<workspace>"
```

## Shell wait

Use one foreground Shell call. Set `block_until_ms` to 30000–45000 for incremental dump/load and ping, 60000 for full dump, 180000 for initial service ensure and 15000 for status.
Reserve background + AwaitShell for multi-minute work. Avoid 90-second polls for quick operations and notify_on_output while waiting. Monitor an existing process instead of relaunching it. Check exit code 0, OK action, ELAPSED_SEC and RESULT status ok.

## Failure handling

On failure report the action and diagnostic without credentials. Never retry a destructive action blindly.
