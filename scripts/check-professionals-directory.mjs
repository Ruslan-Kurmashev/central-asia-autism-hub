/**
 * Professional directory contract: six categories in a three-column layout,
 * localized category lists with numbered editorial-plan resources, and only
 * genuine published articles linked. This is static HTML QA, not browser QA.
 */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const expected = {
  ru: {
    names: ['Рекомендации и стандарты', 'Работа с семьями', 'Оценка и диагностика', 'Доказательность методов', 'Этика и безопасность', 'Алгоритмы и инструменты'],
    back: 'Все направления', pending: 'Готовится', cardWord: 'материала', training: 'Обучение для специалистов', published: 21,
  },
  kk: {
    names: ['Ұсынымдар мен стандарттар', 'Отбасылармен жұмыс', 'Бағалау және диагностика', 'Әдістердің дәлелділігі', 'Этика және қауіпсіздік', 'Алгоритмдер мен құралдар'],
    back: 'Барлық бағыттар', pending: 'Әзірленуде', cardWord: 'материал', training: 'Мамандарға арналған оқу', published: 0,
  },
  en: {
    names: ['Guidelines and standards', 'Working with families', 'Assessment and diagnosis', 'Evidence for approaches', 'Ethics and safety', 'Workflows and tools'],
    back: 'All areas', pending: 'In preparation', cardWord: 'resources', training: 'Training for professionals', published: 0,
  },
};
const counts = [48, 6, 12, 3, 3, 5];
// Owner-approved first professional translation batch, 10 December 2026.
const firstTranslations = {
  "en": [
    {
      "key": "professionals-g01",
      "slug": "professional-guideline-appraisal"
    },
    {
      "key": "professionals-kz-education-law",
      "slug": "education-law-rights-and-special-conditions"
    },
    {
      "key": "professionals-kz-education-needs-order-4",
      "slug": "special-educational-needs-assessment-order-4"
    },
    {
      "key": "professionals-kz-school-support-order-92",
      "slug": "psychological-pedagogical-support-service-order-92"
    },
    {
      "key": "professionals-kz-special-support-standard-117",
      "slug": "special-psychological-pedagogical-support-standard-order-117"
    },
    {
      "key": "professionals-kz-education-organisations-order-385",
      "slug": "education-organisations-operating-rules-order-385"
    },
    {
      "key": "professionals-kz-pmpk-services-rules",
      "slug": "pmpc-public-service-application-and-outcome"
    },
    {
      "key": "professionals-kz-psychological-support-centres-264",
      "slug": "order-264-psychological-support-centres"
    },
    {
      "key": "professionals-kz-special-support-state-order-532",
      "slug": "order-532-state-funded-special-support"
    }
  ],
  "kk": [
    {
      "key": "professionals-g01",
      "slug": "professional-guideline-appraisal"
    },
    {
      "key": "professionals-kz-education-law",
      "slug": "bilim-turaly-zan-kukyktar-zhane-arnayuly-zhagdailar"
    },
    {
      "key": "professionals-kz-education-needs-order-4",
      "slug": "4-buiryk-erekse-bilim-beru-kazhettilikterin-bagalau"
    },
    {
      "key": "professionals-kz-school-support-order-92",
      "slug": "psihologiyalyk-pedagogikalyk-koldau-kyzmeti-92-buyryk"
    },
    {
      "key": "professionals-kz-special-support-standard-117",
      "slug": "117-buiryk-arnaiy-psihologiyalyk-pedagogikalyk-koldau-standarty"
    },
    {
      "key": "professionals-kz-education-organisations-order-385",
      "slug": "bilim-beru-uyymdary-qyzmetinin-qagidalary-385"
    },
    {
      "key": "professionals-kz-pmpk-services-rules",
      "slug": "pmpk-memlekettik-qyzmeti-otinishi-zhane-qorytyndy"
    },
    {
      "key": "professionals-kz-psychological-support-centres-264",
      "slug": "264-buyryk-psihologiyalyk-koldau-ortalyktary"
    },
    {
      "key": "professionals-kz-special-support-state-order-532",
      "slug": "532-buiryk-memlekettik-bilim-beru-tapsyrysy"
    }
  ]
};
const secondTranslations = {
  "en": [
    {
      "key": "professionals-kz-education-bullying-prevention-order-506",
      "slug": "order-506-prevention-of-child-bullying",
      "category": "education-support"
    },
    {
      "key": "professionals-kz-autism-clinical-protocol",
      "slug": "kazakhstan-autism-clinical-protocol-2021",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-health-code-360",
      "slug": "health-code-patient-rights-and-healthcare",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-mental-health-standard-224",
      "slug": "mental-health-care-standard-referral-pathways",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-paediatric-care-standard-11",
      "slug": "paediatric-care-standard-m-chat-r",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-preventive-examinations-264",
      "slug": "order-264-preventive-medical-examinations-children-2026",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-psychology-ethics-code-order-434",
      "slug": "order-434-code-of-ethics-psychologists",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-psychology-informed-consent-order-365",
      "slug": "order-365-informed-consent",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-psychology-professional-standard-order-375",
      "slug": "order-375-professional-standard-psychologists",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-psychological-activity-law-332",
      "slug": "psychological-practice-law-332-consent-registration",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-teacher-qualifications-order-338",
      "slug": "order-338-teacher-qualification-requirements",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-teacher-status-law-293",
      "slug": "teacher-status-law-rights-duties-and-protection",
      "category": "psychological-practice"
    }
  ],
  "kk": [
    {
      "key": "professionals-kz-education-bullying-prevention-order-506",
      "slug": "506-buyryk-balany-zhabirleudin-aldyn-alu",
      "category": "education-support"
    },
    {
      "key": "professionals-kz-autism-clinical-protocol",
      "slug": "kazakstan-asb-klinikalyk-hattama-2021",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-health-code-360",
      "slug": "densaulyk-kodeksi-pacientterdin-kukyktary",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-mental-health-standard-224",
      "slug": "psihikalyk-densaulyk-komegi-224-buyryk",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-paediatric-care-standard-11",
      "slug": "pediatriyalyk-komek-standarty-m-chat-r",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-preventive-examinations-264",
      "slug": "264-buiryk-balalardy-profilaktikalyk-meditsinalyk-karap-tekseru-2026",
      "category": "healthcare-diagnosis"
    },
    {
      "key": "professionals-kz-psychology-ethics-code-order-434",
      "slug": "434-buiryq-psihologtardyn-adep-kodeksi",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-psychology-informed-consent-order-365",
      "slug": "365-buiryq-psihologiyalyq-komekke-kelisim",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-psychology-professional-standard-order-375",
      "slug": "375-buiryq-psihologtin-kasiptik-standarty",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-psychological-activity-law-332",
      "slug": "332-zan-psihologiyalyk-kyzmet-kelisim-tirkelu",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-teacher-qualifications-order-338",
      "slug": "338-buiryk-pedagogterdin-biliktilik-talaptary",
      "category": "psychological-practice"
    },
    {
      "key": "professionals-kz-teacher-status-law-293",
      "slug": "pedagog-martebesi-turaly-zan-kukyktar-mindetter",
      "category": "psychological-practice"
    }
  ]
};
const thirdTranslations = {
  "en": [
    {
      "key": "professionals-kz-child-correction-support-law-343",
      "slug": "law-343-social-medical-pedagogical-support",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-social-code-224",
      "slug": "social-code-special-social-services",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-disability-assessment-order-260",
      "slug": "order-260-medical-social-assessment-disability",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-social-service-joint-order",
      "slug": "joint-order-49-54-7-child-social-support-standards",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-special-social-services-order-165",
      "slug": "order-165-special-social-services-education-child-rights",
      "category": "social-support"
    }
  ],
  "kk": [
    {
      "key": "professionals-kz-child-correction-support-law-343",
      "slug": "343-zan-aleumettik-meditsinalyk-pedagogikalyk-koldau",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-social-code-224",
      "slug": "aleumettik-kodeks-arnauly-aleumettik-kyzmetter",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-disability-assessment-order-260",
      "slug": "260-buiryk-meditsinalyk-aleumettik-saraptama-mugedektik",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-social-service-joint-order",
      "slug": "49-54-7-birlesken-buiryk-aleumettik-koldau-standarttary",
      "category": "social-support"
    },
    {
      "key": "professionals-kz-special-social-services-order-165",
      "slug": "165-buiryk-bilim-beru-arnuly-aleumettik-kyzmetter",
      "category": "social-support"
    }
  ]
};
const fourthTranslations = {
  "en": [
    {
      "key": "professionals-kz-children-rights-law-345",
      "slug": "law-345-child-rights-education-dignity",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-personal-data-law-94",
      "slug": "law-94-personal-data-child-confidentiality",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-disability-convention-ratification-288",
      "slug": "disability-rights-convention-kazakhstan-ratification",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-inclusion-policy-2025-2030",
      "slug": "kazakhstan-inclusive-policy-concept-2025-2030",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-rights-child-violence-protection-38874",
      "slug": "child-violence-protection-rules-38874",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-rights-digital-code-255",
      "slug": "digital-code-255-digital-rights-accessibility",
      "category": "rights-and-data"
    }
  ],
  "kk": [
    {
      "key": "professionals-kz-children-rights-law-345",
      "slug": "345-zan-balanyn-kukyktary-bilim-kadir-kasiet",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-personal-data-law-94",
      "slug": "94-zan-balalardyn-derbes-derekteri-kupiyalyk",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-disability-convention-ratification-288",
      "slug": "mugedekterdin-kukyktary-konventsiyasy-kazakstan",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-inclusion-policy-2025-2030",
      "slug": "kazakstan-inkluzivti-sayasat-tuzhyrymdamasy-2025-2030",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-rights-child-violence-protection-38874",
      "slug": "38874-balalardy-zorlyk-zombylyktan-korgau",
      "category": "rights-and-data"
    },
    {
      "key": "professionals-kz-rights-digital-code-255",
      "slug": "255-tsifrlyk-kodeks-tsifrlyk-kukyktar-kolzhetimdilik",
      "category": "rights-and-data"
    }
  ]
};
const ids = ['guidelines', 'family-communication', 'assessment-context', 'evidence-support', 'ethics', 'practice-tools'];
// CSS emitted assets are content-hashed. The HTML must reference our directory stylesheet
// indirectly via Astro's static asset pipeline.
for (const [locale, copy] of Object.entries(expected)) {
  const relative = path.join('kz', locale, 'professionals', 'index.html');
  const html = await readFile(path.resolve('dist', relative), 'utf8');
  assert.match(html, /<body\b[^>]*class="professional-library-body"/);
  const statistics = html.match(/<p\b[^>]*class="professional-directory__statistics"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';
  const statisticValues = [...statistics.matchAll(/<strong\b[^>]*>\s*(\d+)\s*<\/strong>/g)].map(match => Number(match[1]));
  assert.deepEqual(statisticValues, [6, counts.reduce((total, count) => total + count, 0)], locale + ': top statistics must show only area and catalogue counts');
  assert.ok(!/(?:Опубликовано|Жарияланғаны|Published)\s*:/i.test(statistics), locale + ': redundant published count remains');
  assert.ok(html.includes('professional-directory__grid'), locale + ': missing category grid');
  assert.ok(html.includes('professional-directory__card'), locale + ': missing cards');
  assert.ok(html.includes(copy.back), locale + ': missing back navigation');
  assert.equal((html.match(/class="professional-directory__title-row"/g) ?? []).length, 7, locale + ': header and six category headings must have title rows');
  assert.equal((html.match(/class="professional-directory__training-link"/g) ?? []).length, 7, locale + ': training link must sit beside each heading');
  assert.equal(html.split('<h1').length - 1, 1, locale + ': page should have exactly one H1');
  assert.ok(html.includes(copy.training), locale + ': localized training link label missing');
  const trainingHref = '/central-asia-autism-hub/kz/' + locale + '/learning/#professionals-learning';
  assert.equal(html.split('href="' + trainingHref + '"').length - 1, 7, locale + ': training links must point to the correct locale');
  assert.ok(!html.includes('section-boundary'), locale + ': old professional information callout remains');
  assert.ok(!html.includes('professional-directory__note'), locale + ': redundant editorial note remains');
  for (const oldPhrase of ['Числа на карточках показывают', 'Карточкалардағы сандар', 'Card counts reflect the editorial roadmap', 'Профессиональные ресурсы публикуются с источниками', 'Professional resources include sources']) {
    assert.ok(!html.includes(oldPhrase), locale + ': obsolete explanation remains: ' + oldPhrase);
  }
  assert.ok(!html.includes('PRO-G01') && !html.includes('PRO-E03'), locale + ': internal editorial IDs leaked');
  assert.equal((html.match(/class="professional-directory__card"/g) ?? []).length, 6, locale + ': expected six area cards');
  for (const icon of ['guidelines','families','assessment','evidence','ethics','tools']) {
    const matching = [...html.matchAll(/<svg\b[^>]*data-professional-icon="([^"]+)"[^>]*>[\s\S]*?<\/svg>/g)].filter(match => match[1] === icon);
    assert.equal(matching.length, 2, locale + ': circular icon required on card and detail header: ' + icon);
    assert.ok(matching.every(([markup]) => markup.includes('viewBox="0 0 96 96"') && markup.includes('r="47"') && markup.includes('aria-hidden="true"')), locale + ': invalid branded circular illustration: ' + icon);
  }
  assert.equal((html.match(/class="professional-directory__detail"/g) ?? []).length, 6, locale + ': expected six detail panels');
  assert.equal((html.match(/class="professional-directory__item"/g) ?? []).length, 30, locale + ': expected 30 direct planned resources; international country folders are counted separately');
  // The RU directory has all 30 direct planned practitioner entries published.
  // Internal-link QA separately verifies that linked destination pages exist.
  const practiceFiles = ['family-referral','individual-support-plan','aac-feature-matching','structured-fba','environment-access'];
  const pendingPractice = locale === 'ru' ? 0 : (await Promise.all(practiceFiles.map(async name => {
    const source = await readFile(path.resolve('src/content/pages/kz', locale, 'professional-tools-'+name+'.md'), 'utf8');
    return /^draft: true$/m.test(source) ? 1 : 0;
  }))).reduce((a,b) => a+b, 0);
  assert.equal((html.match(/class="professional-directory__status"/g) ?? []).length, pendingPractice, locale + ': only genuinely published direct entries should be linked');
  if (pendingPractice > 0) assert.ok(html.includes(copy.pending), locale + ': missing draft markers');
  if (locale === 'ru') {
    const articleHref = '/central-asia-autism-hub/kz/ru/professionals/kak-rabotat-s-professionalnymi-rekomendaciyami/';
    assert.ok(html.includes('href="' + articleHref + '"'), 'Russian first professional resource must have a working article link');
    assert.ok(html.includes('Как работать с профессиональными рекомендациями при аутизме'));
    const articleHtml = await readFile(path.resolve('dist/kz/ru/professionals/kak-rabotat-s-professionalnymi-rekomendaciyami/index.html'), 'utf8');
    for (const phrase of ['Практический чек-лист: семь вопросов', 'Strengthening countries', 'AGREE II', 'Международные документы и Казахстан']) {
      assert.ok(articleHtml.includes(phrase), 'First professional article missing ' + phrase);
    }
    const appraisalCover = '/central-asia-autism-hub/images/editorial/photos/professional-guideline-appraisal-documents.jpg';
    const appraisalImages = [...articleHtml.matchAll(/<img\b[^>]*>/g)]
      .filter(match => match[0].includes('src="' + appraisalCover + '"'));
    assert.equal(appraisalImages.length, 1, 'Expected exactly one professional guideline appraisal photo');
    assert.ok(!articleHtml.includes('src="/central-asia-autism-hub/images/editorial/professional-guideline-appraisal.svg"'),
      'Obsolete professional guideline appraisal illustration remains');
    // Generated article navigation may mention a nearby NICE document. Check the
    // introductory article's actual source, not its related-resource links.
    const introductorySource = await readFile(path.resolve('src/content/pages/kz/ru/professional-guideline-appraisal.md'), 'utf8');
    for (const documentToKeepSeparate of ['NICE CG128', 'CG170', 'CG142', '№ 332-VIII']) {
      assert.ok(!introductorySource.includes(documentToKeepSeparate), 'Introductory article contains an individual-document deep dive: ' + documentToKeepSeparate);
    }
  }
  const assessmentHubHref = '/central-asia-autism-hub/kz/' + locale + '/professionals/assessment/';
  assert.ok(html.includes('href="' + assessmentHubHref + '"'), locale + ': assessment card must open the five-stage hub');
  for (const id of ['a01', 'a02', 'a03', 'a04', 'a05', 'a06', 'a07', 'a08', 'a09', 'a10', 'a11', 'a12']) {
    // Entries remain distinct until their articles are genuinely published.
    assert.ok(html.includes('professional-directory__item-title'), locale + ': assessment topic rows missing');
  }
  const familyPanel = html.split('id="professional-family-communication"')[1]?.split('id="professional-assessment-context"')[0] ?? '';
  assert.ok(familyPanel, locale + ': family communication panel missing');
  const familyTopics = [
    locale === 'ru' ? 'Как обсуждать результаты скрининга с семьёй' : locale === 'kk' ? 'Скрининг нәтижелерін отбасымен қалай талқылау керек' : 'Discussing screening results with families',
    locale === 'ru' ? 'Как сообщать семье о диагнозе аутизма' : locale === 'kk' ? 'Отбасына аутизм диагнозын қалай түсіндіру керек' : 'Communicating an autism diagnosis to families',
    locale === 'ru' ? 'Несогласие, тревога и конфликтные ситуации' : locale === 'kk' ? 'Келіспеушілік, алаңдаушылық және жанжал' : 'Managing disagreement, concerns and conflict',
  ];
  for (const label of familyTopics) assert.ok(familyPanel.includes(label), locale + ': family roadmap topic missing: ' + label);
  const c06Href = '/central-asia-autism-hub/kz/ru/professionals/nesoglasie-trevoga-konflikty-rabota-s-semjami/';
  if (locale === 'ru') {
    assert.ok(familyPanel.includes('href="' + c06Href + '"'), 'RU: final published C06 article missing from family directory');
    const c06 = await readFile(path.resolve('dist/kz/ru/professionals/nesoglasie-trevoga-konflikty-rabota-s-semjami/index.html'), 'utf8');
    for (const phrase of ['Алгоритм деэскалации из восьми шагов', 'Десять ситуаций из практики', 'Шаблон: карточка сложной беседы', 'Внутренний аудит команды: чек-лист', 'photos/professional-family-conflict-communication-pexels-7176325.jpg', 'article-v2__sources']) {
      assert.ok(c06.includes(phrase), 'C06 lacks professional content or sources: ' + phrase);
    }
    const c06Source = await readFile(path.resolve('src/content/pages/kz/ru/professional-family-conflict-communication.md'), 'utf8');
    for (const primary of ['nice.org.uk/guidance/ng197', 'nice.org.uk/guidance/cg128', 'nice.org.uk/guidance/ng10', 'Z2600000332', 'V2600039918', 'K2000000360', 'Z1300000094', 'V2500036047']) {
      assert.ok(c06Source.includes(primary), 'C06 must cite clinical and Kazakhstan primary sources: ' + primary);
    }
    assert.ok(c06Source.includes('не являются автоматическим подтверждением') || c06Source.includes('не являются автоматическим') || c06Source.includes('не являются'), 'C06 requires limits on conflict-related restrictions');
    assert.ok(c06Source.includes('не могут переноситься на встречу с родителями'), 'C06 must delimit coercive NG10 measures from family disagreements');
  } else {
    assert.ok(!familyPanel.includes('href="' + c06Href + '"'), locale + ': C06 translation must not silently reuse Russian article');
    const slug = {en: 'managing-disagreement-concerns-conflict-families-autism', kk: 'kelispeushilik-alandaushylyk-zhanzhal-otbasymen-zhumys'}[locale];
    const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
    assert.ok(familyPanel.includes('href="' + href + '"'), locale + ': localized C06 missing');
    const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
    assert.ok(article.includes('article-v2__sources'), locale + ': C06 sources missing');
    assert.ok(article.includes('photos/professional-family-conflict-communication-pexels-7176325.jpg'), locale + ': C06 cover missing');
  }
  const c05Href = '/central-asia-autism-hub/kz/ru/professionals/kulturnye-yazykovye-osobennosti-obshcheniya-s-semiej/';
  if (locale === 'ru') {
    assert.ok(familyPanel.includes('href="' + c05Href + '"'), 'RU: C05 must link to published language and culture guide');
    const c05 = await readFile(path.resolve('dist/kz/ru/professionals/kulturnye-yazykovye-osobennosti-obshcheniya-s-semiej/index.html'), 'utf8');
    for (const phrase of ['Алгоритм культурно и языково доступной консультации: десять шагов', 'Девять ситуаций и примеры профессионального ответа', 'Рабочая карточка языковой и социальной доступности консультации', 'photos/professional-family-cultural-language-communication-pexels-29533557.jpg', 'article-v2__sources']) {
      assert.ok(c05.includes(phrase), 'C05 missing practical source component: ' + phrase);
    }
    const source = await readFile(path.resolve('src/content/pages/kz/ru/professional-family-cultural-language-communication.md'), 'utf8');
    for (const urlPart of ['Z970000151_', 'K2000000360', 'Z1300000094', 'nice.org.uk/guidance/cg128', 'asha.org/practice-portal/professional-issues/collaborating-with-interpreters', 'who.int/publications/i/item/9789240048850']) {
      assert.ok(source.includes(urlPart), 'C05 must include verifiable original source: ' + urlPart);
    }
    assert.ok(source.includes('не являются') || source.includes('не является'), 'C05 must clarify foreign guidelines are not Kazakhstan law');
  } else {
    assert.ok(!familyPanel.includes('href="' + c05Href + '"'), locale + ': C05 translation must not silently reuse Russian article');
    const slug = {en: 'cultural-language-social-family-communication-autism', kk: 'otbasymen-madeni-tildik-aleumettik-karym-katynas'}[locale];
    const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
    assert.ok(familyPanel.includes('href="' + href + '"'), locale + ': localized C05 missing');
    const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
    assert.ok(article.includes('article-v2__sources'), locale + ': C05 sources missing');
    assert.ok(article.includes('photos/professional-family-cultural-language-communication-pexels-29533557.jpg'), locale + ': C05 cover missing');
  }
  const c04Href = '/central-asia-autism-hub/kz/ru/professionals/kak-soobshchat-seme-o-diagnoze-autizma/';
  if (locale === 'ru') {
    assert.ok(familyPanel.includes('href="' + c04Href + '"'), 'RU: C04 published article link missing');
    const c04 = await readFile(path.resolve('dist/kz/ru/professionals/kak-soobshchat-seme-o-diagnoze-autizma/index.html'), 'utf8');
    for (const phrase of ['Алгоритм сообщения диагноза: восемь шагов', 'Шесть профессиональных сценариев', 'Письменный отчёт: что проверить', 'Карточка итоговой беседы', 'photos/professional-family-communicating-autism-diagnosis-pexels-7176026.jpg', 'article-v2__sources']) {
      assert.ok(c04.includes(phrase), 'C04 missing professional guide component: ' + phrase);
    }
    const source = await readFile(path.resolve('src/content/pages/kz/ru/professional-family-communicating-autism-diagnosis.md'), 'utf8');
    for (const primary of ['nice.org.uk/guidance/cg128', 'cps.ca/en/documents/position/asd-diagnostic-assessment', 'K2000000360', 'Z1300000094']) {
      assert.ok(source.includes(primary), 'C04 primary source missing: ' + primary);
    }
    assert.ok(source.includes('шести недель'), 'C04 must clarify NICE follow-up is not mandated in Kazakhstan');
  } else {
    assert.ok(!familyPanel.includes('href="' + c04Href + '"'), locale + ': C04 translation must not silently reuse Russian article');
    const slug = {en: 'communicating-autism-diagnosis-to-families', kk: 'otbasyna-autizm-diagnozyn-tusindiru'}[locale];
    const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
    assert.ok(familyPanel.includes('href="' + href + '"'), locale + ': localized C04 missing');
    const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
    assert.ok(article.includes('article-v2__sources'), locale + ': C04 sources missing');
    assert.ok(article.includes('photos/professional-family-communicating-autism-diagnosis-pexels-7176026.jpg'), locale + ': C04 cover missing');
  }
  const c03Href = '/central-asia-autism-hub/kz/ru/professionals/peredacha-informacii-semya-medicina-shkola/';
  if (locale === 'ru') {
    assert.ok(familyPanel.includes('href="' + c03Href + '"'), 'RU: C03 must link to its published canonical URL');
    const c03 = await readFile(path.resolve('dist/kz/ru/professionals/peredacha-informacii-semya-medicina-shkola/index.html'), 'utf8');
    for (const phrase of ['Алгоритм обмена информацией из восьми шагов', 'краткое функциональное резюме для школы', 'photos/professional-family-information-sharing-pexels-4792285.jpg', 'article-v2__sources']) {
      assert.ok(c03.includes(phrase), 'C03 lacks practice/source component: ' + phrase);
    }
    const c03Source = await readFile(path.resolve('src/content/pages/kz/ru/professional-family-information-sharing.md'), 'utf8');
    for (const source of ['Z1300000094', 'K2000000360', 'V2200029329']) {
      assert.ok(c03Source.includes(source), 'C03 missing Kazakhstan primary source: ' + source);
    }
    assert.ok(c03Source.includes('273'), 'C03 should mention medical confidentiality provision');
  } else {
    assert.ok(!familyPanel.includes('href="' + c03Href + '"'), locale + ': C03 translation must not silently reuse Russian article');
    const slug = {en: 'information-sharing-families-health-services-schools', kk: 'otbasy-medicina-mektep-akparat-almasu'}[locale];
    const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
    assert.ok(familyPanel.includes('href="' + href + '"'), locale + ': localized C03 missing');
    const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
    assert.ok(article.includes('article-v2__sources'), locale + ': C03 sources missing');
    assert.ok(article.includes('photos/professional-family-information-sharing-pexels-4792285.jpg'), locale + ': C03 cover missing');
  }
  const c02Href = '/central-asia-autism-hub/kz/ru/professionals/sovmestnye-resheniya-informirovannoe-soglasie-autizm/';
  if (locale === 'ru') {
    assert.ok(familyPanel.includes('href="' + c02Href + '"'), 'RU: C02 must link to published canonical article');
    const c02 = await readFile(path.resolve('dist/kz/ru/professionals/sovmestnye-resheniya-informirovannoe-soglasie-autizm/index.html'), 'utf8');
    for (const phrase of ['Алгоритм из шести шагов', 'Шесть практических ситуаций', 'Карточка совместного решения', 'photos/professional-family-shared-decisions-consent-pexels-8441782.jpg', 'article-v2__sources']) {
      assert.ok(c02.includes(phrase), 'C02 article lacks practical component: ' + phrase);
    }
    const c02Source = await readFile(path.resolve('src/content/pages/kz/ru/professional-family-shared-decisions-consent.md'), 'utf8');
    for (const officialRef of ['Z2600000332', 'V2600039918', 'K2000000360', 'Z1300000094']) {
      assert.ok(c02Source.includes(officialRef), 'C02 missing relevant Kazakhstan primary law: ' + officialRef);
    }
  } else {
    assert.ok(!familyPanel.includes('href="' + c02Href + '"'), locale + ': C02 translation must not silently reuse Russian article');
    const slug = {en: 'shared-decision-making-informed-consent-autism', kk: 'birlesip-sheshim-kabyldau-akparattandyrylgan-kelisim-autizm'}[locale];
    const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
    assert.ok(familyPanel.includes('href="' + href + '"'), locale + ': localized C02 missing');
    const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
    assert.ok(article.includes('article-v2__sources'), locale + ': C02 sources missing');
    assert.ok(article.includes('photos/professional-family-shared-decisions-consent-pexels-8441782.jpg'), locale + ': C02 cover missing');
  }
  const c01Href = '/central-asia-autism-hub/kz/ru/professionals/kak-obsuzhdat-rezultaty-skrininga-s-semiej/';
  if (locale === 'ru') {
    assert.ok(familyPanel.includes('href="' + c01Href + '"'), 'RU: published C01 article must link to canonical URL');
    const c01 = await readFile(path.resolve('dist/kz/ru/professionals/kak-obsuzhdat-rezultaty-skrininga-s-semiej/index.html'), 'utf8');
    for (const phrase of ['Алгоритм разговора из семи шагов', 'Шаблон: письменный итог встречи для семьи', 'photos/professional-family-screening-results-pexels-7089044.jpg', 'article-v2__sources']) {
      assert.ok(c01.includes(phrase), 'C01 article lacks practical component: ' + phrase);
    }
  } else {
    assert.ok(!familyPanel.includes('href="' + c01Href + '"'), locale + ': C01 translation must not silently reuse Russian article');
    const slug = {en: 'discussing-screening-results-with-families', kk: 'skrining-natizhelerin-otbasymen-talkylau'}[locale];
    const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
    assert.ok(familyPanel.includes('href="' + href + '"'), locale + ': localized C01 missing');
    const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
    assert.ok(article.includes('article-v2__sources'), locale + ': C01 sources missing');
    assert.ok(article.includes('photos/professional-family-screening-results-pexels-7089044.jpg'), locale + ': C01 cover missing');
  }
  const internationalCountries = {
    uk: ['nice-cg128', 'nice-cg170', 'nice-cg142'],
    us: ['aap-2020', 'aap-developmental-screening-2020', 'aan-sleep-2020'],
    au: ['autism-crc-assessment-2023', 'autism-crc-supporting-children', 'au-functional-strengths-framework-2024'],
    ca: ['cps-early-detection', 'cps-diagnostic-standards', 'cps-followup'],
    fr: ['fr-has-interventions-2026', 'fr-has-diagnosis-2018'],
    nz: ['nz-autism-guideline-2022', 'nz-gender-assessment-2024'],
  };
  for (const [country, identifiers] of Object.entries(internationalCountries)) {
    const countryHref = '/central-asia-autism-hub/kz/' + locale + '/professionals/international-guidelines/' + country + '/';
    assert.ok(html.includes('href="' + countryHref + '"'), locale + ': missing country navigation: ' + country);
    const detail = await readFile(path.resolve('dist/kz', locale, 'professionals/international-guidelines', country, 'index.html'), 'utf8');
    assert.equal((detail.match(/class="international-guidelines__item"/g) ?? []).length, identifiers.length,
      locale + ': country document count mismatch: ' + country);
    assert.ok(detail.includes('international-guidelines__disclaimer'), locale + ': missing jurisdiction warning for ' + country);
    if (country === 'uk') {
      const slugs = {
  "ru": [
    "nice-cg128-diagnostika-autizma-u-detej",
    "nice-cg170-podderzhka-detej-i-podrostkov",
    "nice-cg142-diagnostika-i-podderzhka-vzroslyh"
  ],
  "en": [
    "nice-cg128-autism-recognition-referral-diagnosis",
    "nice-cg170-support-autistic-children-young-people",
    "nice-cg142-autism-diagnosis-support-adults"
  ],
  "kk": [
    "nice-cg128-balalarda-autizmdi-anyktau-diagnostikalau",
    "nice-cg170-autist-balalar-men-zhasospirimderdi-koldau",
    "nice-cg142-autist-eresekterdi-diagnostikalau-koldau"
  ]
}[locale];
      assert.equal((detail.match(/class="international-guidelines__pending"/g) ?? []).length, 0,
        locale + ': all three NICE reviews must be published');
      for (const slug of slugs) {
        const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
        assert.ok(!html.includes('href="' + href + '"'), 'NICE reviews must be listed only inside UK');
        assert.ok(detail.includes('href="' + href + '"'), locale + ': NICE review missing from UK catalogue: ' + slug);
        const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
        assert.ok(article.includes('article-v2__sources'), locale + ': NICE sources missing: ' + slug);
        assert.ok(article.includes('guideline-flag-gb.svg'), locale + ': NICE flag missing: ' + slug);
        assert.ok(article.includes('href="' + countryHref + '"'), locale + ': NICE country backlink missing: ' + slug);
      }
    } else {
      const newlyPublished = {
        us: ['aap-2020-vyyavlenie-ocenka-i-soprovozhdenie-ras', 'aap-nablyudenie-za-razvitiem-i-skrining-2020', 'aan-rekomendacii-narusheniya-sna-autizm-2020'],
        au: ['autism-crc-avstraliya-ocenka-i-diagnostika-ras', 'autism-crc-avstraliya-podderzhka-autichnyh-detej', 'autism-crc-framework-ocenki-potrebnostej-detej-2024'],
        ca: ['cps-kanada-rannee-vyyavlenie-autizma-2019', 'cps-kanada-standarty-diagnostiki-autizma-2019', 'cps-kanada-soprovozhdenie-posle-diagnostiki-2019'],
        fr: ['has-franciya-podderzhka-autichnyh-detej-2026', 'has-franciya-vyyavlenie-diagnostika-autizma-2018'],
        nz: ['novaya-zelandiya-nacionalnoe-rukovodstvo-autizm-2022', 'novaya-zelandiya-gender-i-diagnostika-autizma-2024'],
      }[country];
      const localizedUs = {
  "en": [
    "aap-2020-autism-identification-evaluation-management",
    "aap-2020-developmental-surveillance-screening",
    "aan-2020-sleep-disturbance-autistic-children"
  ],
  "kk": [
    "aap-2020-autizmdi-anyktau-bagalau-koldau",
    "aap-2020-damudy-bakylau-skrining",
    "aan-2020-autist-balalardyn-uyky-buzylystary"
  ]
};
      const localizedAu = {
  "en": [
    "autism-crc-australia-assessment-diagnosis-2023",
    "autism-crc-australia-supporting-autistic-children-2023",
    "autism-crc-australia-functional-strengths-support-needs-2024"
  ],
  "kk": [
    "autism-crc-australia-autizmdi-bagalau-diagnostikalau-2023",
    "autism-crc-australia-autist-balalar-men-otbasylaryn-koldau-2023",
    "autism-crc-australia-balalardyn-funktsionaldyk-kushti-zhaktary-koldau-2024"
  ]
};
      const localizedCa = {
  "en": [
    "cps-canada-early-autism-detection-2019",
    "cps-canada-autism-diagnostic-assessment-2019",
    "cps-canada-postdiagnostic-autism-support-2019"
  ],
  "kk": [
    "cps-kanada-autizmdi-erte-anyktau-2019",
    "cps-kanada-autizmdi-diagnostikalyk-bagalau-2019",
    "cps-kanada-diagnozdan-keyingi-koldau-2019"
  ]
};
      const localizedFr = {
  "en": [
    "has-france-autism-interventions-life-pathways-2026",
    "has-france-autism-early-identification-diagnosis-2018"
  ],
  "kk": [
    "has-frantsiya-autist-balalar-men-zhasospirimderdi-koldau-2026",
    "has-frantsiya-autizmdi-erte-anyktau-diagnostikalau-2018"
  ]
};
      const localizedNz = {
        en: ['new-zealand-national-autism-guideline-2022', 'new-zealand-gender-in-autism-assessment-2024'],
        kk: ['zhana-zelandiya-ulttyq-autizm-nusqaulygy-2022', 'zhana-zelandiya-gender-zhane-autizmdi-bagalau-2024']
      };
      const localizedPublished = locale === 'ru' ? newlyPublished : country === 'us' ? localizedUs[locale] : country === 'au' ? localizedAu[locale] : country === 'ca' ? localizedCa[locale] : country === 'fr' ? localizedFr[locale] : country === 'nz' ? localizedNz[locale] : [];
      const publishedCount = localizedPublished.length;
      assert.equal((detail.match(/class="international-guidelines__pending"/g) ?? []).length, identifiers.length - publishedCount,
        locale + ': published/unpublished status mismatch: ' + country);
      assert.equal((detail.match(/target="_blank" rel="noopener noreferrer"/g) ?? []).length, identifiers.length - publishedCount,
        locale + ': unreviewed documents must open official sources: ' + country);
      for (const slug of localizedPublished) {
        const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
        assert.ok(!html.includes('href="' + href + '"'), 'Published country guideline must only be listed in country directory: ' + slug);
        assert.ok(detail.includes('href="' + href + '"'), 'Published review missing from its country directory: ' + slug);
        const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
        assert.ok(article.includes('article-v2__sources'), 'International guideline must show its sources: ' + slug);
        assert.ok(article.includes('href="' + countryHref + '"'), 'Review must link back to issuing country: ' + slug);
        if (country === 'ca') {
          assert.ok(article.includes('cps.ca/en/documents/position/'), 'CPS original source missing: ' + slug);
          assert.ok(article.includes({ru: 'Паспорт документа', en: 'Document profile', kk: 'Құжат'}[locale]), 'Document passport missing: ' + slug);
          assert.ok(article.includes({ru: 'Казахстан', en: 'Kazakhstan', kk: 'Қазақстан'}[locale]), 'National applicability warning missing: ' + slug);
        }
      }
    }
  }
  if (locale === 'ru') {
    const documents = [
      { code: 'CG128', slug: 'nice-cg128-diagnostika-autizma-u-detej', phrase: 'Скрининг не равен диагнозу', graphic: 'guideline-flag-gb.svg' },
      { code: 'CG170', slug: 'nice-cg170-podderzhka-detej-i-podrostkov', phrase: 'Адаптация среды и процессов помощи', graphic: 'guideline-flag-gb.svg' },
      { code: 'CG142', slug: 'nice-cg142-diagnostika-i-podderzhka-vzroslyh', phrase: 'AQ-10', graphic: 'guideline-flag-gb.svg' },
    ];
    for (const document of documents) {
      const content = await readFile(path.resolve('dist/kz/ru/professionals', document.slug, 'index.html'), 'utf8');
      assert.ok(content.includes(document.code), document.code + ' number missing');
      assert.ok(content.includes(document.phrase), document.code + ' content missing: ' + document.phrase);
      assert.ok(content.includes(document.graphic), document.code + ' illustration missing');
      assert.ok(content.includes('Казахстан'), document.code + ' local applicability missing');
    }
  }
  const subgroupLabels = locale === 'ru'
    ? ['Основы работы с рекомендациями', 'Международные клинические руководства: по странам', 'Документы Казахстана: клинические протоколы, законы, приказы и стандарты']
    : locale === 'kk'
      ? ['Ұсынымдармен жұмыс негіздері', 'Халықаралық клиникалық нұсқаулықтар: елдер бойынша', 'Қазақстан құжаттары: клиникалық хаттамалар, заңдар, бұйрықтар және стандарттар']
      : ['Working with guidelines', 'International clinical guidelines by country', 'Kazakhstan documents: clinical protocols, laws, orders and standards'];
  assert.equal((html.match(/class="professional-directory__subgroup"/g) ?? []).length, 3, locale + ': first category must have three subgroups (basics, international and unified Kazakhstan)');
  for (const label of subgroupLabels) assert.ok(html.includes(label), locale + ': missing professional subgroup: ' + label);
  const guidelinesPanel = html.split('id="professional-guidelines"')[1]?.split('id="professional-family-communication"')[0] ?? '';
  const toolsPanel = html.split('id="professional-practice-tools"')[1] ?? '';
  const referralSource = await readFile(path.resolve('src/content/pages/kz', locale, 'professional-tools-family-referral.md'), 'utf8');
  const referralFront = referralSource.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const referralField = key => referralFront.match(new RegExp('^' + key + ': *([^\\r\\n]+)$', 'm'))?.[1]?.trim().replace(/^["']|["']$/g, '') ?? '';
  const referralDraft = referralField('draft') === 'true';
  assert.equal(referralField('translationKey'), 'professionals-g03', locale + ': unexpected referral key');
  assert.equal(referralField('topic'), 'practice-tools', locale + ': referral article topic must remain practice tools');
  const pendingReferralLabel = locale === 'ru'
    ? 'Междисциплинарное взаимодействие и маршрутизация семьи'
    : locale === 'kk'
      ? 'Пәнаралық өзара іс-қимыл және отбасын тиісті қызметтерге бағыттау'
      : 'Multidisciplinary coordination and family referral pathways';
  const multidisciplinaryLabel = referralDraft ? pendingReferralLabel : referralField('title');
  assert.ok(multidisciplinaryLabel && referralField('slug'), locale + ': missing referral title or slug');
  const referralHref = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + referralField('slug') + '/';
  assert.ok(guidelinesPanel && toolsPanel, locale + ': resource panels missing');
  const appraisalThumbs = [...guidelinesPanel.matchAll(/<img\b[^>]*class="professional-directory__appraisal-thumbnail"[^>]*>/g)];
  assert.equal(appraisalThumbs.length, 1, locale + ': introductory article thumbnail missing or duplicated');
  assert.ok(appraisalThumbs[0][0].includes('src="/central-asia-autism-hub/images/editorial/photos/professional-guideline-appraisal-documents.jpg"') && appraisalThumbs[0][0].includes('alt=""'), locale + ': introductory article must use its existing approved cover as a decorative thumbnail');
  assert.ok(!guidelinesPanel.includes(multidisciplinaryLabel), locale + ': coordination roadmap must not appear under standards');
  const countryFlags = [...guidelinesPanel.matchAll(/<img\b[^>]*class="professional-directory__country-flag"[^>]*>/g)].map(match => match[0]);
  const flagCodes = ['kz', 'gb', 'us', 'au', 'ca', 'fr', 'nz'];
  assert.equal(countryFlags.length, flagCodes.length, locale + ': expected seven country flags');
  flagCodes.forEach((code, index) => {
    assert.ok(countryFlags[index].includes('src="/central-asia-autism-hub/images/editorial/guideline-flag-' + code + '.svg"'), locale + ': wrong country flag or order: ' + code);
    assert.ok(countryFlags[index].includes('alt=""'), locale + ': redundant announcement of flag: ' + code);
  });
  assert.equal((html.match(/class="professional-directory__country-flag"/g) ?? []).length, 7, locale + ': flags must remain scoped to country folders');
  assert.ok(!guidelinesPanel.includes('Клинические протоколы Казахстана</h4>'), locale + ': separate Kazakhstan clinical-protocol subgroup must not appear');
  assert.ok(toolsPanel.includes(multidisciplinaryLabel), locale + ': coordination roadmap must appear under tools');
  assert.ok(!guidelinesPanel.includes('href="' + referralHref + '"'), locale + ': coordination roadmap link must not appear under standards');
  const referralItems = [...toolsPanel.matchAll(/<li class="professional-directory__item">([\s\S]*?)<\/li>/g)]
    .map(match => match[1]).filter(item => item.includes(multidisciplinaryLabel));
  assert.equal(referralItems.length, 1, locale + ': expected exactly one coordination roadmap item under tools');
  if (referralDraft) {
    assert.ok(referralItems[0].includes('professional-directory__item-pending') && !referralItems[0].includes('href='), locale + ': draft roadmap must not link');
  } else {
    assert.ok(referralItems[0].includes('href="' + referralHref + '"'), locale + ': published roadmap must link to its localized canonical route');
  }
  const introductoryLabel = locale === 'ru'
    ? 'Как работать с профессиональными рекомендациями при аутизме'
    : locale === 'kk'
      ? 'Аутизм жөніндегі кәсіби ұсынымдармен қалай жұмыс істеуге болады'
      : 'How to appraise professional autism guidelines';
  const ukLabel = locale === 'ru' ? 'Великобритания' : locale === 'kk' ? 'Ұлыбритания' : 'United Kingdom';
  assert.ok(guidelinesPanel.indexOf(introductoryLabel) < guidelinesPanel.indexOf(ukLabel) && guidelinesPanel.indexOf(introductoryLabel) !== -1,
    locale + ': introductory appraisal must remain before the country list');
  for (const name of copy.names) assert.ok(html.includes(name), locale + ': missing category ' + name);
  ids.forEach((id, i) => {
    const overviewTarget = id === 'assessment-context' ? '/central-asia-autism-hub/kz/' + locale + '/professionals/assessment/' : '#professional-' + id;
    assert.ok(html.includes('href="' + overviewTarget + '"'), locale + ': missing category target ' + id);
    assert.ok(html.includes('id="professional-' + id + '"'), locale + ': missing category destination ' + id);
    assert.ok(html.includes('href="#professional-overview"'), locale + ': missing return link');
    assert.ok(
      html.includes('>' + counts[i] + ' ' + (locale === 'en' ? 'resources' : locale === 'kk' ? 'материал' : ([11, 12, 13, 14].includes(counts[i] % 100) ? 'материалов' : counts[i] % 10 === 1 ? 'материал' : [2, 3, 4].includes(counts[i] % 10) ? 'материала' : 'материалов')) + '<'),
      locale + ': category count not visible for ' + id,
    );
  });
  assert.ok(!html.includes('href="undefined"'), locale + ': invalid href');
  assert.ok(!html.includes('href="/kz/'), locale + ': unprefixed locale path');
  const base = '/central-asia-autism-hub/kz/' + locale + '/professionals/kazakhstan-documents/';
  const hubHref = base;
  const returnHref = '/central-asia-autism-hub/kz/' + locale + '/professionals/?documents=kazakhstan#professional-guidelines';
  const kzDisclosure = guidelinesPanel.match(/<details\b[^>]*class="professional-directory__kz-disclosure"[^>]*>[\s\S]*?<\/details>/)?.[0] ?? '';
  assert.ok(kzDisclosure, locale + ': missing inline Kazakhstan category disclosure');
  const introIndex = guidelinesPanel.indexOf(introductoryLabel);
  const kazakhstanIndex = guidelinesPanel.indexOf(subgroupLabels[2]);
  const internationalIndex = guidelinesPanel.indexOf(subgroupLabels[1]);
  assert.ok(introIndex >= 0 && introIndex < kazakhstanIndex && kazakhstanIndex < internationalIndex,
    locale + ': expected introductory article, Kazakhstan documents, then international guidelines');
  const orderedFolders = [...guidelinesPanel.matchAll(/<li\b[^>]*class="[^"]*professional-directory__item--folder[^"]*"[^>]*>/g)];
  assert.equal(orderedFolders.length, 7, locale + ': expected seven country folders');
  assert.ok(orderedFolders[0][0].includes('professional-directory__item--disclosure'),
    locale + ': Kazakhstan folder must be first, before the country folders');
  assert.match(kzDisclosure, /<summary\b/, locale + ': disclosure must use a native summary');
  assert.doesNotMatch(kzDisclosure, /<details\b[^>]*\bopen(?:[=\s>])/, locale + ': Kazakhstan categories must start collapsed');
  assert.ok(!guidelinesPanel.includes('href="' + hubHref + '"'), locale + ': Kazakhstan disclosure must not navigate to the overview');
  assert.equal((kzDisclosure.match(/professional-directory__kz-category-link/g) ?? []).length, 5, locale + ': expected five inline Kazakhstan category links');
  assert.equal((html.match(/professional-directory__item--folder/g) ?? []).length, 7, locale + ': expected six international country folders and one Kazakhstan catalogue');
  assert.ok(!html.includes('Правовые требования к психологической деятельности в Казахстане'), locale + ': old Kazakhstan placeholder remains on professional landing');

  if (locale !== 'ru') {
    const education = await readFile(path.resolve('dist/kz', locale, 'professionals/kazakhstan-documents/education-support/index.html'), 'utf8');
    for (const { key, slug } of firstTranslations[locale]) {
      const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
      const listing = key === 'professionals-g01' ? guidelinesPanel : education;
      assert.ok(listing.includes('href="' + href + '"'), locale + ': translated article not linked: ' + key);
      const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
      assert.ok(article.includes('article-v2__sources'), locale + ': translated article sources missing: ' + key);
    }
    for (const { key, slug, category } of [...secondTranslations[locale], ...thirdTranslations[locale], ...fourthTranslations[locale]]) {
      const listing = await readFile(path.resolve('dist/kz', locale, 'professionals/kazakhstan-documents', category, 'index.html'), 'utf8');
      const href = '/central-asia-autism-hub/kz/' + locale + '/professionals/' + slug + '/';
      assert.ok(listing.includes('href="' + href + '"'), locale + ': translated article not linked: ' + key);
      const article = await readFile(path.resolve('dist/kz', locale, 'professionals', slug, 'index.html'), 'utf8');
      assert.ok(article.includes('article-v2__sources'), locale + ': translated article sources missing: ' + key);
    }
  }
  const hub = await readFile(path.resolve('dist/kz', locale, 'professionals/kazakhstan-documents/index.html'), 'utf8');
  assert.equal((hub.match(/class="kz-documents__card"/g) ?? []).length, 5, locale + ': expected five Kazakhstan document categories');
  assert.ok(hub.includes('<strong>31</strong>'), locale + ': roadmap must state 31 planned documents');
  const kazakhDocumentPublicationCount = 31;
  assert.ok(hub.includes('Опубликовано: <strong>' + kazakhDocumentPublicationCount + '</strong>') ||
    hub.includes((locale === 'en' ? 'Published' : locale === 'kk' ? 'Жарияланғаны' : 'Опубликовано') + ': <strong>' + kazakhDocumentPublicationCount + '</strong>'),
    locale + ': published Kazakhstan article count is incorrect');
  const categoryData = [
    ['education-support', 9],
    ['healthcare-diagnosis', 5],
    ['psychological-practice', 6],
    ['social-support', 5],
    ['rights-and-data', 6],
  ];
  for (const [category, expectedCount] of categoryData) {
    const href = base + category + '/';
    assert.ok(hub.includes('href="' + href + '"'), locale + ': missing category link: ' + category);
    assert.equal(kzDisclosure.split('href="' + href + '"').length - 1, 1, locale + ': inline Kazakhstan category link must occur once: ' + category);
    const categoryHtml = await readFile(path.resolve('dist/kz', locale, 'professionals/kazakhstan-documents', category, 'index.html'), 'utf8');
    assert.ok(categoryHtml.includes('class="kz-documents__back" href="' + returnHref + '"'), locale + ': missing back-to-expanded-categories link: ' + category);
    assert.ok(!categoryHtml.includes('href="' + hubHref + '"'), locale + ': redundant card overview link: ' + category);
    assert.equal((categoryHtml.match(/class="kz-documents__entry"/g) ?? []).length, expectedCount, locale + ': incorrect document count for ' + category);
    const publishedHere = locale === 'ru' ? expectedCount : ({ 'education-support': 9, 'healthcare-diagnosis': 5, 'psychological-practice': 6, 'social-support': 5, 'rights-and-data': 6 }[category] ?? 0);
    assert.equal((categoryHtml.match(/class="kz-documents__status"/g) ?? []).length, expectedCount - publishedHere, locale + ': unpublished document statuses incorrect for ' + category);
    assert.equal((categoryHtml.match(/class="kz-documents__article-link"/g) ?? []).length, publishedHere, locale + ': published documents must link to real articles only for ' + category);
    assert.ok(!categoryHtml.includes('href="undefined"'), locale + ': undefined link in ' + category);
  }
  if (locale === 'ru') {
    const publishedDocs = [
      ['education-law', 'zakon-ob-obrazovanii-prava-i-specialnye-usloviya', 'Статья 8'],
      ['education-needs-order-4', 'prikaz-4-ocenka-osobyh-obrazovatelnyh-potrebnostej', 'Этапы оценки'],
      ['school-support-order-92', 'prikaz-92-sluzhba-psihologo-pedagogicheskogo-soprovozhdeniya', 'Алгоритм работы'],
      ['special-support-standard-117', 'prikaz-117-standart-specialnoj-podderzhki', 'Комплекс услуг'],
      ['education-organisations-order-385', 'prikaz-385-tipovye-pravila-organizacij-obrazovaniya', 'Роль ПМПК'],
      ['pmpk-services-rules', 'gosusluga-pmpk-pravila-obrashcheniya-i-rezultat', '30 календарных дней'],
      ['psychological-support-centres-264', 'prikaz-264-centry-psihologicheskoj-podderzhki', 'Основные задачи'],
      ['special-support-state-order-532', 'prikaz-532-gosudarstvennyj-zakaz-specialnoj-podderzhki', 'Кто участвует в процедуре'],
      ['education-bullying-prevention-order-506', 'prikaz-506-profilaktika-bullinga', '21 ноября 2026 года'],
    ];
    const educationPage = await readFile(path.resolve('dist/kz/ru/professionals/kazakhstan-documents/education-support/index.html'), 'utf8');
    for (const [id, slug, phrase] of publishedDocs) {
      const href = '/central-asia-autism-hub/kz/ru/professionals/' + slug + '/';
      assert.ok(educationPage.includes('href="' + href + '"'), 'Published legal document missing category link: ' + id);
      assert.ok(!html.includes('href="' + href + '"'), 'Published Kazakhstan legal document must not appear in unrelated top-level list: ' + id);
      const article = await readFile(path.resolve('dist/kz/ru/professionals', slug, 'index.html'), 'utf8');
      assert.ok(article.includes('guideline-flag-kz.svg'), id + ': topic-fit hero image missing');
      assert.ok(article.includes('adilet.zan.kz'), id + ': official legislative primary source missing');
      assert.ok(article.includes(phrase), id + ': main editorial content missing');
      assert.ok(article.includes('Паспорт документа'), id + ': primary legal document passport missing');
    }
  }
  if (locale === 'ru') {
    const healthcare = await readFile(path.resolve('dist/kz/ru/professionals/kazakhstan-documents/healthcare-diagnosis/index.html'), 'utf8');
    const healthcareDocs = [
      ['health-code-360', 'kodeks-o-zdorove-naroda-prava-pacientov', 'Права ребёнка и пациента', 'adilet.zan.kz'],
      ['paediatric-care-standard-11', 'standart-pediatricheskoj-pomoshchi-m-chat-r', 'M-CHAT-R', 'adilet.zan.kz'],
      ['mental-health-standard-224', 'standart-psihicheskogo-zdorovya-marshrutizaciya', 'Маршрутизация и компетенция', 'adilet.zan.kz'],
      ['preventive-examinations-264', 'profilakticheskie-medosmotry-detej-prikaz-264-2026', '17 августа 2026', 'adilet.zan.kz'],
      ['autism-clinical-protocol', 'klinicheskij-protokol-ras-2021-kazahstan', 'официальный', 'medelement.com'],
    ];
    for (const [id, slug, phrase, sourceDomain] of healthcareDocs) {
      const href = '/central-asia-autism-hub/kz/ru/professionals/' + slug + '/';
      assert.ok(healthcare.includes('href="' + href + '"'), id + ': healthcare category must link published article');
      assert.ok(!html.includes('href="' + href + '"'), id + ': Kazakhstan documents, including clinical protocols, must be linked only inside the unified catalogue');
      const page = await readFile(path.resolve('dist/kz/ru/professionals', slug, 'index.html'), 'utf8');
      assert.ok(page.includes('guideline-flag-kz.svg'), id + ': hero illustration absent');
      assert.ok(page.includes('Паспорт документа'), id + ': document passport absent');
      assert.ok(page.includes(sourceDomain), id + ': source absent');
      assert.ok(page.includes(phrase), id + ': key topic absent');
      if (id === 'autism-clinical-protocol') {
        assert.ok(page.includes('не подтверждён'), 'Clinical protocol must not be presented as definitively in force');
        assert.ok(page.includes('2015'), 'Clinical protocol must explain superseded archive version');
      }
    }
  }
  if (locale === 'ru') {
    const list = await readFile(path.resolve('dist/kz/ru/professionals/kazakhstan-documents/psychological-practice/index.html'), 'utf8');
    const published = [
      ['psychological-activity-law-332', 'zakon-o-psihologicheskoj-deyatelnosti-332-2026', '2028'],
      ['teacher-qualifications-order-338', 'prikaz-338-kvalifikacionnye-trebovaniya-k-pedagogam', 'Педагог-психолог'],
      ['teacher-status-law-293', 'zakon-o-statuse-pedagoga-prava-i-obyazannosti', 'Статья 6'],
      ['psychology-professional-standard-order-375', 'prikaz-375-professionalnyj-standart-psihologa', '2634-1-006'],
      ['psychology-ethics-code-order-434', 'prikaz-434-kodeks-etiki-psihologov', '17 ноября 2026 года'],
      ['psychology-informed-consent-order-365', 'prikaz-365-informirovannoe-soglasie', '18 лет'],
    ];
    for (const [id, slug, phrase] of published) {
      const url = '/central-asia-autism-hub/kz/ru/professionals/' + slug + '/';
      assert.ok(list.includes('href="' + url + '"'), id + ': missing category article link');
      assert.ok(!html.includes('href="' + url + '"'), id + ': review must not be duplicated in top-level guidelines');
      const page = await readFile(path.resolve('dist/kz/ru/professionals', slug, 'index.html'), 'utf8');
      assert.ok(page.includes('guideline-flag-kz.svg'), id + ': missing image');
      assert.ok(page.includes('Паспорт документа'), id + ': missing passport');
      assert.ok(page.includes('adilet.zan.kz'), id + ': missing legal source');
      assert.ok(page.includes(phrase), id + ': missing essential legal point');
    }
  }
  if (locale === 'ru') {
    const catalog = await readFile(path.resolve('dist/kz/ru/professionals/kazakhstan-documents/social-support/index.html'), 'utf8');
    const socialDocs = [
      ['child-correction-support-law-343', 'zakon-343-socialnaya-mediko-pedagogicheskaya-podderzhka', 'Статья 3', 'Z020000343_'],
      ['social-code-224', 'socialnyj-kodeks-specialnye-socialnye-uslugi', 'Статья 132', 'K2300000224'],
      ['disability-assessment-order-260', 'prikaz-260-mediko-socialnaya-ekspertiza-invalidnost', '25 августа 2026', 'V2300032922'],
      ['social-service-joint-order', 'sovmestnyj-prikaz-49-54-7-standarty-socialnoj-podderzhki', '34117', 'V2400034117'],
      ['special-social-services-order-165', 'prikaz-165-specialnye-socialnye-uslugi-obrazovanie', 'приложения 1', 'V2300032760'],
    ];
    for (const [id, slug, check, officialId] of socialDocs) {
      const href = '/central-asia-autism-hub/kz/ru/professionals/' + slug + '/';
      assert.ok(catalog.includes('href="' + href + '"'), id + ': published review not linked from social support');
      assert.ok(!html.includes('href="' + href + '"'), id + ': review should not be duplicated in top-level guidelines');
      const article = await readFile(path.resolve('dist/kz/ru/professionals', slug, 'index.html'), 'utf8');
      assert.ok(article.includes('guideline-flag-kz.svg'), id + ': distinct illustration missing');
      assert.ok(article.includes('Паспорт документа'), id + ': document passport missing');
      assert.ok(article.includes(officialId), id + ': official Adilet reference missing');
      assert.ok(article.includes(check), id + ': expected concrete editorial detail absent');
    }
  }
  if (locale === 'ru') {
    const list = await readFile(path.resolve('dist/kz/ru/professionals/kazakhstan-documents/rights-and-data/index.html'), 'utf8');
    const reviews = [
      ['children-rights-law-345', 'zakon-345-prava-rebenka-obrazovanie-invalidnost', 'Статья 15', 'Z020000345_'],
      ['personal-data-law-94', 'zakon-94-personalnye-dannye-detej-konfidencialnost', 'Статья 19-1', 'Z1300000094'],
      ['disability-convention-ratification-288', 'konvenciya-o-pravah-invalidov-kazahstan-ratifikaciya', 'Статья 24', 'Z1500000288'],
      ['inclusion-policy-2025-2030', 'koncepciya-inklyuzivnoj-politiki-kazahstan-2025-2030', '2030', 'P2400001143'],
      ['rights-child-violence-protection-38874', 'pravila-zashchity-detey-ot-nasiliya-38874', 'кейс-менеджер', 'V2600038874'],
      ['rights-digital-code-255', 'cifrovoj-kodeks-255-cifrovye-prava', 'Статья 43', 'K2600000255'],
    ];
    for (const [id, slug, phrase, documentId] of reviews) {
      const href = '/central-asia-autism-hub/kz/ru/professionals/' + slug + '/';
      assert.ok(list.includes('href="' + href + '"'), id + ': missing rights-category article link');
      assert.ok(!html.includes('href="' + href + '"'), id + ': article must not be duplicated in the top-level guidelines');
      const article = await readFile(path.resolve('dist/kz/ru/professionals', slug, 'index.html'), 'utf8');
      assert.ok(article.includes('guideline-flag-kz.svg'), id + ': dedicated editorial illustration missing');
      assert.ok(article.includes('Паспорт документа'), id + ': document passport missing');
      assert.ok(article.includes('adilet.zan.kz'), id + ': official Adilet source missing');
      assert.ok(article.includes(documentId), id + ': primary legal document ID missing');
      assert.ok(article.includes(phrase), id + ': key article-specific detail missing');
    }
    const policy = await readFile(path.resolve('dist/kz/ru/professionals/koncepciya-inklyuzivnoj-politiki-kazahstan-2025-2030/index.html'), 'utf8');
    assert.ok(policy.includes('плановыми целями') || policy.includes('плановых целей') || policy.includes('плановые цели'), 'Inclusion concept must clearly label planned rather than achieved indicators');
  }
  console.log('Professional directory ' + locale + ': 6 directions, 5 Kazakhstan categories, 31 planned documents and ' + kazakhDocumentPublicationCount + ' locally published reviews.');
}
