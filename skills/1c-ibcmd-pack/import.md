## Load / import (только основная)

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cIbcmdDump.ps1" `
  -Action load-files -ProjectRoot "<workspace>" -ListFile ".1c/load-list.txt"
```

`-ListFile` / `-Objects` — **якоря** выгрузки, не список изменённых файлов. Тот же контракт, что у `dump-objects`: путь относительно `src`/`-OutDir` **или** имя метаданных. Модуль / `Ext/Form.xml` скрипт сводит к объекту; в ibcmd уходит **корневой xml**.

Запрещено класть в ListFile (скрипт срежет, но агент так не пишет):

- `**/Ext/Form.xml`, `**/Ext/Form/Module.bsl`
- `**/Ext/ObjectModule.bsl`, `ManagerModule.bsl` и прочие `**/Ext/*.bsl`

Примеры:

```text
# форма (правили Module.bsl и Form.xml) — одна строка:
Catalogs/АкцииПоМаркетингу/Forms/ФормаЭлементаПредзаказ.xml
# или: Catalog.АкцииПоМаркетингу.Form.ФормаЭлементаПредзаказ
# модуль объекта:
Catalogs/Имя.xml
# или: Catalog.Имя
```

Успех: `OK action=load-files` и `Импорт файлов конфигурации из XML успешно завершен`.
Ошибка `Form.<Имя>.Ext` = в argv попал `Ext/` — баг списка или редьюса, не «форма отсутствует».

На **client-server** открытый Конфигуратор ibcmd `import` не блокирует (в отличие от файловой ИБ).

Скрипт: `infobase config import files --base-dir=…` и **никогда** не делает `apply`. Три файла одной формы → один xml; модуль объекта и форма — **два** xml (`Catalogs/X.xml` + `Catalogs/X/Forms/Y.xml`), родитель форму не подхватывает.

Вручную:

```text
ibcmd infobase config import files ^
  --dbms=MSSQLServer --db-server=<sql> --db-name=<db> ^
  --data=.1c/ibcmd-data --user=<1c> --password=<…> ^
  --base-dir=<src> <file1> <file2> …
```

### Конфиг (client-server)

Один блок `infobase` — agent читает `name`, ibcmd — `dbms`:

```json
"infobase": {
  "type": "ibname",
  "name": "…имя из списка…",
  "dbms": {
    "kind": "MSSQLServer",
    "server": "sql-host",
    "name": "db_name",
    "windowsAuth": true
  }
},
"ibcmd": { "dataDir": ".1c/ibcmd-data" }
```

Файловая: `type: file` + `path` — оба инструмента из одного поля.

Dump вручную:

```text
ibcmd infobase config export ^
  --dbms=MSSQLServer --db-server=<sql> --db-name=<db> ^
  --data=.1c/ibcmd-data --user=<1c> --password=<…> ^
  <outDir>
```

Инкремент: `--sync` (нужен `ConfigDumpInfo.xml` в `<outDir>`).

### Точечная выгрузка / откат файлов (`dump-objects`)

`dump-update` сравнивает ИБ с `configVersion` в `ConfigDumpInfo.xml`, не содержимое файлов. Правки агента на диске без load инкремент **не** затрёт.

Откатить объекты к основной конфигурации ИБ (без полного dump и без git):

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cIbcmdDump.ps1" `
  -Action dump-objects -ProjectRoot "<workspace>" `
  -ListFile ".1c/dump-objects-list.txt"
# или: -Objects "Catalog.Name,Catalog.Name.Form.FormName"
```

`-ListFile` / `-Objects`: пути относительно `src/` (как у load) **или** имена метаданных (`Catalog.Name`, `Catalog.Name.Form.FormName`). Модуль/Form.xml сводятся к содержащему объекту (весь справочник или вся форма).

Как устроено: скрипт меняет `configVersion` перечисленных узлов в `ConfigDumpInfo.xml`, затем тот же `export --sync`, что и `dump-update` (основная конфа, не КБД). При ошибке маркер восстанавливается из `.1c/ConfigDumpInfo.dump-objects.bak`.

Не запускать без явной просьбы откатить: файлы объекта перезапишутся из ИБ.
