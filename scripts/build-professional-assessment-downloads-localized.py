from pathlib import Path
import csv
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether, PageBreak
from reportlab.pdfgen import canvas
from docx import Document
from docx.shared import Cm, Pt, RGBColor

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public'/'downloads'/'assessment'; OUT.mkdir(parents=True,exist_ok=True)
for name, path in [('Hub','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'),('HubBold','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf')]: pdfmetrics.registerFont(TTFont(name,path))
NAVY=HexColor('#24486D');INK=HexColor('#263A4E');TEAL=HexColor('#196E76');PAPER=HexColor('#F4F7FA');BORDER=HexColor('#CED9E2')
D={
'en':{
 'label':'AUTISMHUB / PROFESSIONAL RESOURCES','version':'Version 1.0 | Original 14.10.2026 | Localized 14.12.2026',
 'path_title':'Early identification: referral pathway',
 'steps':[
 ('Signs or family concerns identified','Observations, developmental history, the child’s preferences, changes in skills and parental concerns.'),
 ('Clarify the clinical context','Family languages, age and physical health concerns. A doctor assesses regression and other important symptoms.'),
 ('Surveillance and screening as indicated','Use an instrument appropriate to age and language. Screening cannot establish or exclude an autism diagnosis.'),
 ('Is further assessment needed?','After a positive screen or persistent concerns, consider referral for professional assessment.'),
 ('Support according to current needs','Agree accessible communication and participation support. Do not promise unavailable services or timelines.'),
 ('Written summary and further contact','Record responsibilities, referral and review. Follow applicable consent and data protection rules.')],
 'warnings':['Not a diagnostic algorithm or official Kazakhstan protocol.','Medical warning signs require medical assessment as indicated.','Screening, medical diagnosis and PMPK functions are distinct.','Do not enter children’s personal data into public services.'],
 'sources':'Sources: NICE CG128, CPS Early detection (2019), Kazakhstan Health Code No. 360-VI.',
 'cmp_title':'Developmental and autism assessment instruments',
 'cmp_head':['Instrument','Primary purpose','Age / application','Requirements','Limitations','Terms of use','Official source'],
 'rows':[
 ['M-CHAT-R/F','Autism screening','Original validation 16-30 months. March 2025 instructions also allow 16-48 months.','Questionnaire and Follow-Up under developer procedure','Screening, not diagnosis','Check permissions and language version','https://www.mchatscreen.com/'],
 ['ADOS-2','Standardised clinical observation','Modules by language and developmental level','Training, materials and professional assessment','Not a standalone diagnosis','Protected materials and licence','https://www.wpspublish.com/'],
 ['ADI-R','Structured informant interview','Age/development per original manual','Competent interviewer and developmental history','Depends on quality of recall','Protected materials and licence','https://www.wpspublish.com/'],
 ['CARS-2','Clinical rating scale','Version and age per manual','Training and multi-component assessment','One scale cannot replace clinical assessment','Protected materials and licence','https://www.wpspublish.com/'],
 ['ASQ-3','General developmental screening','Age-specific forms per manual','Appropriate language and age version','Does not diagnose autism','Publisher’s conditions','https://agesandstages.com/']],
 'cmp_notice':'This AutismHub reference is not a scale. Check current age ranges, language validity, permissions and training in rights holders’ instructions. The wider M-CHAT-R/F age range does not imply equivalent validation across ages or populations.',
 'hist_title':'Child developmental history',
 'hist_intro':'Editable interview template for competent professionals. Not a validated diagnostic scale, medical protocol or mandatory Kazakhstan form. Store child information only in an institution-approved secure system.',
 'hist_blocks':[
 ('A. Consultation and context','Consultation date, child’s age, professional role and family’s reason for seeking help.',2,3),
 ('Preferred languages and communication','Distinguish family language, child’s languages, communication methods and need for an interpreter.',2,3),
 ('Strengths and interests','How the child expresses preferences and refusals, and what helps participation.',2,3),
 ('B. Early development and changes in skills','Developmental history, clinical records used and observed changes. Identify information sources.',3,4),
 ('Social communication','Examples of communication and play at home, nursery and other familiar settings.',3,4),
 ('Languages, speech and alternative communication','Understanding, gestures, pictures, AAC and characteristics of each language.',3,4),
 ('Behaviour, interests and sensory differences','Describe the situation, environment and response. Do not attribute motives or assign diagnostic scores.',2,4),
 ('C. Health and daily life','Sleep, nutrition, hearing, vision, regression, other concerns and indications for specialist assessment.',3,4),
 ('Information from other settings','Family and professional observations, identifying source and context.',2,3),
 ('Missing information and diagnostic uncertainty','What information is needed and who is authorised to conduct further assessment?',2,3),
 ('Agreed next step','Responsible professional, timing, referrals, consent and information-sharing rules.',2,4)],
 'hist_sources':'Sources and limitations','hist_notice':'AutismHub does not reproduce ADI-R, ADOS-2, CARS-2 or other protected instruments. Do not enter personal information into public services.',
 'health_url':'https://adilet.zan.kz/rus/docs/K2000000360', 'sheet':'Instruments','notes':'Notes'},
'kk':{
 'label':'AUTISMHUB / КӘСІБИ ЖҰМЫС МАТЕРИАЛДАРЫ','version':'1.0 нұсқасы | Түпнұсқа 14.10.2026 | Аударма 14.12.2026',
 'path_title':'Ерте анықтау: маманға жолдау бағыты',
 'steps':[
 ('Белгілер немесе отбасының сұранысы анықталды','Бақылаулар, даму тарихы, баланың қалауы, дағдылардың өзгеруі және ата-ананың сұрақтары.'),
 ('Клиникалық жағдайды нақтылаңыз','Отбасының тілдері, жас, денсаулыққа қатысты шағымдар. Регресс пен басқа маңызды белгілерді дәрігер бағалайды.'),
 ('Көрсетілімдер бойынша бақылау және скрининг','Жас пен тілге жарамды құралды қолданыңыз. Скрининг аутизм диагнозын қоймайды және жоққа шығармайды.'),
 ('Қосымша бағалау қажет пе?','Оң нәтиже немесе сақталған алаңдаушылық кезінде кәсіби бағалауға жолдауды қарастырыңыз.'),
 ('Қазіргі қажеттіліктерге сай қолдау','Коммуникация мен қатысуға қолжетімді көмекті келісіңіз. Қолжетімсіз қызметтер мен мерзімдерді уәде етпеңіз.'),
 ('Жазбаша қорытынды және кейінгі байланыс','Кім жауапты, қайда жүгіну керек, қашан қайта қарау қажет. Келісім мен деректерді қорғау қағидаларын сақтаңыз.')],
 'warnings':['Диагностикалық алгоритм немесе Қазақстанның ресми хаттамасы емес.','Алаңдатарлық медициналық белгілерді дәрігер көрсетілім бойынша бағалайды.','Скрининг, медициналық диагноз және ПМПК міндеттері әртүрлі.','Баланың дербес деректерін ашық сервистерге енгізбеңіз.'],
 'sources':'Дереккөздер: NICE CG128, CPS Early detection (2019), ҚР № 360-VI Денсаулық кодексі.',
 'cmp_title':'Даму мен аутизмді бағалау құралдары',
 'cmp_head':['Құрал','Негізгі мақсаты','Жас / қолданылуы','Талаптар','Шектеулер','Қолдану шарттары','Ресми дереккөз'],
 'rows':[
 ['M-CHAT-R/F','АСБ белгілерінің скринингі','Бастапқы валидация 16-30 ай. 2025 жылғы наурыз нұсқаулығында 16-48 айда қолдануға да рұқсат бар.','Сауалнама және авторлық Follow-Up рәсімі','Скрининг, диагноз емес','Құқықтар мен тілдік нұсқаны тексеру','https://www.mchatscreen.com/'],
 ['ADOS-2','Стандартталған клиникалық бақылау','Тілі мен даму деңгейіне сай модульдер','Оқыту, жинақ және кәсіби бағалау','Өздігінен диагноз қоймайды','Қорғалған материалдар, лицензия','https://www.wpspublish.com/'],
 ['ADI-R','Ақпарат берушімен құрылымдалған сұхбат','Жас және даму деңгейі түпнұсқа нұсқаулыққа сай','Құзыретті сұхбат алушы, даму тарихы','Есте сақталған мәліметтердің сапасына тәуелді','Қорғалған материалдар, лицензия','https://www.wpspublish.com/'],
 ['CARS-2','Клиникалық рейтингтік шкала','Нұсқасы және жас шегі нұсқаулыққа сай','Дайындық, көпкомпонентті бағалау','Бір шкала клиникалық бағалауды алмастырмайды','Қорғалған материалдар, лицензия','https://www.wpspublish.com/'],
 ['ASQ-3','Жалпы даму скринингі','Нұсқаулықтағы жасқа сай нысандар','Жасқа және тілге сай нұсқа','Аутизм диагнозын қоймайды','Баспаның шарттары','https://agesandstages.com/']],
 'cmp_notice':'AutismHub анықтамалығы шкала емес. Қолданыстағы жас шегін, тілдік валидтілікті, лицензия мен оқыту талаптарын құқық иесінің нұсқаулығынан тексеріңіз. M-CHAT-R/F кеңейтілген жас шегі барлық жас пен популяция үшін бірдей валидацияны білдірмейді.',
 'hist_title':'Баланың даму тарихы',
 'hist_intro':'Құзыретті мамандарға арналған өңделетін сұхбат үлгісі. Валидтелген диагностикалық шкала, медициналық хаттама немесе ҚР міндетті бланкі емес. Бала туралы мәліметтерді мекеме мақұлдаған қорғалған жүйеде ғана сақтаңыз.',
 'hist_blocks':[
 ('A. Жүгіну және жағдайлар','Консультация күні, баланың жасы, маманның кәсіби рөлі және отбасының жүгіну себебі.',2,3),
 ('Қалаған тілдер және коммуникация','Отбасы тілін, баланың тілдерін, қарым-қатынас тәсілдерін және аудармашы қажеттілігін ажыратыңыз.',2,3),
 ('Мықты жақтары мен қызығушылықтары','Бала қалауы мен бас тартуын қалай білдіреді, қатысуына не көмектеседі?',2,3),
 ('B. Ерте даму және дағдылардың өзгеруі','Даму тарихы, қолданылған клиникалық құжаттар, байқалған өзгерістер. Ақпарат көзін көрсетіңіз.',3,4),
 ('Әлеуметтік коммуникация','Үйдегі, балабақшадағы және басқа таныс ортадағы қарым-қатынас пен ойын мысалдары.',3,4),
 ('Тілдер, сөйлеу және баламалы коммуникация','Түсіну, ым-ишара, бейнелер, AAC және әр тілдің ерекшеліктері.',3,4),
 ('Мінез-құлық, қызығушылықтар және сенсорлық ерекшеліктер','Жағдайды, ортаны және реакцияны сипаттаңыз. Мотивтерді өз бетіңізше телімеңіз, диагностикалық балл қоймаңыз.',2,4),
 ('C. Денсаулық және күнделікті өмір','Ұйқы, тамақтану, есту, көру, регресс, басқа шағымдар және бейінді бағалауға көрсетілімдер.',3,4),
 ('Басқа жағдайлардан алынған мәліметтер','Отбасы мен мамандардың бақылаулары, ақпарат көзі мен жағдайы көрсетіледі.',2,3),
 ('Жетіспейтін деректер және диагностикалық белгісіздік','Қандай мәлімет қажет және қосымша бағалауды кім жүргізуге өкілетті?',2,3),
 ('Келісілген келесі қадам','Жауапты маман, мерзім, жолдау, келісім және ақпарат беру қағидалары.',2,4)],
 'hist_sources':'Дереккөздер және шектеулер','hist_notice':'AutismHub үлгісі ADI-R, ADOS-2, CARS-2 және басқа қорғалған құралдарды көшірмейді. Дербес деректерді ашық сервистерге енгізбеңіз.',
 'health_url':'https://adilet.zan.kz/kaz/docs/K2000000360', 'sheet':'Құралдар','notes':'Ескертпелер'} }

