import type { TimeCapsuleMemory } from '../types';
import zakkiPortrait from '../assets/images/zakki-portrait.png';
import eventIcBuzzImg from '../assets/images/event-icbuzz-26.jpg';
import eventIgniteImg from '../assets/images/event-ignite-2k26.jpg';
import eventDreamItImg from '../assets/images/event-dream-it-26.jpg';
import zakkiDeveloperImg from '../assets/images/zakki-developer.jpg';
import officeDeskImg from '../assets/images/office-desk.jpg';
import campusSunsetImg from '../assets/images/campus-sunset.jpg';
import morningWindowImg from '../assets/images/morning-window.jpg';

export const TIME_CAPSULE_MEMORIES: TimeCapsuleMemory[] = [
  {
    id: 'mem-icbuzz',
    date: 'January 3 & 6, 2026',
    title: 'ICBUZZ 26 — Organizer',
    description:
      'Two days of organizing, coordinating teams, and keeping campus stage operations moving forward.',
    image: eventIcBuzzImg,
    imageNote: 'Actual event photograph — ICBUZZ 26, January 2026',
    category: 'College Events',
  },
  {
    id: 'mem-ignite',
    date: 'January 27, 2026',
    title: 'IGNITE 2K26 — Organizer',
    description:
      'Stepping up again as an organizer for IGNITE 2K26, balancing responsibility and teamwork.',
    image: eventIgniteImg,
    imageNote: 'Actual event photograph — IGNITE 2K26, January 2026',
    category: 'College Events',
  },
  {
    id: 'mem-dreamit',
    date: 'January 29, 2026',
    title: 'DREAM IT 26 — Decoration Team Head',
    description:
      'Leading the decoration team to shape the visual atmosphere and stage details of DREAM IT 26.',
    image: eventDreamItImg,
    imageNote: 'Actual event photograph — DREAM IT 26, January 2026',
    category: 'College Events',
  },
  {
    id: 'mem-bca',
    date: '2023–2026',
    title: 'BCA Graduate — Islamiah College (Autonomous)',
    description:
      'Completing my Bachelor of Computer Applications in Vaniyambadi—closing an unforgettable undergraduate chapter.',
    image: campusSunsetImg,
    imageNote: 'Illustrative campus atmosphere',
    category: 'Education',
  },
  {
    id: 'mem-mca',
    date: '2026–Present',
    title: 'Started SRM Online MCA',
    description:
      'Beginning postgraduate studies in Computer Applications in 2026 while stepping into industry.',
    image: morningWindowImg,
    imageNote: 'Illustrative study atmosphere',
    category: 'Education',
  },
  {
    id: 'mem-workpulse',
    date: '2026',
    title: 'Building WorkPulse & Real Projects',
    description:
      'Turning ideas into working software—WorkPulse, Nexora Workforce, JobFlow, SplitEase, and Pernambut Hub.',
    image: zakkiDeveloperImg,
    imageNote: 'Zakki at his developer workstation',
    category: 'Projects',
    externalUrl: 'https://zakkiverse05.vercel.app/',
  },
  {
    id: 'mem-jobflow',
    date: '2026',
    title: 'JobFlow Deployed',
    description:
      'Shipping a dedicated job application management platform to organize career workflows.',
    image: zakkiDeveloperImg,
    imageNote: 'Zakki at his developer workstation',
    category: 'Projects',
    externalUrl: 'https://jobflow-zakki-05.vercel.app/',
  },
  {
    id: 'mem-colan',
    date: 'October 26, 2026',
    title: 'Joined Colan Infotech Private Limited',
    description:
      'Joined as a Python Developer on October 26, 2026—currently in the training period, building on prior internships at Colan Infotech, AspiraSys, and CodeX.',
    image: officeDeskImg,
    imageNote: 'Illustrative office atmosphere',
    category: 'Career',
  },
  {
    id: 'mem-portrait',
    date: '2026',
    title: 'Zakki — Personal Reflection',
    description:
      'A year defined not by perfection, but by showing up, leading teams, writing code, and stepping into new chapters.',
    image: zakkiPortrait,
    imageNote: 'Actual portrait of Zakki',
    category: 'Milestones',
  },
];
