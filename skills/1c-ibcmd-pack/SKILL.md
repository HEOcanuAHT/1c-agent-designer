---
name: 1c-ibcmd-pack
description: >-
  Package Hierarchical XML into .cf with ibcmd (собери конфигурацию, упаковка CF).
---

# ibcmd

Read `1c-invariants` and the CLI rules first. For XML sync use `1c-dump`. For .cf use `scripts/Invoke-1cIbcmdPack.ps1` with `-Action pack -ProjectRoot "<workspace>"` in a separate service ИБ. No EDT. Match platformVersion. Never apply or wipe the project ИБ. No automatic repository submission.

Before invoking pack, resolve the target: 1C_IB_PATH overrides infobase.path, then .1c/ib-pack is the fallback. For pack-delta check delta.infobase.path or .1c/ib-pack-delta (recreated). Stop unless the target is a verified disposable build database. pack.apply defaults to true there. For a no-apply request confirm pack.apply=false before running. Never reuse the project or EPF database.

Respect `1c-ibcmd-auth`. Keep credentials private. On exclusive locks ask the user to close Конфигуратор for that file ИБ. Do not retry blindly. Follow the output rules for every operation.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Sync scenarios, authentication errors and lock diagnostics](diagnostics.md)
- [Mandatory CLI constraints and script paths](cli.md)
- [Full, incremental and selective XML export](export.md)
- [Main configuration import, anchors and recovery](import.md)
- [CF packaging, delta and service settings](pack.md)
- [Prohibitions, errors, timing and result reporting](results.md)
