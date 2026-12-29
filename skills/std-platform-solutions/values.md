# std-platform-solutions — ловушки платформы

Источник: адаптировано из [comol/ai_rules_1c](https://github.com/comol/ai_rules_1c). Без обязательных MCP.

<!--
Adapted from https://github.com/comol/ai_rules_1c (upstream tools often from Nikolay-Shirokov/cc-1c-skills).
MCP-only gates removed. Dump/load/EPF/CFE pack: template skills 1c-ibcmd-pack, 1c-designer-agent, 1c-external-*.
-->

# Platform Cases & Fix Templates

Each case follows the schema: **problem → symptom → correct template → reference to ITS standard or short rationale**.

---

## 1. Checking values for emptiness

**Problem.** Wrong predicate causes false positives on empty references, uninitialized variables, and attributes with default values.

**Symptom.** Conditions like `Если Контрагент <> Неопределено` skip empty refs `Справочники.Контрагенты.ПустаяСсылка()`; `Если ЗначениеЗаполнено(Реквизит)` on a form may return `Истина` for a freshly initialized composite reference.

**Template.**

```bsl
// Universal "non-empty" check for any value type.
Если ЗначениеЗаполнено(Контрагент) Тогда
    // ...
КонецЕсли;
```

For form attributes with reference or composite types — first copy the value to a local variable and check that, to avoid repeated platform property access:

```bsl
ТекущийКонтрагент = Объект.Контрагент;

Если ЗначениеЗаполнено(ТекущийКонтрагент) Тогда
    // ...
КонецЕсли;
```

**Standard.** ITS: "Использование функции ЗначениеЗаполнено".

---
