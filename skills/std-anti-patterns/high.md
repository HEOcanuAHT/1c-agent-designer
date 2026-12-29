## High Priority Anti-Patterns

### 4. Virtual Table Filter in WHERE

**Impact:** Full table scan instead of index usage
**Severity:** HIGH

```bsl
// ❌ HIGH: Filter after virtual table calculation
"ВЫБРАТЬ
|   Остатки.Номенклатура КАК Номенклатура,
|   Остатки.КоличествоОстаток КАК Остаток
|ИЗ
|   РегистрНакопления.ТоварыНаСкладах.Остатки() КАК Остатки
|ГДЕ
|   Остатки.Склад = &Склад"

// ✅ OPTIMIZED: Filter in virtual table parameters
"ВЫБРАТЬ
|   Остатки.Номенклатура КАК Номенклатура,
|   Остатки.КоличествоОстаток КАК Остаток
|ИЗ
|   РегистрНакопления.ТоварыНаСкладах.Остатки(, Склад = &Склад) КАК Остатки"
```

### 5. Missing ПЕРВЫЕ N

**Impact:** Loads all records when only subset needed
**Severity:** HIGH

```bsl
// ❌ HIGH: Loads all records
"ВЫБРАТЬ
|   Контрагенты.Ссылка КАК Ссылка
|ИЗ
|   Справочник.Контрагенты КАК Контрагенты"

// ✅ OPTIMIZED: Limit at query level
"ВЫБРАТЬ ПЕРВЫЕ 10
|   Контрагенты.Ссылка КАК Ссылка
|ИЗ
|   Справочник.Контрагенты КАК Контрагенты
|
|УПОРЯДОЧИТЬ ПО
|   Контрагенты.Наименование"
```

Always pair `ПЕРВЫЕ N` with `УПОРЯДОЧИТЬ ПО` — without an explicit ordering the returned subset is non-deterministic and may differ between runs and DBMS engines.

### 5a. Unindexed Temp Table in Join or Union

**Impact:** Scan of the temp table per joined row; expensive dedup in `ОБЪЕДИНИТЬ`
**Severity:** HIGH

A temp table has no indexes by default. If it later participates in a `СОЕДИНЕНИЕ` (worst case), an `ОБЪЕДИНИТЬ` dedup, or a `В (ВЫБРАТЬ …)` filter — it must be created with `ИНДЕКСИРОВАТЬ ПО` on the join / dedup keys. Index the **2–3 most selective fields**, not the whole column list.

```bsl
// ❌ HIGH: ВТ joined in the next batch, no index
"ВЫБРАТЬ ... ПОМЕСТИТЬ ВТ_Ключи ИЗ &Таблица КАК Т"

// ✅ OPTIMIZED
"ВЫБРАТЬ ... ПОМЕСТИТЬ ВТ_Ключи ИЗ &Таблица КАК Т
|ИНДЕКСИРОВАТЬ ПО
|   Номенклатура, Склад"
```

Mandatory cases and the selectivity guidance — `std-query-optimization → Temporary Table Indexing`.

### 6. Excessive Client-Server Calls

**Impact:** Network overhead, context serialization
**Severity:** HIGH

```bsl
// ❌ HIGH: Multiple server calls
&НаКлиенте
Процедура Обработать(Команда)
    Данные1 = ПолучитьДанные1НаСервере();
    Данные2 = ПолучитьДанные2НаСервере();
    Данные3 = ПолучитьДанные3НаСервере();
КонецПроцедуры

// ✅ OPTIMIZED: Single server call
&НаКлиенте
Процедура Обработать(Команда)
    ВсеДанные = ПолучитьВсеДанныеНаСервере();
КонецПроцедуры

&НаСервереБезКонтекста
Функция ПолучитьВсеДанныеНаСервере()
    Результат = Новый Структура;
    Результат.Вставить("Данные1", ПолучитьДанные1());
    Результат.Вставить("Данные2", ПолучитьДанные2());
    Результат.Вставить("Данные3", ПолучитьДанные3());
    Возврат Результат;
КонецФункции
```

### 7. Using &НаСервере Instead of &НаСервереБезКонтекста

**Impact:** Unnecessary form context transfer
**Severity:** HIGH

```bsl
// ❌ HIGH: Transfers full form context
&НаСервере
Функция ПолучитьДанныеНаСервере()
    Возврат ВыполнитьЗапрос();
КонецФункции

// ✅ OPTIMIZED: No context transfer
&НаСервереБезКонтекста
Функция ПолучитьДанныеНаСервере(Параметры)
    Возврат ВыполнитьЗапрос(Параметры);
КонецФункции
```

### 7a. Using `Сообщить()` for User Notifications

**Impact:** Bypasses the platform's user-message subsystem; messages are not bound to form fields, are not collected by long-running operations, and behave inconsistently between thin / web / mobile clients.
**Severity:** HIGH
**Source rule:** `std-code-style → "Forbidden Calls and Constructs"` ("`Сообщить()` for user notifications is **PROHIBITED**").

```bsl
// ❌ HIGH: legacy global call, not bound to form fields, lost in long-running ops
Сообщить("Контрагент не указан");

// ✅ OPTIMIZED (server): proper user-message subsystem, can target a form field
Сообщение = Новый СообщениеПользователю;
Сообщение.Текст = НСтр("ru = 'Контрагент не указан'");
Сообщение.Поле = "Объект.Контрагент";
Сообщение.УстановитьДанные(ОбъектДляФормы);
Сообщение.Сообщить();

// ✅ OPTIMIZED (БСП wrappers — preferred when БСП is available)
ОбщегоНазначения.СообщитьПользователю(
    НСтр("ru = 'Контрагент не указан'"), , "Объект.Контрагент");
// On the client:
ОбщегоНазначенияКлиент.СообщитьПользователю(
    НСтр("ru = 'Контрагент не указан'"), , "Объект.Контрагент");
```
