## Команды на диске

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Get-1cSyntaxStatus.ps1" -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Build-1cSyntaxDb.ps1" -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Build-1cSyntaxDb.ps1" -ProjectRoot "<workspace>" -Rebuild
```

Нужны: `uv`/`uvx`, Python >= 3.12 (тянет `uvx`), `platformVersion` в `.1c/project.json`, файл `bin\shcntx_ru.hbk`.

Сборка выставляет UTF-8 и `BSL_CTX_PSEUDO_TYPES` (оверлей + автодописывание имён вроде «Объекты метаданных», на которых 1.4.0 падает). Если `corpus.sqlite` уже есть — повторный index только делает `build`, без повторного разбора `.hbk`.

База: `%LOCALAPPDATA%\bsl-ctx\bsl-context-<platformVersion>.sqlite` (не в git). Одна платформа - одна база на все проекты.

Перепарс только по `/1c-syntax-index`, `-Rebuild` или явной фразе «обнови справку». Не на каждый чат.

`/implementer` тулзы MCP может звать (чтение). Скрипт `Build-1cSyntaxDb.ps1` - оркестратор, не implementer.
