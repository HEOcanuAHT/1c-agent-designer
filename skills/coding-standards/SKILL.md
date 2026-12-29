---
name: coding-standards
description: >-
  Select relevant 1C standards for BSL development or review
  (ревью, форма, запрос, проведение, обмен, права).
---

# 1C standards router

Start here for implementation and review. Load only rows relevant to the task or diff. Resolve each named skill at `../<name>/SKILL.md`. See each skill's docs for detailed practices.

| Change | Skills |
|---|---|
| BSL naming, modules, style | std-code-style, 1c-syntax for platform APIs |
| Module regions | std-module-structure |
| Client/server calls and traffic | std-client-server |
| Managed forms, async | 1c-forms, 1c-metadata-manage for Form.xml |
| Query text, Запрос, СКД queries | std-queries, 1c-syntax for syntax and virtual tables |
| Query performance, indexes, ВТ | std-query-optimization |
| COM query validation | 1c-query-validate, main agent only, opt-in |
| Writes, posting, transactions and locks | std-transactions-locks |
| Roles, RLS, ПравоДоступа, privileged mode | std-access-rights |
| Exchange plans, ОбменДанными.Загрузка, EnterpriseData | std-data-exchange |
| Вызов сервера, passwords, Выполнить/Вычислить | std-security |
| Metadata and subsystems | std-metadata, 1c-metadata-manage, std-metadata-xml for XML |
| CFE interception | std-extension-patterns, 1c-external-cfe for pack |
| Reports and СКД design | std-dcs-design, 1c-metadata-manage for skd-* |
| Register design | std-registers-design |
| Performance review | std-anti-patterns |
| Platform pitfalls | std-platform-solutions |
| Code and object placement | std-architecture |
| Журнал регистрации | std-logging |
| HTTP, REST, queues | std-integrations |

Combine relevant rows. For example, a slow form with a query in a loop needs forms, client/server, query optimization and anti-patterns. For new metadata first follow `1c-invariants`.

Review scope, expensive client logic, queries in loops, exchange guards in changed write handlers and embedded secrets.

Skills summarize [ИТС v8std](https://its.1c.ru/db/v8std#browse:13:-1). See [section links](references/its.md) when consulting ИТС with the user's session.
