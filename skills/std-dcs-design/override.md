## 5. Programmatic override

For non-trivial reports the canonical pattern is **programmatic override of the composition** — not editing the schema for each report variant. Hook points in priority order:

1. **`ПриКомпоновкеРезультата`** (object module of the report) — preferred. Modify the composition before / after the standard composer runs.
2. **`ПриЗагрузкеПользовательскихНастроекНаСервере` / `ПриЗагрузкеНастроекНаСервере`** — programmatic setting injection (filters, parameters) at form load.
3. **`КомпоновщикНастроек.Настройки`** — direct manipulation of the settings tree.

Pattern for programmatic filter injection (full template — error handling, structured logging, no double-output on the standard handler):

```bsl
Процедура ПриКомпоновкеРезультата(ДокументРезультат, ПараметрыВывода, СтандартнаяОбработка)

	// We render the result ourselves; the platform must NOT also run the default composition.
	СтандартнаяОбработка = Ложь;

	КомпоновщикНастроек.ЗагрузитьНастройки(СхемаКомпоновкиДанных.НастройкиПоУмолчанию);
	УстановитьПараметр("Период",       ПериодОтчета);
	УстановитьФильтр("Организация",    Организация);

	Попытка

		МакетКомпоновки = Новый КомпоновщикМакетаКомпоновкиДанных().Выполнить(
			СхемаКомпоновкиДанных, КомпоновщикНастроек.Настройки, , , Тип("ГенераторМакетаКомпоновкиДанных"));

		ПроцессорКомпоновки = Новый ПроцессорКомпоновкиДанных;
		ПроцессорКомпоновки.Инициализировать(МакетКомпоновки);

		ПроцессорВывода = Новый ПроцессорВыводаРезультатаКомпоновкиДанныхВТабличныйДокумент;
		ПроцессорВывода.УстановитьДокумент(ДокументРезультат);
		ПроцессорВывода.Вывести(ПроцессорКомпоновки);

	Исключение

		ДанныеОшибки = Новый Структура;
		ДанныеОшибки.Вставить("Отчет",     Метаданные().Имя);
		ДанныеОшибки.Вставить("Период",    ПериодОтчета);
		ДанныеОшибки.Вставить("Подробно",  ПодробноеПредставлениеОшибки(ИнформацияОбОшибке()));

		ЗаписьЖурналаРегистрации(
			"Отчет." + Метаданные().Имя + ".Ошибка",
			УровеньЖурналаРегистрации.Ошибка,
			Метаданные(),
			,
			НСтр("ru = 'Не удалось сформировать отчет.'"),
			ДанныеОшибки);

		ВызватьИсключение;

	КонецПопытки;

КонецПроцедуры
```

Notes:

- `СтандартнаяОбработка = Ложь` is set **before** the `Попытка` block — if a handler exits via `ВызватьИсключение` mid-render, the platform must not silently fall back to the default composition and produce a half-baked second document.
- Logging follows `skill `std-logging` §3-§5`: dotted event name (`Отчет.<Имя>.Ошибка`), structured `Данные = Структура`, `ПодробноеПредставлениеОшибки` (not `КраткоеПредставлениеОшибки`), and re-raise so the caller still sees the failure.
- `УстановитьПараметр` and `УстановитьФильтр` are project-local helpers — extract them into the report's manager module to keep the override compact.
