## 5. Indexing

- Mark dimensions as `Индексировать` only when they participate in queries / virtual-table parameters that do **not** include all preceding dimensions. The first dimension does not need an explicit index — the platform builds it.
- For information registers used as a lookup by a non-leading dimension subset, mark exactly those dimensions as `Индексировать`. Do not "index everything just in case" — every index slows writes.
- For accounting registers — special handling, see ITS.

## 6. Subordination to a registrar (only for accumulation / accounting / calculation)

- **`Подчинение регистратору` is the default** for accumulation registers — the register is fed by document movements through `ОбработкаПроведения`.
- **`Независимый`** information register without registrar — for data with no source document (settings, mappings, current values).
- **Mixed access mode** for an information register (`Независимый` with registrar) is occasionally useful for status logs; treat as advanced and document the rationale.

## 7. Balances, turnovers, slices

When a register has balances, the platform exposes virtual tables:

| Table | Purpose |
|---|---|
| `Остатки(&Период, Условие)` | Balance at `&Период` for the given filter. |
| `Обороты(&НачалоПериода, &КонецПериода, ..., Условие)` | Turnover within the period. |
| `ОстаткиИОбороты(...)` | Start balance + turnover + end balance in one shot. |
| `СрезПервых(&Период, Условие)` (info reg.) | First record on or after the date. |
| `СрезПоследних(&Период, Условие)` (info reg.) | Last record on or before the date. |

**Filter virtual tables via parameters, not `ГДЕ` after the call** — hard rule (owner: `std-queries` / `std-query-optimization`; catalog: `std-anti-patterns`). Putting the filter into the parameter pushes it into the engine and uses indexes; putting it into `ГДЕ` reads the full virtual table first.
