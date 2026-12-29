## Имена: латиница предпочтительнее

`-Name` / `-Prefix` с кириллицей через PowerShell→cmd→ibcmd часто приходят кракозябрами.

**Рекомендация:** ASCII-идентификаторы (`FixDbmsType`, префикс `Fix_`). Синоним можно кириллицей в XML после scaffold.
Скрипт пишет Warning, если Name/Prefix не ASCII.

## XML-инструменты (borrow / patch / validate)

Файловый XML расширений (не pack/dump ИБ):

- skill `1c-metadata-manage` → [docs/cfe-manage.md](../1c-metadata-manage/docs/cfe-manage.md) / tools `1c-cfe-manage`
- Adopted / protected `.bin` — `reference-adopted.md` рядом с этим SKILL
- BSL-перехватчики — `std-extension-patterns`

Каркас нового расширения «с нуля» для агента — **этот** skill (`scaffold`), не `cfe-init` без ТЗ оркестратора.
