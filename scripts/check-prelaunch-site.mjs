import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const base = '/central-asia-autism-hub/kz/';
const locales = ['ru', 'kk', 'en'];
const expectedHomeHeadlineLines = {
  ru: ['Все об аутизме,', 'когда понимание открывает возможности'],
  kk: ['Аутизм туралы бәрі,', 'түсіну мүмкіндіктерге жол ашқанда'],
  en: ['All about autism,', 'when understanding opens up possibilities'],
};
const sections = ['parents','research','help-kazakhstan','learning','professionals','about'];
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const expectedMainNavigation = {
  ru: ['Главная', 'Родителям', 'Наука простыми словами', 'Помощь в Казахстане', 'Обучение', 'Специалистам', 'О проекте'],
  kk: ['Басты бет', 'Ата-аналарға', 'Ғылым қарапайым тілмен', 'Қазақстандағы көмек', 'Оқу', 'Мамандарға', 'Жоба туралы'],
  en: ['Home', 'For Parents', 'Research Explained', 'Help in Kazakhstan', 'Learning', 'For Professionals', 'About'],
};

// Verify the balanced home selection against all publication frontmatters,
// including the actual published dates and coverage of available sections.
function frontValue(frontmatter, key) {
  const line = frontmatter.split(/\r?\n/).find(row => row.startsWith(key + ':'));
  return line?.slice(key.length + 1).trim().replace(/^["']|["']$/g, '') ?? '';
}
async function expectedRecentArticles(lang) {
  const entries = [];
  for (const [collection, directory] of [
    ['pages', path.resolve('src/content/pages/kz', lang)],
    ['research', path.resolve('src/content/research')],
  ]) {
    const filenames = (await readdir(directory)).filter(name => /\.mdx?$/.test(name));
    for (const filename of filenames) {
      const raw = await readFile(path.join(directory, filename), 'utf8');
      const front = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
      if (!front || frontValue(front, 'draft') !== 'false' ||
          frontValue(front, 'language') !== lang ||
          frontValue(front, 'translationStatus') === 'pending' ||
          !frontValue(front, 'publishedAt') ||
          frontValue(front, 'section') === 'about') continue;
      const published = Date.parse(frontValue(front, 'displayPublishedAt') || frontValue(front, 'originalPublishedAt') || frontValue(front, 'publishedAt'));
      if (!Number.isFinite(published)) continue;
      const updated = Date.parse(frontValue(front, 'updatedAt')) || 0;
      const id = collection === 'pages'
        ? 'kz/' + lang + '/' + filename.replace(/\.mdx?$/, '')
        : filename.replace(/\.mdx?$/, '');
      entries.push({
        id: collection + ':' + id,
        section: frontValue(front, 'section'),
        slug: frontValue(front, 'slug'),
        published,
        updated,
      });
    }
  }
  return entries
    .sort((a, b) => b.published - a.published ||
      b.updated - a.updated || a.id.localeCompare(b.id))
    ;
}

function checkLocalizedHeader(html, lang, id) {
  const header = html.match(/<header class="site-header">([\s\S]*?)<\/header>/)?.[0] ?? '';
  const navigation = header.match(/<nav class="primary-nav"[\s\S]*?<\/nav>/)?.[0] ?? '';
  const languages = header.match(/<nav class="language-switcher"[\s\S]*?<\/nav>/)?.[0] ?? '';
  check(Boolean(header) && header.includes('Autism Hub Kazakhstan'),
    id + ': shared site header or brand is missing');
  for (const label of expectedMainNavigation[lang]) {
    check(navigation.includes(label), id + ': main navigation translation missing: ' + label);
  }
  const firstNavigationLink = navigation.match(/<ul>\s*<li>\s*<a\s+([^>]+)>\s*([^<]+?)\s*<\/a>/)?.slice(1) ?? [];
  const firstAttributes = firstNavigationLink[0] ?? '';
  const firstLabel = (firstNavigationLink[1] ?? '').trim();
  check(firstAttributes.includes('href="' + base + lang + '/"') &&
    firstLabel === expectedMainNavigation[lang][0],
    id + ': the first header tab must link to its language-specific homepage');
  const homeIsActive = id === 'homepage ' + lang;
  check(firstAttributes.includes('aria-current="page"') === homeIsActive,
    id + ': Home tab must be active only on the homepage');
  for (const target of locales) {
    check(new RegExp('href="' + base + target + '/[^"]*"').test(languages),
      id + ': language switcher missing locale-specific destination for ' + target);
  }
  check(new RegExp('<a[^>]*lang="' + lang + '"[^>]*aria-current="page"').test(languages),
    id + ': language switcher does not mark the active locale');
}

for (const lang of locales) {
  const filename = path.join(dist, 'kz', lang, 'index.html');
  const html = await readFile(filename, 'utf8');
  const id = 'homepage ' + lang;
  checkLocalizedHeader(html, lang, id);
  check(html.includes('<html lang="' + lang + '"'), id + ': HTML document language incorrect');
  check(html.includes('home-v2__hero') && html.includes('home-v2__masonry'),
    id + ': homepage hero or featured grid missing');
  check(!html.includes('home-v2__topicbar'), id + ': duplicate homepage navigation must not be rendered');
  const evidenceSection = html.match(/<section class="home-v2__sources"[\s\S]*?<\/section>/)?.[0] ?? '';
  check(evidenceSection.includes('home-v2__source-layout') && evidenceSection.includes('brand/autism-hub-kazakhstan-mark.svg') && evidenceSection.includes('home-v2__source-ornament'), id + ': approved branded evidence layout missing');
  check((evidenceSection.match(/class="home-v2__source-card"/g) || []).length === 4 && (evidenceSection.match(/viewBox="0 0 96 96"/g) || []).length === 4, id + ': four original evidence illustrations required');
  check(evidenceSection.includes('home-v2__source-note'), id + ': medical information boundary missing');
  check(html.includes('class="primary-nav"'), id + ': primary header navigation must remain');
  const heroHeading = html.match(/<h1 id="home-v2-title">([\s\S]*?)<\/h1>/)?.[1] ?? '';
  const actualHeadlineLines = [...heroHeading.matchAll(/<span class="home-v2__hero-title-line(?: home-v2__hero-title-line--supporting)?">([^<]*)<\/span>/g)]
    .map((match) => match[1]);
  check(JSON.stringify(actualHeadlineLines) === JSON.stringify(expectedHomeHeadlineLines[lang]),
    id + ': approved slogan must render as two separate lines without a dash');
  check(html.includes('id="announcements"') &&
    html.includes('id="materials"') &&
    html.indexOf('id="announcements"') < html.indexOf('id="materials"'),
    id + ': events must appear above the site update feed');
  const eventCards = [...html.matchAll(/<article\b[^>]*class="home-v2__event"[^>]*data-event-kind="[^"]+"[^>]*>/g)];
  const todayInKazakhstan = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Almaty', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
  const expectedEvents = [
    ['2026-10-19', 'beyim.edu.kz', 'beyim-preschool-user-photo.webp'],
    ['2026-10-27', 'tamyrplatform.com', 'group-18739.png'],
    ['2026-10-28', 'twinkl.co.uk/events/teachmeet/Conduit-Festival-of-Learning-Day-Three', 'teachmeet-fb-events-profile-image-1615892637.jpg'],
    ['2026-10-31', 'uchmet.ru/events/item/4197389', '680x300.png'],
    ['2026-10-30', 'conference-satr.kz', 'satr-logo.svg'],
    ['2026-11-15', 'umai-center.kz/services/training/sensory-integration-almaty-november-2026', 'parent-sensory-headphones.jpg'],
    ['2026-11-02', 'iro18.ru/announce-events/view.php', 'parent-development-shape-sorter.jpg'],
    ['2026-11-10', 'mgppu.ru/project/305/news/18234', 'kz-help-005.jpg'],
    ['2026-12-05', 'uchmet.ru/events/item/4216544', 'parent-communication-cards.jpg'],
    ['2026-12-27', 'uchmet.ru/events/item/4224351', 'parent-special-educator-classroom.jpg'],
    ['2026-12-09', 'ku.edu.kz/ru/event/5895', 'research-kz-evidence-gaps-team-meeting.jpg'],
    ['2026-12-11', 'young-pediatric-researcher-2026/', 'parent-kz-referral-multidisciplinary-team.jpg'],
    ['2027-01-15', 'gov.kz/org/karaganda-bilim/press/news/details/1343052', 'article-creative-art.jpg'],
    ['2026-12-09', 'spontanno.space/onlayn/lectures/onlayn-intensiv-dlya-spetsialistov--4pw3qmd3', 'parent-psychological-family-talk-7055095.jpg'],
    ['2026-12-10', 'spontanno.space/onlayn/lectures/tsikl-vebinarov-podderzhka-detey-s-osobennostyami-razvitiya--fgzxnk7t', 'parent-cbt-discussion-23495751.jpg'],
    ['2026-11-18', 'autism.org/webinar/using-multimodal-communication', 'event-ari-gestures-sign-language.jpg'],
    ['2026-12-02', 'autism.org/webinar/2026-research-updates-gi-symptoms-behavior', 'event-ari-gi-anatomical-model.jpg'],
    ['2027-01-06', 'autism.org/webinars/', 'event-ari-air-pollution-almaty-14511075.jpg'],
    ['2027-01-13', 'autism.org/webinars/', 'event-ari-social-brain-mri-4226264.jpg'],
    ['2027-01-27', 'autism.org/webinars/', 'event-ari-social-motivation-blocks-6951912.jpg'],
    ['2027-02-17', 'autism.org/webinars/', 'event-ari-spark-lab-3825578.jpg'],
    ['2027-05-31', 'antontut.ru/project/au-kursy-dlya-roditelej/', 'event-anton-au-reading-8055843.jpg'],
    ['2027-01-26', 'uchmet.ru/events/item/4243192/', 'parent-psychological-emotion-cards-7447266.jpg'],
    ['2027-01-27', 'moskovskiy-institut-psiho.timepad.ru/event/4362062/', 'event-mip-child-adult-blocks-7780770.jpg'],
  ];
  // This event finished on 27 October and its ticket URL now returns 404.
  // Keep the negative regression check, rather than lowering coverage.
  check(!html.includes('humanitix.com/autism-in-education-learn-teach-and-thrive-differently'),
    id + ': unpublished October webinar must not appear in the archive');
  check(!html.includes('aba-kurs.com/services/course/106268'), id + ': unverified course must not appear in the archive');
  check(eventCards.length === expectedEvents.length,
    id + ': expected ' + expectedEvents.length + ' published events and approved provisional notices including archive, found ' + eventCards.length);
  const renderedEvents = eventCards.map(([tag]) => ({
    id: tag.match(/data-event-id="([^"]+)"/)?.[1],
    begins: tag.match(/data-event-begins="([^"]+)"/)?.[1] ?? '',
    expires: tag.match(/data-event-expires="([^"]+)"/)?.[1] ?? '',
    state: tag.match(/data-event-state="([^"]+)"/)?.[1],
    verification: tag.match(/data-event-verification="([^"]+)"/)?.[1],
  }));
  check(renderedEvents.every(row => row.begins && row.expires && row.state === (row.expires < todayInKazakhstan ? 'archived' : 'current')), id + ': event archive state incorrect');
  const provisional = renderedEvents.filter(row => row.verification === 'provisional').map(row => row.id).sort();
  check(JSON.stringify(provisional) === JSON.stringify(['lada-development-education-2026-12-09','lada-family-school-mediation-2026-12-10']), id + ': only the two approved notices may be provisional');
  check(renderedEvents.every(row => ['verified','provisional'].includes(row.verification ?? '')), id + ': missing event verification status');
  check((html.match(/data-event-provisional-label(?:[\s=>])/g) || []).length === 2, id + ': both provisional notices require localized labels');
  const ordered = [...renderedEvents].sort((a,b) => Number(a.state === 'archived') - Number(b.state === 'archived') || b.begins.localeCompare(a.begins) || (a.id ?? '').localeCompare(b.id ?? ''));
  check(JSON.stringify(renderedEvents) === JSON.stringify(ordered), id + ': current events must precede archived events, newest first within each group');
  check((html.match(/data-event-archive-label(?:[\s=>])/g) || []).length === expectedEvents.length, id + ': every card must have a localized archive label');
  for (const [, organiserDomain, imageFilename] of expectedEvents) {
    check(html.includes(organiserDomain) && html.includes(imageFilename),
      id + ': missing correct event source or relevant visual ' + imageFilename);
  }
  check((html.match(/class="home-v2__event-media(?: home-v2__event-media--(?:brand|logo))?"/g) || []).length === expectedEvents.length,
    id + ': each published event must have an image with an alt description');
  if (expectedEvents.some(([, domain]) => domain === 'conference-satr.kz')) {
    check(html.includes('home-v2__event-media--logo'), id + ': SATR logo must be fully visible, not cropped as a stock photo');
  }
  check(html.includes('data-event-pagination') && html.includes('data-event-page="1"'),
    id + ': events must have accessible numbered pagination');
  if (expectedEvents.length > 3) {
    check(html.includes('data-event-page="2"'), id + ': additional event pages must be available when more than three events exist');
  }
  check(html.includes('home-v2__events-empty'), id + ': empty state must remain available when no records are published');
  check(html.includes('home-v2__materials-description'), id + ': update section intro missing');
  const brand = html.match(/<a\b[^>]*class="brand"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';
  check(brand.includes('Autism Hub Kazakhstan'), id + ': site name missing from header');
  check(!brand.includes('brand__parent') && !brand.includes('Central Asia Autism Hub'),
    id + ': header must show only the Autism Hub Kazakhstan name');
  check(html.includes('href="' + base + lang + '/parents/#autism-basics"'),
    id + ': start-here action missing or not base-path safe');
  // Astro can reorder HTML attributes or add a cache hash to an image URL.
  // The site-wide link/image audit separately validates all resolved image files.
  check(html.includes('home-v2__hero-image') &&
    html.includes('home-hero-family-2026.webp') && html.includes('alt='),
    id + ': approved homepage hero image missing');
  for (const page of ['about/team', 'about/experts', 'about/contact']) {
    check(html.includes('href="' + base + lang + '/' + page + '/"'), id + ': About submenu link missing: ' + page);
  }

  for (const locale of locales) {
    check(html.includes('href="' + base + locale + '/"'),
      id + ': language switcher is missing ' + locale);
  }
  for (const section of sections) {
    check(html.includes('href="' + base + lang + '/' + section + '/"'),
      id + ': primary section link missing: ' + section);
    const sectionPage = path.join(dist, 'kz', lang, section, 'index.html');
    const sectionHtml = await readFile(sectionPage, 'utf8');
    checkLocalizedHeader(sectionHtml, lang, lang + '/' + section);
    check(sectionHtml.includes('href="' + base + lang + '/"'),
      lang + '/' + section + ': missing local home link');
    check(sectionHtml.includes('<html lang="' + lang + '"'),
      lang + '/' + section + ': page language does not match URL');
  }

  const cards = [...html.matchAll(/<article\b[^>]*\bclass="[^"]*\bhome-v2__card--article\b[^"]*"[^>]*>[\s\S]*?<\/article>/g)]
    .map(match => match[0]);
  check(cards.length === 6, id + ': expected six recent site articles, got ' + cards.length);
  check(!html.includes('home-v2__card--statement') &&
    !html.includes('home-v2__card--principles'),
    id + ': redundant informational cards must not reappear on homepage');
  const published = await expectedRecentArticles(lang);
  const availableSections = new Set(published.map(entry => entry.section));
  const rendered = [];
  for (const [index, card] of cards.entries()) {
    const link = card.match(new RegExp('href="' + base + lang + '/([^/]+)/([^/]+)/"'));
    const item = published.find(entry => entry.section === link?.[1] && entry.slug === link?.[2]);
    check(Boolean(item), id + ': recent card ' + (index + 1) + ' is not a published article');
    const time = card.match(/<time datetime="([^"]+)"/)?.[1];
    check(Boolean(item && time) && Date.parse(time) === item.published,
      id + ': incorrect publication date on card ' + (index + 1));
    if (item) rendered.push(item);
  }
  check(rendered.every((entry, index) => index === 0 ||
      rendered[index - 1].published >= entry.published),
    id + ': recent articles must be sorted by publication date');
  const represented = new Map();
  for (const item of rendered) represented.set(item.section, (represented.get(item.section) ?? 0) + 1);
  check(represented.size === Math.min(6, availableSections.size), id + ': homepage must represent all available information sections where space permits');
  check(new Set(rendered.map(item => item.id)).size === rendered.length, id + ': duplicate homepage article');
  const counts = [...availableSections].map(section => represented.get(section) ?? 0);
  const remainingSections = [...availableSections].filter(section =>
    published.filter(entry => entry.section === section).length > (represented.get(section) ?? 0));
  const maxCount = Math.max(0, ...counts);
  check(remainingSections.every(section => maxCount - (represented.get(section) ?? 0) <= 1),
    id + ': one information section dominates despite available alternatives');
  const covers = cards.map(card => card.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1]).filter(Boolean);
  check(covers.length === cards.length && new Set(covers).size === cards.length,
    id + ': homepage cards must have distinct approved images');
  console.log('HOMEPAGE_SELECTION ' + lang + ' ' + JSON.stringify(rendered.map(item => ({section:item.section,slug:item.slug,date:new Date(item.published).toISOString()}))));
  if (lang === 'ru') {
    const toolComparisonCard = cards.find(card => card.includes('/ados-2-adi-r-cars-2-vozmozhnosti-ogranicheniya/'));
    if (toolComparisonCard) check(toolComparisonCard.includes('professional-assessment-ados-adi-cars-pexels-6693332.jpg'),
      id + ': ADOS-2/ADI-R/CARS-2 latest card must display the owner-approved Pexels photograph');
    const toolComparisonPage = await readFile(
      path.join(dist, 'kz', lang, 'professionals', 'ados-2-adi-r-cars-2-vozmozhnosti-ogranicheniya', 'index.html'), 'utf8');
    check(toolComparisonPage.includes('professional-assessment-ados-adi-cars-pexels-6693332.jpg'),
      id + ': ADOS-2/ADI-R/CARS-2 article hero must display the owner-approved Pexels photograph');
  }
  if (lang === 'ru') {
    const referralCard = cards.find(card => card.includes('rannee-vyyavlenie-autizma-marshrut-specialista'));
    if (referralCard) check(referralCard.includes('professional-early-referral-family-consultation.jpg'),
      id + ': early referral article needs its consultation photograph, not the diagram cover');
  }
  if (lang === 'ru') {
    const meltdownCard = cards.find(card => card.includes('/meltdaun-i-shatdaun-pri-autizme/'));
    if (meltdownCard) check(meltdownCard.includes('parent-meltdown-overload-covering-ear.jpg'),
      id + ': meltdown article latest card must use the sound-discomfort cover');
    const meltdownPage = await readFile(
      path.join(dist, 'kz', lang, 'parents', 'meltdaun-i-shatdaun-pri-autizme', 'index.html'), 'utf8');
    check(meltdownPage.includes('parent-meltdown-overload-covering-ear.jpg'),
      id + ': meltdown article must use its new sound-discomfort cover');
  }
  if (lang === 'ru') {
    const communicationCard = cards.find(card => card.includes('/kak-autichnye-deti-obshchayutsya/'));
    if (communicationCard) check(communicationCard.includes('parent-communication-drawings-family.jpg'),
      id + ': communication article should have its specific family drawing cover');
    const communicationArticleHtml = await readFile(
      path.join(dist, 'kz', lang, 'parents', 'kak-autichnye-deti-obshchayutsya', 'index.html'), 'utf8');
    check(communicationArticleHtml.includes('parent-communication-drawings-family.jpg'),
      id + ': published communication article cover is not updated');
  }
  for (const anchor of ['editorial', 'privacy', 'accessibility']) {
    check(html.includes('href="' + base + lang + '/about/policies/#' + anchor + '"'),
      id + ': footer policy link missing: ' + anchor);
  }
  check(html.includes('href="' + base + lang + '/about/contact/"'), id + ': contact link missing');
}

