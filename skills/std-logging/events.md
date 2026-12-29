# std-logging — журнал регистрации

Источник: адаптировано из [comol/ai_rules_1c](https://github.com/comol/ai_rules_1c). Без обязательных MCP.

<!--
Adapted from https://github.com/comol/ai_rules_1c (upstream tools often from Nikolay-Shirokov/cc-1c-skills).
MCP-only gates removed. Dump/load/EPF/CFE pack: template skills 1c-ibcmd-pack, 1c-designer-agent, 1c-external-*.
-->

# Logging Strategy

`std-code-style → "Forbidden Calls and Constructs"` bans `ЗаписьЖурналаРегистрации` without an explicit task; empty `Попытка / Исключение` is banned (see `std-architecture` → `docs/patterns.md` / error-handling headlines). This file is the **positive** companion: when logging *is* explicitly requested, this is how to do it.

## 1. When to log

| Scenario | Log? | Notes |
|---|---|---|
| Integrations — outbound HTTP / SOAP / queue request | **Yes** | Include endpoint, HTTP method, status code, response time, correlation id. Never include the request body if it contains PII or credentials. |
| Integrations — inbound webhook / scheduled exchange | **Yes** | Source, payload size, accepted / rejected, error reason. |
| Background jobs (`ДлительныеОперации`, `РегламентныеЗадания`) | **Yes** | Start / finish, success / failure, key parameters (anonymized). Necessary because the user has no UI feedback. |
| Posting errors (`ОбработкаПроведения` → `Отказ = Истина`) | **Yes** | Document, organization, the business reason; the user already saw the error, but the log is the only place where it survives. |
| Transactional rollback | **Yes** | Reason + document / operation key. |
| Standard CRUD on metadata via UI | **No** | The platform-level audit is enough. |
| Unhandled exceptions caught by an outer handler | **Yes** | Full `ПодробноеПредставлениеОшибки(ИнформацияОбОшибке())`. |
| Trace / debug output during development | **No** | Use the debugger / `ПоказатьЗначение`; remove before commit. |

Rule of thumb: **log what cannot be reconstructed later**. Errors users see, integration boundaries, background work. Do not log mundane reads / writes that already leave a metadata trace.

## 2. Severity levels

`УровеньЖурналаРегистрации` has four values; treat them as a contract:

| Level | Use for |
|---|---|
| `Ошибка` (Error) | Operation failed and the system is in an inconsistent / pending-investigation state. Routes to monitoring. |
| `Предупреждение` (Warning) | Operation succeeded with a degraded path (retry succeeded, fallback used, optional dependency unavailable). Does not page on-call, but appears in summary reports. |
| `Информация` (Information) | Business-significant event that succeeded — completed integration, finished background job, audit-worthy state change. |
| `Примечание` (Note) | Diagnostic detail; rarely used in production code paths. Prefer omitting over emitting noise. |

Map them to your monitoring tier (Zabbix / ELK / Prometheus): typically `Ошибка` → alert, `Предупреждение` → digest, the rest → searchable only.

## 3. Event-category naming

`ЖурналРегистрации` events are filtered by category (event name). Use a consistent, hierarchical, dotted naming so that `ОтборЖурналаРегистрации` works predictably:

```
<Subsystem>.<Operation>.<Outcome>
```

Examples:

- `Интеграция.ОбменСCRM.Запрос`
- `Интеграция.ОбменСCRM.Ответ`
- `Интеграция.ОбменСCRM.Ошибка`
- `Проведение.РеализацияТоваровУслуг.КонфликтБлокировки`
- `ФоновоеЗадание.ОбновлениеКурсовВалют.Старт`
- `ФоновоеЗадание.ОбновлениеКурсовВалют.Финиш`

Reserved prefix `Debug.*` — **only** during active debugging, must be removed before commit. Never ship `Debug.*` to production.
