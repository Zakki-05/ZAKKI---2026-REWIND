import type { ChapterMeta, TimelineEntry } from '../types';

export const CHAPTERS: ChapterMeta[] = [
  { id: 'intro', number: '01', label: 'Introduction', musicTrack: 'main' },
  { id: 'world', number: '02', label: 'My 3D Room', musicTrack: 'main' },
  { id: 'timeline', number: '03', label: '2026 Timeline', musicTrack: 'main' },
  { id: 'people', number: '04', label: 'People & Events', musicTrack: 'main' },
  { id: 'developer', number: '05', label: 'Developer Journey', musicTrack: 'main' },
  { id: 'education-career', number: '06', label: 'Education & Career', musicTrack: 'main' },
  { id: 'capsule', number: '07', label: 'Time Capsule', musicTrack: 'main' },
  { id: 'final', number: '08', label: 'Final Chapter', musicTrack: 'piano' },
];

export const TIMELINE_2026: TimelineEntry[] = [
  {
    id: 'tl-icbuzz',
    date: 'January 3 & 6, 2026',
    title: 'ICBUZZ 26',
    subtitle: 'Role: Organizer',
    category: 'College Events',
    details:
      'Coordinated and organized ICBUZZ 26 across two event days, managing schedules, team coordination, and stage readiness.',
  },
  {
    id: 'tl-ignite',
    date: 'January 27, 2026',
    title: 'IGNITE 2K26',
    subtitle: 'Role: Organizer',
    category: 'College Events',
    details:
      'Served as an Organizer for IGNITE 2K26, working closely with peers to bring the campus event together smoothly.',
  },
  {
    id: 'tl-dreamit',
    date: 'January 29, 2026',
    title: 'DREAM IT 26',
    subtitle: 'Role: Decoration Team Head',
    category: 'College Events',
    details:
      'Led the decoration team for DREAM IT 26, overseeing visual setup, spatial atmosphere, and team execution.',
  },
  {
    id: 'tl-bca',
    date: '2026 (2023–2026)',
    title: 'BCA Graduation',
    subtitle: 'Islamiah College (Autonomous), Vaniyambadi',
    category: 'Education',
    details:
      'Completed the Bachelor of Computer Applications degree (2023–2026), building the academic foundation in computing and software.',
  },
  {
    id: 'tl-mca',
    date: '2026–Present',
    title: 'Started SRM Online MCA',
    subtitle: 'Postgraduate Studies',
    category: 'Education',
    details:
      'Began the Master of Computer Applications (MCA) program through SRM Online in 2026 to continue advancing in software engineering.',
  },
  {
    id: 'tl-internships',
    date: '2026',
    title: 'Developer Internships & Builds',
    subtitle: 'Colan Infotech · AspiraSys · CodeX',
    category: 'Projects',
    details:
      'Gained hands-on experience across Full Stack (Colan Infotech), Frontend & Backend (AspiraSys), and Frontend (CodeX) internships while shipping real web applications.',
  },
  {
    id: 'tl-colan',
    date: 'October 26, 2026',
    title: 'Colan Infotech Private Limited',
    subtitle: 'Position: Python Developer (Currently in training)',
    category: 'Career',
    details:
      'Joined Colan Infotech Private Limited on October 26, 2026 as a Python Developer. Currently progressing through the training period.',
  },
];

export const EDUCATION_DATA = {
  bca: {
    degree: 'BCA Graduate',
    institution: 'Islamiah College (Autonomous), Vaniyambadi',
    period: '2023–2026',
  },
  mca: {
    degree: 'SRM Online MCA',
    institution: 'SRM Institute of Science and Technology (Online)',
    period: 'Started in 2026',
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
