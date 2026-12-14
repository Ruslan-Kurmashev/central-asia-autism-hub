#!/usr/bin/env python3
"""Reproduce the localized evidence appraisal forms from recovered full text."""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.table import WD_ROW_HEIGHT_RULE, WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, PageBreak, Spacer

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/downloads/evidence'
DATA=json.loads((ROOT/'scripts/evidence-claims-localized-text.json').read_text(encoding='utf-8'))
NAVY='#24486D'
INK='#263A4E'
LINE='#B6C7D6'
PALE='#F0F6FB'
FONT=Path('/usr/share/fonts/truetype/dejavu')
for alias, filename in [('ClaimsLocal','DejaVuSans.ttf'),('ClaimsLocalBold','DejaVuSans-Bold.ttf')]:
    pdfmetrics.registerFont(TTFont(alias,str(FONT/filename)))

def para(s,size=10,bold=False,after=5):
    return Paragraph(escape(s),ParagraphStyle('claims',fontName='ClaimsLocalBold' if bold else 'ClaimsLocal',
        fontSize=size,leading=size*1.3,textColor=colors.HexColor(NAVY if bold else INK),
        spaceAfter=after,splitLongWords=True))

def build(lang,d):
    assert [len(rows) for _,rows in d['sections']]==[5,5,7,6,4,5]
    assert len(d['warnings'])==len(d['sources'])==4
    OUT.mkdir(parents=True,exist_ok=True)
    stem='critical-claims-appraisal-'+lang
    doc=Document()
    sec=doc.sections[0]
    sec.page_width=Cm(21);sec.page_height=Cm(29.7)
    sec.top_margin=Cm(1.7);sec.bottom_margin=Cm(1.7)
    sec.left_margin=Cm(1.8);sec.right_margin=Cm(1.8)
    sec.header_distance=Cm(.65);sec.footer_distance=Cm(.65)
    for name,size in [('Normal',10),('Title',16),('Heading 1',12),('Heading 2',11)]:
        st=doc.styles[name];st.font.name='DejaVu Sans';st.font.size=Pt(size)
        st.font.color.rgb=RGBColor.from_string(INK[1:] if name=='Normal' else NAVY[1:])
        st.paragraph_format.space_after=Pt(5)
    sec.header.paragraphs[0].text=d['header']
    sec.footer.paragraphs[0].text=d['version']
    for p in (sec.header.paragraphs[0],sec.footer.paragraphs[0]):
        for run in p.runs:
            run.font.name='DejaVu Sans';run.font.size=Pt(8)
    doc.core_properties.author='AutismHub'
    doc.core_properties.title=d['title']
    doc.add_heading(d['title'],0);doc.add_paragraph(d['intro'])
    story=[para(d['title'],16,True,9),para(d['intro'],10,False,12)]
    def footer(canvas,document):
        canvas.saveState()
        canvas.setFont('ClaimsLocalBold',8);canvas.setFillColor(colors.HexColor(NAVY))
        canvas.drawString(51,A4[1]-27,d['header'])
        canvas.setStrokeColor(colors.HexColor(LINE));canvas.line(51,34,A4[0]-51,34)
        canvas.setFont('ClaimsLocal',7.5);canvas.drawString(51,22,d['version'])
        canvas.drawRightString(A4[0]-51,22,str(document.page))
        canvas.restoreState()
    for j,(heading,rows) in enumerate(d['sections']):
        if j:
            doc.add_page_break();story.append(PageBreak())
        doc.add_heading(heading,1);story.append(para(heading,12,True,8))
        table=doc.add_table(rows=0,cols=2);table.style='Table Grid';table.autofit=False
        table.alignment=WD_TABLE_ALIGNMENT.CENTER
        table.columns[0].width=Cm(8.7);table.columns[1].width=Cm(8.7)
        data=[]
        for i,(label,hint) in enumerate(rows):
            row=table.add_row();row.height=Cm(1.8 if j==5 else 2.2)
            row.height_rule=WD_ROW_HEIGHT_RULE.AT_LEAST
            row._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
            lhs,rhs=row.cells;lhs.width=Cm(8.7);rhs.width=Cm(8.7)
            r=lhs.paragraphs[0].add_run(label);r.bold=True
            lhs.add_paragraph(hint);rhs.text=''
            if i%2:
                for cell in (lhs,rhs):
                    shade=OxmlElement('w:shd');shade.set(qn('w:fill'),PALE[1:])
                    cell._tc.get_or_add_tcPr().append(shade)
            data.append([[para(label,10,True,3),para(hint,9,False,0)],''])
        t=Table(data,colWidths=[247,247],rowHeights=[51 if j==5 else 63]*len(rows))
        t.setStyle(TableStyle([
            ('GRID',(0,0),(-1,-1),.6,colors.HexColor(LINE)),
            ('ROWBACKGROUNDS',(0,0),(-1,-1),[colors.white,colors.HexColor(PALE)]),
            ('VALIGN',(0,0),(-1,-1),'TOP'),
            ('LEFTPADDING',(0,0),(-1,-1),8),
            ('RIGHTPADDING',(0,0),(-1,-1),8),
            ('TOPPADDING',(0,0),(-1,-1),6),
            ('BOTTOMPADDING',(0,0),(-1,-1),6)]))
        story.append(t)
    story.append(Spacer(1,10))
    for title,items in [(d['safety'],d['warnings']),(d['sourcesHeading'],d['sources'])]:
        doc.add_heading(title,2);story.append(para(title,11,True,5))
        for item in items:
            doc.add_paragraph(item);story.append(para(item,9,False,4))
    doc.save(OUT/(stem+'.docx'))
    SimpleDocTemplate(str(OUT/(stem+'.pdf')),pagesize=A4,leftMargin=50,rightMargin=50,
        topMargin=46,bottomMargin=45,title=d['title'],author='AutismHub').build(
        story,onFirstPage=footer,onLaterPages=footer)
    print('LOCALIZED_EVIDENCE_FORM_BUILT',lang,32)
if __name__=='__main__':
    for lang in ('en','kk'):
        build(lang,DATA[lang])
