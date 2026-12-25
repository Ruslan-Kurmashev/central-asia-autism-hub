import type { Locale } from '../site.config';

export type ExpertContribution = 'author' | 'consultant' | 'reviewer';

export interface ExpertPublicProfile {
  id: string;
  name: Record<Locale, string>;
  professionalTitle: Record<Locale, string>;
  specialisation: Record<Locale, string>;
  biography: Record<Locale, string>;
  qualifications: Record<Locale, string>;
  contribution: Record<Locale, string>;
  roles: ExpertContribution[];
  photo?: string;
  photoAlt?: Record<Locale, string>;
  professionalLinks?: { label: string; url: string }[];
  materials?: {
    title: Record<Locale, string>;
    path: Record<Locale, string>;
    role: ExpertContribution;
  }[];
  participationConfirmed: boolean;
  consentToPublish: boolean;
}

/**
 * Only specialists who have agreed to participate and approved their public profile.
 * Do not add prospective advisers, unconfirmed reviewers, invented
 * qualifications, or publication links without a documented contribution.
 * A confirmed listing does not imply that any contribution or review has happened.
 * Publication is gated by participationConfirmed and consentToPublish.
 * No registration, personal-data collection, or backend is involved.
 */
export const EXPERT_PUBLIC_PROFILES: ExpertPublicProfile[] = [
  {
    id: 'tetiana-dunaievska',
    name: { ru: 'Татьяна Дунаевская', kk: 'Татьяна Дунаевская', en: 'Tetiana Dunaievska' },
    professionalTitle: {
      ru: 'Специалист по эмоциональному развитию, основатель KIT Academy',
      kk: 'Эмоциялық даму маманы, KIT Academy негізін қалаушы',
      en: 'Emotional development specialist and founder of KIT Academy',
    },
    specialisation: {
      ru: 'Эмоциональная осознанность взрослых, родительский стресс, благополучие матерей и семейные отношения.',
      kk: 'Ересектердің эмоциялық сауаттылығы, ата-аналардың күйзелісі, аналардың әл-ауқаты және отбасылық қарым-қатынас.',
      en: 'Adult emotional awareness, parenting stress, maternal well-being and family relationships.',
    },
    biography: {
      ru: 'Татьяна Дунаевская - основатель KIT Academy. Её публикации посвящены эмоциональной регуляции, благополучию матерей и семейным отношениям.',
      kk: 'Татьяна Дунаевская - KIT Academy негізін қалаушы. Оның жарияланымдары эмоцияны реттеу, аналардың әл-ауқаты және отбасылық қарым-қатынас тақырыптарына арналған.',
      en: 'Tetiana Dunaievska founded KIT Academy. Her publications address emotion regulation, maternal well-being and family relationships.',
    },
    qualifications: {
      ru: 'Обучается в магистратуре по психологии Харьковского национального педагогического университета имени Г. С. Сковороды.',
      kk: 'Г. С. Сковорода атындағы Харьков ұлттық педагогикалық университетінде психология мамандығы бойынша магистратурада оқиды.',
      en: 'A master’s degree student in psychology at H. S. Skovoroda Kharkiv National Pedagogical University.',
    },
    contribution: { ru: '', kk: '', en: '' },
    roles: [],
    // The owner supplied IMG_4761.webp, approved this exact portrait and confirmed the subject's consent.
    // The SVG wraps the original WebP bytes without redrawing or altering the photo.
    photo: '/central-asia-autism-hub/images/team/tetiana-dunaievska.svg',
    photoAlt: {
      ru: 'Портрет Татьяны Дунаевской',
      kk: 'Татьяна Дунаевскаяның портреті',
      en: 'Portrait of Tetiana Dunaievska',
    },
    professionalLinks: [
      { label: 'ORCID', url: 'https://orcid.org/0009-0000-0303-8678' },
      { label: 'Публикация о благополучии матерей / Maternal well-being publication', url: 'https://journal.isi.am/index.php/jsi/article/view/11' },
    ],
    participationConfirmed: true,
    consentToPublish: true,
  },
  {
    id: 'yulia-kulagina',
    name: { ru: 'Юлия Кулагина', kk: 'Юлия Кулагина', en: 'Yulia Kulagina' },
    professionalTitle: {
      ru: 'Нутрициолог, консультант по питанию',
      kk: 'Нутрициолог, тамақтану жөніндегі кеңесші',
      en: 'Nutrition consultant',
    },
    specialisation: {
      ru: 'Анализ популяционных данных о питании, физической активности и метаболическом здоровье. Разработка образовательных материалов с вниманием к качеству научных источников.',
      kk: 'Тамақтану, дене белсенділігі және зат алмасу денсаулығы туралы популяциялық деректерді талдау. Ғылыми дереккөздердің сапасына мән беріп, білім беру материалдарын әзірлеу.',
      en: 'Analysis of population data on nutrition, physical activity and metabolic health. Development of educational resources with attention to the quality of research sources.',
    },
    biography: {
      ru: 'С 2022 года Юлия консультирует взрослых и подростков по вопросам повседневного питания и пищевых привычек. Объясняет научные данные о питании понятным языком.',
      kk: '2022 жылдан бері Юлия ересектер мен жасөспірімдерге күнделікті тамақтану және тамақтану әдеттері бойынша кеңес береді. Тамақтану туралы ғылыми деректерді түсінікті тілмен түсіндіреді.',
      en: 'Since 2022, Yulia has advised adults and adolescents on everyday nutrition and eating habits. She explains nutrition research in accessible language.',
    },
    qualifications: {
      ru: 'Экономическое образование (СГАУ), обучение в Международном институте интегративной нутрициологии (МИИН).',
      kk: 'Экономикалық білім (СГАУ), Халықаралық интегративті нутрициология институтында (МИИН) оқыған.',
      en: 'Education in economics (SGAU) and training at the International Institute of Integrative Nutrition (MIIN).',
    },
    contribution: { ru: '', kk: '', en: '' },
    roles: [],
    // The owner supplied and approved the portrait, confirmed the subject's consent to the profile and contacts.
    // The SVG wraps the original WebP bytes without redrawing or altering the photo.
    photo: '/central-asia-autism-hub/images/team/yulia-kulagina.svg',
    photoAlt: {
      ru: 'Портрет Юлии Кулагиной',
      kk: 'Юлия Кулагинаның портреті',
      en: 'Portrait of Yulia Kulagina',
    },
    professionalLinks: [
      { label: 'Instagram', url: 'https://www.instagram.com/dobav_ka_/' },
      { label: 'Telegram', url: 'https://t.me/dobav_ka_' },
      { label: 'Email', url: 'mailto:kulaginayulia88@gmail.com' },
    ],
    participationConfirmed: true,
    consentToPublish: true,
  },
  {
    id: 'natalia-bogdanova',
    name: { ru: 'Наталья Богданова', kk: 'Наталья Богданова', en: 'Natalia Bogdanova' },
    professionalTitle: {
      ru: 'Педагог-психолог, специалист по сенсорной интеграции и детской нейропсихологии',
      kk: 'Педагог-психолог, сенсорлық интеграция және балалар нейропсихологиясы маманы',
      en: 'Educational psychologist and specialist in sensory integration and child neuropsychology',
    },
    specialisation: {
      ru: 'Сенсорная обработка у детей, в том числе при РАС, сенсомоторное развитие, саморегуляция и функциональная оценка сенсорных особенностей. Консультирование родителей, обучение и супервизия специалистов.',
      kk: 'Балалардың, соның ішінде аутизмі бар балалардың сенсорлық ақпаратты өңдеуі, сенсомоторлық дамуы, өзін-өзі реттеуі және сенсорлық ерекшеліктерін функционалдық бағалау. Ата-аналарға кеңес беру, мамандарды оқыту және супервизия.',
      en: 'Sensory processing in children, including autistic children, sensorimotor development, self-regulation and functional assessment of sensory differences. Parent consultation, professional education and supervision.',
    },
    biography: {
      ru: 'Наталья Богданова более 18 лет работает в области детского развития. Она президент Международного совета по практике сенсорной интеграции (SIP Council, США), основатель и первый президент Армянского института сенсорной интеграции (AISI), главный редактор AISI Journal of Sensory Integration and Child Development. Автор пособий и публикаций о сенсорной интеграции и инструменте наблюдательного сенсорного скрининга SENSAR®.',
      kk: 'Наталья Богданова балалардың дамуы саласында 18 жылдан астам уақыт жұмыс істейді. Ол Сенсорлық интеграция практикасы жөніндегі халықаралық кеңестің (SIP Council, АҚШ) президенті, Армения сенсорлық интеграция институтының (AISI) негізін қалаушы және тұңғыш президенті, AISI Journal of Sensory Integration and Child Development журналының бас редакторы. Сенсорлық интеграция мен SENSAR® бақылауға негізделген сенсорлық скрининг құралы туралы оқу құралдары мен жарияланымдардың авторы.',
      en: 'Natalia Bogdanova has worked in child development for more than 18 years. She is President of the International Council for Sensory Integration Practice (SIP Council, USA), founder and first president of the Armenian Institute of Sensory Integration (AISI), and Editor-in-Chief of the AISI Journal of Sensory Integration and Child Development. She has authored educational resources and publications on sensory integration and the observational sensory screening tool SENSAR®.',
    },
    qualifications: {
      ru: 'Высшее психолого-педагогическое образование в Мордовском государственном университете имени Н. П. Огарёва. Профессиональная переподготовка по направлению «Детская нейропсихология».',
      kk: 'Н. П. Огарёв атындағы Мордовия мемлекеттік университетінде жоғары психологиялық-педагогикалық білім алған. «Балалар нейропсихологиясы» бағыты бойынша кәсіби қайта даярлаудан өткен.',
      en: 'Higher education in psychology and education at N. P. Ogarev Mordovia State University. Professional retraining in child neuropsychology.',
    },
    contribution: { ru: '', kk: '', en: '' },
    roles: [],
    // The owner supplied and approved the portrait, confirming the subject's consent to this public profile.
    // The SVG wraps the original JPEG bytes without redrawing or altering the photo.
    photo: '/central-asia-autism-hub/images/team/natalia-bogdanova.svg',
    photoAlt: {
      ru: 'Портрет Натальи Богдановой',
      kk: 'Наталья Богданованың портреті',
      en: 'Portrait of Natalia Bogdanova',
    },
    professionalLinks: [
      { label: 'SIP Council', url: 'https://sipcouncil.org/' },
      { label: 'AISI-JSI Editorial Team', url: 'https://journal.isi.am/index.php/jsi/editorial-team' },
      { label: 'SENSAR® Sensory Screening Tool', url: 'https://doi.org/10.65656/aisi-jsi.v1i1.03' },
      { label: 'Professional Standards in Sensory Integration Practice', url: 'https://doi.org/10.65656/aisi-jsi.v1i1.06' },
      { label: 'Toward International Standards in Sensory Integration Practice', url: 'https://doi.org/10.68388/aisi-jsi.v1i2-3.03' },
    ],
    participationConfirmed: true,
    consentToPublish: true,
  },
];
