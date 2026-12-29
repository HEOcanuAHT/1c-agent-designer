## Критические правила CLI (проверено 8.3.23)

1. **Всегда** вызывай `Invoke-1cIbcmdDump.ps1` / `Pack` — не собирай `ibcmd` вручную.
2. **Два независимых входа** (не путать):

| Слой | Поля | CLI |
|------|------|-----|
| SQL (СУБД) | `infobase.dbms.windowsAuth` (+ при `false`: `dbms.credentialTarget` / `dbms.user`) | `--db-user` только если **не** Windows auth |
| 1С (пользователи ИБ) | `auth.credentialTarget` (CredMgr) | `--user` / `--password` |

   `auth.credentialTarget` — **только 1С**. При `windowsAuth: true` **не** подставлять CredMgr в SQL.
3. **Всегда** `ibcmd infobase config …`, не голый `ibcmd config …`.
   Иначе при пользователях в ИБ — запрос auth на stdin → агент «зависает».
4. **Нет** `/IBName` и cluster `Srvr=…;Ref=…`. Только файл или СУБД.
5. **MSSQL / доменная учётка** (`windowsAuth: true`): без `--db-user` / `--db-pwd`.
6. **Пользователь 1С**: `--user` / `--password` из CredMgr / env / local JSON.
7. `--data=<dir>` (обычно `.1c/ibcmd-data/`, в `.gitignore`).
8. Автоматизация: **stdin закрыт** (`< NUL`) — скрипты это делают.
9. **`export` / `export --sync` и `import` / `import files` → только основная конфигурация.**
   **Не** вызывать `config apply` (= обновление КБД / `update-db-cfg`). Принятие в КБД — вручную в Конфигураторе.
10. `config save` без `--db` — основная; `save --db` — КБД.
   `export`/`--sync` также видит правки **основной** без прожатия бочки (совпало с designer `dump-update`).

## Пути скриптов

`SkillHome` = каталог этого SKILL.md (плагин). `-ProjectRoot` = workspace.
