---
name: 1c-external-epf
description: >-
  Create, unpack, extract or pack external 1C data processors (.epf).
  Внешняя обработка, создай внешку, вынеси обработку, разбери или собери EPF.
---

# External data processors

Start with `1c-invariants`. Scope excludes reports (.erf). Use `coding-standards` and relevant std-* skills. Follow `std-metadata` for names without «Обработка».

## Choose the workflow

The main agent owns scaffold, dump, extract and pack per `1c-orchestrator`. Only file edits may go to `/implementer`.

- New: resolve name and optional synonym, scaffold from `templates/minimal`, edit BSL/forms, pack, return the output path.
- Uploaded file: save under `.1c/incoming/`, dump to XML, edit as requested. Repack on request.
- Extract: copy `src/DataProcessors/<Name>` to ext, convert the root to ExternalDataProcessor, edit and pack. Keep the original unless the user explicitly requests deletion.
- Existing XML: pack by name or `-RootXml`. Check `.1c/ext-*.log` on failure. For extraction issues fix metadata or suggest dumping a .epf exported by Конфигуратор.

SkillHome contains this SKILL.md. Pass the configuration workspace as ProjectRoot.

```powershell
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cExternalEpf.ps1" -Action scaffold -Name "СписокЗависшихЗадач" -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cExternalEpf.ps1" -Action dump -EpfPath "<workspace>\.1c\incoming\file.epf" -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cExternalEpf.ps1" -Action extract-from-config -Name "Сверка" -ProjectRoot "<workspace>"
powershell -NoProfile -File "<SkillHome>/scripts/Invoke-1cExternalEpf.ps1" -Action pack -Name "Сверка" -ProjectRoot "<workspace>"
```

Examples are alternatives. Use the same name throughout a workflow.

## Files

Read `.1c/project.json` and local auth overrides in `project.local.json` per `.1c/project.json.example`. Reuse platformVersion and designer settings from configuration dump/load.

- Track Hierarchical XML in `ext.dir` (default `ext/`): `<Name>.xml`, `<Name>/Ext/ObjectModule.bsl`, `<Name>/Forms/`.
- Keep external files outside /LoadConfigFromFiles. Avoid src/DataProcessors unless explicitly requested. Designer-agent still filters src/_extDataProcessors.
- Output is `ext.artifacts` (default `artifacts/ext/<Name>.epf`). Never commit .epf or artifacts/.

## Database boundaries

Scaffold and extract are offline. Dump and pack require main metadata for cfg:* types. Use only the shared CFE/EPF service database for Designer /DumpExternal… and /LoadExternal… operations. Never target, wipe or apply the project ИБ. For EPF never apply or update-db-cfg even on the service ИБ. The CFE-only compatibility exception belongs to `1c-external-cfe`.

Ask the owner to close Конфигуратор if it holds the service database or a required file source. Never terminate it. Unless `ext.serviceIb.enabled` is false, dump/pack prepare the database automatically via `1c-runtime/scripts/Common-ServiceIb.ps1`. If disabled, verify a safe service target before proceeding.

1. Create `.1c/ib-ext` with dataDir `.1c/ib-ext-data` when missing or stale. `-RefreshServiceIb` forces recreation of the service copy only.
2. For client/server (infobase.dbms server and name) or file (1Cv8.1CD) sources, config save → temporary .cf under %TEMP%\1c-agent-designer → config load without apply. Remove the temporary file in finally. The rebuild stamp uses src/Configuration.xml but metadata comes from the live database and may differ from src.
3. Only without a live source, fall back to XML config import from src. Large imports may stall. Do not copy src, change .cursorignore or hide ConfigDumpInfo.xml to bypass this.

For standalone «собери служебную ИБ» use only:

```powershell
powershell -NoProfile -File "<SkillHome>/../1c-runtime/scripts/Invoke-1cServiceIb.ps1" -Action ensure -ProjectRoot "<workspace>"
```

Never use scratch scripts, Ensure-ServiceIb via -Command or Invoke-1cValidateQuery.ps1 -Action ensure (applies changes).
