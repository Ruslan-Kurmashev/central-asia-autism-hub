import type { Locale } from '../site.config';

/** Verified Kazakhstan and international online announcements only. Never publish unverified
 * dates, organisers, registration links or translations as confirmed facts.
 * Two expressly approved December 2026 provisional notices are the only exception;
 * see the dated decision and retain sourceVerified=false.
 * ISO dates follow the Asia/Almaty calendar; expiresOn is the final useful day.
 * Published verified records remain visible after expiry with an archive label.
 * Expiry describes the listing's useful period, not proof that the event took place.
 */
export type AnnouncementKind = 'webinar' | 'event' | 'course' | 'announcement';
export type AnnouncementAudience = 'parents' | 'professionals' | 'everyone';
export type AnnouncementFormat = 'online' | 'in-person' | 'hybrid';
export type AnnouncementCost = 'free' | 'paid' | 'unknown';

export interface KazakhstanAnnouncement {
  id: string;
  kind: AnnouncementKind;
  audience: AnnouncementAudience;
  format: AnnouncementFormat;
  cost: AnnouncementCost;
  beginsOn: string;
  expiresOn: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  organiser: Record<Locale, string>;
  city?: Record<Locale, string>;
  sourceUrl: string;
  imageSrc: string;
  imageAlt: Record<Locale, string>;
  imageKind: 'official-brand' | 'organiser-logo' | 'organiser-image' | 'editorial-illustration' | 'owner-supplied-photo' | 'stock-photo';
  isPublished: boolean;
  sourceVerified: boolean;
  /** Limited owner-approved exception; not proof of organiser confirmation. */
  ownerApprovedProvisional?: true;
}

