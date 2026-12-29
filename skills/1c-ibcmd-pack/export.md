## Dump / export

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cIbcmdDump.ps1" `
  -Action dump-full -ProjectRoot "<workspace>"
# непустой src/: сначала согласие пользователя, затем -WipeOutDir
```

| Action | ibcmd | Аналог designer-agent |
|--------|-------|------------------------|
| `dump-full` | `export <dir>` | `dump-full` |
| `dump-update` | `export --sync` | `dump-update` |
| `dump-objects` | invalidate `ConfigDumpInfo` + `--sync` | `dump-objects` (`-listFile`) |
| `load-files` | `import files` (+ list) | `load-changed` |
| `ping` | `export info` | проверка связи |

`-OutDir` — каталог XML (дефолт `src`). Бенчи: `-OutDir .1c/dump-test/ibcmd`.

### Wipe / park (`src/` чистый; `ext/` и `cfe/` снаружи)

Проверено 8.3.23: полный `ibcmd export` требует **пустой** каталог; `export --sync` ломается, если рядом с XML есть посторонние файлы.

Поэтому XML внешек/расширений — в `ext/` и `cfe/`, не в `src/`. README в `src/` не класть.

`Invoke-1cIbcmdDump.ps1`:

| Action | Когда | Что делает |
|--------|-------|------------|
| `dump-full` | `src/` пуст | `export` сразу в `src/` |
| `dump-full` | `src/` не пуст | **стоп**, если нет `-WipeOutDir`. Агент спрашивает пользователя. С флагом: park хвостов старого layout → очистить `src/` → `export` в `src/` → вернуть хвосты. **Без** копии всего дампа через staging |
| `dump-update` | в `src/` есть preserve-хвосты | **Move** в `.1c/ibcmd-dump-park/` → `--sync` в `src/` → вернуть |
| `dump-update` | `src/` чистый | `--sync` сразу в `src/` |
| `dump-objects` | как `dump-update` | сменить `configVersion` в `ConfigDumpInfo` → `--sync` |

`-WipeOutDir` **только** после явного «да» в чате (не `Read-Host`). `-NoStaging` на инкременте пропускает park (может упасть, если в `src/` ещё README/`_ext*`). Designer-agent park не нужен.
