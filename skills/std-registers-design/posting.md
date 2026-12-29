## 8. Posting / reposting

- **`ОбработкаПроведения`** lives in the document's object module. Inside it: lock first, read second, write third (see `std-transactions-locks`). Do not call user dialogs, long-running operations, or external services inside the procedure.
- **`Движения.X.Записывать = Истина`** controls whether the platform writes the in-memory tabular section to the register on commit. Set it once; do not toggle inside loops.
- **Do not modify movements outside `ОбработкаПроведения` / `ОбработкаУдаленияПроведения`.** Direct manipulation of `Движения.X` from external code (e.g. a data processor) bypasses sequencing logic and creates inconsistent data.
- **Re-posting (`ОбработкаЗаполнения` is not it).** For mass re-post operations, use `Документы.X.Выбрать()` + `Записать(РежимЗаписиДокумента.Проведение)` in a transaction-per-document loop with explicit cancellation on errors.
- **`Последовательности`** — when document order matters across documents (delivery before payment, etc.), set up a `Последовательность` rather than relying on insertion order.

## 9. Querying registers

- **Always use the virtual tables** for balance / turnover questions. Do not roll your own aggregation over the physical table.
- **Index dimension filters in metadata**, not in BSL.
- **`ВЫБРАТЬ ПЕРВЫЕ 1 ... УПОРЯДОЧИТЬ ПО ... УБЫВ`** as a "last value" pattern is fine for an information register without periodicity — for periodic registers use `СрезПоследних` instead.
- **Aggregation modes**. For accumulation registers `ВклАгрегаты` and `АгрегатыЭтоПлоский` may already accelerate the query; do not disable aggregates without measurement.

## 10. RLS

- Register access restrictions follow the same RLS pattern as catalogs / documents.
- For registers that join several typical objects via dimensions, the restriction template can become long — extract repeated `И` clauses into a reusable predicate via the БСП access-management subsystem.
- Test the restriction with a non-admin role before merging — admin role bypasses RLS and hides bugs.

## 11. Companion rules

| Concern | File |
|---|---|
| XML / schema mechanics for register objects | `1c-metadata-manage (`docs/meta-manage.md`)` (skill) |
| Query anti-patterns (loops, dot-notation, subselects) | `std-anti-patterns` |
| Authoritative query rules | `std-queries` / `std-query-optimization` |
| Locks during posting | `std-transactions-locks` |
| Reporting against registers (DCS) | `dcs-design.md` |
