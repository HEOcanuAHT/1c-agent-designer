# std-dcs-design — проектирование СКД

Источник: адаптировано из [comol/ai_rules_1c](https://github.com/comol/ai_rules_1c). Без обязательных MCP.

<!--
Adapted from https://github.com/comol/ai_rules_1c (upstream tools often from Nikolay-Shirokov/cc-1c-skills).
MCP-only gates removed. Dump/load/EPF/CFE pack: template skills 1c-ibcmd-pack, 1c-designer-agent, 1c-external-*.
-->

# DCS / СКД — Report Design Rules

The 1C Data Composition System (СхемаКомпоновкиДанных, СКД) is the canonical engine for reports. The rules below cover design decisions that recur in code review and that the structural skill (`1c-metadata-manage (`docs/skd-manage.md`)`) intentionally does not opine on.

> **Scope.** This file owns *report design* rules. XML / schema mechanics for `.dcs` files live in `1c-metadata-manage` (`docs/skd-manage.md`). Slow query smells inside DCS — `std-anti-patterns`; query norms — `std-queries` / `std-query-optimization`.

## 1. Choosing the data-set type

| Data-set type | Use when |
|---|---|
| **Запрос** (Query) | Default. The data already lives in metadata and a query expresses what is needed. |
| **Объединение** (Union) | Combining two or more independent queries that produce the same column shape (e.g. движения + остатки). |
| **Объект** (Object) | The data is computed in BSL (external system, complex aggregation, table built procedurally) and exposed as a `ТаблицаЗначений`. Use sparingly — loses index pushdown and parameter pushdown. |

Default: **Запрос** for everything you can express as a query. Promote to **Объединение** only when shape really matches. Use **Объект** only when no query expression is possible.

## 2. Computed fields vs resources

Two different mechanisms — choose by **when the value is materialized**, not by "ease of typing".

| Mechanism | When evaluated | Use for |
|---|---|---|
| **Вычисляемое поле** (Computed field) | Per row, after the query produces the row | Per-row derivations (representation, concatenation, casts, simple arithmetic on existing fields). |
| **Ресурс** (Resource) | At aggregation, on the engine's totals | Quantities that must be summed / averaged / counted across groupings. Resources participate in totals; computed fields do not unless wrapped in `Вычислить()`. |
| **Поле запроса** (Query field) | Once, when the query runs on the DBMS | Anything the DBMS can compute — preferred for everything except presentation-only and aggregation-only logic. |

Default order of preference: **query field → ресурс → вычисляемое поле**. Pushing computation into the query reduces the row count the engine has to ship to the client.

Anti-pattern: aggregating in `Вычисляемое поле` via `Вычислить("Сумма(...)", ...)` — losing index usage and forcing a full row scan. Use a **Ресурс** instead.

## 3. Parameters

- **`Параметр` vs `ПараметрВыбора`.** `Параметр` is bound to the query / dataset; `ПараметрВыбора` is a UI-level filter. They are not interchangeable. Use `Параметр` for inputs the query needs (e.g. `&Период`); use `ПараметрВыбора` for restricting the user's choice in a selection field.
- **Periodicity parameters** for register virtual tables (`Остатки(&Период, ...)`, `ОстаткиИОбороты(&НачалоПериода, &КонецПериода, ...)`) — **always** parameter-driven, never literal dates in the query text.
- **`Доступен` (Available) flag** — set to `Ложь` for parameters that are computed programmatically (e.g. current user, current date) and must not be editable by the user.
- **`Использование` (Use)** — `ВсегдаИспользовать` only for parameters that genuinely cannot be empty; otherwise `Авто` so the engine can drop unused parameters from the plan.

## 4. Variants and settings

- **Variants** are *separate report shapes*, not user filters. Use them to split fundamentally different presentations of the same report (e.g. "By document" vs "By counterparty"). Adding a variant for "the same report with a different default filter" is wrong — that is what user settings are for.
- **User settings** (`Настройки пользователя`) — keep the set minimal. Every user setting is a maintenance contract; reduce surface by:
  - marking everything that is **not** intended as a user knob as `Недоступен` (Not available);
  - using `БыстрыеНастройки` (quick settings) for the 3–5 fields the user actually changes;
  - defaulting `Авто` instead of empty values for `Период`, `Организация`, etc.
