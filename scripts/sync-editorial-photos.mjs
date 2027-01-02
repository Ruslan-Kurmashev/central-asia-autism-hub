/* Editorial photo downloads for Kazakhstan help, parent articles and events.
 * Real Pexels photographs, individually credited in docs/editorial-image-sources.md.
 * Generated public files are intentionally not committed; CI downloads and validates
 * each file before the static site is built and deployed. No remote hotlinks in HTML.
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const folder = path.join(process.cwd(), 'public/images/editorial/photos');
const photos = [
  // Owner-approved practice-tool covers (2026-12-16).
  ['professional-tools-family-referral-pexels-16859955.jpg', '16859955'],
  ['professional-tools-individual-support-plan-pexels-5706225.jpg', '5706225'],
  ['professional-tools-aac-feature-matching-commons-communication-book.jpg', null, { url: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Communication_book.jpg', sha1: 'c4427e6b2b87be5919203ce098e87f592a3142fd' }],
  ['professional-tools-structured-fba-pexels-364671.jpg', '364671'],
  ['professional-tools-environment-access-pexels-8423439.jpg', '8423439'],
  // Owner-approved ethics and safety covers (2026-12-16).
  ['professional-ethics-clinical-risks-pexels-31837694.jpg', '31837694'],
  ['professional-ethics-rights-autonomy-pexels-8112201.jpg', '8112201'],
  ['professional-ethics-privacy-digital-ai-pexels-211151.jpg', '211151'],
  // Evidence-support article covers (2026-12-16).
  ['professional-evidence-critical-appraisal-pexels-6550408.jpg', '6550408'],
  ['professional-evidence-aac-ndbi-fct-fba-pexels-8087864.jpg', '8087864'],
  ['professional-evidence-sensory-commercial-claims-pexels-1330638.jpg', '1330638'],
  // Assessment and diagnosis covers, batch 1 (2026-12-16).
  ['professional-assessment-screening-pexels-8413178.jpg', '8413178'],
  ['professional-assessment-selecting-tools-pexels-8250947.jpg', '8250947'],
  ['professional-assessment-mchat-practice-pexels-6497902.jpg', '6497902'],
  ['professional-assessment-ados-adi-cars-pexels-6693332.jpg', '6693332'],
  ['professional-assessment-developmental-history-pexels-4195330.jpg', '4195330'],
  ['professional-assessment-structured-observation-pexels-7269695.jpg', '7269695'],
  // Owner-approved family communication covers (2026-12-16).
  ['professional-family-screening-results-pexels-7089044.jpg', '7089044'],
  ['professional-family-shared-decisions-consent-pexels-8441782.jpg', '8441782'],
  ['professional-family-information-sharing-pexels-4792285.jpg', '4792285'],
  ['professional-family-communicating-autism-diagnosis-pexels-7176026.jpg', '7176026'],
  ['professional-family-cultural-language-communication-pexels-29533557.jpg', '29533557'],
  ['professional-family-conflict-communication-pexels-7176325.jpg', '7176325'],
  ['professional-guideline-appraisal-documents.jpg', '7972282'],
  // Assessment and diagnosis covers, batch 2 (2026-12-16).
  ['professional-assessment-integrated-diagnosis-pexels-8949861.jpg', '8949861'],
  ['professional-assessment-differential-pexels-5752269.jpg', '5752269'],
  ['professional-assessment-cooccurring-conditions-pexels-7722680.jpg', '7722680'],
  ['professional-assessment-diagnostic-report-pexels-7578814.jpg', '7578814'],
  ['professional-assessment-reassessment-uncertainty-pexels-7947665.jpg', '7947665'],
  // Licensed research-literacy photographs, see editorial-image-sources.md
  ['research-literacy-study-process-lab-notes.jpg', '8770721'],
  ['research-literacy-study-designs-research-team.jpg', '8770730'],
  ['research-literacy-statistics-textbook.jpg', '5527516'],
  ['research-literacy-graphs-paper-report.jpg', '590022'],
  ['research-literacy-critical-reading-highlighter.jpg', '7681073'],
  ['research-literacy-correlation-chart-review.jpg', '7947663'],
  ['research-literacy-contradictions-review-team.jpg', '8532854'],

  ['professional-ados-adi-cars-clinical-observation.jpg', '8653951'],
  ['event-ari-gestures-sign-language.jpg', '10029356'],
  ['event-ari-gi-anatomical-model.jpg', '18272488'],
  ['event-ari-air-pollution-almaty-14511075.jpg', '14511075'],
  ['event-ari-social-brain-mri-4226264.jpg', '4226264'],
  ['event-ari-social-motivation-blocks-6951912.jpg', '6951912'],
  ['event-ari-spark-lab-3825578.jpg', '3825578'],
  ['event-anton-au-reading-8055843.jpg', '8055843'],
  ['event-mip-child-adult-blocks-7780770.jpg', '7780770'],
  ['parent-meltdown-overload-covering-ear.jpg', '12449967'],
  ['parent-communication-drawings-family.jpg', '4474037'],
  ['professional-early-referral-family-consultation.jpg', '7653091'],
  ['kz-help-001.jpg', '10341112'],
  ['kz-help-002.jpg', '6692939'],
  ['kz-help-003.jpg', '4101416'],
  ['kz-help-004.jpg', '8970647'],
  ['kz-help-005.jpg', '8923952'],
  ['kz-help-006.jpg', '5905445'],
  ['kz-help-007.jpg', '5668469'],
  ['kz-help-008.jpg', '8815849'],
  ['parent-psychological-consultation-4100661.jpg', '4100661'],
  ['parent-psychological-family-talk-7055095.jpg', '7055095'],
  ['parent-psychological-assessment-8654102.jpg', '8654102'],
  ['parent-psychological-consultation-dialogue-7176316.jpg', '7176316'],
  ['parent-psychological-emotion-cards-7447266.jpg', '7447266'],
  ['parent-psychological-reading-earphones-12886809.jpg', '12886809'],
  ['parent-psychological-reading-headphones-5306428.jpg', '5306428'],
  ['parent-cbt-consultation-3958416.jpg', '3958416'],
  ['parent-cbt-discussion-23495751.jpg', '23495751'],
  ['parent-cbt-session-notes-7176323.jpg', '7176323'],
  ['parent-cbt-written-materials-7694988.jpg', '7694988'],
  ['parent-cbt-bus-32178982.jpg', '32178982'],
  ['parent-afk-equipment.jpg', '6339719'],
  ['parent-afk-coach-7207366.jpg', '7207366'],
  ['parent-afk-cones-2128220.jpg', '2128220'],
  ['parent-afk-ball-12955786.jpg', '12955786'],
  ['parent-afk-group-7207550.jpg', '7207550'],
  ['parent-feeding-meal.jpg', '7074510'],
  ['parent-movement-equipment.jpg', '36717697'],
  ['parent-movement-skipping-rope-8034578.jpg', '8034578'],
  ['parent-movement-ball-5623066.jpg', '5623066'],
  ['parent-movement-balance-12689071.jpg', '12689071'],
  ['parent-movement-fine-motor-3933101.jpg', '3933101'],
  ['parent-movement-swimming-6011945.jpg', '6011945'],
  ['parent-movement-balance-bike-3932867.jpg', '3932867'],
  ['parent-toileting-bathroom.jpg', '6444254'],
  ['parent-communication-cards.jpg', '8250913'],
  ['parent-sensory-headphones.jpg', '4065846'],
  ['parent-weighted-blanket.jpg', '11125918'],
  ['parent-schedule-planner.jpg', '30101192'],
  ['parent-hygiene-tools.jpg', '7262385'],
  ['parent-food-ingredients.jpg', '9407242'],
  ['parent-food-plate.jpg', '6065175'],
  ['parent-development-shape-sorter.jpg', '6692956'],
  ['parent-child-independent-clothes-folding.jpg', '8055730'],
  ['parent-child-development-observation-desk.jpg', '9871135'],
  ['parent-emotion-coregulation-tashkent-18427960.jpg', '18427960'],
  ['parent-child-everyday-communication-book.jpg', '7307940'],
  ['parent-child-motor-stacking-wooden-toys.jpg', '6951563'],
  ['parent-child-pretend-kitchen-play.jpg', '5093655'],
  ['parent-child-speech-shared-reading.jpg', '12788608'],
  ['parent-child-speech-joint-drawing-pexels-5094676.jpg', '5094676'],
  ['parent-child-speech-reading-family-pexels-5692247.jpg', '5692247'],
  ['parent-development-observation-notes.jpg', '7428213'],
  ['parent-daily-skills-folding-clothes.jpg', '4440571'],
  ['parent-daily-participation-setting-table.jpg', '5990733'],
  ['parent-occupational-fine-motor-beads.jpg', '5200772'],
  ['parent-lfk-exercise-mats.jpg', '6339731'],
  ['parent-lfk-guided-exercise-7207353.jpg', '7207353'],
  ['parent-lfk-ball-3992594.jpg', '3992594'],
  ['parent-lfk-assessment-5998449.jpg', '5998449'],
  ['parent-lfk-supervised-31234755.jpg', '31234755'],
  ['parent-lfk-home-4473622.jpg', '4473622'],
  ['parent-physical-therapy-balance-board.jpg', '30483062'],
  ['parent-pt-stairs-7938058.jpg', '7938058'],
  ['parent-pt-movement-demonstration-6951998.jpg', '6951998'],
  ['parent-pt-mobility-13731099.jpg', '13731099'],
  ['parent-pt-medical-check-18830315.jpg', '18830315'],
  ['parent-sensory-swing.jpg', '6035613'],
  ['parent-sensory-calm-space.jpg', '34652531'],
  ['parent-task-analysis-notes.jpg', '7718886'],
  ['parent-self-management-weekly-goals.jpg', '15713277'],
  ['parent-feeding-table-utensils.jpg', '6969720'],
  ['parent-nutrition-meal-planning.jpg', '8715631'],
  ['parent-feeding-food-textures.jpg', '31617910'],
  ['parent-arfid-food-variety.jpg', '5852329'],
  ['parent-sensory-everyday-fidget.jpg', '13417045'],
  ['parent-play-pretend-kitchen.jpg', '5093646'],
  ['parent-reinforcement-goal-stickers.jpg', '6192124'],
  ['parent-naturalistic-children-toys.jpg', '6693311'],
  ['parent-sensory-tactile-slime.jpg', '6144288'],
  ['parent-stimming-hand-stress-ball.jpg', '4498315'],
  ['parent-listening-headphones-tablet.jpg', '325057'],
  ['parent-sensory-light-blinds.jpg', '36197104'],
  ['parent-behavior-play-boardgame.jpg', '7296501'],
  ['parent-reinforcement-sticker-planner.jpg', '30101194'],
  ['parent-fba-clipboard-notes.jpg', '8036881'],
  ['parent-rubi-parent-reading.jpg', '7677771'],
  ['parent-ndbi-floor-play.jpg', '7780883'],
  ['parent-development-interaction-grandmother-block-play.jpg', '5692642'],
  ['parent-imitation-stacking-together.jpg', '7296470'],
  ['parent-communication-gestures-classroom.jpg', '13181131'],
  ['parent-aac-aided-pointing-pictures.jpg', '7269497'],
  ['parent-communication-partner-asian-family-5691817.jpg', '5691817'],
  ['parent-functional-communication-toy-choice.jpg', '7985454'],
  ['parent-pecs-picture-choice-cards.jpg', '17925153'],
  ['parent-video-modeling-filming-kitchen.jpg', '12674086'],
  ['parent-neuropsych-educational-puzzle.jpg', '34594764'],
  ['parent-screening-doctor-child.jpg', '5998450'],
  ['parent-assessment-family-clinic.jpg', '8460030'],
  ['parent-cooccurring-medical-desk.jpg', '5407251'],
  ['parent-prompting-guided-puzzle.jpg', '7269455'],
  ['parent-autism-basics-family-outdoors.jpg', '4871817'],
  ['parent-joint-attention-play-floor.jpg', '7491262'],
  ['parent-kz-diagnosis-medical-documents.jpg', '7089620'],
  ['parent-first-month-written-plan.jpg', '5239918'],
  ['parent-after-assessment-clinician-notes.jpg', '8413085'],
  ['parent-speech-language-picture-book.jpg', '6034059'],
  ['parent-specialist-selection-checklist.jpg', '35719571'],
  ['parent-unproven-methods-evidence-review.jpg', '8112194'],
  ['parent-support-goals-planner.jpg', '6892906'],
  ['parent-support-types-toy-blocks.jpg', '7269678'],
  ['parent-mediated-shared-puzzle-hands.jpg', '8653705'],
  ['peer-mediated-shared-toy-hands.jpg', '7780905'],
  ['parent-special-educator-classroom.jpg', '8923153'],
  ['parent-outcomes-visual-chart.jpg', '7947671'],
  ['parent-evidence-article-highlighter.jpg', '5537544'],
  ['parent-kz-referral-multidisciplinary-team.jpg', '7800551'],
  ['research-kz-evidence-gaps-team-meeting.jpg', '7698802'],
  ['research-kz-technology-child-tablet.jpg', '9345618'],
  ['research-kz-inclusive-classroom-teacher-support.jpg', '5212354'],
  ['research-development-life-paths.jpg', '18999124'],
  ['research-profiles-diverse-samples.jpg', '5428256'],
  ['research-communication-people-conversing.jpg', '7972533'],
  ['research-brain-cells-microscope.jpg', '9574392'],
  ['research-girls-diagnosis-conversation.jpg', '5998448'],
  ['research-early-parent-child-play.jpg', '8504273'],
  ['research-eye-tracking-closeup-eye.jpg', '322070'],
  ['research-genetics-lab-pipette.jpg', '8442560'],
  ['research-vaccination-medical-syringe.jpg', '4492048'],
  ['research-sensory-colorful-fidget.jpg', '10412871'],
  ['parent-caregiver-family-table-7414382.jpg', '7414382'],
  ['parent-caregiver-counselling-7176320.jpg', '7176320'],
  ['parent-caregiver-work-family-8188707.jpg', '8188707'],
  ['parent-caregiver-group-discussion-7176298.jpg', '7176298'],
  ['parent-caregiver-siblings-play-5692648.jpg', '5692648'],
  ['parent-respite-grandmother-reading-6972642.jpg', '6972642'],
  ['parent-respite-shared-play-8535187.jpg', '8535187'],
  ['parent-mediated-father-child-play-7296820.jpg', '7296820'],
  ['parent-mediated-father-child-reading-7677776.jpg', '7677776'],
  ['parent-mediated-father-son-blocks-7301366.jpg', '7301366'],
  ['parent-mediated-wooden-puzzles-7296635.jpg', '7296635'],
];

function isJpeg(bytes) {
  return bytes.length > 15000 && bytes[0] === 0xff && bytes[1] === 0xd8 &&
    bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9;
}

async function ensurePhoto(filename, photoId, original = null) {
  const validPhoto = bytes => isJpeg(bytes) && (!original || createHash('sha1').update(bytes).digest('hex') === original.sha1);
  const output = path.join(folder, filename);
  try {
    if (validPhoto(await readFile(output))) {
      console.log(`Verified cached photo: ${filename}`);
      return;
    }
  } catch {
    // A first-time build has no cached images.
  }

  const url = original?.url ?? `https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.jpeg?fm=jpg&w=1280&q=82`;
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(30000),
        headers: { accept: 'image/jpeg', ...(original ? { 'user-agent': 'AutismHub/1.0 (https://github.com/Ruslan-Kurmashev/central-asia-autism-hub)' } : {}) },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const mediaType = response.headers.get('content-type') ?? '';
      if (!mediaType.toLowerCase().includes('image/jpeg')) {
        throw new Error(`Unexpected media type ${mediaType}`);
      }
      const bytes = Buffer.from(await response.arrayBuffer());
      if (!validPhoto(bytes) || bytes.length > 6000000) {
        throw new Error(`Invalid or oversized JPEG (${bytes.length} bytes)`);
      }
      await writeFile(output, bytes);
      console.log(`Downloaded and verified ${filename}: ${bytes.length} bytes`);
      return;
    } catch (error) {
      lastError = error;
      console.warn(`Download attempt ${attempt} for ${filename}: ${error.message}`);
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 800));
    }
  }
  throw new Error(`Cannot acquire licensed photo ${filename} from its licensed source: ${lastError?.message}`);
}

await mkdir(folder, { recursive: true });
const errors = [];
for (let i = 0; i < photos.length; i += 3) {
  const results = await Promise.allSettled(
    photos.slice(i, i + 3).map(([name, id, original]) => ensurePhoto(name, id, original)),
  );
  for (const result of results) {
    if (result.status === 'rejected') errors.push(result.reason?.message ?? 'Unknown download error');
  }
}
if (errors.length > 0) {
  console.error('Failed editorial photos:', errors.join('; '));
  process.exitCode = 1;
} else {
  console.log(`All ${photos.length} article photographs validated.`);
}
