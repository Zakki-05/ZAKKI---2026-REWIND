export type ChapterId =
  | 'opening'
  | 'beginning'
  | 'leadership'
  | 'developer'
  | 'achievements'
  | 'professional'
  | 'education'
  | 'final-letter';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  label: string;
  musicTrack: 'main' | 'piano';
}

export interface LeadershipEvent {
  id: 'icbuzz-26' | 'ignite-2k26' | 'dream-it-26';
  title: string;
  date: string;
  role: string;
  visualCaption: string;
  visualType: 'stage' | 'decor';
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  role: string;
  overview: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface AchievementItem {
  id: string;
  year: '2025' | '2026';
  title: string;
  context: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  note: string;
}
