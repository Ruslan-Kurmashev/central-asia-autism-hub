#!/usr/bin/env python3
"""Structural validation of the original claims-appraisal PDF and DOCX."""
import zipfile
from pathlib import Path
from docx import Document
from pypdf import PdfReader
import sys
ROOT=Path(__file__).resolve().parents[1]
out=ROOT/"public"/"downloads"/"evidence"
pdf=out/"critical-claims-appraisal-ru.pdf"
docx=out/"critical-claims-appraisal-ru.docx"
assert pdf.exists() and docx.exists(),"Evidence appraisal files missing"
assert pdf.read_bytes().startswith(b"%PDF"),"Malformed printable PDF"
reader=PdfReader(str(pdf),strict=True)
assert 3<=len(reader.pages)<=12,("Unexpected PDF pagination",len(reader.pages))
all_text="\n".join(p.extract_text() or "" for p in reader.pages)
for keyword in ["Критическая оценка заявлений","PICO","безопасност","Не присваивайте","Cochrane","NICE"]:
    assert keyword in all_text,("Missing PDF content",keyword)
assert all(len(p.extract_text() or "")>70 for p in reader.pages),"Empty printable page"
with zipfile.ZipFile(docx) as z:
    assert z.testzip() is None,"Invalid editable DOCX ZIP"
document=Document(str(docx))
assert len(document.tables)==6,("Editable section count",len(document.tables))
assert sum(len(t.rows) for t in document.tables)>=30,"Insufficient editable fields"
assert len([p for p in document.paragraphs if p.style.name=="Heading 1"])>=7
assert "Критическая оценка" in "\n".join(p.text for p in document.paragraphs)
print("EVIDENCE_CLAIMS_FORM_VALID",len(reader.pages),"PDF pages",len(document.tables),"DOCX sections")

# The localized forms are regenerated from recovered exact document text.
import json
import re
import fitz
localized=json.loads((ROOT/'scripts/evidence-claims-localized-text.json').read_text(encoding='utf-8'))
compact=lambda s: re.sub(r'\s+','',s)
for lang,d in localized.items():
    p=out/('critical-claims-appraisal-'+lang+'.pdf')
    w=out/('critical-claims-appraisal-'+lang+'.docx')
    assert p.stat().st_size>3000 and w.stat().st_size>3000
    with fitz.open(p) as rendered:
        assert len(rendered)==6,(lang,'PDF page count',len(rendered))
        for page,(heading,rows) in zip(rendered,d['sections']):
            actual=compact(page.get_text())
            for phrase in [heading]+[v for row in rows for v in row]:
                assert compact(phrase) in actual,(lang,'missing PDF text',phrase)
            for block in page.get_text('dict')['blocks']:
                if block['type']!=0: continue
                x0,y0,x1,y1=block['bbox']
                assert x0>=0 and y0>=0 and x1<=page.rect.width+.1 and y1<=page.rect.height+.1,(lang,'text outside page',block['bbox'])
        all_text=compact(''.join(p.get_text() for p in rendered))
        for phrase in [d['title'],d['intro'],d['safety'],d['sourcesHeading']]+d['warnings']+d['sources']:
            assert compact(phrase) in all_text,(lang,'missing safety or citation',phrase)
    with zipfile.ZipFile(w) as z:
        assert z.testzip() is None
    doc=Document(w)
    assert [len(t.rows) for t in doc.tables]==[5,5,7,6,4,5]
    for table,(_,rows) in zip(doc.tables,d['sections']):
        for row,(label,hint) in zip(table.rows,rows):
            assert row.cells[0].text==label+'\n'+hint
            assert not row.cells[1].text.strip()
    paragraphs=[p.text for p in doc.paragraphs]
    for phrase in [d['title'],d['intro'],d['safety'],d['sourcesHeading']]+d['warnings']+d['sources']+[s[0] for s in d['sections']]:
        assert phrase in paragraphs,(lang,'missing DOCX text',phrase)
    print('LOCALIZED_EVIDENCE_FORM_VALID',lang,'6 PDF pages, 32 editable fields, all warnings and sources')
