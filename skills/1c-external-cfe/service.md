# Расширения конфигурации (XML ↔ .cfe)

## Цель

1. `scaffold` — пустое расширение в `cfe/<Name>/`
2. `dump` — `.cfe` → XML
3. правки BSL/XML — `/implementer` (Adopted XML: `reference-adopted.md`)
4. `pack` → `artifacts/cfe/<Name>.cfe` (тот же action — проверка, что платформа приняла XML на `.1c/ib-ext`)

Служебная ИБ **та же**, что у `1c-external-epf` (`.1c/ib-ext`).

## Каталоги

| Путь | Назначение |
|------|------------|
| `cfe/<Name>/` | Hierarchical XML |
| `artifacts/cfe/` | `.cfe` (gitignore) |
| `.1c/cfe-*.log` | логи scaffold/dump/pack (UTF-8) |

`cfe/` не входит в dump/load основной конфы.

## Конфиг

- `cfe.dir` / `cfe.artifacts` — дефолты `cfe`, `artifacts/cfe`
- `ext.serviceIb` — общая служебная ИБ с внешками

## Служебная ИБ

Та же `.1c/ib-ext`, что у `1c-external-epf` (`1c-runtime/scripts/Common-ServiceIb.ps1`). Отдельно собрать (без pack): `Invoke-1cServiceIb.ps1 -Action ensure` (без apply). Только `-File`.

По умолчанию: create → **загрузка конфы без apply** → extension create/import/export/save.

Источник метаданных:

- **C/S** (`infobase.dbms`) и **файловая боевая ИБ**: `config save` с боевой → `config load` в служебную. `.cf` с живой ИБ, не из XML `src/`.
- **XML import** из `src/` — fallback, если боевой ИБ нет. На больших дампах import может hang — не гонять «для проверки».

`config apply` на служебной — **только** `-AllowServiceIbApplyOnCompatMismatch`. На боевую — никогда.

### CompatibilityMode vs платформа

Если основная конфа со старым `CompatibilityMode` (например `Version8_3_10` на платформе 8.3.23), после загрузки конфы без apply:

> Режим совместимости основной конфигурации не соответствует версии ИБ

→ `extension create` падает.

**Обход (только `.1c/ib-ext`, не боевая ИБ):**

```powershell
…\Invoke-1cExternalCfe.ps1 -Action scaffold -Name FixDbmsType -Prefix Fix_ `
  -AllowServiceIbApplyOnCompatMismatch -RefreshServiceIb
```

Флаг делает одноразовый `ibcmd config apply --force` на служебной ИБ после загрузки конфы.
На боевую ИБ / `update-db-cfg` проекта — **никогда**.
