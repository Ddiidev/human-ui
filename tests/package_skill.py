"""Build the self-contained Human UI skill without local development files."""
import argparse
import io
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
EXAMPLE_TYPES = {".md", ".html", ".css", ".js", ".jpg", ".webp", ".png", ".svg"}


def collect():
    yield ROOT / "SKILL.md"
    yield from sorted((ROOT / "references").glob("*.md"))
    for path in sorted((ROOT / "examples").rglob("*")):
        relative = path.relative_to(ROOT)
        if any(part.startswith(".") or part in {"node_modules", "coverage", "test-results"}
               for part in relative.parts):
            continue
        if path.is_file() and (path.suffix in EXAMPLE_TYPES or
                               path.name in {"package.json", "package-lock.json"}):
            yield path


def build(output):
    if output.is_relative_to(ROOT):
        raise ValueError("Choose a destination outside the skill directory")
    files = set(collect())
    buffer = io.BytesIO()
    with ZipFile(buffer, "w", compression=ZIP_DEFLATED) as archive:
        for path in sorted(files):
            if path.resolve() != path or not path.is_file():
                raise ValueError(f"Expected a local source file at {path}")
            if path.suffix == ".md":
                for href in re.findall(r"\]\(([^)]+)\)", path.read_text(encoding="utf-8")):
                    if href.startswith(("https:", "http:", "#")):
                        continue
                    if (path.parent / href.split("#")[0]).resolve() not in files:
                        raise ValueError(f"Missing package target in {path.name}: {href}")
            archive.write(path, Path("human-ui") / path.relative_to(ROOT))
    with ZipFile(buffer) as archive:
        bad = archive.testzip()
        if bad:
            raise ValueError(f"Invalid ZIP member: {bad}")
    with output.open("xb") as stream:
        stream.write(buffer.getbuffer())
    print(f"{len(files)} files, {output.stat().st_size:,} bytes, {output}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output.resolve())