def p(text, size=9, bold=False, color=INK):
 return Paragraph(escape(text),ParagraphStyle('base',fontName='HubBold' if bold else 'Hub',fontSize=size,leading=size*1.35,textColor=color,spaceAfter=5))
def draw(c, x,y,text,size=9,bold=False,color=INK):
 c.setFont('HubBold' if bold else 'Hub',size);c.setFillColor(color);c.drawString(x,y,text)
def pathway(lang, d):
 c=canvas.Canvas(str(OUT/f'early-detection-pathway-{lang}.pdf'),pagesize=A4); w,h=A4
 c.setTitle(d['path_title']);c.setAuthor('AutismHub')
 c.setFillColor(NAVY);c.rect(0,h-106,w,106,stroke=0,fill=1)
 draw(c,38,h-29,d['label'],9,True,colors.white)
 title=p(d['path_title'],17,True,colors.white); tw,th=title.wrap(w-76,60);title.drawOn(c,38,h-41-th)
 draw(c,38,h-91,d['version'],8,False,colors.white)
 y=h-123;bh=75
 for i,(head,body) in enumerate(d['steps']):
  y-=bh+(11 if i else 0);c.setFillColor(PAPER if i%2==0 else colors.white);c.setStrokeColor(BORDER);c.roundRect(37,y,w-74,bh,10,stroke=1,fill=1)
  c.setFillColor(TEAL);c.circle(58,y+bh-22,13,stroke=0,fill=1);draw(c,54,y+bh-26,str(i+1),10,True,colors.white)
  hp=p(head,10.2,True,NAVY);_,hh=hp.wrap(w-131,bh-15);hp.drawOn(c,83,y+bh-10-hh)
  bp=p(body,9);_,ht=bp.wrap(w-131,bh-hh-20);assert ht+hh+19<bh,(lang,head,ht,hh);bp.drawOn(c,83,y+bh-15-hh-ht)
  if i<5:c.setStrokeColor(TEAL);c.line(w/2,y-1,w/2,y-10)
 c.setFillColor(HexColor('#FFF8E9'));c.setStrokeColor(HexColor('#E5CC90'));c.roundRect(37,53,w-74,103,8,stroke=1,fill=1)
 ypos=146
 for line in d['warnings']:
  pp=p(line,8.4);_,ht=pp.wrap(w-100,90);ypos-=ht;pp.drawOn(c,50,ypos);ypos-=4
 assert ypos>53
 draw(c,37,35,d['sources'],7.0);draw(c,37,21,'nice.org.uk/guidance/cg128 | cps.ca/en/documents/position/asd-early-detection',6.9)
 c.showPage();c.save()

