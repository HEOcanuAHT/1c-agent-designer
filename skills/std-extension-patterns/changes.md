## ПродолжитьВызов() rules

- `&Перед` — `ПродолжитьВызов()` is invoked automatically afterwards. **Do not call manually.**
- `&После` — the original has already executed; `ПродолжитьВызов()` is not used.
- `&ИзменениеИКонтроль` — `ПродолжитьВызов()` is **mandatory** for the original to run. Without it, the original method does **not** execute.

---

## Change markers

Markers are **required** inside `&ИзменениеИКонтроль` to track changes:

| Marker | Purpose |
|--------|---------|
| `#Вставка` / `#КонецВставки` | New code added by the extension |
| `#Удаление` / `#КонецУдаления` | Original code that was replaced |

Markers preserve diff/merge semantics when the base configuration is updated and the extension needs to be re-borrowed.

---

## Constraints on adopted (borrowed) objects

- An adopted object (`ObjectBelonging=Adopted`) is **not a copy** — it is a reference to a base-configuration object brought into the extension's scope so that the extension can attach interceptors and add its own attributes / tabular sections / form elements. The original definition still lives in the base configuration; on a base-configuration update the adopted object is automatically re-read, and the extension is re-applied on top of it.
- You **cannot** delete existing attributes / tabular sections of an adopted object — they belong to the base configuration.
- You **can** add your own attributes / tabular sections (with `{PREFIX}` from ``.1c/project.json``).
- Modules of adopted objects — interceptors only (`&Перед` / `&После` / `&ИзменениеИКонтроль`), no direct edits to the original procedure body.
- Forms of adopted objects — you can add elements, you cannot delete existing ones.

---
