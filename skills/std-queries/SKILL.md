---
name: std-queries
description: >-
  Write or review 1C query text, aliases and packages (Запрос, пакет запросов, СКД).
disable-model-invocation: true
---

# 1C query style

Follow [ИТС #std437](https://its.1c.ru/db/v8std/content/437/hdoc).
For complex examples use [query writing](docs/query-writing.md). For speed, indexes or temporary tables add `std-query-optimization`.
Only the main agent may run opt-in COM validation via `1c-query-validate`.

## Writing and review

- Use uppercase keywords. Put clauses such as `ВЫБРАТЬ` and `ИЗ` on separate lines.
- Give fields explicit stable aliases with `КАК` to protect consumers from renames. The implicit alias of `Касса.Валюта.Наименование` is `ВалютаНаименование`, not `Наименование`.
- Comment the purpose of the `Запрос` object, assembly stages, joins, subqueries and unions. Конструктор запросов silently removes comments.
- Keep each generated fragment independently editable in Конструктор запросов. Replace field/table placeholders with `СтрЗаменить` instead of splicing identifiers.
- Include `ПОМЕСТИТЬ` in the template and remove it when optional. Never toggle it by uncommenting `// ПОМЕСТИТЬ`.
- Start a batch with a complete query without a trailing `;`. Insert `;` between fragments or use `СтрСоединить`.

See [ИТС Работа с запросами](https://its.1c.ru/db/v8std/browse/13/-1/26/27) for empty results, `ПОЛНОЕ ВНЕШНЕЕ СОЕДИНЕНИЕ`, `ОБЪЕДИНИТЬ` vs `ОБЪЕДИНИТЬ ВСЕ`, ordering, `ПОДОБНО`, source aliases and counting.
