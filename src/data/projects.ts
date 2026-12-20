import type { ProjectCaseStudy } from '../types';

export const PROFILE_LINKS = {
  portfolio: 'https://zakkiverse05.vercel.app/',
  github: 'https://github.com/Zakki-05',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'workpulse',
    title: 'WorkPulse',
    category: 'Workforce Operations',
    role: 'Full-Stack Development',
    overview:
      'Designed and built to bring structure and clarity to daily team operations and tracking.',
    stack: ['React', 'TypeScript', 'Python'],
  },
  {
    id: 'nexora-workforce',
    title: 'Nexora Workforce',
    category: 'Workforce System',
    role: 'Backend & Frontend Engineering',
    overview:
      'A structured workforce management application built with relational data modeling and clean UI workflows.',
    stack: ['React', 'Django', 'PostgreSQL'],
  },
  {
    id: 'jobflow',
    title: 'JobFlow',
    category: 'Career Workflow',
    role: 'Creator & Developer',
    overview:
      'A deployed web application focused on organizing job search pipelines and application milestones.',
    stack: ['React', 'TypeScript', 'FastAPI'],
    liveUrl: 'https://jobflow-zakki-05.vercel.app/',
  },
  {
    id: 'splitease',
    title: 'SplitEase',
    category: 'Shared Expenses',
    role: 'Frontend & Logic Design',
    overview:
      'An intuitive utility for splitting group expenses transparently without friction.',
    stack: ['JavaScript', 'React', 'PostgreSQL'],
  },
  {
    id: 'pernambut-hub',
    title: 'Pernambut Hub',
    category: 'Community Portal',
    role: 'Full-Stack Developer',
    overview:
      'A live community web platform built and deployed to connect local information in one accessible place.',
    stack: ['Python', 'Django', 'PostgreSQL'],
    liveUrl: 'https://pernambut-hub.onrender.com/',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'Developer Home',
    role: 'Design & Engineering',
    overview:
      'My primary developer portfolio showcasing ongoing work, technical stack, and public repositories.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://zakkiverse05.vercel.app/',
    githubUrl: 'https://github.com/Zakki-05',
  },
];
