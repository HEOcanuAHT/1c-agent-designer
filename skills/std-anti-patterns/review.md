## Confidence Scoring (for Reviews)

Rate findings on a scale from 0 to 100:

| Score | Description |
|-------|-------------|
| **0-25** | Low confidence — might be false positive |
| **26-50** | Moderate — worth discussing |
| **51-75** | High — likely real issue |
| **76-100** | Very high — confirmed issue with evidence |

**Report only findings with confidence ≥ 75 for code review, ≥ 50 for architecture review.**

## Quick Reference Checklist

| Anti-Pattern | Severity | Check For |
|--------------|----------|-----------|
| Query in loop | CRITICAL | `Для Каждого` followed by `Новый Запрос` |
| Dot notation | CRITICAL | `.Реквизит` on references |
| Subquery in SELECT | CRITICAL | Nested `ВЫБРАТЬ` in field list |
| Virtual table WHERE | HIGH | Conditions on virtual table results |
| Missing TOP N | HIGH | Large queries without `ПЕРВЫЕ` |
| Multiple server calls | HIGH | Sequential `НаСервере` calls from client |
| &НаСервере misuse | HIGH | Server call not needing form context |
| `Сообщить()` for notifications | HIGH | Direct `Сообщить("...")` instead of `СообщениеПользователю` / `ОбщегоНазначения.СообщитьПользователю` |
| Missing cache | MEDIUM | Repeated expensive calls with same params |
| O(n²) loops | MEDIUM | Nested loops searching for matches |
| Deep nesting | MEDIUM | >4 levels of conditionals/loops |
