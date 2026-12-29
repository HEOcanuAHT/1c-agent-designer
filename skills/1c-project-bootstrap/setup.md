# Bootstrap проекта конфигурации 1С

Сначала skill **`1c-invariants`**, если ещё не в контексте. Rules в проект **не** копировать.

## Когда запускать

- Пустая папка / новый репо: пользователь сказал «настрой», bootstrap, «это конфа 1С»
- Пользователь: настройка окружения / инициализация / «подключи ИБ»
- Есть `.1c/` без `project.json` или `src/Configuration.xml` без заполненного `.1c/project.json`

Не предлагать setup на чужих (не-1С) репозиториях.
Не запускать повторно, если `.1c/project.json` уже заполнен и пользователь не просит перенастроить.

## Цель

1. Каркас папок из плагина (если репо пустой / нет `.1c/*.example`).
2. Интерактивный мини-опрос (один короткий вопрос за раз) + Todo-чеклист.
3. Записать `.1c/project.json` / `project.local.json`.
4. **Предпочтительный dump/load = ibcmd**; designer-agent — запасной путь.
5. Опционально ping / первый dump ([docs/INITIAL_DUMP.md](../../docs/INITIAL_DUMP.md)); по запросу — служебная `.1c/ib-ext` (`Invoke-1cServiceIb.ps1 -Action ensure`).

## Поведение агента (обязательно)

1. После согласия на setup — **сразу** создай TodoWrite-чеклист (см. ниже) и веди отметки по ходу.
2. Вопросы — **короткие**, один за раз; варианты нумерованным списком (1/2/3) или AskQuestion, если доступен.
3. Не пиши конфиги молча до ответов. Не ставь софт без согласия.
   Пароли ИБ: **Windows Credential Manager** (`Set-1cIbCredential.ps1`), не в чат и не в git. В JSON — только `credentialTarget`.
4. Dump/load: load **без** `update-db-cfg`.

### Todo-чеклист (создать в начале)

| id | content |
|----|---------|
| `boot-scaffold` | Каркас папок из плагина (`.1c/`, `src/`, docs, gitignore) |
| `boot-env` | Проверка окружения (платформа / ibcmd / Python) |
| `boot-ib-type` | Тип ИБ (file / server / ibname) |
| `boot-ib-conn` | Параметры подключения ИБ |
| `boot-auth` | Пользователи ИБ и auth |
| `boot-tool` | Выбор dump-инструмента (ibcmd / agent) |
| `boot-dbms` | СУБД для ibcmd (если client-server) |
| `boot-write` | Запись project.json + project.local.json |
| `boot-syntax` | Опционально: индекс справки платформы (`1c-syntax`) |
| `boot-ping` | Проверка связи (по согласию) |

Пункты `boot-dbms` / `boot-ping` / `boot-syntax` можно `cancelled`, если не нужны по ответам.

---
