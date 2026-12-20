import type { ProjectCaseStudy } from '../types';

export const PROFILE_LINKS = {
  portfolio: 'https://zakkiverse05.vercel.app/',
  github: 'https://github.com/Zakki-05',
  linkedin: 'https://www.linkedin.com/',
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'workpulse',
    title: 'WorkPulse',
    category: 'Workforce Platform',
    description:
      'Workforce management and attendance platform engineered for structured daily tracking.',
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
  },
  {
    id: 'nexora-workforce',
    title: 'Nexora Workforce',
    category: 'Workforce System',
    description:
      'Workforce management system designed to organize team operations cleanly.',
    stack: ['React', 'Python', 'PostgreSQL'],
  },
  {
    id: 'jobflow',
    title: 'JobFlow',
    category: 'Application Tracker',
    description:
      'Job application management platform built to keep career opportunities organized.',
    stack: ['React', 'TypeScript', 'FastAPI'],
    liveUrl: 'https://jobflow-zakki-05.vercel.app/',
  },
  {
    id: 'splitease',
    title: 'SplitEase',
    category: 'Utility Application',
    description:
      'Expense splitting application powered by a FastAPI backend for clear shared calculations.',
    stack: ['React', 'TypeScript', 'FastAPI'],
  },
  {
    id: 'pernambut-hub',
    title: 'Pernambut Hub',
    category: 'Community Platform',
    description:
      'Local community platform created to connect regional information in one place.',
    stack: ['Python', 'Django', 'PostgreSQL'],
    liveUrl: 'https://pernambut-hub.onrender.com/',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Developer Portfolio',
    category: 'Developer Identity',
    description:
      'My personal developer portfolio showcasing projects, skills, and engineering work.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://zakkiverse05.vercel.app/',
    githubUrl: 'https://github.com/Zakki-05',
  },
];
