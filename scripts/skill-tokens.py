# /// script
# requires-python = ">=3.10"
# dependencies = ["tiktoken>=0.9,<1", "PyYAML>=6,<7"]
# ///
"""Measure skill text, not API billing or total session context."""
import argparse
import json
from pathlib import Path
import subprocess
import tiktoken
import yaml

root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument("--base", default="1ef43db")
parser.add_argument("--package", type=Path)
parser.add_argument("--previous", type=Path)
parser.add_argument("--output", type=Path)
args = parser.parse_args()
enc = tiktoken.get_encoding("o200k_base")
pilot = "1c-invariants 1c-dump 1c-external-epf coding-standards std-queries".split()


def tokens(text):
    return len(enc.encode_ordinary(text))


def measure(text):
    text = text.lstrip("\ufeff").replace("\r\n", "\n")
    meta = yaml.safe_load(text.split("---\n", 2)[1])
    return {"description": tokens(meta["description"]), "file": tokens(text)}


def collect(folder):
    return {f.parent.name: measure(f.read_text(encoding="utf-8"))
            for f in sorted((folder / "skills").glob("*/SKILL.md"))}


def git(*params):
    return subprocess.check_output(["git", *params], cwd=root).decode("utf-8")


def compare(before, after):
    result = {}
    for key, names in [("all", list(after)), ("pilot", pilot), ("remaining", sorted(set(after) - set(pilot)))]:
        result[key] = {field: [sum(table[n][field] for n in group)
                               for table, group in [(before, list(before) if key == "all" else names),
                                                    (after, names)]]
                       for field in ("description", "file")}
    result["before"] = before
    result["after"] = after
    return result


paths = git("ls-tree", "-r", "--name-only", args.base, "--", "skills").splitlines()
base = {Path(p).parent.name: measure(git("show", args.base + ":" + p))
        for p in paths if p.endswith("/SKILL.md") and p.count("/") == 2}
report = {"encoding": enc.name, "base": args.base, "source": compare(base, collect(root)),
          "its_reference": tokens((root / "skills/coding-standards/references/its.md").read_text(encoding="utf8"))}
# Examples cover a single skill and the guides needed for that task. Excludes tools and chat.
routes = {
    "form_regions": ("std-module-structure", ["form"], []),
    "log_redaction": ("std-logging", ["privacy"], []),
    "epf_jobs": ("std-platform-solutions", ["jobs"], ["references/section-10"]),
    "cf_pack": ("1c-ibcmd-pack", ["cli", "pack", "results"], ["references/section-3"]),
    "cfe_pack": ("1c-external-cfe", ["service", "operations"], []),
    "service_db": ("1c-runtime", [], []),
    "query_check": ("1c-query-validate", [], []),
}


def route_sizes(stats, previous=None, current=root):
    def size(folder, name, docs):
        return sum(tokens((folder / "skills" / name / (d + ".md")).read_text(encoding="utf-8-sig"))
                   for d in docs)
    return {key: [stats["before"][name]["file"] + (size(previous, name, old) if previous else 0),
                  stats["after"][name]["file"] + size(current, name, new)]
            for key, (name, new, old) in routes.items()}


if args.base == "a41e179":
    report["source"]["routes"] = route_sizes(report["source"])
if args.package:
    def package(path):
        return collect(path / "plugins/1c-agent-designer")
    report["codex"] = (compare(package(args.previous), package(args.package))
                       if args.previous else {"after": package(args.package)})
    if args.previous and args.base == "a41e179":
        report["codex"]["routes"] = route_sizes(
            report["codex"], args.previous / "plugins/1c-agent-designer",
            args.package / "plugins/1c-agent-designer")
data = json.dumps(report, indent=2)
if args.output:
    args.output.write_text(data + "\n", encoding="utf-8")
else:
    print(data)
