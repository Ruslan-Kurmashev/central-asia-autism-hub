#!/usr/bin/env python3
"""Build and validate the ten localized practice resource sets.

The existing RU generator remains authoritative. Localized files are created
in a private temporary directory and copied only for the complete, published,
editor-checked translation batch. Drafts are validated but never copied to public.
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unicodedata
import zipfile
from pathlib import Path
from datetime import date, datetime

import fitz
from docx import Document

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "downloads" / "practice"
CASES = {
    "family-referral-pathway": "professional-tools-family-referral.md",
    "individual-support-plan": "professional-tools-individual-support-plan.md",
    "aac-feature-matching": "professional-tools-aac-feature-matching.md",
    "fba-abc-observation": "professional-tools-structured-fba.md",
    "environment-access-audit": "professional-tools-environment-access.md",
}
LANGUAGES = ("en", "kk")


def normalized(text):
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", text))


def valid_publication_date(metadata):
    match = re.search(r"^publishedAt:[ \t]*(\S+)[ \t]*$", metadata, re.M)
    if not match:
        return False
    value = match.group(1)
    if len(value) >= 2 and value[0] == value[-1] and value[0] in ('"', "'"):
        value = value[1:-1]
    try:
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
            date.fromisoformat(value)
            return True
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})", value):
            return False
        return datetime.fromisoformat(value.replace("Z", "+00:00")).utcoffset() is not None
    except ValueError:
        return False


def publication_state():
    states = []
    for lang in LANGUAGES:
        for article in CASES.values():
            source = (ROOT / "src" / "content" / "pages" / "kz" / lang / article).read_text(encoding="utf-8")
            metadata = source.split("---", 2)[1]
            is_draft = bool(re.search(r"^draft:\s*true\s*$", metadata, re.M))
            is_public = bool(re.search(r"^draft:\s*false\s*$", metadata, re.M))
            checked = bool(re.search(r"^translationStatus:\s*checked\s*$", metadata, re.M))
            dated = valid_publication_date(metadata)
            assert is_draft or (is_public and checked and dated), (lang, article, "invalid release metadata")
            states.append(is_public)
    assert all(states) or not any(states), "Localized practice batch must be released together"
    return all(states)


def validate(spec, pdf_path, docx_path):
    with fitz.open(pdf_path) as pdf:
        assert len(pdf) == 2, (pdf_path.name, "expected two pages")
        assert all(len(page.get_text().strip()) > 70 for page in pdf), pdf_path.name
        text = normalized("".join(page.get_text() for page in pdf))
        expected = [spec["title"], spec["purpose"], spec["audience"], *spec["notes"]]
        for section in spec["sections"]:
            expected.append(section["title"])
            for label, hint in section["rows"]:
                expected.extend([label, hint])
        for label, url in spec["references"]:
            expected.extend([label, url])
        for value in expected:
            assert normalized(value) in text, (pdf_path.name, value)
        for page in pdf:
            for block in page.get_text("blocks"):
                x0, y0, x1, y1 = block[:4]
                assert x0 >= -1 and y0 >= -1 and x1 <= page.rect.width + 1 and y1 <= page.rect.height + 1, (pdf_path.name, "out-of-page text")
    with zipfile.ZipFile(docx_path) as archive:
        assert archive.testzip() is None, docx_path.name
    doc = Document(docx_path)
    assert len(doc.tables) == len(spec["sections"]) == 4, docx_path.name
    paragraphs = normalized(" ".join(p.text for p in doc.paragraphs))
    for value in [spec["title"], spec["purpose"], spec["audience"], *spec["notes"]]:
        assert normalized(value) in paragraphs, (docx_path.name, value)
    for section, table in zip(spec["sections"], doc.tables):
        assert len(table.rows) == len(section["rows"]), docx_path.name
        for row, (label, hint) in zip(table.rows, section["rows"]):
            assert len(row.cells) == 2, docx_path.name
            assert normalized(label) in normalized(row.cells[0].text), docx_path.name
            assert normalized(hint) in normalized(row.cells[0].text), docx_path.name
            assert not row.cells[1].text.strip(), (docx_path.name, "nonempty writing field")
    for label, url in spec["references"]:
        assert normalized(label) in paragraphs and normalized(url) in paragraphs, docx_path.name


def main():
    public = publication_state()
    with tempfile.TemporaryDirectory(prefix="autismhub-practice-localized-") as directory:
        temp = Path(directory)
        subprocess.run([sys.executable, str(ROOT / "scripts" / "build-localized-practice-tools.py"), str(temp)], check=True)
        files = []
        for lang in LANGUAGES:
            specs = json.loads((ROOT / "scripts" / "specs" / f"professional-practice-tool-specs-{lang}.json").read_text(encoding="utf-8"))
            assert len(specs) == 5 and {s["filename"] for s in specs} == set(CASES), lang
            for spec in specs:
                stem = spec["filename"] + "-" + lang
                pdf = temp / lang / "downloads" / (stem + ".pdf")
                docx = temp / lang / "downloads" / (stem + ".docx")
                validate(spec, pdf, docx)
                files.extend([pdf, docx])
        assert len(files) == 20
        assert {p.resolve() for p in temp.rglob("*") if p.is_file()} == {p.resolve() for p in files}, "Unexpected generated files"
        if public:
            OUT.mkdir(parents=True, exist_ok=True)
            for file in files:
                shutil.copyfile(file, OUT / file.name)
        else:
            assert not any((OUT / file.name).exists() for file in files), "Draft localized downloads found in public"
    print("LOCALIZED_PRACTICE_VALID 20 files; published=" + str(public))


if __name__ == "__main__":
    main()
