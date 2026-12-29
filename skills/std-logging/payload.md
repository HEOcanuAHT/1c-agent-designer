## 4. Structured payload

Use `Структура` as the `Данные` argument of `ЗаписьЖурналаРегистрации` whenever the event has any context fields. Plain-string concatenated payloads are not parseable by downstream tooling.

The example assumes `ОрганизацияДокумента` is already available in the calling context. Do not
dereference `СсылкаДокумента` solely to build a log payload.

```bsl
ДанныеСобытия = Новый Структура;
ДанныеСобытия.Вставить("Документ", СсылкаДокумента);
ДанныеСобытия.Вставить("Организация", ОрганизацияДокумента);
ДанныеСобытия.Вставить("Длительность_мс", Длительность);
ДанныеСобытия.Вставить("HTTPСтатус", ОтветHTTP.КодСостояния);

ЗаписьЖурналаРегистрации(
	"Интеграция.ОбменСCRM.Ответ",
	УровеньЖурналаРегистрации.Информация,
	Метаданные.Документы.РеализацияТоваровУслуг,
	СсылкаДокумента,
	"",
	ДанныеСобытия);
```

Fields:

- **`ИмяСобытия`** — the dotted category from §3.
- **`Уровень`** — from §2.
- **`Метаданные`** — the metadata object whose lifecycle the event belongs to. Pass it for posting / write events; omit (`Неопределено`) for cross-cutting events like scheduled-job lifecycle.
- **`ДанныеИсточник`** — the specific reference (document, catalog item). Lets `ОтборЖурналаРегистрации` filter to one entity in one click.
- **`Комментарий`** — short free-text. Use an empty string when `ДанныеСобытия` already carries everything.
- **`Данные`** — the `Структура`. Engine serializes via XDTO and lets downstream parsers read individual fields.

## 5. Error / exception logging

Inside a justified `Попытка / Исключение` block (e.g. transactional control, integration boundary), the error must be written **once** with the full description:

```bsl
Попытка
	ВыполнитьИнтеграционныйЗапрос();
Исключение

	ДанныеОшибки = Новый Структура;
	ДанныеОшибки.Вставить("Подробно", ПодробноеПредставлениеОшибки(ИнформацияОбОшибке()));
	ДанныеОшибки.Вставить("Запрос", СтрокаЗапроса);

	ЗаписьЖурналаРегистрации(
		"Интеграция.ОбменСCRM.Ошибка",
		УровеньЖурналаРегистрации.Ошибка,
		,
		,
		"Не удалось выполнить запрос к CRM.",
		ДанныеОшибки);

	ВызватьИсключение;

КонецПопытки;
```

Rules:

- **`ПодробноеПредставлениеОшибки(ИнформацияОбОшибке())`**, not `КраткоеПредставлениеОшибки()` — short representation drops the stack and the cause.
- **Always re-raise after logging at the integration boundary**, unless the contract is "swallow on this specific error code". Silent log-and-continue is the most common cause of phantom data inconsistencies.
- **Do not double-log.** If an inner handler already wrote a `Уровень.Ошибка` entry, the outer handler logs at most `Уровень.Предупреждение` ("the operation was aborted because <inner cause>") without re-dumping the same `Подробно`.
