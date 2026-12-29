## 9. Managed locks and deadlock prevention

**Problem.** Missing or incorrect managed locks cause read-write conflicts during posting; inconsistent lock ordering across documents leads to deadlocks.

**Symptom.** Sporadic «Конфликт блокировок при выполнении транзакции», deadlocks under load (especially in document posting), reading uncommitted data, balance inconsistencies after parallel posting.

**Template — set a managed lock before reading register balances during posting:**

```bsl
Процедура ОбработкаПроведения(Отказ, РежимПроведения)

    Блокировка = Новый БлокировкаДанных;

    ЭлементБлокировки = Блокировка.Добавить("РегистрНакопления.ТоварыНаСкладах");
    ЭлементБлокировки.Режим = РежимБлокировкиДанных.Исключительный;
    ЭлементБлокировки.ИсточникДанных = Товары;
    ЭлементБлокировки.ИспользоватьИзИсточникаДанных("Номенклатура", "Номенклатура");
    ЭлементБлокировки.ИспользоватьИзИсточникаДанных("Склад",       "Склад");

    Блокировка.Заблокировать();

    // ... read balances and write movements within the same transaction ...

КонецПроцедуры
```

Headlines of the rules to follow: lock **before** reading; use `Исключительный` for writes and `Разделяемый` only for consistent reads; pass `ИсточникДанных` instead of iterating; lock the register, not the document; never call user dialogs / long-running operations under a transaction; set configuration lock mode to `Управляемый`.

**Authoritative deep-dive — `std-transactions-locks`.** That file covers the full theory: transaction boundaries, implicit vs explicit transactions, lock-ordering contract for the whole project, mass-operation patterns, status-log pattern, and the technological-log diagnostics (`TLOCK` / `TDEADLOCK`). When designing a new posting path or debugging a deadlock — read it first.

**Standard.** ITS: "Управление блокировкой данных в транзакции", "Особенности проведения документов".

---
