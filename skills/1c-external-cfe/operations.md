## Команды

`SkillHome` = каталог этого SKILL.md. `-ProjectRoot` = workspace.

```powershell
…\Invoke-1cExternalCfe.ps1 -Action scaffold -Name "FixDbmsType" -Prefix "Fix_" -Synonym "Фикс типа СУБД" -ProjectRoot "<workspace>"
…\Invoke-1cExternalCfe.ps1 -Action dump -CfePath "C:\path\file.cfe" -Name "FixDbmsType"
…\Invoke-1cExternalCfe.ps1 -Action pack -Name "FixDbmsType"
…\Invoke-1cExternalCfe.ps1 -Action pack -Name "…" -AllowServiceIbApplyOnCompatMismatch -RefreshServiceIb
```

Проверка языка запросов — skill **`1c-query-validate`** (не этот skill).

| Action | Параметры | Результат |
|--------|-----------|-----------|
| `scaffold` | `-Name` [`-Prefix`] [`-Synonym`] [`-Purpose`] | `cfe/<Name>/` + явный `NamePrefix` |
| `dump` | `-CfePath` `-Name` | XML в `cfe.dir/<Name>/` |
| `pack` | `-Name` или `-XmlDir` | `.cfe` в `cfe.artifacts`; import на `.1c/ib-ext` |

После scaffold пустой `<NamePrefix/>` скрипт заполняет из `-Prefix`.

## Сценарии

**Код/формы/заимствования** — `/implementer` + `reference-adopted.md`.
**scaffold / pack / dump / проверка применимости** — оркестратор (не `/implementer`).

### Проверка «подключится ли» (служебная ИБ)

«Проверь расширение / применимость / можно ли подключить к базе» → **этот** skill, `-Action pack`. Не `cfe-validate` (это только статический XML, skill `1c-metadata-manage`).

- ИБ: только `.1c/ib-ext` (копия основной конфы). Боевую не трогать, `.cfe` туда не ставить.
- Смысл: `ibcmd infobase config import --extension=…`. Успех = платформа XML приняла. Побочный файл: `artifacts/cfe/<Name>.cfe`. Ошибки: `.1c/cfe-pack.log`.
- Это не команда Конфигуратора «Проверить возможность применения» и не `config apply` расширения (КБД).
- Compat mismatch на `extension create`: `-AllowServiceIbApplyOnCompatMismatch -RefreshServiceIb` (apply только на служебной).

### Новое расширение

1. ASCII-имя и префикс; при compat-ошибке — `-AllowServiceIbApplyOnCompatMismatch`.
2. `scaffold` → implementer (объекты, `&Вместо`, Adopted).
3. Перед pack — чеклист ниже.
4. `pack` → `artifacts/cfe/<Name>.cfe`. Лог ошибок: `.1c/cfe-pack.log`.

### Заимствования (Adopted)

Ручной XML хрупкий. Предпочтительно:

1. Заимствовать объект в Конфигураторе на служебной/дев ИБ и сделать `dump` расширения, **или**
2. Копировать минимальный шаблон из `reference-adopted.md` (CommonModule / DataProcessor).

Не копировать uuid/`GeneratedType` 1:1 с основной без проверки.

## Чеклист перед pack

- [ ] `Configuration.xml`: непустой `<NamePrefix>…</NamePrefix>`
- [ ] У Adopted-объектов: `ObjectBelonging=Adopted`, `ExtendedConfigurationObject`, `InternalInfo`/`GeneratedType`, `<ChildObjects/>` (хотя бы пустой)
- [ ] Модули расширения: `PropertyState` ObjectModule/Module = `Extended`, где нужно
- [ ] CommonModule: uuid в расширении ≠ обязательно копировать как `ExtendedConfigurationObject` основной (см. reference)
- [ ] Нет кириллицы в Name расширения, если раньше ломался ibcmd
- [ ] При ошибке import — читать `.1c/cfe-pack.log` (UTF-8)

## Правила

1. Не коммитить `.cfe` / `artifacts/`.
2. Исходники только в `cfe/`.
3. Dump/pack/scaffold — служебная `.1c/ib-ext`.
4. `config apply` на служебной — **только** с `-AllowServiceIbApplyOnCompatMismatch`. На боевой ИБ — никогда.
5. Установка `.cfe` в боевую ИБ — вручную пользователем.