// The parent catalogue uses one accessible navigation heading, without a redundant title.
for (const lang of locales) {
  const parentHtml = await readFile(path.join(dist, 'kz', lang, 'parents', 'index.html'), 'utf8');
  const expectedHeading = { ru: 'Навигация по разделу', kk: 'Бөлім бойынша навигация', en: 'Explore this section' }[lang];
  const intro = parentHtml.match(/<div class="section-v2__intro">([\s\S]*?)<\/div>/)?.[1] ?? '';
  const headings = [...intro.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)];
  check(headings.length === 1 && headings[0]?.[1].trim() === expectedHeading && intro.includes('id="section-v2-collections-title"'), 'parents ' + lang + ': one localized navigation heading required');
  check(!intro.includes('Материалы для родителей') && !intro.includes('Ата-аналарға арналған материалдар') && !intro.includes('Resources for parents'), 'parents ' + lang + ': redundant catalogue heading');
}

// Test actual published translation groups instead of assuming the first
// directory entry is a Russian-only article. Both available translations
// and genuine section fallbacks must remain correct as coverage grows.
const researchEntries = [];
for (const filename of (await readdir('src/content/research')).filter(name => /\.mdx?$/.test(name))) {
  const raw = await readFile(path.join('src/content/research', filename), 'utf8');
  const front = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  if (frontValue(front, 'draft') !== 'false' ||
      frontValue(front, 'translationStatus') === 'pending' ||
      !frontValue(front, 'publishedAt')) continue;
  researchEntries.push({
    lang: frontValue(front, 'language'),
    slug: frontValue(front, 'slug'),
    key: frontValue(front, 'translationKey'),
  });
}
assert.ok(researchEntries.some(item => item.lang === 'ru'), 'At least one published Russian research article is required');
for (const entry of researchEntries) {
  const id = 'Research ' + entry.lang + '/' + entry.slug;
  const article = await readFile(path.join(dist, 'kz', entry.lang, 'research', entry.slug, 'index.html'), 'utf8');
  const switcher = article.match(/<nav class="language-switcher"[\s\S]*?<\/nav>/)?.[0] ?? '';
  for (const target of locales) {
    const translated = researchEntries.find(item => item.key === entry.key && item.lang === target);
    const expected = base + target + '/research/' + (translated ? translated.slug + '/' : '');
    const link = [...switcher.matchAll(/<a\b[^>]*>/g)]
      .map(match => match[0]).find(tag => tag.includes('lang="' + target + '"')) ?? '';
    check(link.includes('href="' + expected + '"'), id + ': incorrect language destination for ' + target);
    check(link.includes('data-translation-missing') === !translated,
      id + ': incorrect missing-translation state for ' + target);
  }
}

