import type { ChapterMeta, MonthMemory, TimelineEntry } from '../types';

export const CHAPTERS: ChapterMeta[] = [
  { id: 'intro', number: '00', label: 'Opening', musicTrack: 'main' },
  { id: 'beginning', number: '01', label: 'The Beginning', musicTrack: 'main' },
  { id: 'world', number: '3D', label: 'Memory Room', musicTrack: 'main' },
  { id: 'education', number: '02', label: 'Education', musicTrack: 'main' },
  { id: 'professional', number: '03', label: 'Professional', musicTrack: 'main' },
  { id: 'builder', number: '04', label: 'The Builder', musicTrack: 'main' },
  { id: 'quiet-moments', number: '05', label: 'Quiet Moments', musicTrack: 'piano' },
  { id: 'people-memories', number: '06', label: 'People & Gallery', musicTrack: 'main' },
  { id: 'timeline', number: '26', label: '2026 Timeline', musicTrack: 'main' },
  { id: 'final', number: '07', label: 'Final Chapter', musicTrack: 'piano' },
];

export const MONTHS_2026: MonthMemory[] = [
  {
    month: 'January 2026',
    short: 'JAN',
    title: 'ICBUZZ 26 · IGNITE 2K26 · DREAM IT 26',
    detail:
      'Organized ICBUZZ 26 (Jan 3 & 6) and IGNITE 2K26 (Jan 27), and led the decoration team for DREAM IT 26 (Jan 29).',
    hasEvent: true,
  },
  {
    month: 'February – May 2026',
    short: 'FEB–MAY',
    title: 'Final Semester & BCA Completion',
    detail:
      'Completed Bachelor of Computer Applications (BCA, 2023–2026) at Islamiah College (Autonomous), Vaniyambadi.',
    hasEvent: true,
  },
  {
    month: 'Mid 2026',
    short: 'MID 26',
    title: 'SRM Online MCA & Engineering Projects',
    detail:
      'Started SRM Online MCA in 2026 while building WorkPulse, Nexora Workforce, JobFlow, SplitEase, and Pernambut Hub.',
    hasEvent: true,
  },
  {
    month: 'Internships',
    short: 'INTERN',
    title: 'Industry Internships',
    detail:
      'Full Stack Developer Intern (Colan Infotech), Frontend & Backend Intern (AspiraSys), and Frontend Intern (CodeX).',
    hasEvent: true,
  },
  {
    month: 'October 2026',
    short: 'OCT 26',
    title: 'Joined Colan Infotech Private Limited',
    detail:
      'Joined on October 26, 2026 as a Python Developer (currently in training).',
    hasEvent: true,
  },
  {
    month: 'November – December 2026',
    short: 'NOV–DEC',
    title: 'Training, Growth & Year-End Reflection',
    detail:
      'Continuing Python Developer training at Colan Infotech and compiling this 2026 Time Capsule.',
    hasEvent: true,
  },
];

export const TIMELINE_2026: TimelineEntry[] = [
  {
    id: 'tl-icbuzz',
    date: 'January 3 & 6, 2026',
    title: 'ICBUZZ 26',
    subtitle: 'Role: Organizer',
    category: 'College Events',
    details:
      'Coordinated and organized ICBUZZ 26 across two event days, managing schedules and stage readiness.',
  },
  {
    id: 'tl-ignite',
    date: 'January 27, 2026',
    title: 'IGNITE 2K26',
    subtitle: 'Role: Organizer',
    category: 'College Events',
    details:
      'Served as an Organizer for IGNITE 2K26, working closely with peers to bring the event together.',
  },
  {
    id: 'tl-dreamit',
    date: 'January 29, 2026',
    title: 'DREAM IT 26',
    subtitle: 'Role: Decoration Team Head',
    category: 'College Events',
    details:
      'Led the decoration team for DREAM IT 26, overseeing visual setup and team execution.',
  },
  {
    id: 'tl-bca',
    date: '2023–2026',
    title: 'BCA Graduation',
    subtitle: 'Islamiah College (Autonomous), Vaniyambadi',
    category: 'Education',
    details:
      'Completed the Bachelor of Computer Applications degree after earlier schooling at Islamiah Higher Secondary School, Pernambut.',
  },
  {
    id: 'tl-mca',
    date: '2026',
    title: 'Started SRM Online MCA',
    subtitle: 'SRM University',
    category: 'Education',
    details:
      'Began the Master of Computer Applications (Online MCA) program in 2026.',
  },
  {
    id: 'tl-colan',
    date: 'October 26, 2026',
    title: 'Colan Infotech Private Limited',
    subtitle: 'Position: Python Developer (Currently in training)',
    category: 'Career',
    details:
      'Joined Colan Infotech Private Limited on October 26, 2026 as a Python Developer. Currently in the training period.',
  },
];

export const EDUCATION_DATA = {
  school: {
    name: 'Islamiah Higher Secondary School, Pernambut',
    label: 'Schooling',
  },
  bca: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Islamiah College (Autonomous), Vaniyambadi',
    period: '2023–2026',
  },
  mca: {
    degree: 'Online MCA',
    institution: 'SRM University',
    period: '2026',
  },
};

export const CAREER_DATA = {
  current: {
    company: 'Colan Infotech Private Limited',
    joinedDate: 'October 26, 2026',
    role: 'Python Developer',
    status: 'Currently in training',
  },
  internships: [
    { role: 'Full Stack Developer Intern', company: 'Colan Infotech' },
    { role: 'Frontend and Backend Intern', company: 'AspiraSys' },
    { role: 'Frontend Intern', company: 'CodeX' },
  ],
};
