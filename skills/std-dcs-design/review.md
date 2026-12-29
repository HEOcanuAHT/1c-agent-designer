## 6. RLS interaction

- DCS queries run under the user's roles by default; any restriction `ОграничениеДоступа` of the involved metadata objects applies.
- If a report intentionally needs full visibility (regulatory reports for accounting / payroll), wrap the composition in `УстановитьПривилегированныйРежим(Истина)` **only** in the `ПриКомпоновкеРезультата` handler, and always pair it with `УстановитьПривилегированныйРежим(Ложь)` in a `Попытка`/`КонецПопытки` even if the inner code is supposed to be safe. Document the reason inline.
- Do not silently widen visibility — every privileged-mode use must be justified in the report's description or PRD.

## 7. Performance checklist

- **Indexed filter fields** — every parameter pushed into a query `ГДЕ` must hit an index. Check via the configurator's "Анализ производительности" or `СтруктураХраненияБазыДанных`.
- **Virtual tables** — filter through parameters (`Остатки(&Период, Условие)`), never through `ГДЕ` after the virtual call. Hard rule (owner: `std-queries` / `std-query-optimization`; catalog: `std-anti-patterns`).
- **`ПЕРВЫЕ N`** when the report is paginated or "top-N" by nature — push the limit into the query, not into the row-formatting hook.
- **Avoid `ВЫРАЗИТЬ` on the left side of `ГДЕ`** — it disables index usage.
- **`Объект`-typed datasets** that pull large `ТаблицаЗначений` from BSL are the most common performance trap; consider materializing into a temporary information register if the data must be reused.

## 8. Companion rules

| Concern | File |
|---|---|
| XML / schema mechanics for `.dcs` | `1c-metadata-manage (`docs/skd-manage.md`)` (skill) |
| Query anti-patterns | `std-anti-patterns` |
| Authoritative query rules | `std-queries` / `std-query-optimization` |
| Long-running report execution | `std-platform-solutions §2 → "Long-running operations"` |
| Register design (data side) | skill `std-registers-design` |