/** Primary-source verified records plus two separately identified provisional notices. */
export const KZ_ANNOUNCEMENTS: KazakhstanAnnouncement[] = [
  {
    id: 'divergent-autism-education-webinar-2026-10-27',
    kind: 'webinar',
    audience: 'everyone',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-10-27',
    expiresOn: '2026-10-27',
    title: {
      ru: 'Аутизм и обучение: как сделать образование доступнее',
      kk: 'Аутизм және оқыту: білім беруді қалай қолжетімді етуге болады',
      en: 'Autism in Education: Learn, Teach and Thrive Differently',
    },
    summary: {
      ru: '27 октября, 16:00-17:00 по Казахстану. Онлайн-вебинар Nat Hawley об аутизме, обучении и доступной образовательной среде. Язык английский. Для бесплатного участия выберите билет Community Access на странице организатора.',
      kk: '27 қазан, Қазақстан уақытымен 16:00-17:00. Nat Hawley жүргізетін аутизм, оқу және қолжетімді білім беру ортасы туралы ағылшын тіліндегі онлайн вебинар. Тегін қатысу үшін ұйымдастырушы парақшасынан Community Access билетін таңдаңыз.',
      en: '27 October, 16:00-17:00 Kazakhstan time (UTC+5). Nat Hawley explores autism, learning and inclusive educational design. In English. Select the free Community Access ticket when registering.',
    },
    organiser: {
      ru: 'Divergent Thinking / Nat Hawley',
      kk: 'Divergent Thinking / Nat Hawley',
      en: 'Divergent Thinking / Nat Hawley',
    },
    sourceUrl: 'https://events.humanitix.com/autism-in-education-learn-teach-and-thrive-differently/tickets?dateId=6abc4bf147d5608a11f12bac',
    imageSrc: 'https://static.wixstatic.com/media/9f5551_ee88ccf4c3094f74bce74fae139da432~mv2.png',
    imageAlt: {
      ru: 'Официальный логотип Divergent Thinking. Не индивидуальная афиша вебинара.',
      kk: 'Divergent Thinking ұйымының ресми логотипі. Вебинардың жеке афишасы емес.',
      en: 'Official Divergent Thinking logo, not a dedicated webinar poster.',
    },
    imageKind: 'organiser-logo',
    isPublished: false,
    sourceVerified: true,
  },
  {
    id: 'twinkl-autism-girls-secondary-school-2026-10-28',
    kind: 'webinar',
    audience: 'professionals',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-10-28',
    expiresOn: '2026-10-28',
    title: {
      ru: 'Аутизм у девочек в школе: позднее распознавание и поддержка',
      kk: 'Мектептегі қыз балалардағы аутизм: кеш анықтау және қолдау',
      en: 'Autism and Girls at Secondary School (Conduit Festival)',
    },
    summary: {
      ru: '28 октября, 21:00-23:00 по Казахстану. Бесплатный онлайн-фестиваль Twinkl TeachMeet для педагогов. Выступление Dr Catriona Stewart об аутизме у девочек запланировано на 22:00-23:00. Язык английский.',
      kk: '28 қазан, Қазақстан уақытымен 21:00-23:00. Педагогтерге арналған Twinkl TeachMeet тегін онлайн іс-шарасы. Dr Catriona Stewart қыз балалардағы аутизм туралы 22:00-23:00 аралығында баяндама жасайды. Тілі ағылшын.',
      en: '28 October, 21:00-23:00 Kazakhstan time (UTC+5). Free Twinkl TeachMeet online event for educators. Dr Catriona Stewart speaks about autism in girls from 22:00 to 23:00. In English.',
    },
    organiser: {
      ru: 'Twinkl TeachMeet',
      kk: 'Twinkl TeachMeet',
      en: 'Twinkl TeachMeet',
    },
    sourceUrl: 'https://www.twinkl.co.uk/events/teachmeet/Conduit-Festival-of-Learning-Day-Three',
    imageSrc: 'https://images.twinkl.co.uk/tw1n/image/private/t_630/image_repo/teach_events/teachmeet-fb-events-profile-image-1615892637.jpg',
    imageAlt: {
      ru: 'Официальный логотип Twinkl TeachMeet с изображением руки и лампы. Не индивидуальная афиша выступления.',
      kk: 'Қол мен шам бейнеленген Twinkl TeachMeet ресми логотипі. Баяндаманың жеке афишасы емес.',
      en: 'Official Twinkl TeachMeet logo showing a hand and a lightbulb, not a dedicated event poster.',
    },
    imageKind: 'organiser-logo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'uchmet-inclusive-learning-autism-2026-10-31',
    kind: 'webinar',
    audience: 'professionals',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-10-31',
    expiresOn: '2026-10-31',
    title: {
      ru: 'Доступная образовательная среда для детей с аутизмом',
      kk: 'Аутизмі бар балаларға қолжетімді білім беру ортасын қалыптастыру',
      en: 'Creating an accessible learning environment for autistic children',
    },
    summary: {
      ru: '31 октября, 14:00-15:30 по Казахстану. Бесплатный прямой эфир «УчМет» на русском языке для педагогов и специалистов об особых образовательных потребностях детей с РАС. Сертификат и доступ к материалам предоставляются платно.',
      kk: '31 қазан, Қазақстан уақытымен 14:00-15:30. «УчМет» ұйымының аутизмі бар балалардың ерекше білім беру қажеттіліктері туралы орыс тіліндегі тегін онлайн вебинары. Сертификат пен материалдарға қол жеткізу ақылы.',
      en: '31 October, 14:00-15:30 Kazakhstan time (UTC+5). A free live Russian-language UchMet webinar for educators on accessible learning environments for autistic children. Certificates and access to materials cost extra.',
    },
    organiser: {
      ru: 'УчМет',
      kk: 'УчМет',
      en: 'UchMet',
    },
    sourceUrl: 'https://www.uchmet.ru/events/item/4197389/',
    imageSrc: 'https://www.uchmet.ru/imgs/uchmet/680x300.png',
    imageAlt: {
      ru: 'Официальный фирменный баннер образовательного портала «УчМет», не афиша конкретного вебинара.',
      kk: '«УчМет» білім беру порталының ресми фирмалық баннері, нақты вебинардың афишасы емес.',
      en: 'Official UchMet education portal banner, not a dedicated webinar poster.',
    },
    imageKind: 'organiser-logo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'beyim-preschool-inclusive-support-2026-10-19',
    kind: 'course',
    audience: 'professionals',
    format: 'online',
    cost: 'paid',
    beginsOn: '2026-10-19',
    expiresOn: '2026-10-19',
    title: {
      ru: 'Педагогическая поддержка дошкольников с особыми образовательными потребностями',
      kk: 'Ерекше білім беру қажеттіліктері бар мектепке дейінгі балаларға педагогикалық қолдау',
      en: 'Educational support for preschool children with special educational needs',
    },
    summary: {
      ru: 'Онлайн-курс Beyim Learn по работе в инклюзивной дошкольной среде. 80 академических часов; ближайшая заявленная группа стартует 19 октября. Стоимость и места уточняйте перед регистрацией.',
      kk: 'Beyim Learn платформасындағы инклюзивті мектепке дейінгі ортада жұмыс істеуге арналған 80 академиялық сағаттық онлайн курс. Келесі жарияланған топ 19 қазанда басталады. Бағасы мен бос орындарды тіркелу алдында нақтылаңыз.',
      en: 'An 80-academic-hour Beyim Learn online course on inclusive preschool education. The next advertised group starts on 19 October. Check price and availability before registering.',
    },
    organiser: { ru: 'Beyim Learn', kk: 'Beyim Learn', en: 'Beyim Learn' },
    sourceUrl: 'https://beyim.edu.kz/learn/inclusive-support-preschool-children-special-needs',
    imageSrc: 'images/events/beyim-preschool-user-photo.webp',
    imageAlt: {
      ru: 'Фотография, предоставленная пользователем: педагог помогает детям дошкольного возраста во время творческого занятия. Не фотография самого курса Beyim Learn.',
      kk: 'Пайдаланушы ұсынған сурет: педагог мектепке дейінгі балаларға шығармашылық сабақта көмектесуде. Beyim Learn курсының нақты фотосуреті емес.',
      en: 'User-provided photograph of a teacher helping preschool children during an art activity, not a photograph of the Beyim Learn course itself.',
    },
    imageKind: 'owner-supplied-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'tamyr-education-forum-2026-10-27',
    kind: 'event',
    audience: 'professionals',
    format: 'in-person',
    cost: 'free',
    beginsOn: '2026-10-27',
    expiresOn: '2026-10-27',
    title: {
      ru: 'Tamyr Education Forum 2026',
      kk: 'Tamyr Education Forum 2026',
      en: 'Tamyr Education Forum 2026',
    },
    summary: {
      ru: 'Форум об образовательном неравенстве, поддерживающей школьной среде и сотрудничестве образовательных инициатив. Участие бесплатное, нужна предварительная регистрация; количество мест ограничено.',
      kk: 'Білім берудегі теңсіздік, қолдаушы мектеп ортасы және білім беру бастамаларының серіктестігі туралы форум. Қатысу тегін, алдын ала тіркелу қажет; орын саны шектеулі.',
      en: 'A forum addressing educational inequality, supportive school environments and partnerships between education initiatives. Free participation with advance registration; places are limited.',
    },
    organiser: { ru: 'Tamyr Platform / EA Charity', kk: 'Tamyr Platform / EA Charity', en: 'Tamyr Platform / EA Charity' },
    city: { ru: 'Алматы, Narxoz Business School', kk: 'Алматы, Narxoz Business School', en: 'Almaty, Narxoz Business School' },
    sourceUrl: 'https://tamyrplatform.com/blog/registraciya-tamyr-education-forum-2026/',
    imageSrc: 'https://tamyrplatform.com/app/uploads/2026/07/group-18739.png',
    imageAlt: {
      ru: 'Официальный графический знак Tamyr Education Forum 2026.',
      kk: 'Tamyr Education Forum 2026 ресми графикалық белгісі.',
      en: 'Official Tamyr Education Forum 2026 wordmark.',
    },
    imageKind: 'official-brand',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'satr-inclusive-education-conference-2026-10-29',
    kind: 'event',
    audience: 'everyone',
    format: 'hybrid',
    cost: 'free',
    beginsOn: '2026-10-29',
    expiresOn: '2026-10-30',
    title: {
      ru: 'Конференция Центра САТР: инклюзивное образование и междисциплинарная поддержка',
      kk: 'САТР орталығының конференциясы: инклюзивті білім және пәнаралық қолдау',
      en: 'SATR Centre conference: inclusive education and interdisciplinary support',
    },
    summary: {
      ru: 'Международная конференция о включении детей с инвалидностью в образование, ранней поддержке и взаимодействии специалистов. Очное участие по регистрации; также анонсированы прямые трансляции.',
      kk: 'Мүгедектігі бар балалардың білімге қатысуы, ерте қолдау және мамандардың өзара әрекеттестігі туралы халықаралық конференция. Офлайн қатысуға тіркелу қажет; тікелей эфир де жоспарланған.',
      en: 'An international conference on inclusion in education, early support and cross-disciplinary cooperation. Registration is required for in-person attendance; live streams are also announced.',
    },
    organiser: { ru: 'Центр САТР', kk: 'САТР орталығы', en: 'SATR Centre' },
    city: { ru: 'Алматы, LuxHall', kk: 'Алматы, LuxHall', en: 'Almaty, LuxHall' },
    sourceUrl: 'https://conference-satr.kz/',
    imageSrc: 'images/events/satr-logo.svg',
    imageAlt: {
      ru: 'Логотип Центра САТР: голубой орнамент с зелёным растением и надписью «САТР».',
      kk: 'САТР орталығының логотипі: жасыл өсімдік бейнеленген көгілдір өрнек және «САТР» жазуы.',
      en: 'SATR Centre logo with a blue ornamental design, green plant motif and SATR lettering.',
    },
    imageKind: 'organiser-logo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'astana-aba-specialist-course-2026-10-31',
    kind: 'course',
    audience: 'professionals',
    format: 'in-person',
    cost: 'paid',
    beginsOn: '2026-10-31',
    expiresOn: '2026-11-08',
    title: {
      ru: 'Обучение ABA для специалистов: очный курс в Астане',
      kk: 'Мамандарға арналған ABA оқуы: Астанадағы офлайн курс',
      en: 'ABA training for professionals: in-person course in Astana',
    },
    summary: {
      ru: '31 октября - 8 ноября, Астана, центр Balance. Очный курс ABA-школы Юлии Эрц по принципам и методам прикладного анализа поведения, включая работу с детьми с аутизмом. Стоимость по странице организатора - 600 евро. Наличие мест и условия участия уточняйте при регистрации.',
      kk: '31 қазан - 8 қараша, Астана, Balance орталығы. Юлия Эрцтің ABA мектебі өткізетін мінез-құлықты қолданбалы талдау әдістері бойынша офлайн курс, оның ішінде аутизмі бар балалармен жұмыс істеу тақырыптары қамтылады. Ұйымдастырушы көрсеткен баға - 600 еуро. Орындар мен қатысу шарттарын тіркелу кезінде нақтылаңыз.',
      en: '31 October - 8 November, Astana, Balance centre. An in-person ABA School of Yulia Erts course on applied behaviour analysis, including topics relevant to supporting autistic children. Organiser-listed price: €600. Confirm places and participation terms before registering.',
    },
    organiser: { ru: 'ABA-школа Юлии Эрц', kk: 'Юлия Эрцтің ABA мектебі', en: 'ABA School of Yulia Erts' },
    city: { ru: 'Астана, центр Balance', kk: 'Астана, Balance орталығы', en: 'Astana, Balance centre' },
    sourceUrl: 'https://aba-kurs.com/services/course/106268/',
    imageSrc: 'images/editorial/photos/parent-task-analysis-notes.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: канцелярские принадлежности на зелёной поверхности. Иллюстрация обучения, не фотография курса в Астане.',
      kk: 'Pexels сток фотосуреті: жасыл беттегі кеңсе құралдары. Оқу тақырыбына арналған, Астанадағы курстың фотосуреті емес.',
      en: 'Pexels stock photo of stationery on a green surface, illustrating learning and not the actual Astana course.',
    },
    imageKind: 'stock-photo',
    isPublished: false,
    sourceVerified: false,
  },
  {
    id: 'almaty-sensory-integration-training-2026-11-14',
    kind: 'event',
    audience: 'professionals',
    format: 'in-person',
    cost: 'unknown',
    beginsOn: '2026-11-14',
    expiresOn: '2026-11-15',
    title: {
      ru: 'Сенсорная интеграция: семинар для коррекционных педагогов в Алматы',
      kk: 'Сенсорлық интеграция: Алматыдағы арнайы педагогтерге арналған семинар',
      en: 'Sensory integration: a workshop for special educators in Almaty',
    },
    summary: {
      ru: '14-15 ноября, Алматы. Практический семинар центра «Умай», модуль 1: вводные сведения о сенсорной обработке, обсуждение практических упражнений и работы с оборудованием. Стоимость, адрес и наличие мест уточняйте непосредственно у организатора. Анонс не является рекомендацией метода лечения.',
      kk: '14-15 қараша, Алматы. «Умай» орталығы ұйымдастыратын тәжірибелік семинардың бірінші модулі: сенсорлық өңдеу туралы кіріспе мәлімет, жаттығулар мен құрал-жабдықтарды қолдану мәселелері. Бағасын, нақты мекенжайын және бос орындарды ұйымдастырушыдан нақтылаңыз. Бұл хабарландыру емдеу әдісін ұсыну болып саналмайды.',
      en: '14-15 November, Almaty. Module 1 of a practical Umai Centre seminar introducing sensory processing, exercises and equipment-based activities. Confirm the price, exact venue and available places with the organiser. Listing the event is not an endorsement of a treatment approach.',
    },
    organiser: { ru: 'Центр «Умай»', kk: '«Умай» орталығы', en: 'Umai Centre' },
    city: { ru: 'Алматы', kk: 'Алматы', en: 'Almaty' },
    sourceUrl: 'https://www.umai-center.kz/services/training/sensory-integration-almaty-november-2026',
    imageSrc: 'images/editorial/photos/parent-sensory-headphones.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: наушники и предметы для сенсорных занятий. Тематическое изображение, не фотография семинара.',
      kk: 'Pexels сток фотосуреті: құлаққап пен сенсорлық сабақтарға арналған заттар. Тақырыптық сурет, семинар фотосуреті емес.',
      en: 'Pexels stock photo of headphones and sensory objects, an illustrative image rather than a photograph of the seminar.',
    },
    imageKind: 'stock-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'udmurt-iro-autism-maths-webinar-2026-11-02',
    kind: 'webinar',
    audience: 'professionals',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-11-02',
    expiresOn: '2026-11-02',
    title: {
      ru: 'Развитие математических навыков у детей с РАС: онлайн-вебинар',
      kk: 'Аутизмі бар балалардың математикалық дағдыларын дамыту: онлайн вебинар',
      en: 'Developing maths skills in autistic children: online webinar',
    },
    summary: {
      ru: '2 ноября, 14:30-17:30 по времени организатора (Ижевск). Бесплатная онлайн-встреча Института развития образования Удмуртской Республики для педагогов, сопровождающих школьников с РАС. Требуется предварительная регистрация, информация о подключении на странице организатора. Язык русский.',
      kk: '2 қараша, ұйымдастырушы уақытымен (Ижевск) 14:30-17:30. Удмурт Республикасының білім беруді дамыту институты аутизмі бар оқушылармен жұмыс істейтін педагогтерге арналған тегін онлайн вебинар өткізеді. Алдын ала тіркелу қажет, қосылу тәртібі ұйымдастырушы сайтында берілген. Тілі орысша.',
      en: '2 November, 14:30-17:30 in the organiser’s local time (Izhevsk). Free online session by the Udmurt Republic Institute for Education Development for educators supporting autistic pupils. Advance registration required. Held in Russian; joining details are on the organiser page.',
    },
    organiser: {
      ru: 'Институт развития образования Удмуртской Республики',
      kk: 'Удмурт Республикасының білім беруді дамыту институты',
      en: 'Udmurt Republic Institute for Education Development',
    },
    sourceUrl: 'https://www.iro18.ru/announce-events/view.php?ELEMENT_ID=6359',
    imageSrc: 'images/editorial/photos/parent-development-shape-sorter.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: деревянная игрушка-сортер с геометрическими фигурами. Иллюстрация обучения, не фотография вебинара.',
      kk: 'Pexels сток фотосуреті: геометриялық пішіндері бар ағаш сұрыптау ойыншығы. Оқу тақырыбындағы иллюстрация, вебинар фотосуреті емес.',
      en: 'Pexels stock photograph of a wooden shape-sorter toy, illustrating early maths rather than the webinar itself.',
    },
    imageKind: 'stock-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'mgppu-preschool-support-hybrid-conference-2026-11-10',
    kind: 'event',
    audience: 'professionals',
    format: 'hybrid',
    cost: 'unknown',
    beginsOn: '2026-11-10',
    expiresOn: '2026-11-10',
    title: {
      ru: 'Сопровождение дошкольников, включая детей с РАС: конференция МГППУ',
      kk: 'Мектеп жасына дейінгі балаларды, оның ішінде аутизмі бар балаларды қолдау: ММППУ конференциясы',
      en: 'Preschool support, including autism: MSUPE conference',
    },
    summary: {
      ru: '10 ноября. Научно-практическая конференция Московского государственного психолого-педагогического университета с онлайн-трансляциями и дистанционным участием. В программе есть площадка по сопровождению дошкольников с РАС. Заявки слушателей принимаются до 1 ноября включительно. Условия онлайн-подключения уточняйте у организатора. Язык русский.',
      kk: '10 қараша. Мәскеу мемлекеттік психологиялық-педагогикалық университетінің офлайн және онлайн қатысу мүмкіндігі бар ғылыми-тәжірибелік конференциясы. Бағдарламада аутизмі бар мектепке дейінгі балаларды қолдау тақырыбы қарастырылады. Тыңдаушылар өтінімі 1 қарашаға дейін қабылданады. Онлайн қосылу шарттарын ұйымдастырушыдан нақтылаңыз. Тілі орысша.',
      en: '10 November. Moscow State University of Psychology and Education research and practice conference with online streaming and remote participation. Includes a session on support for preschool children with autism. Listener applications close on 1 November inclusive. Confirm remote access details with the organiser. In Russian.',
    },
    organiser: {
      ru: 'МГППУ / Федеральный ресурсный центр по РАС',
      kk: 'ММППУ / аутизм бойынша федералдық ресурстық орталық',
      en: 'Moscow State University of Psychology and Education / Federal Autism Resource Centre',
    },
    sourceUrl: 'https://mgppu.ru/project/305/news/18234',
    imageSrc: 'images/editorial/photos/kz-help-005.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: образовательные игрушки на полках дошкольной группы. Иллюстрация дошкольного образования, не фотография конференции.',
      kk: 'Pexels сток фотосуреті: мектепке дейінгі топтағы сөрелерде орналасқан ойыншықтар. Конференцияның фотосуреті емес.',
      en: 'Pexels stock photograph of preschool learning toys on shelves, illustrating early education, not the conference.',
    },
    imageKind: 'stock-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'uchmet-functional-communication-pecs-2026-12-05',
    kind: 'webinar',
    audience: 'professionals',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-12-05',
    expiresOn: '2026-12-05',
    title: {
      ru: 'Функциональная коммуникация с помощью карточек PECS: бесплатный вебинар',
      kk: 'PECS карточкалары арқылы функционалдық қарым-қатынасты қолдау: тегін вебинар',
      en: 'Functional communication using PECS picture cards: free webinar',
    },
    summary: {
      ru: '5 декабря, 14:00 по Москве (16:00 в Казахстане). Бесплатный онлайн-вебинар «УчМет» для логопедов и дефектологов о функциональной коммуникации детей с особыми образовательными потребностями. Участие бесплатно, сертификат и дополнительные материалы могут быть платными. Язык русский.',
      kk: '5 желтоқсан, Мәскеу уақытымен 14:00 (Қазақстанда 16:00). «УчМет» логопедтер мен арнайы педагогтерге ерекше білім беру қажеттіліктері бар балалардың функционалдық қарым-қатынасы туралы тегін онлайн вебинар өткізеді. Қатысу тегін, сертификат пен қосымша материалдар ақылы болуы мүмкін. Тілі орысша.',
      en: '5 December at 14:00 Moscow time (16:00 Kazakhstan time). Free UchMet online webinar for speech and special education professionals on functional communication with picture cards for children with additional learning needs. Attendance is free; certificates and additional materials may cost extra. In Russian.',
    },
    organiser: { ru: 'УчМет', kk: 'УчМет', en: 'UchMet' },
    sourceUrl: 'https://www.uchmet.ru/events/item/4216544/',
    imageSrc: 'images/editorial/photos/parent-communication-cards.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: чистые карточки для заметок. Это тематическая иллюстрация, не официальный комплект PECS.',
      kk: 'Pexels сток фотосуреті: жазуға арналған бос карточкалар. Бұл ресми PECS жиынтығы емес, тақырыптық иллюстрация.',
      en: 'Pexels stock photograph of blank note cards. These are not an official PECS communication set.',
    },
    imageKind: 'stock-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'ari-multimodal-hand-gestures-2026-11-18',
    kind: 'webinar',
    audience: 'everyone',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-11-18',
    expiresOn: '2026-11-18',
    title: {
      ru: 'Жесты и речь: поддержка коммуникации у нейроотличных людей',
      kk: 'Ым-ишара мен сөйлеу: нейроәртүрлі адамдардың қарым-қатынасын қолдау',
      en: 'Hand gestures and speech: supporting language development in neurodiverse people',
    },
    summary: {
      ru: 'Бесплатный вебинар Autism Research Institute на английском языке. Исследования восприятия речи и жестов с использованием отслеживания взгляда и ЭЭГ. Регистрация на сайте организатора.',
      kk: 'Autism Research Institute ұйымдастыратын ағылшын тіліндегі тегін вебинар. Көз қозғалысын бақылау және ЭЭГ арқылы сөйлеу мен ым-ишараны қабылдау зерттеулері. Тіркелу ұйымдастырушы сайтында.',
      en: 'A free English-language Autism Research Institute webinar on speech and gesture comprehension, including eye-tracking and EEG research. Register with the organiser.',
    },
    organiser: {
      ru: 'Autism Research Institute',
      kk: 'Autism Research Institute',
      en: 'Autism Research Institute',
    },
    sourceUrl: 'https://autism.org/webinar/using-multimodal-communication-with-hand-gestures-to-support-language-development-in-neurodiverse-individuals/',
    imageSrc: 'images/editorial/photos/event-ari-gestures-sign-language.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: крупный план рук, выполняющих жесты. Тематическая иллюстрация коммуникации, не официальная афиша вебинара.',
      kk: 'Pexels сток фотосуреті: ым-ишара жасап тұрған қолдар. Қарым-қатынас тақырыбына арналған, ұйымдастырушының ресми афишасы емес.',
      en: 'Pexels stock photograph of hands making sign-language gestures; used to illustrate communication, not as the official event banner.',
    },
    imageKind: 'stock-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    id: 'ari-gi-symptoms-behavior-2026-12-02',
    kind: 'webinar',
    audience: 'everyone',
    format: 'online',
    cost: 'free',
    beginsOn: '2026-12-02',
    expiresOn: '2026-12-02',
    title: {
      ru: 'Аутизм и желудочно-кишечные симптомы: обзор исследований 2026 года',
      kk: 'Аутизм және асқазан-ішек белгілері: 2026 жылғы зерттеулерге шолу',
      en: '2026 research updates: gastrointestinal symptoms and behavior in autism',
    },
    summary: {
      ru: 'Бесплатный вебинар Autism Research Institute на английском языке. Исследователь Bradley Ferguson представит новые данные о связи желудочно-кишечных симптомов и поведения при аутизме.',
      kk: 'Autism Research Institute ұйымдастыратын ағылшын тіліндегі тегін вебинар. Зерттеуші Bradley Ferguson аутизмдегі асқазан-ішек белгілері мен мінез-құлықтың байланысы туралы деректерді талқылайды.',
      en: 'A free English-language Autism Research Institute webinar. Researcher Bradley Ferguson discusses emerging findings on gastrointestinal symptoms and behavior in autism.',
    },
    organiser: {
      ru: 'Autism Research Institute',
      kk: 'Autism Research Institute',
      en: 'Autism Research Institute',
    },
    sourceUrl: 'https://autism.org/webinar/2026-research-updates-gi-symptoms-behavior/',
    imageSrc: 'images/editorial/photos/event-ari-gi-anatomical-model.jpg',
    imageAlt: {
      ru: 'Стоковая фотография Pexels: учебная анатомическая модель с органами пищеварения. Не официальная афиша вебинара.',
      kk: 'Pexels сток фотосуреті: ас қорыту мүшелері көрсетілген анатомиялық оқу моделі. Ұйымдастырушының ресми афишасы емес.',
      en: 'Pexels stock photograph of an educational anatomical model showing digestive organs, not the organiser’s official event banner.',
    },
    imageKind: 'stock-photo',
    isPublished: true,
    sourceVerified: true,
  },
  {
    "id": "uchmet-inclusive-preschool-support-2026-12-27",
    "kind": "webinar",
    "audience": "professionals",
    "format": "online",
    "cost": "free",
    "beginsOn": "2026-12-27",
    "expiresOn": "2026-12-27",
    "title": {
      "ru": "Психолого-педагогическое сопровождение детей с ОВЗ в инклюзивном дошкольном образовании",
      "kk": "Инклюзивті мектепке дейінгі білім беруде ерекше білім беру қажеттіліктері бар балаларды психологиялық-педагогикалық қолдау",
      "en": "Psychological and educational support for children with additional learning needs in inclusive preschool education"
    },
    "summary": {
      "ru": "27 декабря, 12:00-13:30 по Москве (14:00-15:30 в Казахстане). Вебинар о взаимодействии специалистов, организации образовательной среды и работе с семьями в дошкольных группах с учётом российских образовательных стандартов. Прямой эфир бесплатный, сертификат (200 рублей) и доступ к записи платные. Язык русский. Условия регистрации из Казахстана уточняйте у организатора.",
      "kk": "27 желтоқсан, Мәскеу уақытымен 12:00-13:30 (Қазақстанда 14:00-15:30). Ресейдің білім беру стандарттары аясында мектепке дейінгі топтардағы мамандардың өзара жұмысы, білім беру ортасын ұйымдастыру және отбасылармен жұмыс туралы вебинар. Тікелей эфир тегін, сертификат (200 рубль) пен бейнежазбаға қол жеткізу ақылы. Тілі орысша. Қазақстаннан тіркелу шарттарын ұйымдастырушыдан нақтылаңыз.",
      "en": "27 December, 12:00-13:30 Moscow time (14:00-15:30 Kazakhstan time). A webinar on staff collaboration, educational environments and working with families in preschool groups, in the context of Russian education standards. Live attendance is free. The certificate (RUB 200) and recording access are paid. In Russian. Confirm registration from Kazakhstan with the organiser."
    },
    "organiser": {
      "ru": "УчМет / Издательство «Учитель»",
      "kk": "УчМет / «Учитель» баспасы",
      "en": "UchMet / Uchitel Publishing House"
    },
    "sourceUrl": "https://www.uchmet.ru/events/item/4224351/",
    "imageSrc": "images/editorial/photos/parent-special-educator-classroom.jpg",
    "imageAlt": {
      "ru": "Тематическая стоковая фотография Pexels: педагог и дети занимаются за столом. Не фотография вебинара.",
      "kk": "Pexels тақырыптық сток фотосуреті: педагог пен балалар үстел басында сабақ өткізіп жатыр. Вебинардың фотосуреті емес.",
      "en": "Illustrative Pexels stock photograph of a teacher and children learning around a table, not a photograph of the webinar."
    },
    "imageKind": "stock-photo",
    "isPublished": true,
    "sourceVerified": true
  },
  {
    "id": "lada-development-education-2026-12-09",
    "kind": "webinar",
    "audience": "professionals",
    "format": "online",
    "cost": "free",
    "beginsOn": "2026-12-09",
    "expiresOn": "2026-12-09",
    "title": {
      "ru": "Взросление и половое воспитание детей с особенностями развития",
      "kk": "Даму ерекшеліктері бар балалардың есеюі және жыныстық тәрбиесі",
      "en": "Growing up and sexuality education for children with developmental differences"
    },
    "summary": {
      "ru": "Вебинар цикла семейного центра «Лада» для специалистов, сопровождающих семьи. Темы: взросление, личные границы и разговор с ребёнком о телесности. В более свежей афише указано 9 декабря, 10:00-11:30, в ранней версии указано 8 декабря. Участие заявлено бесплатным. Дата, часовой пояс, регистрация и доступ из Казахстана требуют подтверждения у организатора. Язык русский.",
      "kk": "Отбасыларды қолдайтын мамандарға арналған «Лада» отбасылық орталығының вебинарлар топтамасындағы сабақ. Тақырыптары: есею, жеке шекара және баламен дене туралы әңгімелесу. Жаңа хабарландыруда 9 желтоқсан, 10:00-11:30, ал бұрынғы нұсқада 8 желтоқсан көрсетілген. Қатысу тегін деп жарияланған. Күнін, уақыт белдеуін, тіркелу тәртібін және Қазақстаннан қатысу мүмкіндігін ұйымдастырушыдан нақтылаңыз. Тілі орысша.",
      "en": "A webinar in the Lada Family Centre series for professionals supporting families. Topics include growing up, personal boundaries and conversations with children about their bodies. The more recent listing gives 9 December, 10:00-11:30, while an earlier version gives 8 December. Advertised as free. Confirm the date, time zone, registration and access from Kazakhstan with the organiser. In Russian."
    },
    "organiser": {
      "ru": "Семейный центр «Лада»",
      "kk": "«Лада» отбасылық орталығы",
      "en": "Lada Family Centre"
    },
    "sourceUrl": "https://spontanno.space/onlayn/lectures/onlayn-intensiv-dlya-spetsialistov--4pw3qmd3",
    "imageSrc": "images/editorial/photos/parent-psychological-family-talk-7055095.jpg",
    "imageAlt": {
      "ru": "Тематическая стоковая фотография Pexels: мама разговаривает с дочерью. Не фотография участников мероприятия.",
      "kk": "Pexels тақырыптық сток фотосуреті: анасы қызымен әңгімелесіп отыр. Іс-шара қатысушыларының фотосуреті емес.",
      "en": "Illustrative Pexels stock photograph of a mother talking with her daughter, not event participants."
    },
    "imageKind": "stock-photo",
    "isPublished": true,
    "sourceVerified": false,
    "ownerApprovedProvisional": true
  },
  {
    "id": "lada-family-school-mediation-2026-12-10",
    "kind": "webinar",
    "audience": "everyone",
    "format": "online",
    "cost": "free",
    "beginsOn": "2026-12-10",
    "expiresOn": "2026-12-10",
    "title": {
      "ru": "Родители и школа: от взаимных претензий к медиативному соглашению",
      "kk": "Ата-аналар мен мектеп: өзара наразылықтан медиациялық келісімге дейін",
      "en": "Parents and schools: from disagreement to a mediated agreement"
    },
    "summary": {
      "ru": "Вебинар семейного центра «Лада» для родителей и специалистов. В анонсе указаны активное слушание, организация медиативной встречи и фиксация договорённостей между семьёй и школой. Заявлены 10 декабря, 19:00-20:30, и бесплатное участие. Часовой пояс, первичная регистрация и доступ из Казахстана требуют подтверждения у организатора. Язык русский.",
      "kk": "Ата-аналар мен мамандарға арналған «Лада» отбасылық орталығының вебинары. Хабарландыруда белсенді тыңдау, медиациялық кездесу ұйымдастыру және отбасы мен мектеп арасындағы келісімдерді бекіту тақырыптары көрсетілген. 10 желтоқсан, 19:00-20:30 және тегін қатысу жарияланған. Уақыт белдеуін, ресми тіркелу тәртібін және Қазақстаннан қатысу мүмкіндігін ұйымдастырушыдан нақтылаңыз. Тілі орысша.",
      "en": "A Lada Family Centre webinar for parents and professionals. The listing describes active listening, structuring a mediation meeting and recording agreements between families and schools. Advertised for 10 December, 19:00-20:30, with free attendance. Confirm the time zone, official registration and access from Kazakhstan with the organiser. In Russian."
    },
    "organiser": {
      "ru": "Семейный центр «Лада»",
      "kk": "«Лада» отбасылық орталығы",
      "en": "Lada Family Centre"
    },
    "sourceUrl": "https://spontanno.space/onlayn/lectures/tsikl-vebinarov-podderzhka-detey-s-osobennostyami-razvitiya--fgzxnk7t",
    "imageSrc": "images/editorial/photos/parent-cbt-discussion-23495751.jpg",
    "imageAlt": {
      "ru": "Тематическая стоковая фотография Pexels: два человека беседуют сидя. Не фотография медиативной встречи или вебинара.",
      "kk": "Pexels тақырыптық сток фотосуреті: екі адам отырып әңгімелесіп жатыр. Медиациялық кездесу немесе вебинар фотосуреті емес.",
      "en": "Illustrative Pexels stock photograph of two people sitting and talking, not an actual mediation meeting or webinar."
    },
    "imageKind": "stock-photo",
    "isPublished": true,
    "sourceVerified": false,
    "ownerApprovedProvisional": true
  },
];
