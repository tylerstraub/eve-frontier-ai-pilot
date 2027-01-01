"""Check local links and optionally compare the separate technical reference."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = set()
        self.docs = set()

    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        if "id" in props:
            name = props["id"]
            if name in self.ids:
                raise ValueError("Duplicate ID " + name)
            self.ids.add(name)
        if "data-doc" in props:
            self.docs.add("docs/" + props["data-doc"] + ".md")
        for key in ("href", "src"):
            if key in props:
                self.refs.add(props[key])


def check(reference):
    page = Page()
    page.feed((ROOT / "index.html").read_text(encoding="utf-8"))
    page.close()
    sources = json.loads((ROOT / "sources.json").read_bytes())
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    page.refs.update(re.findall(r"url\(([^)]+)\)", css))
    script = (ROOT / "pilot.js").read_text(encoding="utf-8")
    page.refs.update("#" + key for key in re.findall(r"get\('([^']+)'\)", script))
    issues = []
    for ref in sorted(page.refs):
        if ref.startswith("https://"):
            continue
        if ref.startswith("#"):
            if ref[1:] not in page.ids:
                issues.append("Missing anchor " + ref)
        elif not (ROOT / ref).is_file():
            issues.append("Missing file " + ref)
    for name in sorted(page.docs - sources.keys()):
        issues.append("Untracked guide " + name)
    if reference:
        for name, digest in sources.items():
            path = reference / name
            if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != digest:
                issues.append("Review " + name)
    if issues:
        raise SystemExit("\n".join(issues))
    print("Site links passed")
    if reference:
        print(len(sources), "reference files matched")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reference", type=Path, nargs="?")
    check(parser.parse_args().reference)
