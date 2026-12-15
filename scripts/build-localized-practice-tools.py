#!/usr/bin/env python3
"""Generate localized, unfilled original AutismHub practice forms.
Usage: python build-localized-practice-tools.py [output directory]
Requires python-docx and ReportLab (existing AutismHub CI dependencies).
Original Russian specs and generation remain untouched.
"""
from pathlib import Path
import json, sys
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, PageBreak, Spacer, KeepTogether
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT, WD_ROW_HEIGHT_RULE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH

ROOT=Path(__file__).resolve().parent
OUT=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT
NAVY='1E4C78'; INK='26384E'; MUTED='64778B'; PALE='F1F6FB'; BORDER='C8DAE8'
TEXT={
 'en':dict(header='AUTISMHUB / PROFESSIONAL PRACTICE RESOURCE',version='Version 1.0 | Original 15.10.2026 | Localized 14.12.2026',notes='Limitations and rules of use',sources='Primary sources (not copies of tests)',warning='Not a validated diagnostic scale, an official Kazakhstan form or a copy of a protected instrument. Enter and store real personal data only in authorised institutional systems. Do not send completed forms to public services.',footer='AutismHub | Original unfilled form | No patient data',continuation='Continuation'),
 'kk':dict(header='AUTISMHUB / МАМАНДАРҒА АРНАЛҒАН ЖҰМЫС МАТЕРИАЛЫ',version='1.0 нұсқасы | Түпнұсқа 15.10.2026 | Аударма 14.12.2026',notes='Қолдану шектеулері мен қағидалары',sources='Бастапқы дереккөздер (тест көшірмелері емес)',warning='Валидтелген диагностикалық шкала, Қазақстанның ресми бланкісі немесе қорғалған әдістеменің көшірмесі емес. Нақты дербес деректерді ұйымның рұқсат етілген жүйелерінде ғана енгізіп, сақтаңыз. Толтырылған бланкілерді ашық сервистерге жібермеңіз.',footer='AutismHub | Толтырылмаған авторлық бланк | Пациент деректері жоқ',continuation='Жалғасы')}

def format_run(run,size=None,color=None,bold=None):
    run.font.name='DejaVu Sans'
    if size:run.font.size=Pt(size)
    if color:run.font.color.rgb=RGBColor.from_string(color)
    if bold is not None:run.bold=bold

def set_shading(cell,fill):
    shd=OxmlElement('w:shd');shd.set(qn('w:fill'),fill);cell._tc.get_or_add_tcPr().append(shd)

def add_field(paragraph,field):
    r=OxmlElement('w:r');f=OxmlElement('w:fldSimple');f.set(qn('w:instr'),field);f.append(r);paragraph._p.append(f)

def make_doc(lang,spec):
    t=TEXT[lang];doc=Document();s=doc.sections[0]
    s.page_width=Cm(21);s.page_height=Cm(29.7);s.top_margin=Cm(1.7);s.bottom_margin=Cm(1.8);s.left_margin=Cm(1.8);s.right_margin=Cm(1.8);s.header_distance=Cm(.65);s.footer_distance=Cm(.65)
    for style_name,size,color,bold in [('Normal',9,INK,False),('Title',15,NAVY,True),('Heading 1',11,NAVY,True),('Heading 2',10,NAVY,True)]:
        st=doc.styles[style_name];st.font.name='DejaVu Sans';st.font.size=Pt(size);st.font.color.rgb=RGBColor.from_string(color);st.font.bold=bold
        pf=st.paragraph_format;pf.space_before=Pt(5 if style_name.startswith('Heading') else 0);pf.space_after=Pt(3);pf.line_spacing=1.10
    doc.styles['Normal'].paragraph_format.widow_control=False
    h=s.header.paragraphs[0];format_run(h.add_run(t['header']),8,NAVY,True)
    f=s.footer.paragraphs[0];format_run(f.add_run(t['footer']+' | '),7,MUTED);add_field(f,'PAGE');f.alignment=WD_ALIGN_PARAGRAPH.LEFT
    doc.core_properties.author='AutismHub';doc.core_properties.title=spec['title'];doc.core_properties.subject='Original educational form'
    doc.add_heading(spec['title'],0);p=doc.add_paragraph();format_run(p.add_run(t['version']),8,MUTED);p=doc.add_paragraph();format_run(p.add_run(spec['audience']),8,MUTED);doc.add_paragraph(spec['purpose'])
    for i,section in enumerate(spec['sections']):
        if i==2:doc.add_page_break()
        doc.add_heading(section['title'],1)
        table=doc.add_table(rows=0,cols=2);table.style='Table Grid';table.autofit=False;table.alignment=WD_TABLE_ALIGNMENT.CENTER
        table.columns[0].width=Cm(7.5);table.columns[1].width=Cm(9.9)
        tblPr=table._tbl.tblPr
        borders=OxmlElement('w:tblBorders')
        for name in ['top','left','bottom','right','insideH','insideV']:
            e=OxmlElement('w:'+name);e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),BORDER);borders.append(e)
        tblPr.append(borders)
        for j,(label,hint) in enumerate(section['rows']):
            row=table.add_row();row.height=Cm(1.42);row.height_rule=WD_ROW_HEIGHT_RULE.AT_LEAST;row._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
            left,right=row.cells;left.width=Cm(7.5);right.width=Cm(9.9);left.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER;right.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
            p=left.paragraphs[0];p.paragraph_format.space_after=Pt(2);format_run(p.add_run(label),9,INK,True);p=left.add_paragraph();p.paragraph_format.space_after=Pt(0);format_run(p.add_run(hint),8.5,MUTED)
            right.text=''
            if j%2==1:set_shading(left,PALE);set_shading(right,PALE)
    doc.add_heading(t['notes'],1)
    for item in spec['notes']:
        p=doc.add_paragraph();format_run(p.add_run('• '+item),8.4,INK);p.paragraph_format.space_after=Pt(2)
    p=doc.add_paragraph();format_run(p.add_run(t['warning']),8.3,INK,True)
    doc.add_heading(t['sources'],1)
    for label,url in spec['references']:
        p=doc.add_paragraph();format_run(p.add_run(label+': '+url),7.6,MUTED);p.paragraph_format.space_after=Pt(2)
    out=OUT/lang/'downloads';out.mkdir(parents=True,exist_ok=True)
    path=out/(spec['filename']+'-'+lang+'.docx');doc.save(path);return path

