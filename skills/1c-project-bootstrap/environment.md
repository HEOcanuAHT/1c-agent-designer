## Шаг 0 — два корня

- **ProjectRoot** = workspace (куда пишем `.1c/` и `src/`)
- **SkillHome** = каталог этого SKILL.md (плагин)

Скрипты: `<SkillHome>/scripts/….ps1 -ProjectRoot "<workspace>"`. Не копируй skills в проект.

## Шаг 0.5 — каркас (`boot-scaffold`)

Если нет `.1c/project.json.example` (пустой репо / только плагин) — скопируй каркас **из плагина**, не из workspace:

```powershell
…\Copy-1cProjectScaffold.ps1 -ProjectRoot "<workspace>"
```

Копирует `.1c/*.example`, `ext/README.md`, `cfe/README.md`, пустой `src/`, `docs/WORKFLOW|INITIAL_DUMP|ATTRIBUTION.md`, `AGENTS.md`, GitLab MR-шаблон, **project** `.gitignore` (без игнора `src/**`).
Не копирует `skills|rules|agents` (инварианты — skill `1c-invariants` в плагине, не rules в репо). Существующие файлы не перезаписывает (без `-Force`).

## Шаг 1 — окружение (`boot-env`)

```powershell
…\Check-1cDevEnv.ps1 -ProjectRoot "<workspace>"
```

| Компонент | Зачем |
|-----------|--------|
| `1cv8.exe` + **`ibcmd.exe`** | Предпочтительный dump/load + pack |
| Python + `paramiko` (или plink) | Только если нужен AgentMode (fallback) |
| Git | `load-changed` по diff |

Кратко покажи missing → предложи установку → выполняй только с согласия.
Для **только ibcmd** (файловая или C/S + SQL) Python не обязателен.
