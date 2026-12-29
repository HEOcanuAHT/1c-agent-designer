## Pack (XML → .cf)

Пакетно получить `.cf` из hierarchical XML **без EDT**.
Служебная ИБ может быть пустой файловой без пользователя — тогда auth **не** спрашивать.

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cIbcmdPack.ps1" -Action pack -ProjectRoot "<workspace>"
```

| Action | Что |
|--------|-----|
| `pack` | ensure IB → import → apply (если включено) → save `.cf` |
| `pack-delta` | git diff → урезанный XML → import → save |
| `ensure-ib` / `import` / `save-cf` | по шагам |

`pack.apply: true` здесь допустим — это **служебная** ИБ для сборки cf, не продуктовый dump/load.

Env: `1C_IBCMD`, `1C_IB_PATH`, `1C_IB_USER`, `1C_IB_PASSWORD`, `1C_DB_USER`, `1C_DB_PASSWORD`.
