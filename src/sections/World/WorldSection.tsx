import React, { lazy, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  Frame,
  Laptop,
  NotebookPen,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import type { ChapterId } from '../../types';
import type { RoomObjectId } from '../../scenes/RoomScene/RoomScene';

const ENTRANCE_CAMERA_POS: [number, number, number] = [2.7, 1.65, 4.35];
import { PROJECTS, PROFILE_LINKS } from '../../data/projects';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { SafeCanvas } from '../../components/three/SafeCanvas';
import { useAudio } from '../../components/audio/AudioContext';

const RoomScene = lazy(() =>
  import('../../scenes/RoomScene/RoomScene').then((m) => ({ default: m.RoomScene }))
);

interface WorldSectionProps {
  onNavigateChapter: (id: ChapterId) => void;
}

interface MemoryPanelInfo {
  id: RoomObjectId;
  label: string;
  title: string;
  subtitle: string;
  body: string;
  chapter: ChapterId;
  ctaLabel: string;
  icon: React.FC<{ className?: string }>;
}

const MEMORY_OBJECTS: MemoryPanelInfo[] = [
  {
    id: 'study-desk',
    label: 'Study Desk',
    title: 'Professional Development Journey',
    subtitle: '2026 Engineering Workspace',
    body: 'Where ideas turned into shipped applications—combining frontend craft, Python backends, and late-night persistence.',
    chapter: 'builder',
    ctaLabel: 'Open Builder Chapter',
    icon: Briefcase,
  },
  {
    id: 'laptop',
    label: 'Laptop',
    title: 'Development Projects & GitHub',
    subtitle: 'WorkPulse · Nexora Workforce · JobFlow · SplitEase · Pernambut Hub',
    body: 'Explore the six real applications built across React, TypeScript, FastAPI, Django, and PostgreSQL.',
    chapter: 'builder',
    ctaLabel: 'View Full Project Showcase',
    icon: Laptop,
  },
  {
    id: 'college-photos',
    label: 'College Photographs',
    title: 'Education & Campus Memories',
    subtitle: 'ICBUZZ 26 · IGNITE 2K26 · DREAM IT 26 · BCA',
    body: 'Framed memories from Islamiah College (Autonomous), Vaniyambadi and January 2026 leadership experiences.',
    chapter: 'people-memories',
    ctaLabel: 'Open Photo Gallery',
    icon: Frame,
  },
  {
    id: 'bookshelf',
    label: 'Bookshelf',
    title: 'Academic Journey',
    subtitle: 'Schooling → BCA (2023–2026) → SRM Online MCA (2026)',
    body: 'From Islamiah Higher Secondary School, Pernambut to completing BCA and starting SRM Online MCA.',
    chapter: 'education',
    ctaLabel: 'Open Education Chapter',
    icon: BookOpen,
  },
  {
    id: 'wall-calendar',
    label: 'Wall Calendar',
    title: '2026 Monthly Timeline',
    subtitle: 'January → December 2026',
    body: 'Follow the confirmed chronological milestones of 2026 without fabricated filler.',
    chapter: 'timeline',
    ctaLabel: 'Open 2026 Timeline',
    icon: Calendar,
  },
  {
    id: 'office-photo',
    label: 'Office Photograph',
    title: 'Colan Infotech Private Limited',
    subtitle: 'Joined October 26, 2026 · Python Developer (In Training)',
    body: 'Stepping into industry after internships at Colan Infotech, AspiraSys, and CodeX.',
    chapter: 'professional',
    ctaLabel: 'Open Professional Chapter',
    icon: Briefcase,
  },
  {
    id: 'personal-diary',
    label: 'Personal Diary',
    title: 'Personal Reflections',
    subtitle: 'The Quiet Moments of 2026',
    body: 'Quiet mornings, lessons outside classrooms, and the small moments that shaped the year.',
    chapter: 'quiet-moments',
    ctaLabel: 'Read Quiet Moments',
    icon: NotebookPen,
  },
  {
    id: 'window',
    label: 'Window',
    title: '2027 — The Next Chapter',
    subtitle: 'Moonlight, Rain & Future Ambitions',
    body: 'Looking beyond the glass toward what comes after 2026.',
    chapter: 'final',
    ctaLabel: 'Enter 2027 Transition',
    icon: Sun,
  },
];

export const WorldSection: React.FC<WorldSectionProps> = ({ onNavigateChapter }) => {
  const [selectedId, setSelectedId] = useState<RoomObjectId | null>(null);
  const { playClick, playTransition, playTyping } = useAudio();

  const activeInfo = MEMORY_OBJECTS.find((m) => m.id === selectedId) ?? null;

  const handleSelectObject = (id: RoomObjectId) => {
    if (id === 'laptop') playTyping();
    else playClick();
    setSelectedId(id);
  };

  const handleOpenChapter = (chapter: ChapterId) => {
    playTransition();
    setSelectedId(null);
    onNavigateChapter(chapter);
  };

  return (
    <section
      id="world"
      data-chapter="world"
      className="relative min-h-screen w-full bg-[#080808] px-6 py-24 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Interactive 3D World" title="Personal Memory Room" />
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
                Step inside the room.
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#A7A29A]">
                Rotate, zoom, and click any object in the room—study desk, laptop, college photographs, bookshelf, wall calendar, office photograph, personal diary, or window.
              </p>
            </div>
            {selectedId && (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedId(null);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/50 bg-[#141414] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F5F1EA] hover:border-[#C6A77B] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#C6A77B]" />
                <span>Return to Room</span>
              </button>
            )}
          </div>
        </RevealText>

        {/* 3D Room Canvas + Cinematic Memory Overlay Panel */}
        <div className="mt-8 relative h-[430px] sm:h-[540px] w-full overflow-hidden rounded-2xl border border-[#F5F1EA]/12 bg-[#07080c]">
          <SafeCanvas cameraPosition={ENTRANCE_CAMERA_POS} fov={42}>
            <Suspense fallback={null}>
              <RoomScene selectedObject={selectedId} onSelectObject={handleSelectObject} />
            </Suspense>
          </SafeCanvas>

          <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#080808]/80 border border-[#F5F1EA]/12 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#A7A29A]">
            Drag to look around · Scroll to zoom · Click objects
          </div>

          <AnimatePresence>
            {activeInfo && (
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="absolute right-4 bottom-4 left-4 sm:left-auto sm:top-4 sm:w-[360px] z-20 rounded-2xl bg-[#141414]/95 border border-[#C6A77B]/40 p-5 sm:p-6 backdrop-blur-md shadow-2xl flex flex-col justify-between max-h-[90%] overflow-y-auto"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#C6A77B]">
                      {activeInfo.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setSelectedId(null);
                      }}
                      aria-label="Return to room"
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-[#080808] text-[#A7A29A] hover:text-[#F5F1EA] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <h3 className="mt-2 font-editorial text-2xl text-[#F5F1EA]">
                    {activeInfo.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#C6A77B]/90">{activeInfo.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A7A29A]">{activeInfo.body}</p>

                  {activeInfo.id === 'laptop' && (
                    <div className="mt-4 space-y-2 border-t border-[#F5F1EA]/10 pt-3">
                      {PROJECTS.map((proj) => (
                        <div
                          key={proj.id}
                          className="flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-[#F5F1EA] truncate">{proj.title}</span>
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#C6A77B] hover:underline shrink-0"
                            >
                              <span>Live</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      ))}
                      <a
                        href={PROFILE_LINKS.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#A7A29A] hover:text-[#F5F1EA]"
                      >
                        <span>GitHub Profile</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#F5F1EA]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setSelectedId(null);
                    }}
                    className="text-xs text-[#A7A29A] hover:text-[#F5F1EA] cursor-pointer"
                  >
                    Return to Room
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenChapter(activeInfo.chapter)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A77B]/60 bg-[#C6A77B]/15 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#F5F1EA] hover:bg-[#C6A77B]/25 cursor-pointer"
                  >
                    <span>{activeInfo.ctaLabel}</span>
                    <ArrowRight className="h-3 w-3 text-[#C6A77B]" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible Quick-Focus Object Bar */}
        <div className="mt-5 flex flex-wrap gap-2">
          {MEMORY_OBJECTS.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectObject(item.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#C6A77B] bg-[#C6A77B]/15 text-[#F5F1EA]'
                    : 'border-[#F5F1EA]/12 bg-[#141414] text-[#A7A29A] hover:text-[#F5F1EA] hover:border-[#C6A77B]/45'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#C6A77B]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