def comparison(lang,d):
 rows=[d['cmp_head']]+d['rows']
 with (OUT/f'diagnostic-instrument-comparison-{lang}.csv').open('w',encoding='utf-8-sig',newline='') as fh:csv.writer(fh,delimiter=';').writerows(rows)
 doc=SimpleDocTemplate(str(OUT/f'diagnostic-instrument-comparison-{lang}.pdf'),pagesize=landscape(A4),leftMargin=15*mm,rightMargin=15*mm,topMargin=15*mm,bottomMargin=15*mm,title=d['cmp_title'],author='AutismHub')
 data=[[p(x,9,True,colors.white) for x in d['cmp_head'][:6]]]+[[p(x,8.7) for x in r[:6]] for r in d['rows']]
 t=Table(data,colWidths=[62,114,141,132,142,162],repeatRows=1,hAlign='LEFT');t.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),NAVY),('VALIGN',(0,0),(-1,-1),'TOP'),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,PAPER]),('GRID',(0,0),(-1,-1),.5,BORDER),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6),('TOPPADDING',(0,0),(-1,-1),8),('BOTTOMPADDING',(0,0),(-1,-1),8)]))
 story=[p(d['label'],9,True,TEAL),p(d['cmp_title'],17,True,NAVY),p(d['version'],8),Spacer(1,8),t,Spacer(1,12),p(d['cmp_notice'],9,True),p('mchatscreen.com | wpspublish.com | agesandstages.com',8)]
 doc.build(story)
 # XLSX is the owner-approved, version-controlled binary, not regenerated.
 assert (OUT/f'diagnostic-instrument-comparison-{lang}.xlsx').is_file()

