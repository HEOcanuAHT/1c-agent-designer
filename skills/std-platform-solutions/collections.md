## 6. Time on the server

**Problem.** Using `ТекущаяДата()` on the server gives different values across cluster nodes and ignores the session time zone.

**Symptom.** Documents with "future" or "past" dates when users work in different time zones; mismatched logs and postings.

**Template.**

```bsl
// On the server - do NOT use
Текущая = ТекущаяДата();

// On the server
Текущая = ТекущаяДатаСеанса();

// On the client - ТекущаяДата() is acceptable, but obtaining it from the server is preferred
```

**Standard.** ITS: "Использование функций для работы с датой и временем".

---

## 7. Searching in collections: choosing by complexity

**Problem.** Linear `Найти()` / `НайтиПоЗначению()` in large collections is O(n) per call; inside a loop you get O(n²).

**Template.**

- Up to ~100 elements — `Найти()` / `НайтиПоЗначению()` is acceptable.
- From ~1000 elements upwards or inside a loop — build an index on `Соответствие` (Map), lookup becomes O(1):

```bsl
ИндексПоИНН = Новый Соответствие;

Для Каждого Строка Из ТаблицаКонтрагентов Цикл
    ИндексПоИНН.Вставить(Строка.ИНН, Строка.Контрагент);
КонецЦикла;

// O(1) lookup in subsequent loops.
Контрагент = ИндексПоИНН.Получить(ИНН);
```

- For frequent multi-key lookups — use `ТаблицаЗначений.Индексы.Добавить("Поле1, Поле2")` + `НайтиСтроки(Структура)` for indexed linear search.

---