def make_pdf(lang,spec):
    t=TEXT[lang]
    font=Path('/usr/share/fonts/truetype/dejavu')
    for alias,name in [('Practice','DejaVuSans.ttf'),('PracticeBold','DejaVuSans-Bold.ttf')]:
        if alias not in pdfmetrics.getRegisteredFontNames():
            pdfmetrics.registerFont(TTFont(alias,str(font/name)))
    def p(value,size=9,bold=False,color=INK,after=3):
        return Paragraph(escape(value),ParagraphStyle('practice',fontName='PracticeBold' if bold else 'Practice',fontSize=size,leading=size*1.25,textColor=colors.HexColor('#'+color),spaceAfter=after,splitLongWords=True))
    def footer(canvas,document):
        canvas.saveState()
        canvas.setFont('PracticeBold',8);canvas.setFillColor(colors.HexColor('#'+NAVY))
        canvas.drawString(51,A4[1]-27,t['header'])
        canvas.setStrokeColor(colors.HexColor('#'+BORDER));canvas.line(51,35,A4[0]-51,35)
        canvas.setFont('Practice',7);canvas.setFillColor(colors.HexColor('#'+MUTED))
        canvas.drawString(51,22,t['footer']);canvas.drawRightString(A4[0]-51,22,str(document.page))
        canvas.restoreState()
    story=[p(spec['title'],15,True,NAVY,7),p(t['version'],8,False,MUTED,3),p(spec['audience'],8,False,MUTED,4),p(spec['purpose'],9,False,INK,9)]
    for i,section in enumerate(spec['sections']):
        if i==2:story.append(PageBreak())
        story.append(p(section['title'],11,True,NAVY,5))
        data=[]
        for label,hint in section['rows']:
            data.append([[p(label,9,True,INK,2),p(hint,8.5,False,MUTED,0)],''])
        # Minimum writing space is retained, but heights may grow for longer translations.
        widths=[213,280]
        heights=[]
        for left,_ in data:
            text_height=sum(q.wrap(widths[0]-16,1000)[1]+q.style.spaceAfter for q in left)
            heights.append(max(40.3,text_height+12))
        table=Table(data,colWidths=widths,rowHeights=heights,hAlign='LEFT')
        table.setStyle(TableStyle([
            ('GRID',(0,0),(-1,-1),.5,colors.HexColor('#'+BORDER)),
            ('ROWBACKGROUNDS',(0,0),(-1,-1),[colors.white,colors.HexColor('#'+PALE)]),
            ('VALIGN',(0,0),(-1,-1),'MIDDLE'),('LEFTPADDING',(0,0),(-1,-1),8),
            ('RIGHTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),6),('BOTTOMPADDING',(0,0),(-1,-1),6)]))
        story.extend([table,Spacer(1,8)])
    story.append(p(t['notes'],10,True,NAVY,5))
    for item in spec['notes']:story.append(p('• '+item,8.4,False,INK,3))
    story.append(p(t['warning'],8.3,True,INK,5));story.append(p(t['sources'],10,True,NAVY,4))
    for label,url in spec['references']:story.append(p(label+': '+url,7.6,False,MUTED,3))
    out=OUT/lang/'downloads';out.mkdir(parents=True,exist_ok=True)
    path=out/(spec['filename']+'-'+lang+'.pdf')
    SimpleDocTemplate(str(path),pagesize=A4,leftMargin=45,rightMargin=45,topMargin=46,bottomMargin=45,title=spec['title'],author='AutismHub').build(story,onFirstPage=footer,onLaterPages=footer)
    return path

def main():
    for lang in ['en','kk']:
        specs=json.loads((ROOT/'specs'/f'professional-practice-tool-specs-{lang}.json').read_text(encoding='utf-8'))
        assert len(specs)==5 and sum(len(s['rows']) for d in specs for s in d['sections'])==85
        for spec in specs:
            p=make_doc(lang,spec);pdf=make_pdf(lang,spec)
            assert p.stat().st_size>2000 and pdf.stat().st_size>2000
            print('BUILT',p.name,pdf.name)
if __name__=='__main__':main()
