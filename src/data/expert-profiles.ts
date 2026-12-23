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
];
