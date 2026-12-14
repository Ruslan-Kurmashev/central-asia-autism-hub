from pathlib import Path
import sys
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
# Each pair contains the English and Kazakh translation of the original field.
CHECK='''Preparing for referral|Жүгінуге дайындық
The clinical question and family concerns are recorded in specific terms.|Клиникалық сұрақ пен отбасының сұранысы нақты сөздермен жазылды.
Current observations and developmental history are clarified.|Қазіргі бақылаулар мен даму тарихы нақтыланды.
Existing reports are obtained only to the necessary extent.|Қолда бар қорытындылар қажетті көлемде ғана алынды.
Professional authority and consultation arrangements are checked.|Мамандардың өкілеттігі мен консультация тәсілі тексерілді.

Language and accessibility|Тіл және қолжетімділік
The family's preferred language and the child's languages are clarified.|Отбасыға ыңғайлы тіл мен баланың тілдері нақтыланды.
Interpreting needs and appropriate communication methods are checked.|Аудармашы қажеттілігі мен қолайлы коммуникация тәсілдері тексерілді.
Sensory preferences and opportunities for breaks are considered.|Сенсорлық қалаулар мен үзіліс мүмкіндігі ескерілді.
An accessible feedback format is planned.|Қорытынды ақпараттың қолжетімді форматы белгіленді.

Clinical context|Клиникалық жағдай
Possible changes or loss of previously acquired skills are clarified.|Бұрын меңгерген дағдылардың ықтимал өзгеруі немесе жоғалуы нақтыланды.
Medical questions requiring a physician's assessment are considered.|Дәрігер бағалауын қажет ететін медициналық сұрақтар қаралды.
Information on hearing, vision, sleep and other factors is identified as indicated.|Есту, көру, ұйқы және басқа факторлар туралы мәліметтер көрсетілім бойынша анықталды.
Information sources for different settings in the child's life are known.|Баланың әртүрлі ортадағы өмірі туралы мәліметтердің қайдан алынғаны белгілі.

Instruments and conditions|Құралдар және жағдайлар
The purpose of each instrument is distinguished from medical diagnosis.|Әр құралдың мақсаты медициналық диагностиканың мақсатынан ажыратылды.
Age, language, normative sample and current manual are checked.|Жас, тіл, нормативтік іріктеме және қолданыстағы нұсқаулық тексерілді.
The assessor's competence and necessary permissions are checked.|Орындаушының құзыреті және қажетті лицензиялары тексерілді.
The report will describe instrument limitations.|Есепте әдістеменің шектеулерін сипаттау қарастырылды.

Consent and information|Келісім және деректер
Legal representation and applicable consent procedure are checked.|Заңды өкіл мен қолданылатын келісім тәртібі тексерілді.
An authorised storage and access channel is identified.|Деректерді сақтау мен оларға қол жеткізудің рұқсат етілген арнасы белгіленді.
Legal grounds for sharing with third parties are checked separately.|Мәліметтерді үшінші тұлғаларға берудің заңды негіздері бөлек тексеріледі.
A short and understandable written summary is planned.|Қысқа әрі түсінікті жазбаша қорытынды жоспарланды.

After the consultation|Консультациядан кейін
Responsibility for integrating results is assigned.|Нәтижелерді біріктіруге жауапты маман тағайындалды.
Questions for further assessment and relevant specialists are identified.|Қосымша бағалау сұрақтары мен бейінді мамандар анықталды.
An accessible action addressing the child's current needs is agreed.|Баланың қазіргі қажеттіліктеріне сай қолжетімді әрекет келісілді.
A verified contact and follow-up method are identified.|Тексерілген байланыс дерегі және кейінгі байланыс тәсілі көрсетілді.'''
OBS='''1. Purpose and context|1. Мақсат және жағдай
Clinical or functional question: What needs clarification? Do not predetermine the answer.|Клиникалық немесе функционалдық сұрақ: Нені нақтылау қажет? Жауапты алдын ала тұжырымдамаңыз.
Setting and duration: Where, when and under what demands observation took place.|Орта және ұзақтығы: Бақылау қайда, қашан және қандай талаптармен жүргізілді?
Participants and sources: Who was present and what was reported separately?|Қатысушылар мен дереккөздер: Кім қатысты және қандай мәліметтер бөлек берілді?
Language and communication: Home languages, gestures, AAC and interpreting support.|Тіл және коммуникация: Үйдегі тілдер, ым-ишара, AAC, аударма қолдауы.

2. Accessibility and safety|2. Қолжетімділік және қауіпсіздік
Sensory conditions: Noise, lighting, number of people, opportunity for a break.|Сенсорлық жағдайлар: Шу, жарық, адамдар саны, үзіліс мүмкіндігі.
Communication resources: Visual support, gestures, cards, AAC, written responses.|Қарым-қатынас құралдары: Көрнекі тірек, ым-ишара, карточкалар, AAC, жазбаша жауаптар.
Consent and information: Authorised channel for recording, storage and sharing.|Келісім және деректер: Тіркеу, сақтау және кейін беру үшін рұқсат етілген арна.

3. Observable facts|3. Байқалған фактілер
Observation 1: Situation, action, response. What was offered, what the child did and what changed afterwards.|1-бақылау: жағдай, әрекет, реакция. Не ұсынылды, бала не істеді, содан кейін не өзгерді?
Observation 2: Situation, action, response. Use observable words and actions without labels.|2-бақылау: жағдай, әрекет, реакция. Байқалған сөздер мен әрекеттерді таңбасыз жазыңыз.
Observation 3: Situation, action, response. Do not reproduce protected diagnostic tasks.|3-бақылау: жағдай, әрекет, реакция. Қорғалған диагностикалық тапсырмаларды көшірмеңіз.
Observation 4: Situation, action, response. Record what support was provided.|4-бақылау: жағдай, әрекет, реакция. Қандай қолдау көрсетілгенін белгілеңіз.

4. Comparing contexts|4. Жағдайларды салыстыру
Home / family: What facts did the family report and in which language?|Үй / отбасы: Отбасы қандай фактілерді және қай тілде сипаттады?
Educational setting: Under which conditions is behaviour similar or different?|Білім беру ортасы: Қандай жағдайда мінез-құлық ұқсас немесе өзгеше?
Consultation room / other setting: Could languages or demands influence observation?|Кабинет / басқа жағдай: Тілдер мен талаптар бақылауға әсер етуі мүмкін бе?
Missing information: What needs checking before interpretation?|Жетіспейтін деректер: Түсіндіруден бұрын нені тексеру керек?

5. Summary and further action|5. Қорытынды және кейінгі әрекеттер
Child's strengths: Interests, successful communication and participation.|Баланың мықты жақтары: Қызығушылықтар, сәтті коммуникация және қатысу тәсілдері.
Cautious interpretation: Hypothesis with uncertainty documented.|Сақтықпен түсіндіру: Белгісіздігі көрсетілген болжам.
Recipient of findings: Lawful basis and data minimisation.|Нәтижені кімге беру керек? Заңды негіз, деректерді қажетті көлеммен шектеу.
Next step / responsible person: Which question should be considered next?|Келесі қадам / жауапты маман: Кейін қандай сұрақ қаралуы керек?'''
TEAM='''1. Basis for the meeting|1. Кездесудің негізі
Question for discussion: One specific clinical or functional question.|Талқылау сұрағы: Бір нақты клиникалық немесе функционалдық сұрақ.
Participants and roles: Record authority without collecting unnecessary personal information.|Қатысушылар құрамы және рөлі: Артық дербес деректерді жинамай, өкілеттіктерді белгілеңіз.
Family / child participation: Preferences, consent and communication methods.|Отбасының / баланың қатысуы: Қалаулар, келісім, коммуникация тәсілдері.
Basis for access to information: Lawful basis and authorised storage system.|Мәліметке қол жеткізу негізі: Заңды негіз, рұқсат етілген сақтау жүйесі.

2. Information sources|2. Бақылау дереккөздері
Developmental history and family: Observable examples and sources.|Даму тарихы және отбасы: Байқалған мысалдар және дереккөздер.
Medical information: Facts within the physician's competence.|Медициналық бөлік: Дәрігер құзыреті шегіндегі фактілер.
Communication and everyday skills: Speech, gestures, AAC, participation and support.|Коммуникация және күнделікті дағдылар: Сөйлеу, ым-ишара, AAC, қатысу және қолдау.
Educational setting: Environmental conditions and current needs.|Білім беру жағдайы: Орта шарттары және қазіргі қажеттіліктер.

3. Discrepancies and clinical limitations|3. Қайшылықтар және клиникалық шектеулер
Which information differs? Describe differences between home and consultation without blame.|Қандай деректер сәйкес емес? Үй мен кабинет айырмасын кінә тақпай сипаттау.
Possible reasons: Language, environment, incomplete history and different conditions.|Қайшылықтардың ықтимал себептері: Тіл, орта, толық емес тарих, әртүрлі жағдайлар.
Missing expertise: Referral as indicated.|Қандай маманның сараптамасы жетіспейді? Көрсетілім бойынша кімге жолдау керек?
Remaining uncertainty: Do not replace uncertainty with a majority vote.|Не белгісіз болып қалады? Белгісіздікті механикалық көпшілік дауыспен алмастырмау.

4. Agreed support|4. Келісілген қолдау
Strengths and goals: Child and family needs, achievable goal.|Мықты жақтар және мақсаттар: Отбасы мен баланың қажеттіліктері, қол жеткізуге болатын мақсат.
Proposed support: Specify what, where and by whom.|Ұсынылатын қолдау: Нақты не, қайда және кім ұсынады?
Legal and resource conditions: Confirm availability before making promises.|Құқықтық және ресурстық жағдайлар: Уәде бермес бұрын қызметтің барын тексеру.
Medical question / physician's decision: Separate from educational recommendations.|Медициналық сұрақ / дәрігер шешімі: Педагогикалық ұсынымдардан бөлек.

5. Responsibility and next meeting|5. Жауапкершілік және келесі кездесу
Responsible professional: One role with a contact channel.|Жауапты маман: Байланыс арнасы бар бір рөл.
Information to clarify and follow-up timing: The team chooses timing according to the situation, not the template.|Нені нақтылау керек және байланыс мерзімі: Мерзімді үлгі емес, команда жағдайға қарай таңдайды.
Information for the family: Who will explain the outcome and how accessibly?|Отбасыға ақпарат: Қорытындыны кім және қалай түсінікті жеткізеді?
Consent to sharing: Recipients, lawful basis and minimum necessary amount.|Мәлімет алмасуға келісім: Алушылар, заңды негіз, қажетті ең аз көлем.'''
NOTICE='Original educational working form for professional use. Not a validated diagnostic instrument or a mandatory medical form in Kazakhstan. Do not enter children’s personal data into public systems.|Мамандарға арналған авторлық оқу бланкісі. Валидтелген диагностикалық құрал немесе Қазақстанның міндетті медициналық бланкісі емес. Балалардың дербес деректерін ашық жүйелерге енгізбеңіз.'
INTRO={'structured-observation':"Professionals working within their qualifications. Record observable facts, conditions, communication and differences between settings. Not ADOS-2. Record concrete actions, not labels. Do not record audio or video without a separate lawful basis. One episode cannot establish or exclude autism.|Өз біліктілігі шегінде жұмыс істейтін мамандарға. Байқалған фактілерді, жағдайларды, коммуникацияны және орта айырмасын тіркеу. ADOS-2 емес. Таңбаларды емес, нақты әрекеттерді жазыңыз. Бөлек заңды негізсіз аудио немесе бейне жазбаңыз. Бір оқиға АСБ диагнозын қоймайды және жоққа шығармайды.",'multidisciplinary-team-meeting':"Multidisciplinary team and care coordinator. Record different professional observations, discrepancies and agreed plan. Does not confer diagnostic authority. Limit access and discussion to relevant medical information. Educational opinion and medical diagnosis have different statuses. Record disagreements, not false consensus.|Пәнаралық команда және көмек үйлестірушісі үшін. Кәсіби бақылауларды, қайшылықтарды және келісілген жоспарды тіркеу. Диагноз қою құқығын бермейді. Медициналық ақпаратқа қол жеткізу мен талқылауды қажетті мәліметтермен шектеңіз. Педагог пікірі мен медициналық диагноздың мәртебесі әртүрлі. Жалған келісім жасамай, келіспеушілікті белгілеңіз."}
NICE='NICE CG128: https://www.nice.org.uk/guidance/cg128/chapter/Recommendations';CPS='CPS: https://cps.ca/en/documents/position/asd-diagnostic-assessment';CRC='Autism CRC 2023: https://www.autismcrc.com.au/best-practice/assessment-and-diagnosis'
def build(lang,i,stem,title,raw):
    get=lambda s:s.split('|')[i]
    sections=[[get(s) for s in b.splitlines()] for b in raw.split('\n\n')]; title=get(title); notice=get(NOTICE); check=stem=='preassessment-checklist'; intro=get(INTRO[stem]) if not check else ''
    refs=[NICE,CRC if stem=='multidisciplinary-team-meeting' else CPS];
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
                tr=t.add_row();tr.height=Cm(3.0);tr.height_rule=WD_ROW_HEIGHT_RULE.AT_LEAST;c1,c2=tr.cells;c1.width=Cm(8.7);c2.width=Cm(8.7);c1.text=row;c2.text='\n\n';data.append([p(row,10),''])
            tab=Table(data,colWidths=[247,247],rowHeights=[28]+[90]*len(rows),repeatRows=1);tab.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),colors.HexColor('#24486D')),('GRID',(0,0),(-1,-1),.6,colors.HexColor('#B6C7D6')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),8),('TOPPADDING',(0,0),(-1,-1),8)]));story.append(tab)
    if check:
        h=get('Next step|Келесі қадам');d.add_heading(h,1);story.append(p(h,12,True))
        for f in ['Responsible professional / service|Жауапты маман / қызмет','Information to clarify before the next consultation|Келесі консультацияға дейін нақтылайтын мәліметтер','Authorised method of follow-up contact|Кері байланыстың рұқсат етілген тәсілі']:
            x=get(f);d.add_paragraph(x+'\n'+'_'*60);story.extend([p(x,10),Spacer(1,8),p('_'*72,8)])
    h=get('Sources and limitations|Дереккөздер және шектеулер');d.add_heading(h,1);story.append(p(h,11,True));
    for x in refs:d.add_paragraph(x);story.append(p(x,8))
    d.core_properties.author='AutismHub';d.save(target/f'{stem}-{lang}.docx');SimpleDocTemplate(str(target/f'{stem}-{lang}.pdf'),pagesize=A4,leftMargin=50,rightMargin=50,topMargin=40,bottomMargin=40,title=title,author='AutismHub').build(story)
    print(stem,lang,len(sections),sum(len(s)-1 for s in sections))
for i,lang in enumerate(['en','kk']):
    for stem,title,raw in [('preassessment-checklist','Preparing for developmental assessment|Баланың дамуын бағалауға дайындық',CHECK),('structured-observation','Structured observation sheet|Құрылымдалған бақылау парағы',OBS),('multidisciplinary-team-meeting','Multidisciplinary case discussion record|Жағдайды командалық талқылау хаттамасы',TEAM)]:build(lang,i,stem,title,raw)
