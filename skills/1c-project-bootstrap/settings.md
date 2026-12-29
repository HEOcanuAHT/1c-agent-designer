## Шаг 3 — запись конфигов (`boot-write`)

1. Нет `project.json` → копия с `project.json.example`.
2. Нет `project.local.json` → копия с example.
3. Записать ответы.
4. `ibcmd.dataDir`: `.1c/ibcmd-data` (в `.gitignore`).
5. `tools.preferredDump`: `ibcmd` | `agent`.
6. Секреты 1С — Credential Manager / env; SQL при `windowsAuth: true` — без пароля. Не коммитить local.

### Фрагменты

**tools + file + ibcmd:**

```json
"tools": { "preferredDump": "ibcmd" },
"infobase": { "type": "file", "path": "C:/Users/.../InfoBase8" },
"ibcmd": { "dataDir": ".1c/ibcmd-data" },
"auth": { "required": false }
```

**C/S — одна `infobase`, agent + ibcmd:**

```json
"tools": { "preferredDump": "ibcmd" },
"infobase": {
  "type": "ibname",
  "name": "My Base",
  "dbms": {
    "kind": "MSSQLServer",
    "server": "sql-host",
    "name": "db_name",
    "windowsAuth": true
  }
},
"ibcmd": { "dataDir": ".1c/ibcmd-data" },
"auth": { "required": true, "credentialTarget": "1c-ib/my-base" }
```

(`dbms` — для ibcmd; agent берёт `name`. SQL-пароль не нужен при `windowsAuth: true`.)
**Только agent:**

```json
"tools": { "preferredDump": "agent" },
"designerAgent": { "transport": "agent", "baseDir": "C:/Users/.../repo" }
```

---