def history(lang,d):
 doc=Document();section=doc.sections[0];section.page_height=Cm(29.7);section.page_width=Cm(21);section.top_margin=Cm(1.7);section.bottom_margin=Cm(1.6);section.left_margin=Cm(2);section.right_margin=Cm(2)
 for n,sz in [('Normal',10),('Title',18),('Heading 1',12)]:
  st=doc.styles[n];st.font.name='DejaVu Sans';st.font.size=Pt(sz);st.font.color.rgb=RGBColor.from_string('263A4E' if n=='Normal' else '24486D');st.paragraph_format.space_after=Pt(5)
 section.header.paragraphs[0].text=d['label'];section.footer.paragraphs[0].text=d['version'];doc.add_heading(d['hist_title'],0);doc.add_paragraph(d['hist_intro'])
 for i,(h,sub,n,m) in enumerate(d['hist_blocks']):
  if i in (3,7):doc.add_page_break()
  doc.add_heading(h,1);doc.add_paragraph(sub)
  for _ in range(n):doc.add_paragraph('_'*76)
 doc.add_heading(d['hist_sources'],1)
 refs=['NICE CG128: https://www.nice.org.uk/guidance/cg128/chapter/Recommendations','Canadian Paediatric Society: https://cps.ca/en/documents/position/asd-diagnostic-assessment',d['health_url'],d['hist_notice']]
 for r in refs:doc.add_paragraph(r)
 doc.save(OUT/f'developmental-history-template-{lang}.docx')
 pdf=SimpleDocTemplate(str(OUT/f'developmental-history-template-{lang}.pdf'),pagesize=A4,leftMargin=20*mm,rightMargin=20*mm,topMargin=16*mm,bottomMargin=16*mm,title=d['hist_title'],author='AutismHub')
 story=[p(d['label'],9,True,TEAL),p(d['hist_title'],17,True,NAVY),p(d['version'],8),p(d['hist_intro'],9)]
 for i,(head,sub,n,m) in enumerate(d['hist_blocks']):
  if i in (3,7):story.append(PageBreak())
  block=[p(head,11,True,NAVY),p(sub,9)]
  for j in range(m):block += [Spacer(1,5),p('_'*78,8)]
  story.append(KeepTogether(block))
 story.append(p(d['hist_sources'],11,True,NAVY));story += [p(r,8) for r in refs];pdf.build(story)

if __name__ == '__main__':
 for lang,d in D.items():
  pathway(lang,d);comparison(lang,d);history(lang,d)
 print('Created localized assessment resources in KK and EN')
