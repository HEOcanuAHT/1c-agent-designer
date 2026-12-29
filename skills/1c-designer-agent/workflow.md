# 1C dump / load-changed (PowerShell)

## Цель

1. `dump-full` / `dump-update` → XML в `src/`
2. правки в git
3. `load-changed` → в ИБ только файлы из `git diff`

**Не делает:** хранилище, захват/помещение.

Транспорт по умолчанию: **batch** (`/DumpConfigToFiles`, `/LoadConfigFromFiles`).
AgentMode+SSH — experimental (`designerAgent.transport: agent` или `-UseAgent`).

Быстрый dump/load через **ibcmd**: skill `1c-ibcmd-pack` → `Invoke-1cIbcmdDump.ps1`.
**Фасад:** skill `1c-dump` / `Invoke-1cDump.ps1` (читает `tools.preferredDump`).
Оба инструмента читают **`infobase`**: agent — `path`/`name`/`server`; ibcmd — `path` (файл) или `dbms` (C/S, быстрее).
Если в проекте `tools.preferredDump: "ibcmd"` — по умолчанию используй ibcmd (или фасад), не agent.
**И dump, и import** — только **основная** конфигурация; `config apply` / КБД не трогать (как и этот skill без `update-db-cfg`).

## Два «только отличия»

| Режим | Сравнивает |
|--------|------------|
| `dump-update` (`-update`) | ИБ ↔ `ConfigDumpInfo.xml` |
| `dump-objects` | список объектов → выгрузка из ИБ в `src/` |
| `load-changed` | `git diff BaseRef..HeadRef` под `src/` |

## Конфиг

Канон полей: `.1c/README.md`.

- `.1c/project.json` — `infobase` (`path` / `name` / `server`), `src`, `platformVersion`
- Auth 1С: `auth.credentialTarget` (CredMgr). Fallback: env `1C_IB_USER`/`1C_IB_PASSWORD` или plaintext в `project.local.json` (не коммитить)
- `designerAgent.transport`: `batch` (дефолт) | `agent`

Путь к файловой ИБ — со слэшами: `C:/Users/.../InfoBase8`.
