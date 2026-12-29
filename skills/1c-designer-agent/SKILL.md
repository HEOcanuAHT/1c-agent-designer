---
name: 1c-designer-agent
description: >-
  Designer AgentMode XML sync, SSH and locks (Конфигуратор, выгрузка, загрузка изменений).
disable-model-invocation: true
---

# Designer AgentMode

Read `1c-invariants`. Use `1c-dump` with `-Tool agent` for main configuration XML only. Never apply КБД, check out or submit repository objects automatically. Keep credentials out of logs. Main agent only.

Read the workflow and operation rules before running commands. Distinguish incremental export from Git-based import. Preserve Ext/ entries required by Designer. On file locks report the ИБ and PID and ask the owner to close Конфигуратор. Never kill user processes.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Modes, Git diff, credentials and configuration](workflow.md)
- [PowerShell commands and AgentMode directory](commands.md)
- [Mandatory rules, SSH errors, completion and file locks](operations.md)