const css = await readFile('src/styles/home-v2.css', 'utf8');
const main = await readFile('src/styles/global.css', 'utf8');
check(main.includes('body:not(.home-v2) .site-header {') &&
  main.includes('background: linear-gradient(90deg, #294960'),
  'Localized content pages must use the shared dark blue header');
const header = await readFile('src/components/SiteHeader.astro', 'utf8');
check(css.includes('@media (max-width: 42rem)') && css.includes('@media (max-width: 56rem)'),
  'Homepage responsive mobile breakpoints missing');
check(main.includes('@media (max-width: 56rem)') && main.includes('.nav-disclosure__summary'),
  'Mobile primary navigation is not implemented');
check(css.includes('.home-v2__card:focus-within'), 'Keyboard focus not visible on full featured card');
check(main.includes('width: min(calc(100% - 2.5rem), 94rem)') &&
  main.includes('flex-wrap: nowrap'), 'Desktop navigation must have a wide, non-wrapping header');
check(main.includes('@media (min-width: 56.001rem) and (max-width: 80rem)') &&
  main.includes('@media (max-width: 80rem)'), 'Compact navigation breakpoint missing');
check(header.includes("window.matchMedia('(max-width: 80rem)')") &&
  header.includes("window.matchMedia('(min-width: 80.001rem)"), 'Header CSS and JS navigation breakpoints differ');
