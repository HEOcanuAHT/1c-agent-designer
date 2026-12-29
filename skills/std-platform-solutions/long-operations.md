## 2. Long-running operations

**Problem.** Direct background-job calls bypassing the БСП "Long-running operations" subsystem leave the UI without progress, no cancel handling, and no result serialization.

**Symptom.** Hanging client, no progress indication, "Cancel" button does nothing, result is lost on network drops.

**Template.** Use `ДлительныеОперации.ВыполнитьФункцию` with the correct method-name format:

```bsl
// On the server.
Параметры = Новый Структура;
Параметры.Вставить("ДатаНачала", ДатаНачала);
Параметры.Вставить("ДатаОкончания", ДатаОкончания);

ДлительнаяОперация = ДлительныеОперации.ВыполнитьФункцию(
    ПараметрыВыполнения,
    "Отчеты.ПродажиПоПериоду.СформироватьДанныеНаСервере",
    Параметры);
```

- `ИмяВыполняемогоМетода` format: `ИмяОбщегоМодуля.ИмяФункции` or `Тип.ИмяОбъекта.ИмяМетода` (no `ОбщийМодуль.` prefix).
- On the client, hook `ДлительныеОперацииКлиент.ОжидатьЗавершение` to poll status.
- Do NOT pass into a background job a temporary-storage address bound to the form session — pass serializable parameters; if needed, place the result into temporary storage from inside the job.

**Standard.** БСП: "Long-running operations" subsystem.

---

## 3. Temporary storage: correct functions

**Problem.** Using `ВременноеХранилище` as if it were an object instead of platform-level global functions.

**Symptom.** Error: «Метод объекта не обнаружен (Поместить)».

**Template.**

```bsl
// Wrong
Адрес = ВременноеХранилище.Поместить(Данные, УникальныйИдентификатор);
Данные = ВременноеХранилище.Получить(Адрес);

// Correct - platform global functions
Адрес = ПоместитьВоВременноеХранилище(Данные, УникальныйИдентификатор);
Данные = ПолучитьИзВременногоХранилища(Адрес);
```

**Standard.** Platform syntax assistant.

---
