# /// script
# requires-python = ">=3.10"
# dependencies = ["PyYAML>=6,<7"]
# ///
"""Audit this migration against the pilot. Run from the repository root."""
import argparse
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
from zipfile import ZipFile

import yaml


def read(path):
    return path.read_text(encoding="utf-8-sig")


def parse(text):
    start, header, body = text.split("---\n", 2)
    assert not start
    return yaml.safe_load(header), body


def links(text):
    return [s for s in re.findall(r"\]\(([^)#\s]+)", text) if ":" not in s]


def normalize(text):
    return [line.rstrip() for line in text.splitlines() if line.strip()]


parser = argparse.ArgumentParser()
parser.add_argument("package", type=Path, help="Unpacked Codex marketplace")
parser.add_argument("--base", default="a41e179")
args = parser.parse_args()
package = args.package / "plugins/1c-agent-designer"
archive = ZipFile(BytesIO(subprocess.check_output(
    ["git", "archive", "--format=zip", args.base, "skills", ".cursor-plugin", "rules",
     "commands", "agents", "mcp.json"])))
manifest = json.loads(read(Path(".cursor-plugin/plugin.json")))
for key in ("skills", "commands", "rules", "agents", "mcpServers"):
    assert Path(manifest[key]).exists(), key
source = Path(manifest["skills"])
files = sorted(source.glob("*/SKILL.md"))
assert len(files) == 33
old_files = set(archive.namelist())
for name in old_files:
    if name.endswith("/") or name.endswith("/SKILL.md"):
        continue
    assert Path(name).read_bytes().replace(b"\r\n", b"\n") == archive.read(name).replace(b"\r\n", b"\n"), name

moved = documents = changed = 0
for path in files:
    prior = archive.read(path.as_posix()).decode("utf-8-sig").replace("\r\n", "\n")
    old_meta, old_body = parse(prior)
    meta, body = parse(read(path))
    name = path.parent.name
    assert name == meta["name"] == old_meta["name"]
    assert meta.get("disable-model-invocation") == old_meta.get("disable-model-invocation"), name
    assert {k: v for k, v in meta.items() if k != "description"} == {
        k: v for k, v in old_meta.items() if k != "description"}, name
    changed += prior != read(path)
    parts = [path.with_name(s) for s in links(body) if "/" not in s and s.endswith(".md")
             and (path.parent / s).as_posix() not in old_files]
    if parts:
        assert normalize(old_body) == normalize("\n".join(map(read, parts))), name
        moved += 1
        documents += len(parts)
    for base in (Path("."), package):
        for f in [path, *parts]:
            doc = read(base / f)
            assert doc.count(chr(96) * 3) % 2 == 0, f
            for target in links(doc):
                assert (base / f.parent / target).is_file(), (base, f, target)
            if base == package:
                assert not re.search(r"TodoWrite|AwaitShell|block_until_ms|/implementer", doc), f
        cfg, _ = parse(read(base / path))
        assert cfg["name"] == name and cfg["description"].strip(), name
        if base == package:
            assert "disable-model-invocation" not in cfg
            if meta.get("disable-model-invocation"):
                policy = yaml.safe_load(read(base / path.parent / "agents/openai.yaml"))
                assert policy["policy"]["allow_implicit_invocation"] is False
assert (changed, moved, documents) == (28, 22, 66), (changed, moved, documents)
print(f"Verified {changed} revised skills, {moved} complete bodies in {documents} linked documents.")
