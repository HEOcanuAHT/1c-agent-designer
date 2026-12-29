## Шаг 3.5 — справка платформы (`boot-syntax`)

Опционально, с согласия. Нужны `uv`/`uvx` и `bin\shcntx_ru.hbk` у `platformVersion`.

```powershell
…\1c-syntax\scripts\Get-1cSyntaxStatus.ps1 -ProjectRoot "<workspace>"
```

Если `dbOk=false` — предложи индекс (долго, сеть на первый раз):

```powershell
…\1c-syntax\scripts\Build-1cSyntaxDb.ps1 -ProjectRoot "<workspace>"
```

Отказ → `boot-syntax` cancelled. Без индекса агент не угадывает редкий платформенный API (skill `1c-syntax`).

---

## Шаг 4 — проверка (`boot-ping`)

С согласия:

- если `preferredDump=ibcmd` → `Invoke-1cIbcmdDump.ps1 -Action ping`
- иначе / fallback → `Invoke-1cDesignerAgent.ps1 -Action ping`

Перед ping на **файловой** ИБ: обычный Конфигуратор закрыт.

Успех → предложи `dump-full` ([docs/INITIAL_DUMP.md](../../docs/INITIAL_DUMP.md)).

После успешного `dump-full`, если пользователь просил ещё служебную ИБ (или EPF/CFE дальше) — опционально:

```powershell
powershell -NoProfile -File "<SkillHome>/../1c-runtime/scripts/Invoke-1cServiceIb.ps1" `
  -Action ensure -ProjectRoot "<workspace>"
```

Без apply. Не `Ensure-ServiceIb` через `-Command`. Не `Invoke-1cValidateQuery -Action ensure`. `block_until_ms` для первого ensure — **180000**.

---

## Как агент выбирает инструмент после bootstrap

При любых dump/load в этом репо — skill **`1c-dump`** (`Invoke-1cDump.ps1`). Он читает `tools.preferredDump` и зовёт ibcmd или designer-agent. Pack `.cf` — `1c-ibcmd-pack`. Пользователь явно сказал «через агент» / «через ibcmd» — слушай запрос, не только конфиг.
