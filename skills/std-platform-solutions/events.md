## 4. Transactions in event handlers

**Problem.** Nested transactions in `ПередЗаписью` / `ПриЗаписи` of an object lead to a double `НачалоТранзакции` and unexpected rollback behavior.

**Symptom.** "Транзакция не активна" on rollback, partially saved data on inner errors, cross-session locks.

**Template.** In object-write event handlers **do not open your own transaction** — the platform has already opened one. If an outer transaction is required, open it in the calling code; inside the handler, use `ТранзакцияАктивна()` only for diagnostic checks if needed.

```bsl
// In the calling code that invokes Записать().
НачалоТранзакции();

Попытка
    Документ.Записать(РежимЗаписиДокумента.Проведение);
    ЗафиксироватьТранзакцию();
Исключение
    ОтменитьТранзакцию();
    ВызватьИсключение;
КонецПопытки;
```

**Standard.** ITS: "Использование транзакций".

---

## 5. Copying objects and tabular sections

**Problem.** Calling a non-existent or wrong method `Копия()` instead of `Скопировать()`.

**Symptom.** "Метод объекта не обнаружен", lost rows of tabular sections when manually copying via a loop.

**Template.**

```bsl
// Value table.
КопияТаблицы = ИсходнаяТаблица.Скопировать();

// Structure.
КопияСтруктуры = Новый Структура;
Для Каждого КлючИЗначение Из ИсходнаяСтруктура Цикл
    КопияСтруктуры.Вставить(КлючИЗначение.Ключ, КлючИЗначение.Значение);
КонецЦикла;

// Document as a brand new object.
НовыйДокумент = Документы.РеализацияТоваровУслуг.СоздатьДокумент();
ЗаполнитьЗначенияСвойств(НовыйДокумент, ИсходныйДокумент, , "Номер,Дата,ПометкаУдаления,Проведен");
НовыйДокумент.Товары.Загрузить(ИсходныйДокумент.Товары.Выгрузить());
```

**Note.** For documents, you must clear `Номер`, `Дата`, `ПометкаУдаления`, `Проведен` — otherwise the platform may try to overwrite the source.

---
