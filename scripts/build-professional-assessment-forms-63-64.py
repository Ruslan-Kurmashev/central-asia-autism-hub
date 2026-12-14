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
DIFF='''1. Clinical question and sources|1. Клиникалық сұрақ және дереккөздер
Observed characteristics and changes: What exactly changed and when? Record the source of the information.|Байқалған белгілер және өзгерістер: Нақты не және қашан өзгерді? Дереккөзді көрсетіңіз.
Language and environment: Home, nursery, school, languages and access to communication.|Тіл және орта: Үй, балабақша, мектеп, тілдер және коммуникацияның қолжетімділігі.
Limitations of existing assessment: Which information is missing or which method was used with procedural deviations?|Қолдағы бағалаудың шектеулері: Қандай дерек жетіспейді немесе қандай әдіс талаптан ауытқып қолданылған?

2. Communication and development|2. Коммуникация және даму
Hearing / vision: Concerns or signs and indications for relevant assessment.|Есту / көру: Шағымдар немесе белгілер және бейінді бағалауға көрсетілімдер.
Speech and languages: Comprehension, expression and history of language exposure.|Сөйлеу және тілдер: Түсіну, ойды жеткізу, тілдік орта тарихы.
Overall / intellectual profile: Possible differences in overall development and adaptive skills.|Жалпы / зияткерлік бейін: Жалпы даму мен бейімделу дағдыларының ықтимал ерекшеліктері.
Social communication: How does it present across settings and with different supports?|Әлеуметтік коммуникация: Әртүрлі ортада және әртүрлі қолдау кезінде қалай көрінеді?

3. Mental and physical health|3. Психикалық және дене саулығы
Attention, activity and regulation: Age, context, ADHD and other possible co-occurring conditions.|Зейін, белсенділік және реттеу: Жас, орта, ADHD және қатар жүруі мүмкін басқа жағдайлар.
Anxiety, mood and stress factors: Changes over time, triggers and accessible assessment.|Мазасыздық, көңіл күй және стресс факторлары: Динамика, қоздырушы жағдайлар, қолжетімді бағалау.
Pain, sleep, nutrition and physical discomfort: New symptoms and need for medical examination.|Ауырсыну, ұйқы, тамақтану және дене жайсыздығы: Жаңа белгілер, дәрігер тексеруінің қажеттілігі.
Neurological signs or regression: Clinical urgency and specialist referral as indicated.|Неврологиялық белгілер немесе регресс: Клиникалық шұғылдық, көрсетілім бойынша бейінді жолдау.

4. Reviewing hypotheses|4. Болжамдарды бағалау
Hypothesis A: Supporting and conflicting information. Do not diagnose from a single sign.|А болжамы: Растайтын және қайшы деректер. Бір белгі бойынша диагноз қоймаңыз.
Hypothesis B: Supporting and conflicting information. Could it coexist with ASD?|Б болжамы: Растайтын және қайшы деректер. АСБ-мен қатар жүруі мүмкін бе?
Information that could change the decision: Additional information rather than unnecessary repeat testing.|Шешімді өзгертуі мүмкін мәліметтер: Артық қайталама тесттердің орнына қосымша ақпарат.
Competent professional and referral: Specify the role and a verifiable pathway.|Құзыретті маман және жолдау: Рөлді және тексеруге болатын бағытты көрсетіңіз.

5. Summary|5. Қорытынды
What is confirmed and what remains unclear: Do not present a diagnosis based on this form.|Не расталды, не белгісіз: Осы бланк бойынша отбасыға дайын диагноз ұсынбаңыз.
Urgent action as indicated: If medical warning signs are present.|Көрсетілім бойынша шұғыл әрекеттер: Медициналық алаңдатарлық белгілер болса.
Needs-based support: What is feasible now under the service conditions?|Қажеттілікке сай қолдау: Қызмет шарттарына сәйкес қазір не істеуге болады?
Responsible professional and follow-up: Actual contact and conditions for reassessment.|Жауапты маман және кері байланыс: Нақты байланыс дерегі және қайта бағалау шарттары.'''
CO='''1. Concern and context|1. Шағым және жағдай
Main changes reported by the family: What is concerning, for how long and in which settings?|Отбасы хабарлаған негізгі өзгерістер: Не алаңдатады, қанша уақыттан бері және қай жерде байқалады?
Sources and accessible communication: Who reported the concern? How does the child express pain or discomfort?|Дереккөздер және қолжетімді коммуникация: Кім хабарлады? Бала ауырсынуды немесе жайсыздықты қалай білдіреді?
Age, environment and changes over time: Timing in relation to illness, demands or routine changes.|Жас, орта және динамика: Аурумен, жүктемемен немесе күн тәртібінің өзгеруімен уақыттық байланысы.

2. Sleep and everyday life|2. Ұйқы және күнделікті өмір
Falling asleep, waking and daytime sleepiness: Clarify duration, regularity and impact on daily life.|Ұйықтап кету, ояну және күндізгі ұйқышылдық: Ұзақтығын, тұрақтылығын және өмірге әсерін нақтылау.
Snoring / pauses in breathing / nocturnal episodes: Consider separate medical assessment as indicated.|Қорылдау / тыныстың тоқтауы / түнгі эпизодтар: Көрсетілім бойынша бөлек медициналық бағалау мүмкіндігі.
Sensory environment and routine changes: What affects sleep and participation? Do not blame the child.|Сенсорлық орта және күн тәртібінің өзгеруі: Ұйқы мен қатысуға не әсер етеді? Балаға кінә тақпаңыз.

3. Physical health|3. Дене саулығы
Nutrition, growth and weight: Restricted diet and medical risks as indicated.|Тамақтану, өсу және салмақ: Шектеулі рацион, көрсетілім бойынша медициналық қауіптер.
Pain, constipation, reflux and gastrointestinal health: What changed and how does the child communicate discomfort?|Ауырсыну, іш қату, рефлюкс және асқазан-ішек жолы: Не өзгерді және бала жайсыздығын қалай жеткізеді?
Hearing and vision: Family information and previous assessments.|Есту және көру: Отбасы деректері, бұрын жүргізілген тексерулер.
Neurological events / regression: Do not delay specialist care by repeating an ASD screen.|Неврологиялық оқиғалар / регресс: АСБ скринингін қайталап, бейінді көмекті кешіктірмеңіз.

4. Mental health and participation|4. Психикалық күй және қатысу
Anxiety, mood and stress: Triggers, duration and changes in functioning.|Мазасыздық, көңіл күй және стресс: Қоздырушы жағдайлар, ұзақтығы, күнделікті қызметінің өзгеруі.
Attention and activity: Context and need for specialist assessment.|Зейін және белсенділік: Қандай жағдайда байқалады және бейінді бағалау қажеттілігі.
Other neurodevelopmental / adaptive concerns: Assess as indicated, not from a single label.|Жүйке жүйесінің дамуы / бейімделуге қатысты басқа мәселелер: Бір диагностикалық таңбаға емес, көрсетілімдерге сүйеніп бағалау.
Safety and urgency: What actions are required if risk is identified?|Қауіпсіздік және шұғылдық: Қауіп анықталса, қандай әрекеттер қажет?

5. Clinical plan|5. Клиникалық жоспар
Questions for the doctor: Investigations based on indications, not a standard package for everyone.|Дәрігер бағалайтын мәселелер: Барлығына бірдей талдаулар жиынтығының орнына көрсетілімдерге сүйену.
What helps now: Communication support and accessible environment.|Қазір не көмектеседі: Коммуникацияны қолдау және қолжетімді орта.
Agreed plan and contact: Responsible professional, referral and contact arrangements.|Келісілген жоспар және байланыс: Жауапты маман, жолдау және байланыс тәртібі.
Limitations and data protection: Sources, missing information, consent and storage.|Шектеулер және деректерді қорғау: Дереккөз, жетіспейтін мәліметтер, келісім және сақтау.'''
NOTICE='Original educational working form for professional use. Not a validated diagnostic instrument or a mandatory medical form in Kazakhstan. Do not enter children’s personal data into public systems.|Мамандарға арналған авторлық оқу бланкісі. Валидтелген диагностикалық құрал немесе Қазақстанның міндетті медициналық бланкісі емес. Балалардың дербес деректерін ашық жүйелерге енгізбеңіз.'
INTRO={
'differential-assessment-map':"For physicians and authorised clinical professionals. A working map of hypotheses and additional clinical questions, not a diagnostic algorithm, exclusion instrument or mandatory protocol. Alternative explanations and co-occurring conditions can coexist. Do not order EEG, MRI or laboratory investigations routinely because autism is suspected. Regression and serious new symptoms require timely medical assessment as indicated.|Дәрігерлерге және өкілетті клиникалық мамандарға арналған. Болжамдар мен қосымша клиникалық сұрақтарды жүйелейтін жұмыс картасы. Диагностикалық алгоритм, диагнозды жоққа шығару құралы немесе міндетті хаттама емес. Балама түсіндірме мен қатар жүретін жағдай бірге кездесуі мүмкін. АСБ-ға күдік болғаны үшін ЭЭГ, МРТ немесе зертханалық зерттеулерді жаппай тағайындамаңыз. Регресс немесе елеулі жаңа белгілер көрсетілім бойынша уақтылы дәрігер бағалауын қажет етеді.",
'cooccurring-conditions-checklist':"For physicians and professionals recording questions for medical consultation. Collect physical and mental health concerns, not diagnoses from a symptom list. Do not attribute new symptoms automatically to autism. With seizures, regression or other potentially serious symptoms, urgency is assessed by an appropriately qualified clinician. In immediate danger, use the local emergency pathway. This form does not prescribe medicines, diets or investigations.|Дәрігерлерге және медициналық консультацияға арналған мәселелерді тіркейтін мамандарға. Дене және психикалық денсаулық туралы сұрақтарды жинау, белгілер тізімі бойынша диагноз қою емес. Жаңа белгіні автоматты түрде аутизмге телімеңіз. Ұстамалар, регресс немесе ықтимал елеулі белгілер кезінде шұғылдықты құзыретті дәрігер бағалайды. Тікелей қауіп төнсе, жергілікті шұғыл көмек тәртібін пайдаланыңыз. Бланк дәрі-дәрмек, диета немесе зерттеулерді тағайындамайды."}
REFS={
'differential-assessment-map':['NICE CG128: https://www.nice.org.uk/guidance/cg128/chapter/Recommendations','CPS: https://cps.ca/en/documents/position/asd-diagnostic-assessment'],
'cooccurring-conditions-checklist':['NICE CG170: https://www.nice.org.uk/guidance/cg170/chapter/recommendations','CPS: https://cps.ca/en/documents/position/asd-post-diagnostic-management']}
def build(lang,i,stem,title,raw):
    get=lambda s:s.split('|')[i]
    sections=[[get(s) for s in b.splitlines()] for b in raw.split('\n\n')]; title=get(title); notice=get(NOTICE); check=stem=='preassessment-checklist'; intro=get(INTRO[stem]) if not check else ''
    refs=REFS[stem];
    if check:refs.append('https://adilet.zan.kz/'+('kaz' if lang=='kk' else 'rus')+'/docs/K2000000360')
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
    for x in refs:d.add_paragraph(x);story.append(p(x,8))
    d.core_properties.author='AutismHub';d.save(target/f'{stem}-{lang}.docx');SimpleDocTemplate(str(target/f'{stem}-{lang}.pdf'),pagesize=A4,leftMargin=50,rightMargin=50,topMargin=40,bottomMargin=40,title=title,author='AutismHub').build(story)
    print(stem,lang,len(sections),sum(len(s)-1 for s in sections))
