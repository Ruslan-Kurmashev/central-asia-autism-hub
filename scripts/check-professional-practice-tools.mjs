/** Five published RU professional practice guides, links and downloadable form regression. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const prefix = '/central-asia-autism-hub';
const cases = [
 ['g03','professional-tools-family-referral.md','mezhdisciplinarnaya-marshrutizaciya-semi','family-referral-pathway','professional-tools-family-pathway.svg','professional-tools-family-referral-pexels-16859955.jpg'],
 ['t01','professional-tools-individual-support-plan.md','individualnyj-plan-podderzhki-celi-monitoring','individual-support-plan','professional-tools-support-plan.svg','professional-tools-individual-support-plan-pexels-5706225.jpg'],
 ['t02','professional-tools-aac-feature-matching.md','ocenka-aac-vybor-kommunikacii-monitoring','aac-feature-matching','professional-tools-aac-selection.svg','professional-tools-aac-feature-matching-commons-communication-book.jpg'],
 ['t03','professional-tools-structured-fba.md','strukturirovannoe-nablyudenie-fba-abc','fba-abc-observation','professional-tools-fba-observation.svg','professional-tools-structured-fba-pexels-364671.jpg'],
 ['t04','professional-tools-environment-access.md','adaptacii-sredy-klass-priem-autizm','environment-access-audit','professional-tools-environment-access.svg','professional-tools-environment-access-pexels-8423439.jpg']
];

const directory=await readFile('dist/kz/ru/professionals/index.html','utf8');
const panel=directory.split('id="professional-practice-tools"')[1]??'';
assert.ok(panel.length>700,'Missing practice tools section');
for(const [id,file,slug,filename,svg,cover] of cases){
 const source=await readFile(path.resolve('src/content/pages/kz/ru',file),'utf8');
 for(const required of ['topic: practice-tools','translationKey: professionals-'+id,'draft: false','evidenceLimitations:','riskLevel: moderate','translationStatus: source'])
  assert.ok(source.includes(required),id+': missing publication metadata '+required);
 assert.ok((source.match(/^## /gm)??[]).length>=12,id+': insufficient practical/theoretical sections');
 assert.ok((source.match(/^  - title:/gm)??[]).length>=4,id+': sources missing');
 assert.ok(!source.includes('\u2014'),id+': forbidden typography');
 const url=prefix+'/kz/ru/professionals/'+slug+'/';
 assert.ok(panel.includes('href="'+url+'"'),id+': not linked from professional directory');
 const html=await readFile(path.resolve('dist/kz/ru/professionals',slug,'index.html'),'utf8');
 for(const required of [prefix+'/images/editorial/photos/'+cover,'article-v2__sources','article-v2__layout'])
  assert.ok(html.includes(required),id+': rendered article missing '+required);
 if(id==='t02') for(const credit of ['https://commons.wikimedia.org/wiki/File:Communication_book.jpg','Poule','https://creativecommons.org/licenses/by-sa/3.0/']) assert.ok(html.includes(credit),id+': cover credit missing '+credit);
 for(const format of ['pdf','docx']){
  const download=prefix+'/downloads/practice/'+filename+'-ru.'+format;
  assert.ok(html.includes('href="'+download+'"'),id+': download link missing '+format);
  const bytes=await readFile(path.resolve('dist/downloads/practice',filename+'-ru.'+format));
  assert.ok(bytes.byteLength>2000,id+': empty '+format);
  assert.ok(format==='pdf'?bytes.subarray(0,4).toString()==='%PDF':bytes.subarray(0,2).toString()==='PK',id+': incorrect file signature '+format);
 }
 const vector=await readFile(path.resolve('public/images/editorial',svg),'utf8');
 assert.ok(vector.includes('<title')&&vector.includes('<desc')&&!vector.includes('<script'),id+': unsafe SVG');
}
const localeSlugs = {
 en: ['autism-interdisciplinary-family-referral-pathway','individual-autism-support-plan-goals-monitoring','aac-assessment-feature-matching-monitoring','structured-observation-functional-behaviour-assessment-fba','autism-environmental-accommodations-classroom-healthcare'],
 kk: ['autizm-panaralyk-otbasy-bagyttau','autizm-zheke-koldau-zhospary-maksattar-monitoring','aac-bagalau-kommunikaciya-kuralyn-tandau','kurylymdalgan-bakylau-minez-kulyk-funkcionaldyk-bagalau-fba','autizm-ortany-beiimdeu-synyp-medicinalyk-kabyldau']
};
let localizedPublic = 0;
for(const locale of ['kk','en']){
 const html=await readFile(path.resolve('dist/kz',locale,'professionals/index.html'),'utf8');
 const panel=html.split('id="professional-practice-tools"')[1]??'';
 for(const [index,[id,file,ruSlug,filename,svg,cover]] of cases.entries()){
  assert.ok(!html.includes('/kz/ru/professionals/'+ruSlug+'/'),locale+': Russian article used as untranslated content');
  const source=await readFile(path.resolve('src/content/pages/kz',locale,file),'utf8');
  assert.ok(source.includes('translationKey: professionals-'+id),locale+': mismatched translation key '+id);
  const slug=localeSlugs[locale][index];
  assert.ok(source.includes('slug: '+slug),locale+': unexpected slug '+id);
  const route=prefix+'/kz/'+locale+'/professionals/'+slug+'/';
  const filePath=path.resolve('dist/kz',locale,'professionals',slug,'index.html');
  if(/^draft: true$/m.test(source)){
   assert.ok(!panel.includes('href="'+route+'"'),locale+': draft linked '+id);
   await assert.rejects(readFile(filePath), {code:'ENOENT'});
   for(const format of ['pdf','docx']){
    await assert.rejects(readFile(path.resolve('dist/downloads/practice',filename+'-'+locale+'.'+format)), {code:'ENOENT'});
   }
   continue;
  }
  for(const required of ['draft: false','translationStatus: checked','riskLevel: moderate','evidenceLimitations:','originalPublishedAt: 2026-10-15','displayPublishedAt: 2026-10-15'])
   assert.ok(source.includes(required),locale+': missing '+required+' '+id);
  assert.ok(panel.includes('href="'+route+'"'),locale+': missing localized link '+id);
  const article=await readFile(filePath,'utf8');
  for(const required of [prefix+'/images/editorial/photos/'+cover,'article-v2__sources','article-v2__layout']) assert.ok(article.includes(required),locale+': missing '+required+' '+id);
  if(id==='t02') for(const credit of ['https://commons.wikimedia.org/wiki/File:Communication_book.jpg','Poule','https://creativecommons.org/licenses/by-sa/3.0/']) assert.ok(article.includes(credit),locale+': cover credit missing '+credit);
  for(const format of ['pdf','docx']){
   const name=filename+'-'+locale+'.'+format;
   assert.ok(article.includes('href="'+prefix+'/downloads/practice/'+name+'"'),locale+': missing '+name);
   const bytes=await readFile(path.resolve('dist/downloads/practice',name));
   assert.ok(bytes.byteLength>2000 && (format==='pdf'?bytes.subarray(0,4).toString()==='%PDF':bytes.subarray(0,2).toString()==='PK'),name+': invalid download');
  }
  if(id==='g03'){
   const name='multidisciplinary-team-meeting-'+locale+'.pdf';
   assert.ok(article.includes('href="'+prefix+'/downloads/assessment/'+name+'"'),locale+': missing meeting form');
   assert.ok((await readFile(path.resolve('dist/downloads/assessment',name))).subarray(0,4).toString()==='%PDF',name+': invalid PDF');
  }
  localizedPublic++;
 }
}
assert.ok(localizedPublic===0||localizedPublic===10,'Partial release of localized practice batch');
console.log('Professional practice QA PASS: 5 complete RU guides; '+localizedPublic+' localized public guides; locale-safe links and downloads.');
