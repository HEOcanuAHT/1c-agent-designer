## 6. What MUST NOT go into the log

- **Credentials**: passwords, tokens, API keys, OAuth secrets, session cookies — even in `Подробно`. Always redact before logging.
- **PII at request-body granularity**: full passport / СНИЛС / payment card / email lists. Log a hash or a record id, not the value itself. Whether a given field is PII depends on the project's data-classification — when in doubt, do not log it.
- **Large blobs / attachments**. Log the metadata (size, content type, storage id), not the bytes.
- **The whole `ТаблицаЗначений`**. Log a summary (`КоличествоСтрок`, key columns), not the whole table.

`memory.md` is the canonical place to record project-specific PII classifications that affect logging — see `AGENTS.md → Project memory`.

## 7. Rotation and retention

- **`ЖурналРегистрации` is unbounded by default.** Configure rotation through `СерверныйКлиент` / Designer (`Администрирование → Журнал регистрации → Настройки`). For high-volume systems, set a separation period (`СократитьЖурналРегистрации` periodically via a regulated job) and archive older slices.
- **Off-host export.** For projects with monitoring infrastructure, periodically export via `ВыгрузитьЖурналРегистрации` to an external sink (ELK, Splunk, Kafka) and prune the platform-side log after. Building a real-time tail is out of scope for the platform — use the technological log if you need stream-grade telemetry.

## 8. Companion rules

| Concern | File |
|---|---|
| Ban on uninvited `ЗаписьЖурналаРегистрации` calls | `std-code-style → "Forbidden Calls and Constructs"` |
| Ban on empty `Попытка / Исключение` | `std-architecture` → `docs/patterns.md` (performance / error headlines) |
| Removing `Debug.*` log entries before commit | remove before commit |
| Background-job lifecycle logging | `std-platform-solutions §2 → "Long-running operations"` |
| Integration request / response logging | skill `std-integrations` |
