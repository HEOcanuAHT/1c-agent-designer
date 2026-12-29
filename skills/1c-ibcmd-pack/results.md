## Жёсткие правила

1. Не трогать хранилище / авто-помещение.
2. Не коммитить `.cf`, `.1c/ib-pack*`, `.1c/ibcmd-data`, `project.local.json`, dump-test.
3. Версия `ibcmd` = `platformVersion`.
4. Ошибка — stderr + exit code.
5. **Dump/load-скрипт не вызывает `config apply`.**
6. При ошибке **исключительной блокировки** на файловой ИБ — сразу указать: закрыть Конфигуратор по этой базе (см. выше), не искать другие причины.

## Результат пользователю

Dump/load: каталог, list/файлы, `ELAPSED_SEC`, `OK action=…`, строка `RESULT={…}`, тип подключения (без паролей), явно «без apply / КБД».
Pack: путь к `.cf`, credentials да/нет.

**Ожидание Shell:** не фон + `AwaitShell` 90 с на короткий dump. Таблица `block_until_ms` — в skill **`1c-dump`** (раздел «Ожидание Shell»).
