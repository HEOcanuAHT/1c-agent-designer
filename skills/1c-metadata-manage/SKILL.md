---
name: 1c-metadata-manage
description: >-
  Edit or validate metadata XML (метаданные, формы, СКД, MXL, роли, подсистемы, заимствование CFE).
---

# Metadata XML

Read `1c-invariants`. For a live dump (src/Configuration.xml) have the user create empty objects in Конфигуратор, then export via `1c-dump` and fill with meta-edit, forms and modules. Preserve Configuration.xml. No meta-compile, role-compile, subsystem-compile, cf-init or cf-edit add-childObject except empty bootstrap or explicit meta-compile after warning.

Use this skill's tools for XML changes (BOM, UUID). Read directly. Manual fixes only for one line or unavailable tooling with std-metadata-xml. Run the relevant *-validate or *-info afterwards. Never apply, update КБД or improvise dump/load. Use 1c-external-epf or 1c-external-cfe for scaffold/pack. CFE applicability requires pack on .1c/ib-ext.

```powershell
powershell.exe -NoProfile -File "<SkillHome>/tools/<tool>/scripts/<script>.ps1" ...
```

SkillHome contains this file. XML stays in workspace src/, cfe/<Name>/ or ext/.

## Read only the relevant domain guide

| Задача | Docs | Tools |
|--------|------|-------|
| Объекты метаданных | [meta-manage.md](docs/meta-manage.md) | `1c-meta-*` |
| Формы | [form-manage.md](docs/form-manage.md), [form-compile-dsl.md](docs/form-compile-dsl.md); layout — `1c-forms` | `1c-form-*` |
| СКД | [skd-manage.md](docs/skd-manage.md) | `1c-skd-*` |
| MXL | [mxl-manage.md](docs/mxl-manage.md) | `1c-mxl-*` |
| Роли | [role-manage.md](docs/role-manage.md) | `1c-role-*` |
| CFE XML borrow/diff/patch | [cfe-manage.md](docs/cfe-manage.md); pack / применимость на `.1c/ib-ext` — `1c-external-cfe` | `1c-cfe-manage` |
| Configuration.xml | [cf-manage.md](docs/cf-manage.md) | `1c-cf-manage` |
| Подсистемы / интерфейс | [subsystem-manage.md](docs/subsystem-manage.md), [interface-manage.md](docs/interface-manage.md) | `1c-subsystem-manage`, `1c-interface-manage` |
| Макеты / справка | [template-manage.md](docs/template-manage.md), [help-manage.md](docs/help-manage.md) | `1c-template-manage`, `1c-help-manage` |
| БСП | [bsp-manage.md](docs/bsp-manage.md), [ssl-patterns.md](docs/ssl-patterns.md) | — |

Knowledge: `std-metadata-xml`, `1c-forms`, `std-extension-patterns`, `std-dcs-design`, `std-registers-design`.
