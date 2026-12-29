## Команды

`SkillHome` = каталог этого SKILL.md. `-ProjectRoot` = workspace.

```powershell
…\Invoke-1cDesignerAgent.ps1 -Action dump-full -ProjectRoot "<workspace>"
…\Invoke-1cDesignerAgent.ps1 -Action load-changed -ProjectRoot "<workspace>" -BaseRef main
```

| Action | Что |
|--------|-----|
| `dump-full` | полная выгрузка |
| `dump-update` | инкремент vs ConfigDumpInfo |
| `dump-objects` | точечная выгрузка / откат файлов объекта из ИБ (`-ListFile` / `-Objects`) |
| `load-changed` | git → `-listFile` → load |
| `ping` | проверить designer + auth |

## AgentMode и каталог `0\`

AgentMode всегда работает из `AgentBaseDir\<userDir>` (часто `0\`, см. `agentbasedir.json`).
Скрипт передаёт `--dir=../src` и `--list-file=../.1c/...`, чтобы XML писались/читались в реальный `src/` репозитория, а не в `0\src\`.
Папку `0\` и `agentbasedir.json` лучше держать в `.gitignore`.
