export type ChapterId =
  | 'intro'
  | 'beginning'
  | 'world'
  | 'education'
  | 'professional'
  | 'builder'
  | 'quiet-moments'
  | 'people-memories'
  | 'timeline'
  | 'final';

export interface ChapterMeta {
  id: ChapterId;
  number: string;
  label: string;
  musicTrack: 'main' | 'piano';
}

export interface MonthMemory {
  month: string;
  short: string;
  title: string;
  detail: string;
  hasEvent: boolean;
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  subtitle: string;
  category: 'College Events' | 'Education' | 'Career' | 'Projects';
  details: string;
}

export interface LeadershipEvent {
  id: 'icbuzz-26' | 'ignite-2k26' | 'dream-it-26';
  title: string;
  date: string;
  role: string;
  reflection: string;
  visualCaption: string;
  visualType: 'stage' | 'decor';
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export type MemoryCategory =
  | 'All Memories'
  | 'Education'
  | 'College Events'
  | 'Career'
  | 'Projects'
  | 'Milestones';

export interface TimeCapsuleMemory {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  imageNote: string;
  category: Exclude<MemoryCategory, 'All Memories'>;
  externalUrl?: string;
}
