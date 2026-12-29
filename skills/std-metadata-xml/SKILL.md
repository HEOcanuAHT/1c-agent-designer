---
name: std-metadata-xml
description: >-
  Check 1C XML structure (метаданные, UUID, табличные части, страницы формы).
disable-model-invocation: true
---

# XML review

Use 1c-metadata-manage tools for the target format. Keep UUIDs unique. Check the schema before applying form examples, especially when switching between EDT and Designer XML. Validate edited objects with the matching tool and inspect the resulting diff.

Read the relevant sections before acting. Paths in them resolve from this skill directory.

- [Tabular sections, LineNumber, PagesGroupExtInfo and enabled pages](structure.md)
- [Identity, UUIDs and validation steps](validation.md)
