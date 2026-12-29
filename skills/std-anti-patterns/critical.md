# std-anti-patterns — антипаттерны и ревью

Источник: адаптировано из [comol/ai_rules_1c](https://github.com/comol/ai_rules_1c). Без обязательных MCP.

<!--
Adapted from https://github.com/comol/ai_rules_1c (upstream tools often from Nikolay-Shirokov/cc-1c-skills).
MCP-only gates removed. Dump/load/EPF/CFE pack: template skills 1c-ibcmd-pack, 1c-designer-agent, 1c-external-*.
-->
# 1C Anti-Patterns and Performance Guidelines

> **Ownership.** This file owns the anti-pattern **catalog**: severity, detection hints, before/after fix templates. Normative query rules — `std-queries` / `std-query-optimization`; client-server — `std-client-server`; placement / BSP refs — `std-architecture` → `docs/patterns.md`. On conflict, the owner skill wins — update rules there, examples here.

## Critical Anti-Patterns (Must Fix)

### 1. Query in Loop

**Impact:** O(n) database calls → O(1)
**Severity:** CRITICAL

```bsl
// ❌ CRITICAL: N database calls
Для Каждого Строка Из Данные Цикл
    Запрос = Новый Запрос("ВЫБРАТЬ ... ГДЕ Ссылка = &Ссылка");
    Запрос.УстановитьПараметр("Ссылка", Строка.Ссылка);
    РезультатЗапроса = Запрос.Выполнить();
КонецЦикла;

// ✅ OPTIMIZED: 1 database call
Запрос = Новый Запрос;
Запрос.Текст =
"ВЫБРАТЬ ...
|ГДЕ
|   Ссылка В (&СписокСсылок)";
Запрос.УстановитьПараметр("СписокСсылок",
    Данные.ВыгрузитьКолонку("Ссылка"));
РезультатЗапроса = Запрос.Выполнить();
```

### 2. Direct Attribute Access (Dot Notation)

**Impact:** Loads entire object from database
**Severity:** CRITICAL
**Note:** Project default is a hard ban outside trivial single-call handlers. **[Project rule — stricter than ITS standard]** — ITS allows occasional dot-notation in non-hot code; the project default is to use dedicated БСП methods regardless. See `std-architecture` → `docs/patterns.md` (Data access).

```bsl
// ❌ CRITICAL: Full object load for each attribute
ИНН = Контрагент.ИНН;
КПП = Контрагент.КПП;
Наименование = Контрагент.Наименование;

// ✅ OPTIMIZED: Single targeted query via SSL
Реквизиты = ОбщегоНазначения.ЗначенияРеквизитовОбъекта(
    Контрагент, "ИНН, КПП, Наименование");
ИНН = Реквизиты.ИНН;
КПП = Реквизиты.КПП;
Наименование = Реквизиты.Наименование;
```

**SSL Methods Reference:** See `std-architecture` → `docs/patterns.md` (Data access).

### 3. Subquery in SELECT

**Impact:** N+1 query execution
**Severity:** CRITICAL

```bsl
// ❌ CRITICAL: Subquery executed per row
"ВЫБРАТЬ
|   Заказы.Ссылка,
|   (ВЫБРАТЬ СУММА(Оплаты.Сумма)
|    ИЗ Документ.Оплата КАК Оплаты
|    ГДЕ Оплаты.Заказ = Заказы.Ссылка) КАК СуммаОплат
|ИЗ
|   Документ.Заказ КАК Заказы"

// ✅ OPTIMIZED: Single join with aggregation
"ВЫБРАТЬ
|   Заказы.Ссылка КАК Ссылка,
|   ЕСТЬNULL(Оплаты.СуммаОплат, 0) КАК СуммаОплат
|ИЗ
|   Документ.Заказ КАК Заказы
|       ЛЕВОЕ СОЕДИНЕНИЕ (
|           ВЫБРАТЬ
|               Оплаты.Заказ КАК Заказ,
|               СУММА(Оплаты.Сумма) КАК СуммаОплат
|           ИЗ
|               Документ.Оплата КАК Оплаты
|           СГРУППИРОВАТЬ ПО
|               Оплаты.Заказ) КАК Оплаты
|       ПО Заказы.Ссылка = Оплаты.Заказ"
```

### 3a. Correlated Subquery in WHERE (per-row semi-join)

**Impact:** Subquery executed for every row of the outer source — quadratic on large tables
**Severity:** CRITICAL

```bsl
// ❌ CRITICAL: ИСТИНА В (ВЫБРАТЬ ПЕРВЫЕ 1 …) runs per row
"ВЫБРАТЬ ...
|ИЗ
|   РегистрСведений.ЗначенияПоУмолчанию КАК Значения
|ГДЕ
|   ИСТИНА В (ВЫБРАТЬ ПЕРВЫЕ 1 ИСТИНА
|       ИЗ Справочник.ГруппыДоступа.Пользователи КАК ГП
|       ГДЕ ГП.Ссылка = Значения.ГруппаДоступа
|           И ГП.Пользователь = &Пользователь)"

// ✅ OPTIMIZED: collect the independent set once → index → inner join
"ВЫБРАТЬ РАЗЛИЧНЫЕ ГП.Ссылка КАК ГруппаДоступа
|ПОМЕСТИТЬ ВТ_ГруппыПользователя
|ИЗ Справочник.ГруппыДоступа.Пользователи КАК ГП
|ГДЕ ГП.Пользователь = &Пользователь
|ИНДЕКСИРОВАТЬ ПО ГруппаДоступа
|;
|ВЫБРАТЬ ...
|ИЗ РегистрСведений.ЗначенияПоУмолчанию КАК Значения
|   ВНУТРЕННЕЕ СОЕДИНЕНИЕ ВТ_ГруппыПользователя КАК Группы
|   ПО Группы.ГруппаДоступа = Значения.ГруппаДоступа"
```

Full pattern (incl. join-before-grouping) — `std-query-optimization → Pre-collect and Index Before Join / Group`.