check(css.includes('.home-v2 .primary-nav .primary-nav__submenu a') &&
  css.includes('color: var(--home-blue-deep);'), 'Homepage About menu must use dark text on white');
check(css.includes('.home-v2 .primary-nav__dropdown > summary') &&
  css.includes('color: rgb(255 255 255 / 90%);'), 'About trigger must be readable in the dark header');
check(!css.includes('-webkit-line-clamp: 3;'), 'Homepage editorial summaries are truncated');

function lum(hex) {
  const rgb = hex.match(/[0-9a-f]{2}/gi)?.map(v => parseInt(v, 16) / 255);
  if (!rgb || rgb.length !== 3) throw new Error('Invalid RGB hex: ' + hex);
  return rgb.map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
}
function contrast(a, b) {
  const values = [lum(a), lum(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}
const homeMuted = css.match(/--home-muted:\s*(#[0-9a-f]{6})\s*;/i)?.[1];
check(Boolean(homeMuted), 'Missing shared homepage secondary text color');
if (homeMuted) {
  for (const background of ['#ffffff', '#f1f7fb']) {
    check(contrast(homeMuted, background) >= 4.5,
      'Homepage secondary text has less than 4.5:1 contrast on ' + background);
  }
}
const rootHomepageHtml = await readFile(path.join(dist, 'index.html'), 'utf8');
checkLocalizedHeader(rootHomepageHtml, 'ru', 'homepage ru');
check(rootHomepageHtml.includes('<html lang="ru"'),
  'root URL must open the Russian-language website');
check(rootHomepageHtml.includes('id="home-v2-title"') &&
  rootHomepageHtml.includes('home-v2__hero') &&
  rootHomepageHtml.includes('home-v2__masonry'),
  'root URL must render the full platform homepage and latest content');
check(!rootHomepageHtml.includes('Choose your language') &&
  !rootHomepageHtml.includes('language-landing'),
  'root URL must not display the old language-selection gate');
check(rootHomepageHtml.includes('rel="canonical" href="https://ruslan-kurmashev.github.io/central-asia-autism-hub/kz/ru/"'),
  'root URL must use the original Russian homepage as its canonical URL');

if (errors.length) {
  console.error('Prelaunch navigation and homepage audit FAILED:\n' + errors.map(x => ' - ' + x).join('\n'));
  process.exitCode = 1;
} else {
  console.log('Prelaunch navigation QA passed: 3 language-specific homepages, 18 section routes, 18 balanced article cards ordered by publication date, footer anchors, missing-translation routing, image labels, focus and >=4.5:1 secondary-text contrast.');
}