def sleep_csv(lang,i):
    pairs=["Day|Күн", "Date (complete locally)|Күні (жергілікті жерде толтыру)", "Start of bedtime preparation|Ұйқыға дайындықтың басталуы", "Estimated time of falling asleep|Болжамды ұйықтап кету уақыты", "Night waking|Түнгі оянулар", "Morning wake-up time|Таңертеңгі тұру уақыты", "Daytime sleep|Күндізгі ұйқы", "Snoring / breathing characteristics|Қорылдау / тыныс алу ерекшеліктері", "Possible pain or discomfort|Ықтимал ауырсыну немесе жайсыздық", "Notes / conditions|Ескертпелер / жағдайлар"]
    target=OUT/lang/'downloads';target.mkdir(parents=True,exist_ok=True)
    with (target/f'cooccurring-conditions-sleep-log-{lang}.csv').open('w',encoding='utf-8-sig',newline='') as f:
        writer=csv.writer(f,delimiter=';');writer.writerow([p.split('|')[i] for p in pairs]);writer.writerows([[str(day)]+['']*9 for day in range(1,15)])
if __name__=='__main__':
    for i,lang in enumerate(['en','kk']):
        for stem,title,raw in [('differential-assessment-map','Differential assessment map|Дифференциалдық бағалау картасы',DIFF),('cooccurring-conditions-checklist','Co-occurring conditions checklist|Қатар жүретін жағдайларды тексеру тізімі',CO)]:build(lang,i,stem,title,raw)
        sleep_csv(lang,i)
