/** Static regression contract for the slim assessment flow, group pages and downloads. */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';

const base='/central-asia-autism-hub';
const stages=['early-identification','instruments','comprehensive-assessment','differential-assessment','reporting-followup'];
const ruNames=['Раннее выявление и маршрут ребёнка','Диагностические инструменты','Комплексная диагностическая оценка','Дифференциальная диагностика и сопутствующие состояния','Заключение и дальнейшее наблюдение'];
const counts=[2,3,3,2,2];
const files=['early-detection-pathway-ru.pdf','diagnostic-instrument-comparison-ru.pdf','diagnostic-instrument-comparison-ru.csv','diagnostic-instrument-comparison-ru.xlsx','developmental-history-template-ru.docx','developmental-history-template-ru.pdf','preassessment-checklist-ru.pdf','preassessment-checklist-ru.docx','structured-observation-ru.pdf','structured-observation-ru.docx','differential-assessment-map-ru.pdf','differential-assessment-map-ru.docx','cooccurring-conditions-checklist-ru.pdf','cooccurring-conditions-checklist-ru.docx','cooccurring-conditions-sleep-log-ru.csv','multidisciplinary-team-meeting-ru.pdf','multidisciplinary-team-meeting-ru.docx','diagnostic-report-outline-ru.pdf','diagnostic-report-outline-ru.docx','reassessment-action-plan-ru.pdf','reassessment-action-plan-ru.docx'];
const a01Href=base+'/kz/ru/professionals/rannee-vyyavlenie-autizma-marshrut-specialista/';
const localizedSlugs={kk:['autizmdi-erte-anyktau-mamanga-zholdau','autizm-skriningi-tandau-natizhe-kelesi-kadam'],en:['early-autism-identification-referral-pathway','autism-screening-selection-interpretation-follow-up']};
const localizedFiles=files.flatMap(file=>['kk','en'].map(lang=>file.replace('-ru.','-'+lang+'.')));

