## 4. UID / UUID — must be globally unique

All UIDs and UUIDs of new metadata objects, attributes, tabular sections must be **globally unique** across the configuration.

- Generate each UUID separately via `[guid]::NewGuid()` (PowerShell) or `uuid.uuid4()` (Python).
- Never reuse a UUID by copy-paste.
- Never use placeholder / sequential UUIDs (`a1b2c3d4...`, `b2c3d4e5...`).
- After bulk metadata generation, run a duplicate-UUID check across the source tree.

Do not add objects by rewriting `Configuration.xml` / `ChildObjects`. Stub comes from Designer dump (skill `1c-invariants`). Fill via `meta-edit`.

---

## 5. Validation hook

Whenever editing metadata XML by hand, after the change run:

- `*-validate` scripts from skill `1c-metadata-manage` (form-validate / meta-validate / …).
- Then a sanity check via `1c-metadata-manage/tools/1c-meta-validate/scripts/meta-validate.ps1`.

This catches structural issues (missing required elements, wrong type names, broken references) before they reach the platform.
