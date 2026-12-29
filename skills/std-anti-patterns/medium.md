## Medium Priority Anti-Patterns

### 7b. Redundant РАЗЛИЧНЫЕ (union / grouping already deduplicates)

**Impact:** Extra sort/group passes over the same data
**Severity:** MEDIUM

`ОБЪЕДИНИТЬ` (without `ВСЕ`) collapses duplicates over the combined result — `РАЗЛИЧНЫЕ` inside its operands is dead weight. `РАЗЛИЧНЫЕ` together with `СГРУППИРОВАТЬ ПО` over the same fields is equally redundant. When duplicates are impossible, use `ОБЪЕДИНИТЬ ВСЕ` and drop the dedup entirely.

```bsl
// ❌ MEDIUM: triple dedup — РАЗЛИЧНЫЕ in both operands + union collapse
"ВЫБРАТЬ РАЗЛИЧНЫЕ ... ИЗ ВТ_Движения
|ОБЪЕДИНИТЬ
|ВЫБРАТЬ РАЗЛИЧНЫЕ ... ИЗ РегистрНакопления.Запасы"

// ✅ OPTIMIZED: single dedup by the union itself
"ВЫБРАТЬ ... ИЗ ВТ_Движения
|ОБЪЕДИНИТЬ
|ВЫБРАТЬ ... ИЗ РегистрНакопления.Запасы"
```

Details — `std-query-optimization → No РАЗЛИЧНЫЕ inside ОБЪЕДИНИТЬ operands`.

### 8. Missing Caching

**Impact:** Repeated expensive operations
**Severity:** MEDIUM

```bsl
// ❌ MEDIUM: Same calculation repeated
Для Каждого Строка Из ТаблицаДанных Цикл
    Курс = ПолучитьКурсВалюты(Строка.Валюта, Строка.Дата);
КонецЦикла;

// ✅ OPTIMIZED: Cache results
КэшКурсов = Новый Соответствие;

Для Каждого Строка Из ТаблицаДанных Цикл

    Ключ = Строка.Валюта + "|" + Формат(Строка.Дата, "ДФ=yyyyMMdd");
    Курс = КэшКурсов.Получить(Ключ);

    Если Курс = Неопределено Тогда
        Курс = ПолучитьКурсВалюты(Строка.Валюта, Строка.Дата);
        КэшКурсов.Вставить(Ключ, Курс);
    КонецЕсли;

КонецЦикла;
```

### 9. O(n²) Algorithm

**Impact:** Quadratic growth in comparisons and execution time as both collections grow
**Severity:** MEDIUM

```bsl
// ❌ MEDIUM: O(n²) nested loop search
Для Каждого Строка1 Из Таблица1 Цикл
    Для Каждого Строка2 Из Таблица2 Цикл
        Если Строка1.Ключ = Строка2.Ключ Тогда
            // Process match
        КонецЕсли;
    КонецЦикла;
КонецЦикла;

// ✅ OPTIMIZED: O(n) with Map lookup
ИндексТаблицы2 = Новый Соответствие;
Для Каждого Строка2 Из Таблица2 Цикл
    ИндексТаблицы2.Вставить(Строка2.Ключ, Строка2);
КонецЦикла;

Для Каждого Строка1 Из Таблица1 Цикл
    Строка2 = ИндексТаблицы2.Получить(Строка1.Ключ);
    Если Строка2 <> Неопределено Тогда
        // Process match
    КонецЕсли;
КонецЦикла;
```

### 10. Deep Nesting

**Impact:** Poor readability, hard to maintain
**Severity:** MEDIUM

```bsl
// ❌ MEDIUM: Deep nesting (>4 levels)
Если Условие1 Тогда
    Если Условие2 Тогда
        Если Условие3 Тогда
            Если Условие4 Тогда
                // Logic
            КонецЕсли;
        КонецЕсли;
    КонецЕсли;
КонецЕсли;

// ✅ OPTIMIZED: Early returns
Если НЕ Условие1 Тогда
    Возврат;
КонецЕсли;

Если НЕ Условие2 Тогда
    Возврат;
КонецЕсли;

Если НЕ Условие3 Тогда
    Возврат;
КонецЕсли;

Если НЕ Условие4 Тогда
    Возврат;
КонецЕсли;

// Logic
```
