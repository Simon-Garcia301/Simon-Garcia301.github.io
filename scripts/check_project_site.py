"""Build and validate the portfolio with the same checks used by GitHub Actions."""

import argparse
import json
import os
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys
from urllib.parse import unquote, urlsplit

REPO = Path(__file__).resolve().parents[1]
PUBLIC_FILES = {"index.html", "404.html", "CNAME", "feed.xml", "contact/index.html"}
PUBLIC_DIRS = {"assets", "css", "projects", "src", "scripts"}


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.ids = set()
        self.links = []
        self.images = []
        self.h1 = 0
        self.references_optional = False
        self.in_link = False
        self.nested_controls = False
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.add(attributes["id"])
        if tag == "a":
            self.in_link = True
        if tag in ("a", "link", "script", "iframe"):
            url = attributes.get("href") or attributes.get("src")
            if url:
                self.links.append(url)
        if tag == "img":
            self.images.append(attributes)
        if tag == "h1":
            self.h1 += 1
        if tag == "main" and attributes.get("data-references-optional") == "true":
            self.references_optional = True
        if self.in_link and tag in ("button", "input", "select", "textarea"):
            self.nested_controls = True

    def handle_endtag(self, tag):
        if tag == "a":
            self.in_link = False


def check(root):
    root = root.resolve()
    failures = []
    files = {
        path.relative_to(root).as_posix() for path in root.rglob("*") if path.is_file()
    }
    required = PUBLIC_FILES | {"projects/index.html", "assets/resume/Resume.pdf"}
    for name in sorted(required - files):
        failures.append(f"Missing required file: {name}")
    for name in sorted(files):
        directory = name.split("/")[0]
        if name not in PUBLIC_FILES and directory not in PUBLIC_DIRS:
            failures.append(f"Unexpected public file: {name}")
        if directory == "scripts" and name != "scripts/generate_diw_images.py":
            failures.append(f"Unexpected public script: {name}")
        if directory == "src" and not name.startswith("src/diw-lab-suite/gcode-converter/"):
            failures.append(f"Unexpected public source: {name}")
        if name.endswith((".md", ".pyc", ".log", ".tmp")) or "assets/readme/" in name:
            failures.append(f"Non-site material in public output: {name}")

    if "CNAME" in files:
        domain = (root / "CNAME").read_text(encoding="utf-8").strip()
        if domain != (REPO / "CNAME").read_text(encoding="utf-8").strip():
            failures.append("CNAME differs from the repository domain")

    projects = sorted(
        f"projects/{source.parent.name}/index/index.html"
        for source in (REPO / "_projects").glob("*/index.md")
    )
    if not projects:
        failures.append("No project sources found")
    pages = {}
    for name in sorted(files):
        if name.endswith(".html"):
            html = (root / name).read_text(encoding="utf-8")
            pages[name] = Page(html)
            if "{%" in html or "{{" in html:
                failures.append(f"{name}: unprocessed Liquid")

    homepage = pages.get("index.html")
    if homepage:
        if "projects" in homepage.ids:
            failures.append("index.html: project grid belongs on /projects/")
        for route in ("/projects/", "/contact/"):
            if route not in homepage.links:
                failures.append(f"index.html: missing link to {route}")

    listing = pages.get("projects/index.html")
    for name in projects:
        if name not in pages:
            failures.append(f"Missing project page: {name}")
            continue
        page = pages[name]
        if page.h1 != 1:
            failures.append(f"{name}: expected one h1")
        refs = {value for value in page.ids if value.startswith("ref-")}
        if not refs and not page.references_optional:
            failures.append(f"{name}: no numbered references")
        for ref in sorted(refs):
            if f"#{ref}" not in page.links:
                failures.append(f"{name}: uncited reference {ref}")
        project_url = "/" + name.removesuffix("index.html")
        if listing and project_url not in listing.links:
            failures.append(f"projects/index.html: missing project link to {name}")

    checked = 0
    for name, page in pages.items():
        if page.nested_controls:
            failures.append(f"{name}: interactive element nested inside a link")
        for image in page.images:
            if not image.get("src"):
                failures.append(f"{name}: missing image source")
            decorative = image.get("aria-hidden") == "true" and image.get("alt") == ""
            if not decorative and not (image.get("alt") or "").strip():
                failures.append(f"{name}: missing alt text for {image.get('src')}")
        for url in page.links + [image.get("src") for image in page.images]:
            if not url:
                continue
            parts = urlsplit(url)
            if parts.scheme or parts.netloc:
                continue
            checked += 1
            path = unquote(parts.path)
            target = (root / name).parent / path if path else root / name
            if path.startswith("/"):
                target = root / path.lstrip("/")
            target = target.resolve()
            if not target.is_relative_to(root):
                failures.append(f"{name}: link outside site {url}")
                continue
            if target.is_dir():
                target /= "index.html"
            relative = target.relative_to(root).as_posix()
            if relative not in files:
                failures.append(f"{name}: missing target {url}")
            elif (
                relative in pages
                and parts.fragment
                and unquote(parts.fragment) not in pages[relative].ids
            ):
                failures.append(f"{name}: missing fragment {url}")

    return {
        "status": "FAIL" if failures else "PASS",
        "html_pages": len(pages),
        "project_pages": projects,
        "local_targets_checked": checked,
        "images_checked": sum(len(page.images) for page in pages.values()),
        "failures": failures,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, nargs="?", default=REPO / "_site")
    parser.add_argument("--build", action="store_true", help="Build _site before checking it")
    args = parser.parse_args()
    if args.build:
        if args.directory.resolve() != REPO / "_site":
            parser.error("--build only writes to the repository's _site directory")
        env = os.environ.copy()
        env["JEKYLL_ENV"] = "production"
        env.setdefault("PAGES_REPO_NWO", "Simon-Garcia301/Simon-Garcia301.github.io")
        try:
            build = subprocess.run(
                ["ruby", "-S", "bundle", "exec", "jekyll", "build"], cwd=REPO, env=env
            )
        except FileNotFoundError:
            parser.error("Ruby is missing from PATH. See docs/publishing.md for setup.")
        if build.returncode:
            return build.returncode
    result = check(args.directory)
    print(json.dumps(result, indent=2))
    return int(bool(result["failures"]))


if __name__ == "__main__":
    sys.exit(main())
