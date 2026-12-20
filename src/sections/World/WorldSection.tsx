import React, { lazy, Suspense } from 'react';
import { Calendar, BookOpen, Frame, Laptop, ScrollText, Sparkles } from 'lucide-react';
import type { ChapterId } from '../../types';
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

const ROOM_SHORTCUTS: Array<{
  id: string;
  label: string;
  chapter: ChapterId;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'laptop', label: 'Laptop · Projects', chapter: 'developer', icon: Laptop },
  { id: 'calendar', label: '2026 Calendar · Timeline', chapter: 'timeline', icon: Calendar },
  { id: 'posters', label: 'Event Posters · People', chapter: 'people', icon: Sparkles },
  { id: 'books', label: 'Books · Education', chapter: 'education-career', icon: BookOpen },
  { id: 'portrait', label: 'Portrait · Story', chapter: 'people', icon: Frame },
  { id: 'certificate', label: 'Archive · Time Capsule', chapter: 'capsule', icon: ScrollText },
];

export const WorldSection: React.FC<WorldSectionProps> = ({ onNavigateChapter }) => {
  const { playClick, playTransition } = useAudio();

  const handleSelect = (chapter: ChapterId) => {
    playClick();
    playTransition();
    onNavigateChapter(chapter);
  };

  return (
    <section
      id="world"
      data-chapter="world"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Scene 02" title="Enter My World" />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
                A quiet room holding a year of memories.
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#A7A29A]">
                Drag to look around the 3D workspace, or click any object—the laptop, 2026 calendar, framed portrait, books, or posters—to open its chapter.
              </p>
            </div>
          </div>
        </RevealText>

        {/* Interactive 3D Room */}
        <div className="mt-10 relative h-[400px] sm:h-[500px] w-full overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#11100f]">
          <SafeCanvas cameraPosition={[0, 1.15, 4.9]} fov={42}>
            <Suspense fallback={null}>
              <RoomScene onSelectTarget={(chapter) => handleSelect(chapter)} />
            </Suspense>
          </SafeCanvas>

          <div className="pointer-events-none absolute top-4 left-5 rounded-full bg-[#0B0B0B]/75 border border-[#F5F1EA]/10 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#A7A29A]">
            Drag to orbit · Click objects to explore
          </div>
        </div>

        {/* Accessible & Mobile-Friendly Object Shortcuts */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {ROOM_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.chapter)}
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F1EA]/12 bg-[#151515] px-4 py-2 text-xs text-[#F5F1EA] hover:border-[#C6A77B]/60 hover:text-[#C6A77B] transition-colors cursor-pointer"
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
