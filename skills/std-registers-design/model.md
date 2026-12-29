# std-registers-design — проектирование регистров

Источник: адаптировано из [comol/ai_rules_1c](https://github.com/comol/ai_rules_1c). Без обязательных MCP.

<!--
Adapted from https://github.com/comol/ai_rules_1c (upstream tools often from Nikolay-Shirokov/cc-1c-skills).
MCP-only gates removed. Dump/load/EPF/CFE pack: template skills 1c-ibcmd-pack, 1c-designer-agent, 1c-external-*.
-->

# Register Design Rules

Registers are the spine of any non-trivial 1C configuration; mistakes here are expensive to undo because they are usually wired into document posting, RLS, and reports. This file consolidates the design decisions worth thinking through **before** running the metadata skill.

> **Scope.** This file owns *design* rules. XML / schema mechanics live in `1c-metadata-manage` (`docs/meta-manage.md`). Queries against registers — `std-queries` / `std-query-optimization`; smells — `std-anti-patterns`.

## 1. Choosing the register type

| Register type | Use when | Avoid when |
|---|---|---|
| **РегистрСведений** (Information) | Arbitrary tabular data indexed by dimensions, with optional periodicity. Read-modify-write patterns: settings, mappings, cached lookups, historical attribute values, exchange status, status of long-running operations. | The data is a **delta** that must be summable / aggregated as balances or turnovers — use accumulation. |
| **РегистрНакопления** (Accumulation, "Остатки") | Balances at a point in time (stock, debt, allocation). The register answers "how much is there now / on date X". | The data is per-period turnover only, never asked as a balance — use accumulation type "Обороты" or an information register. |
| **РегистрНакопления (Обороты only)** | Period-based turnover that is never asked as a balance (e.g. sales by period, traffic). | A balance question is realistic — losing balances later costs a full re-design. |
| **РегистрБухгалтерии** (Accounting) | Double-entry bookkeeping with a chart of accounts. | The "double-entry" abstraction is forced where it does not belong — use accumulation. |
| **РегистрРасчета** (Calculation) | Payroll / period-base recalculation with dependencies between charge types. | Anything that is not period-base salary / benefit recalculation. |

Default mental model: *"can a user ask for a balance on a date?"* → accumulation. *"is this just a typed indexed lookup?"* → information register. Anything else → think harder, do not start from accounting / calculation registers by reflex.

## 2. Dimensions

- **Cardinality first.** Place high-cardinality, narrow-filter dimensions first (e.g. `Контрагент`, `Договор`, `Номенклатура`); place low-cardinality ones (`Организация`, `Подразделение`) after. The order affects index usage on virtual-table queries.
- **Stable identity, not free text.** Dimensions must be of reference types (`СправочникСсылка.X`, `ДокументСсылка.X`, `Перечисление.X`, `Дата` for periodic). Strings or numeric codes as dimensions are an anti-pattern — they fork the data on every typo.
- **Periodicity.** Choose the coarsest periodicity that still answers the business question: `НеПериодический` (constants, mappings, current attribute values), `ВПределахСекунды` (default for movements), `ВПределахДня` (rates, status logs), `ВПределахМесяца` / `Год` (planning data). Finer periodicity inflates the table and slows everything.
- **`Ведущее` (Leading) measure** — set on a dimension whose deletion should cascade-delete the register record (e.g. set "leading" on `Контрагент` if records for a deleted counterparty should disappear). Do **not** set "leading" by default — most dimensions are not leading.

## 3. Resources

- **Resources are numeric / quantitative.** For accumulation registers they MUST be summable (`Количество`, `Сумма`, `КоличествоСтрок`). For information registers any type is allowed but stays "the value at this dimension key".
- **One resource — one unit.** Mixing `Сумма` (in different currencies) into one resource is a trap. Either split into per-currency resources or carry the currency as a dimension.
- **Negative values.** For accumulation registers — allowed and meaningful (returns, write-offs). For information registers — usually a code smell except for explicitly signed amounts.

## 4. Attributes

- Attributes are non-aggregable, non-filter data that travels with the record (e.g. `Комментарий`, `НомерЗаказа`). They are not indexed by default; do **not** filter queries by attribute fields in hot paths.
- If you find yourself filtering by an attribute repeatedly — promote it to a dimension.