for(const locale of ['ru','kk','en']) {
  const baseRoute=base+'/kz/'+locale+'/professionals/assessment/';
  const h=await readFile(path.resolve('dist/kz',locale,'professionals/assessment/index.html'),'utf8');
  const tools=await readFile(path.resolve('dist/kz',locale,'professionals/assessment/tools/index.html'),'utf8');
  const expectedTitle={ru:'Оценка и диагностика',kk:'Бағалау және диагностика',en:'Assessment and diagnosis'}[locale];
  assert.ok(h.includes(expectedTitle),locale+': localized main section title');
  assert.equal((h.match(/class="assessment-flow__card"/g)||[]).length,5,locale+': exactly five full-card stage links');
  const icons=[...h.matchAll(/<svg\b[^>]*data-assessment-icon="([^"]+)"[^>]*>[\s\S]*?<\/svg>/g)];
  assert.deepEqual(icons.map(m=>m[1]),[...stages,'library'],locale+': six branded assessment icons in order');
  assert.ok(icons.every(m=>m[0].includes('viewBox="0 0 96 96"')&&m[0].includes('r="47"')&&m[0].includes('aria-hidden="true"')),locale+': circular illustration geometry');
  assert.equal((h.match(/class="assessment-flow__connector"/g)||[]).length,4,locale+': four arrows between five steps');
  assert.ok(h.includes('assessment-hub__intro')&&h.includes('assessment-hub__library-cta'),locale+': flow and dedicated library CTA missing');
  assert.ok(h.includes('href="'+baseRoute+'tools/"'),locale+': standalone tools page link missing');
  assert.ok(!h.includes('assessment-hub__stage-article')&&!h.includes('assessment-hub__tool '),locale+': main route must not duplicate article or downloads catalogue');
  for(let i=0;i<stages.length;i++) {
    const href=baseRoute+stages[i]+'/';
    assert.ok(h.includes('href="'+href+'"'),locale+': missing clickable stage '+stages[i]);
    const stage=await readFile(path.resolve('dist/kz',locale,'professionals/assessment',stages[i],'index.html'),'utf8');
    assert.ok(stage.includes('assessment-hub__stage-articles'),locale+': no article list at '+stages[i]);
    assert.equal((stage.match(/class="assessment-hub__stage-article"/g)||[]).length,counts[i],locale+': wrong scoped article count '+stages[i]);
    assert.ok(stage.includes('assessment-hub__stage-section')&&stage.includes('assessment-hub__stage-files'),locale+': incorrect ready-file visibility '+stages[i]);
    assert.ok(stage.includes('href="'+baseRoute+'tools/"'),locale+': must offer library navigation within each stage');
    assert.ok(!stage.includes('assessment-flow__card'),locale+': group pages must not repeat entire main flow');
    if(i<4)assert.ok(stage.includes('href="'+baseRoute+stages[i+1]+'/'),locale+': next stage navigation missing');
    if(i===0) {
      if(locale==='ru')assert.ok(stage.includes('href="'+a01Href+'"'), 'RU A01 article not linked');
      else {
        assert.ok(!stage.includes('href="'+a01Href+'"'),locale+': Russian article should not masquerade as translation');
        for(const [index,slug] of localizedSlugs[locale].entries()){
          const url=base+'/kz/'+locale+'/professionals/'+slug+'/';
          assert.ok(stage.includes('href="'+url+'"'),locale+': localized early identification guide missing '+slug);
          const article=await readFile(path.resolve('dist/kz',locale,'professionals',slug,'index.html'),'utf8');
          const cover=index===0?'professional-early-referral-family-consultation.jpg':'professional-assessment-screening-pexels-8413178.jpg';
          for(const marker of [cover,'article-v2__sources'])assert.ok(article.includes(marker),locale+': missing article component '+marker);
          assert.ok(article.includes('diagnostic-instrument-comparison-'+locale+'.pdf'),locale+': localized comparison link missing');
          if(index===0)for(const file of ['early-detection-pathway-'+locale+'.pdf','developmental-history-template-'+locale+'.docx','developmental-history-template-'+locale+'.pdf'])assert.ok(article.includes(file),locale+': localized download link missing '+file);
        }
      }
    }
  }
  assert.ok(tools.includes('data-assessment-category')&&tools.includes('data-assessment-search'), locale+': tools filters missing');
  const expectedReady=10;
  assert.equal((tools.match(/class="assessment-hub__tool"/g)||[]).length,expectedReady,locale+': only actually released locale-specific resource sets should display');
  assert.ok(!tools.includes('data-assessment-upcoming'),locale+': all resource sets released, no upcoming list');
  if(locale==='ru') {
    for(const file of files) {
      const url=base+'/downloads/assessment/'+file;
      assert.ok(tools.includes('href="'+url+'"'),'RU: available file must be linked in library '+file);
      assert.ok(!h.includes('href="'+url+'"'),'RU: download links must not clutter landing page');
    }
    for(const name of ruNames)assert.ok(h.includes(name),'RU: stage title missing '+name);
  } else {
    for(const file of files) assert.ok(!tools.includes('href="'+base+'/downloads/assessment/'+file+'"'),locale+': missing translation must not link to RU document');
    assert.ok(!tools.includes('class="assessment-hub__no-translation"'),locale+': released resources must be visible');
    for(const file of localizedFiles.filter(f=>f.includes('-'+locale+'.'))){
      const url=base+'/downloads/assessment/'+file;
      assert.ok(tools.includes('href="'+url+'"'),locale+': localized file must be linked '+file);
      assert.ok(!h.includes('href="'+url+'"'),locale+': download links must not clutter landing page');
    }
  }
}
const publishedGuides=[
  {key:'a02', group:'early-identification', slug:'skrining-autizma-vybor-rezultat-deystviya', cover:'professional-assessment-screening-pexels-8413178.jpg', heading:'Девять шагов организации качественного скрининга'},
  {key:'a03', group:'instruments', slug:'vybor-instrumenta-ocenki-autizma-vozrast-yazyk-validnost', cover:'professional-assessment-selecting-tools-pexels-8250947.jpg', heading:'Матрица восьми критериев выбора'},
  {key:'a04', group:'instruments', slug:'m-chat-r-f-primenenie-follow-up-ogranicheniya', cover:'professional-assessment-mchat-practice-pexels-6497902.jpg', heading:'Второй этап Follow-Up'},
  {key:'a05', group:'instruments', slug:'ados-2-adi-r-cars-2-vozmozhnosti-ogranicheniya', cover:'professional-assessment-ados-adi-cars-pexels-6693332.jpg', heading:'Матрица пригодности метода'},
  {key:'a06', group:'comprehensive-assessment', slug:'sbor-anamneza-razvitiya-intervyu-s-semjej', cover:'professional-assessment-developmental-history-pexels-4195330.jpg', heading:'Алгоритм интервью из одиннадцати шагов'},
  {key:'a07', group:'comprehensive-assessment', slug:'strukturirovannoe-nablyudenie-autizm-raznye-situacii', cover:'professional-assessment-structured-observation-pexels-7269695.jpg', heading:'Шесть этапов наблюдения'},
  {key:'a08', group:'comprehensive-assessment', slug:'kompleksnaya-klinicheskaya-ocenka-autizma-etapy', cover:'professional-assessment-integrated-diagnosis-pexels-8949861.jpg', heading:'Семь основных компонентов'},
  {key:'a09', group:'differential-assessment', slug:'differencialnaya-diagnostika-autizma-drugie-sostoyaniya', cover:'professional-assessment-differential-pexels-5752269.jpg', heading:'Шесть шагов клинического рассмотрения'},
  {key:'a10', group:'differential-assessment', slug:'soputstvuyushchie-sostoyaniya-pri-autizme-ocenka', cover:'professional-assessment-cooccurring-conditions-pexels-7722680.jpg', heading:'Карта основных направлений оценки'},
  {key:'a11', group:'reporting-followup', slug:'diagnosticheskoe-zaklyuchenie-autizm-struktura-otcheta', cover:'professional-assessment-diagnostic-report-pexels-7578814.jpg', heading:'Двенадцать разделов полноценного отчёта'},
  {key:'a12', group:'reporting-followup', slug:'diagnosticheskaya-neopredelennost-vtoroe-mnenie-povtornaya-ocenka', cover:'professional-assessment-reassessment-uncertainty-pexels-7947665.jpg', heading:'Алгоритм решения: девять шагов'},
];
for(const guide of publishedGuides) {
  const url=base+'/kz/ru/professionals/'+guide.slug+'/';
  const list=await readFile(path.resolve('dist/kz/ru/professionals/assessment',guide.group,'index.html'),'utf8');
  assert.ok(list.includes('href="'+url+'"'),'RU: published guide not in group '+guide.key);
  const page=await readFile(path.resolve('dist/kz/ru/professionals',guide.slug,'index.html'),'utf8');
  for(const marker of [guide.cover,guide.heading,'article-v2__sources']) assert.ok(page.includes(marker),guide.key+': missing editorial component '+marker);
  const instrumentSlugs={"kk":["autizmdi-bagalau-kuralyn-tandau-zhas-til-validtilik","m-chat-r-f-koldanu-follow-up-shekteuler","ados-2-adi-r-cars-2-mumkindikteri-shekteuleri"],"en":["selecting-autism-assessment-instruments-age-language-validity","mchat-rf-use-follow-up-limitations","ados-2-adi-r-cars-2-scope-limitations"]};
  const additionalSlugs={"kk":{"a06":"damu-anamnezin-zhinau-otbasymen-suhbat","a07":"autizmdi-bagalau-kurylymdalgan-bakylau","a08":"autizmdi-keshendi-klinikalyk-bagalau-kezenleri","a09":"autizmdi-differencialdyk-klinikalyk-bagalau","a10":"autizmmen-katar-zhuretin-zhagdailar-bagalau","a11":"autizm-diagnostikalyk-korytyndy-kurylymy","a12":"autizm-diagnostikalyk-belgisizdik-ekinshi-pikir-kaita-bagalau"},"en":{"a06":"developmental-history-family-interview","a07":"structured-observation-autism-across-settings","a08":"comprehensive-clinical-autism-assessment-stages","a09":"autism-differential-clinical-assessment","a10":"autism-cooccurring-conditions-assessment-referral","a11":"autism-diagnostic-report-structure","a12":"autism-diagnostic-uncertainty-second-opinion-reassessment"}};
  const additionalDownloads={"a06":["developmental-history-template-LOCALE.docx","developmental-history-template-LOCALE.pdf","preassessment-checklist-LOCALE.docx","preassessment-checklist-LOCALE.pdf"],"a07":["structured-observation-LOCALE.pdf","structured-observation-LOCALE.docx"],"a08":["multidisciplinary-team-meeting-LOCALE.pdf","multidisciplinary-team-meeting-LOCALE.docx","preassessment-checklist-LOCALE.pdf","preassessment-checklist-LOCALE.docx"],"a09":["differential-assessment-map-LOCALE.pdf","differential-assessment-map-LOCALE.docx"],"a10":["cooccurring-conditions-checklist-LOCALE.pdf","cooccurring-conditions-checklist-LOCALE.docx","cooccurring-conditions-sleep-log-LOCALE.csv"],"a11":["diagnostic-report-outline-LOCALE.pdf","diagnostic-report-outline-LOCALE.docx"],"a12":["reassessment-action-plan-LOCALE.pdf","reassessment-action-plan-LOCALE.docx"]};
  const pendingLocales=['kk','en'];
  for(const locale of pendingLocales){
    const listing=await readFile(path.resolve('dist/kz',locale,'professionals/assessment',guide.group,'index.html'),'utf8');
    assert.ok(!listing.includes('href="'+url+'"'),locale+': cannot substitute RU guide for '+guide.key);
    if(guide.group==='instruments'){
      const index=Number(guide.key.slice(1))-3;
      const slug=instrumentSlugs[locale][index];
      const localizedUrl=base+'/kz/'+locale+'/professionals/'+slug+'/';
      assert.ok(listing.includes('href="'+localizedUrl+'"'),locale+': localized instrument guide missing '+slug);
      const article=await readFile(path.resolve('dist/kz',locale,'professionals',slug,'index.html'),'utf8');
      for(const marker of [guide.cover,'article-v2__sources'])assert.ok(article.includes(marker),locale+': missing article component '+marker);
      if(guide.key!=='a04')for(const format of ['pdf','xlsx'])assert.ok(article.includes('diagnostic-instrument-comparison-'+locale+'.'+format),locale+': localized comparison link missing '+format);
      if(guide.key==='a03')assert.ok(article.includes('diagnostic-instrument-comparison-'+locale+'.csv'),locale+': localized CSV link missing');
    }
    const localizedSlug=additionalSlugs[locale][guide.key];
    if(localizedSlug){
      const localizedUrl=base+'/kz/'+locale+'/professionals/'+localizedSlug+'/';
      assert.ok(listing.includes('href="'+localizedUrl+'"'),locale+': localized guide missing '+localizedSlug);
      const article=await readFile(path.resolve('dist/kz',locale,'professionals',localizedSlug,'index.html'),'utf8');
      for(const marker of [guide.cover,'article-v2__sources'])assert.ok(article.includes(marker),locale+': missing article component '+marker);
      for(const file of additionalDownloads[guide.key]){
        const filename=file.replace('-LOCALE.','-'+locale+'.');
        assert.ok(article.includes(base+'/downloads/assessment/'+filename),locale+': localized download link missing '+filename);
      }
    }
  }
}
const officialSources=[
 'https://www.who.int/publications/m/item/icf-checklist',
 'https://www.autismcrc.com.au/best-practice/sites/default/files/resources/Assessment_and_diagnosis_pathway_A3_Assessment_and_Diagnosis_Guideline.pdf',
 'https://www.cdc.gov/act-early/resources/',
 'https://www.mchatscreen.com/mchat-rf/'
];
for(const locale of ['ru','kk','en']){
 const html=await readFile(path.resolve('dist/kz',locale,'professionals/assessment/tools/index.html'),'utf8');
 assert.ok(html.includes('assessment-hub__external-resources'),locale+': official originals must be distinguished from AutismHub files');
 for(const uri of officialSources) assert.ok(html.includes('href="'+uri+'"'),locale+': original source missing '+uri);
}
const specs=JSON.parse(await readFile(path.resolve('scripts/assessment-practical-tool-specs.json'),'utf8'));
assert.equal(specs.length,6,'Six new original sets defined in canonical content file');
for(const spec of specs){
 assert.ok(spec.sections.length>=4,spec.id+': practical sections missing');
 assert.ok(spec.notes.length>=2,spec.id+': licence, clinical or local limits missing');
 assert.ok(spec.references.length>=2,spec.id+': original source links missing');
}
for(const filename of [...files,...localizedFiles]) {
  const buf=await readFile(path.resolve('dist/downloads/assessment',filename));
  assert.ok(buf.length>(filename.endsWith('.csv')?250:1500),'Empty or invalid file '+filename);
  if(filename.endsWith('.pdf')) assert.equal(buf.subarray(0,4).toString('ascii'),'%PDF','PDF magic bytes '+filename);
  if(filename.endsWith('.docx')||filename.endsWith('.xlsx'))assert.equal(buf.subarray(0,2).toString('ascii'),'PK','OOXML package '+filename);
  if(filename.endsWith('.csv')) {
    const s=buf.toString('utf8');
    if(filename.includes('sleep-log')) {
      const lang=filename.match(/-(ru|kk|en)\.csv$/)[1];
      const header={ru:'Ночные пробуждения',kk:'Түнгі оянулар',en:'Night waking'}[lang];
      const rows=s.replace(/^\uFEFF/,'').trimEnd().split(/\r?\n/);
      assert.ok(rows[0].includes(header),filename+': localized sleep header missing');
      assert.equal(rows.length,15,filename+': header and 14 days required');
      assert.ok(rows.every(row=>row.split(';').length===10),filename+': exactly ten columns required');
      assert.deepEqual(rows.slice(1).map(row=>row.split(';')[0]),Array.from({length:14},(_,i)=>String(i+1)),filename+': day sequence');
    } else assert.ok(s.includes('M-CHAT-R/F')&&s.includes('ADOS-2')&&s.includes('ADI-R'),'CSV comparison missing entries');
  }
}
const components=await Promise.all(['ProfessionalAssessmentHome.astro','ProfessionalAssessmentGroup.astro','ProfessionalAssessmentTools.astro'].map(p=>readFile(path.resolve('src/components',p),'utf8')));
const css=await readFile(path.resolve('src/styles/professional-assessment.css'),'utf8');
assert.ok(css.includes('.assessment-flow__card:hover')&&css.includes('.assessment-flow__card:focus-visible'), 'Missing hover glow and keyboard focus state');
assert.ok(css.includes('background:#fff'), 'Assessment cards must default to white');
assert.ok(components[0].includes('assessment-flow__card')&&components[1].includes('assessment-hub__stage-articles')&&components[2].includes('data-assessment-category'),'Three-level UI separation missing');
assert.ok(components[2].includes('https://www.mchatscreen.com/mchat-rf/'),'Link only to official copyrighted diagnostic instruments');
const registry=await readFile(path.resolve('src/data/professional-assessment.ts'),'utf8');
assert.ok(!registry.includes('scoreItems')&&!registry.includes('testQuestions'),'Do not distribute protected diagnostic prompts');
const generator=await readFile(path.resolve('scripts/build-professional-assessment-downloads.py'),'utf8');
assert.ok(generator.includes('NICE CG128')&&generator.includes('Не валидированная шкала'),'Downloads need clinical scope and source statement');
console.log('Assessment structure PASS: five linked white-card stages; 12 scoped articles; standalone tools page; 21 RU downloads and 42 localized downloads in all ten released KK/EN sets; locale-safe URLs and focus states.');
