import React from 'react';
import type { ChapterId } from '../../types';
import { CHAPTERS } from '../../data/timeline';
import { useAudio } from '../audio/AudioContext';

interface ChapterNavProps {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
}

export const ChapterNav: React.FC<ChapterNavProps> = ({ activeChapter, onSelectChapter }) => {
  const { playClick } = useAudio();

  return (
    <nav
      aria-label="Documentary chapters"
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3"
    >
      {CHAPTERS.map((ch) => {
        const isActive = ch.id === activeChapter;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              playClick();
              onSelectChapter(ch.id);
            }}
            className="group flex items-center gap-3 text-left cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
            aria-label={`Jump to Chapter ${ch.number}: ${ch.label}`}
          >
            <span
              className={`h-px transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[#C6A77B]'
                  : 'w-2.5 bg-[#A7A29A]/40 group-hover:w-5 group-hover:bg-[#F5F1EA]/70'
              }`}
            />
            <span
              className={`text-[10px] uppercase tracking-[0.22em] transition-all duration-300 ${
                isActive
                  ? 'opacity-100 text-[#C6A77B] translate-x-0'
                  : 'opacity-0 -translate-x-1 text-[#A7A29A] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {ch.number} · {ch.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
