## Шаг 2 — вопросы (мини-чат)

### Q1. Тип ИБ? (`boot-ib-type`)

1. Файловая → `infobase.type=file`
2. Серверная (кластер `/S`) → `server`
3. По имени в списке баз → `ibname`

### Q2. Параметры подключения (`boot-ib-conn`)

Только нужное поле:

| type | Спросить | JSON |
|------|----------|------|
| file | путь каталога ИБ (`C:/…` или `.1c/ib-dev`) | `path` |
| server | строка как для `/S` | `server` |
| ibname | имя из списка 1С | `name` |

Также: `platformVersion` (можно из Check).

### Q3. Пользователи **1С** в ИБ есть? (`boot-auth`)

Это учётка **конфигуратора/ИБ** (`--user` / `/N`), не SQL.

1. **Нет** → `auth.required: false` (CredMgr не нужен)
2. **Да** → `auth.required: true` + **Windows Credential Manager** для логина 1С

При «Да»:

1. Target: `auth.credentialTarget` или `1c-ib/<имя-проекта>`.
2. В терминале (пароль не в чат):

```powershell
…\Set-1cIbCredential.ps1 -ProjectRoot "<workspace>"
```

3. В JSON только `"credentialTarget"` — без пароля.

Fallback: env `1C_IB_*` или legacy `auth.user`/`password` в local.

### Q4. Чем выгружать / загружать XML? (`boot-tool`)

Сначала **рекомендация**, потом выбор:

| Ситуация | Рекомендация |
|----------|----------------|
| Файловая + есть `ibcmd` | **ibcmd** (быстрее; Конфигуратор на этой ИБ закрыть) |
| C/S + доступ к СУБД (SQL) | **ibcmd** + `infobase.dbms` в том же блоке, что `name`/`server` |
| C/S **без** доступа к SQL / только `/IBName` | **designer-agent** (ibcmd не умеет `/IBName`) |
| ibcmd нет в платформе | **designer-agent** |

Варианты ответа пользователя:

1. **ibcmd** (предпочтительно) → `tools.preferredDump: "ibcmd"`
2. **designer-agent** → `tools.preferredDump: "agent"`
3. **оба** (ibcmd основной, agent запасной) → `preferredDump: "ibcmd"`, настроить и agent

### Q5. Доступ к СУБД для ibcmd? (`boot-dbms`) — только если type ≠ file и выбрали ibcmd/оба

В **`infobase`** же, рядом с `name` / `server`. Только для ibcmd (прямой SQL); agent использует `name` или `server`.

1. **Да, есть** → `infobase.dbms`: `kind` / `server` / `name` (БД). Кратко: ibcmd через SQL **быстрее** agent.

   - **Windows auth к SQL** → `windowsAuth: true` (без SQL-пароля).
   - SQL-логин → `windowsAuth: false` + user/pwd в env (`1C_DB_*`).

2. **Нет доступа к SQL** → `preferredDump: agent`; `dbms` не заполнять.

Файловой ИБ `dbms` не нужен — только `path`.
### Q6. AgentMode как запасной? (если preferred = ibcmd и ещё не «оба»)

Коротко: «Настроить designer-agent на случай недоступности ibcmd?»
Да → проверить/предложить Python+paramiko, `designerAgent.transport: agent`.
Нет → `transport: batch` или оставить example; dump по умолчанию всё равно через ibcmd.

---
