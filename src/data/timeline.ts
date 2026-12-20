import type { ChapterMeta, EducationItem } from '../types';

export const CHAPTERS: ChapterMeta[] = [
  { id: 'opening', number: '01', label: 'Opening', musicTrack: 'main' },
  { id: 'beginning', number: '02', label: 'The Beginning', musicTrack: 'main' },
  { id: 'leadership', number: '03', label: 'January: Leadership', musicTrack: 'main' },
  { id: 'developer', number: '04', label: 'Developer Journey', musicTrack: 'main' },
  { id: 'achievements', number: '05', label: 'Achievements', musicTrack: 'main' },
  { id: 'professional', number: '06', label: 'Professional Chapter', musicTrack: 'main' },
  { id: 'education', number: '07', label: 'Education', musicTrack: 'main' },
  { id: 'final-letter', number: '08', label: 'The Final Letter', musicTrack: 'piano' },
];

export const DEVELOPER_STACK = [
  'React',
  'JavaScript',
  'TypeScript',
  'Python',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'GitHub',
];

export const PROFESSIONAL_CHAPTER = {
  date: '26 OCTOBER 2026',
  company: 'Colan Infotech Pvt. Ltd.',
  role: 'Python Developer',
  status: 'Currently in the training period',
  headline: 'A new professional chapter began.',
  narrative:
    'Stepping into an engineering team at Colan Infotech Pvt. Ltd. as a Python Developer—learning production standards, collaborating daily, and growing through the training period.',
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Islamiah College (Autonomous), Vaniyambadi',
    period: '2023–2026',
    note: 'Completed undergraduate studies in computer applications.',
  },
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'SRM Online MCA',
    period: '2026–Present',
    note: 'Continuing postgraduate studies alongside professional training.',
  },
];
