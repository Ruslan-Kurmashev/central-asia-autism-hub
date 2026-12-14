from pathlib import Path
import sys
import csv
from docx import Document
from docx.shared import Cm,Pt,RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ROW_HEIGHT_RULE
from reportlab.platypus import SimpleDocTemplate,Paragraph,Spacer,Table,TableStyle,PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from xml.sax.saxutils import escape
OUT=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent
for n,f in [('Hub','DejaVuSans.ttf'),('HubBold','DejaVuSans-Bold.ttf')]:pdfmetrics.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/'+f))
REPORT='''1. Basis and sources|1. Негіздеме және дереккөздер
Clinical question, date and authority: Keep the formal record in the designated system separately.|Клиникалық сұрақ, күн және өкілеттік: Ресми жазбаны белгіленген жүйеде бөлек ресімдеңіз.
Reason for referral: What concerns the child and family?|Жолдау себебі: Бала мен отбасын не алаңдатады?
Development and health history: Sources, age and changes in skills.|Даму және денсаулық тарихы: Дереккөздер, жас және дағдылардың өзгеруі.
Languages and context: Home, nursery, school and accessible communication.|Тілдер және контекст: Үй, балабақша, мектеп және қолжетімді коммуникация.

2. Methods used|2. Қолданылған әдістер
Method name, version and assessor: Adherence to instructions and qualifications.|Әдістің атауы, нұсқасы және орындаушысы: Нұсқаулықты сақтау және біліктілік.
Developmental history and direct observation: Information across settings.|Даму тарихы және тікелей бақылау: Әртүрлі жағдайлардан алынған мәліметтер.
Medical information: Examination and investigations only as indicated.|Медициналық мәліметтер: Тексеру мен зерттеулер тек көрсетілім бойынша.
Limitations: Missing information, language and incomplete procedures.|Шектеулер: Жетіспейтін ақпарат, тіл және толық орындалмаған рәсімдер.

3. Clinical conclusion|3. Клиникалық қорытынды
Type of conclusion: Confirmed, insufficient grounds or uncertain. Explain the reasoning.|Қорытынды түрі: Расталды, негіздер жеткіліксіз немесе белгісіз. Негіздемесін көрсетіңіз.
Diagnostic criteria and reasoning: Applicable classification and clinical basis.|Диагностикалық критерийлер мен негіздеме: Қолданылатын жіктеу және клиникалық негіз.
Differential and co-occurring conditions: What was considered and what remains unclear?|Дифференциалдық және қатар жүретін жағдайлар: Не қарастырылды, не әлі белгісіз?
Qualifications and formalisation: A competent professional signs the conclusion in accordance with Kazakhstan rules.|Біліктілік және ресімдеу: ҚР қағидаларына сәйкес құзыретті маман қорытындыға қол қояды.

4. Profile of needs|4. Қажеттіліктер бейіні
Strengths, interests and communication: Existing successful skills and AAC methods.|Мықты жақтар, қызығушылықтар және коммуникация: Қолда бар табысты дағдылар және AAC құралдары.
Participation and daily life: Environmental accessibility and functional needs.|Қатысу және күнделікті өмір: Ортаның қолжетімділігі және функционалдық қажеттіліктер.
Separate medical concerns: Sleep, pain, eating, hearing and other issues as indicated.|Бөлек медициналық мәселелер: Ұйқы, ауырсыну, тамақтану, есту және басқа мәселелер көрсетілім бойынша.
Child and family perspective: Requests, consent, preferences and questions.|Бала мен отбасының көзқарасы: Сұраныс, келісім, қалаулар және сұрақтар.

5. Recommendations and communication|5. Ұсынымдар және коммуникация
Specific next steps: Who acts, on which question and on what basis?|Нақты кейінгі әрекеттер: Кім, қандай сұрақ бойынша және қандай негізде әрекет етеді?
Responsible professional and follow-up: Verified contact and realistic plan.|Жауапты маман және кейінгі байланыс: Тексерілген байланыс дерегі және шынайы жоспар.
What was communicated to the family: Brief, accessible and without promising an outcome.|Отбасына не хабарланды: Қысқа әрі түсінікті, нәтижеге уәде бермей.
Legal basis for sharing: Recipients, scope, consent and confidentiality.|Ақпарат берудің құқықтық негіздері: Алушылар, көлем, келісім және құпиялылық.'''
REASSESS='''1. Current conclusion|1. Қазіргі қорытынды
Date and questions of the initial assessment: What was assessed, without excessive personal data?|Бастапқы бағалаудың күні және сұрақтары: Артық дербес деректерсіз нақты не бағаланды?
Confirmed information: Which clinical facts have been established?|Расталған деректер: Қандай клиникалық фактілер анықталды?
Reason for uncertainty: Incomplete history, language, setting, method or co-occurring conditions.|Белгісіздік себебі: Толық емес анамнез, тіл, орта, әдіс немесе қатар жүретін жағдайлар.
Family and child's perspective: Questions and preferences in an accessible form.|Отбасы мен баланың көзқарасы: Сұрақтар мен қалаулар қолжетімді нысанда.

2. Plan for obtaining new information|2. Жаңа ақпарат алу жоспары
Missing source A: What would change the conclusion and how can it be obtained lawfully?|Жетіспейтін А дереккөзі: Қорытындыны нақты не өзгерте алады және оны заңды түрде қалай алуға болады?
Missing source B: Information from home, school or a competent professional.|Жетіспейтін Б дереккөзі: Үйден, мектептен немесе құзыретті маманнан алынатын мәліметтер.
Additional medical assessment: Only when clinically indicated.|Қосымша дәрігерлік бағалау: Тек клиникалық көрсетілімдер болғанда.
Second opinion: Reasoning, qualified professional and availability.|Екінші пікір: Негіздеме, құзыретті маман және қолжетімділік.

3. Actions now|3. Қазіргі әрекеттер
Functional needs: Communication, participation, health and accessible environment.|Функционалдық қажеттіліктер: Коммуникация, қатысу, денсаулық және қолжетімді орта.
Support before the final conclusion: Check current conditions of the relevant services.|Түпкілікті қорытындыға дейінгі қолдау: Нақты қызметтердің қолданыстағы шарттарын тексеріңіз.
Health concerns and urgency: Do not wait for a scheduled review when new symptoms occur.|Денсаулық мәселелері және шұғылдық: Жаңа белгілер пайда болғанда жоспарланған қайта қарауды күтпеңіз.
What the family can report earlier: New observations, regression and medical changes.|Отбасы ертерек не хабарлай алады: Жаңа бақылаулар, регресс және денсаулықтағы өзгерістер.

4. Responsibilities and review|4. Жауапкершілік және бақылау
Obtaining information: Professional role, contact and lawful basis.|Мәліметтерді алу: Кәсіби рөл, байланыс және заңды негіз.
Reviewing the clinical decision: Appropriate authority.|Клиникалық шешімді қайта қарау: Тиісті өкілеттіктер.
Conditions and date of contact: Determined individually, without an invented deadline.|Байланыс шарттары мен күні: Ойдан шығарылған мерзімсіз, жеке белгіленеді.
How the outcome will be communicated: Accessible written summary and contact for questions.|Нәтиже қалай хабарланады: Қолжетімді жазбаша қорытынды және сұрақтарға арналған байланыс.

5. Final review|5. Қорытынды бақылау
Information actually obtained: What has changed and what is still missing?|Нақты алынған деректер: Не өзгерді және не әлі жетіспейді?
New clinical question: What are we assessing now and why?|Жаңа клиникалық сұрақ: Қазір нені және не үшін бағалаймыз?
Reassessment decision: Confirmation, insufficient grounds or persistent uncertainty.|Қайта бағалау шешімі: Растау, негіздердің жеткіліксіздігі немесе белгісіздіктің сақталуы.
Next contact: Responsible professional and conditions for returning.|Келесі байланыс: Жауапты маман және қайта жүгіну шарттары.'''
NOTICE='Original educational working form for professional use. Not a validated diagnostic instrument or a mandatory medical form in Kazakhstan. Do not enter children’s personal data into public systems.|Мамандарға арналған авторлық оқу бланкісі. Валидтелген диагностикалық құрал немесе Қазақстанның міндетті медициналық бланкісі емес. Балалардың дербес деректерін ашық жүйелерге енгізбеңіз.'
INTRO={
'diagnostic-report-outline':"For authorised professionals preparing a clinical conclusion. Check the substantive completeness of the written report without replacing mandatory Kazakhstan medical records. The diagnosis may be documented and signed only by an appropriately authorised professional. Distinguish a diagnosis not confirmed from an uncertain result. Share the complete report with a school only when the applicable legal basis and consent requirements are met.|Клиникалық қорытынды жасайтын өкілетті мамандарға арналған. Қазақстанның міндетті медициналық құжаттамасын алмастырмай, жазбаша қорытындының мазмұндық толықтығын тексеріңіз. Диагнозды тиісті өкілеттігі бар маман ғана ресімдеп, қол қояды. Расталмаған диагнозды белгісіз нәтижеден ажыратыңыз. Толық есепті мектепке қолданылатын құқықтық негіз бен келісім талаптары сақталғанда ғана беріңіз.",
'reassessment-action-plan':"For the physician and reassessment team, with family participation. Document uncertainty, required information, second opinions and needs-based support transparently. There is no universal mandatory reassessment interval for all children. Regression and acute medical signs require medical assessment without waiting for a repeat test. A plan without a responsible professional and next contact is incomplete.|Дәрігерге және отбасы қатысатын қайта бағалау командасына арналған. Белгісіздікті, қажетті деректерді, екінші пікірді және қажеттілікке сай қолдауды ашық тіркеңіз. Барлық балаға ортақ міндетті қайта бағалау аралығы жоқ. Регресс пен жедел медициналық белгілер қайталама тестті күтпей дәрігер бағалауын қажет етеді. Жауапты маман мен келесі байланыс көрсетілмеген жоспар толық емес."}
REFS={
'diagnostic-report-outline':['NICE CG128: https://www.nice.org.uk/guidance/cg128/chapter/recommendations','CPS: https://cps.ca/en/documents/position/asd-diagnostic-assessment','CPS full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC6812299/'],
'reassessment-action-plan':['NICE CG128: https://www.nice.org.uk/guidance/cg128/chapter/recommendations','CPS: https://cps.ca/en/documents/position/asd-diagnostic-assessment','CPS full text: https://pmc.ncbi.nlm.nih.gov/articles/PMC6812299/']}
def build(lang,i,stem,title,raw):
    get=lambda s:s.split('|')[i]
    sections=[[get(s) for s in b.splitlines()] for b in raw.split('\n\n')]; title=get(title); notice=get(NOTICE); check=stem=='preassessment-checklist'; intro=get(INTRO[stem]) if not check else ''
    refs=list(REFS[stem]);
    if stem=='diagnostic-report-outline':refs.append('https://adilet.zan.kz/'+('kaz' if lang=='kk' else 'rus')+'/docs/K2000000360')
    target=OUT/lang/'downloads';target.mkdir(parents=True,exist_ok=True)
    label=get('AUTISMHUB / PROFESSIONAL ASSESSMENT|AUTISMHUB / КӘСІБИ БАҒАЛАУ');version= ('Original 14.10.2026 / Localized 14.12.2026' if lang=='en' else 'Түпнұсқа 14.10.2026 / Аударма 14.12.2026')
    d=Document();sec=d.sections[0];sec.page_height=Cm(29.7);sec.page_width=Cm(21);sec.top_margin=Cm(1.7);sec.bottom_margin=Cm(1.7);sec.left_margin=Cm(1.8);sec.right_margin=Cm(1.8)
    for key,sz in [('Normal',10),('Title',18),('Heading 1',12)]:
        st=d.styles[key];st.font.name='DejaVu Sans';st.font.size=Pt(sz);st.font.color.rgb=RGBColor.from_string('263A4E' if key=='Normal' else '24486D');st.paragraph_format.space_after=Pt(5)
    sec.header.paragraphs[0].text=label;sec.footer.paragraphs[0].text=version;d.add_heading(title,0);d.add_paragraph(notice)
    if intro:d.add_paragraph(intro)
    def p(s,size=10,b=False,white=False):return Paragraph(escape(s),ParagraphStyle('p',fontName='HubBold' if b else 'Hub',fontSize=size,leading=size*1.35,textColor=colors.white if white else colors.HexColor('#263A4E'),spaceAfter=5))
    story=[p(label,9,True),p(title,18,True),p(version,8),p(notice,9)]
    if intro:story.append(p(intro,9))
    for j,(head,*rows) in enumerate(sections):
        if (check and j==3) or (not check and j>0):d.add_page_break();story.append(PageBreak())
        d.add_heading(head,1);story.append(p(head,12,True))
        if check:
            for row in rows:d.add_paragraph('□  '+row);story.append(p('□  '+row,10))
        else:
            fields=[get('Field and guidance|Өріс және түсіндірме'),get('Professional record|Маманның жазбасы')];t=d.add_table(rows=1,cols=2);t.style='Table Grid';t.alignment=WD_TABLE_ALIGNMENT.CENTER;t.autofit=False
            for c,w,tx in zip(t.rows[0].cells,[8.7,8.7],fields):
                c.width=Cm(w);c.text=tx;sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'24486D');c._tc.get_or_add_tcPr().append(sh);r=c.paragraphs[0].runs[0];r.bold=True;r.font.color.rgb=RGBColor(255,255,255)
            data=[[p(x,9,True,True) for x in fields]]
            for row in rows:
                tr=t.add_row();tr.height=Cm(3.0);tr.height_rule=WD_ROW_HEIGHT_RULE.AT_LEAST;nosplit=OxmlElement('w:cantSplit');tr._tr.get_or_add_trPr().append(nosplit);c1,c2=tr.cells;c1.width=Cm(8.7);c2.width=Cm(8.7);c1.text=row;c2.text='\n\n';data.append([p(row,10),''])
            tab=Table(data,colWidths=[247,247],rowHeights=[28]+[90]*len(rows),repeatRows=1);tab.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#24486D')),('GRID',(0,0),(-1,-1),.6,colors.HexColor('#B6C7D6')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),8)]));story.append(tab)
    if check:
        h=get('Next step|Келесі қадам');d.add_heading(h,1);story.append(p(h,12,True))
        for f in ['Responsible professional / service|Жауапты маман / қызмет','Information to clarify before the next consultation|Келесі консультацияға дейін нақтылайтын мәліметтер','Authorised method of follow-up contact|Кері байланыстың рұқсат етілген тәсілі']:
            x=get(f);d.add_paragraph(x+'\n'+'_'*60);story.extend([p(x,10),Spacer(1,8),p('_'*72,8)])
    h=get('Sources and limitations|Дереккөздер және шектеулер');d.add_heading(h,1);story.append(p(h,11,True));
    for x in refs:
        if lang=='kk':x=x.replace('CPS full text:', 'CPS толық мәтіні (ағылшын тілінде):')
        d.add_paragraph(x);story.append(p(x,8))
    d.core_properties.author='AutismHub';d.save(target/f'{stem}-{lang}.docx');SimpleDocTemplate(str(target/f'{stem}-{lang}.pdf'),pagesize=A4,leftMargin=50,rightMargin=50,topMargin=40,bottomMargin=40,title=title,author='AutismHub').build(story)
    print(stem,lang,len(sections),sum(len(s)-1 for s in sections))

if __name__=='__main__':
    for i,lang in enumerate(['en','kk']):
        for stem,title,raw in [('diagnostic-report-outline','Diagnostic report outline|Диагностикалық есептің құрылымы',REPORT),('reassessment-action-plan','Reassessment and follow-up action plan|Қайта бағалау және кейінгі әрекеттер жоспары',REASSESS)]:build(lang,i,stem,title,raw)
