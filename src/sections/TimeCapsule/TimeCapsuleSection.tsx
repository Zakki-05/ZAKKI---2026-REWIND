import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import { TIME_CAPSULE_MEMORIES } from '../../data/memories';
import type { MemoryCategory } from '../../types';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

const CATEGORIES: MemoryCategory[] = [
  'All Memories',
  'Education',
  'College Events',
  'Career',
  'Projects',
  'Milestones',
];

export const TimeCapsuleSection: React.FC = () => {
  const [filter, setFilter] = useState<MemoryCategory>('All Memories');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { playClick } = useAudio();

  const filtered =
    filter === 'All Memories'
      ? TIME_CAPSULE_MEMORIES
      : TIME_CAPSULE_MEMORIES.filter((m) => m.category === filter);

  const activeMemory = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const stepMemory = (dir: -1 | 1) => {
    if (activeIndex === null || filtered.length === 0) return;
    playClick();
    setActiveIndex((activeIndex + dir + filtered.length) % filtered.length);
  };

  return (
    <section
      id="capsule"
      data-chapter="capsule"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <ChapterBadge chapter="Scene 07" title="Interactive 2026 Time Capsule" />
              <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
                Archive of 2026.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#A7A29A]">
                Explore confirmed milestones across education, college events, career, and projects.
              </p>
            </div>

            <div className="flex items-center gap-3.5 rounded-full border border-[#F5F1EA]/12 bg-[#151515] pr-5 pl-2 py-2">
              <img
                src={zakkiPortrait}
                alt="Zakki — Time Capsule Cover"
                className="h-11 w-11 rounded-full object-cover object-top bg-[#1e1b18]"
              />
              <div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[#C6A77B]">
                  Time Capsule
                </div>
                <div className="text-xs text-[#F5F1EA]">Zakki · 2026 Archive</div>
              </div>
            </div>
          </div>
        </RevealText>

        {/* Category Filters */}
        <div className="mt-9 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  playClick();
                  setFilter(cat);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer border ${
                  active
                    ? 'border-[#C6A77B] bg-[#C6A77B]/15 text-[#F5F1EA]'
                    : 'border-[#F5F1EA]/10 bg-[#151515] text-[#A7A29A] hover:text-[#F5F1EA]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Memory Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((mem, idx) => (
            <button
              key={mem.id}
              type="button"
              onClick={() => {
                playClick();
                setActiveIndex(idx);
              }}
              className="group text-left editorial-card rounded-2xl overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#1a1815]">
                <img
                  src={mem.image}
                  alt={mem.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515] via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C6A77B]">
                    {mem.date} · {mem.category}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl text-[#F5F1EA]">{mem.title}</h3>
                  <p className="mt-2 text-sm text-[#A7A29A] line-clamp-2">{mem.description}</p>
                </div>
                <span className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                  Open Memory →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Memory Gallery Modal with Prev/Next */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-[#151515] border border-[#F5F1EA]/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close memory"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0B]/80 text-[#F5F1EA] hover:text-[#C6A77B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-64 sm:h-72 w-full bg-[#1a1815] overflow-hidden">
                <img
                  src={activeMemory.image}
                  alt={activeMemory.title}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                  <span>{activeMemory.date}</span>
                  <span>{activeMemory.category}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                  {activeMemory.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#A7A29A]">
                  {activeMemory.description}
                </p>
                <p className="text-[11px] italic text-[#A7A29A]/70">{activeMemory.imageNote}</p>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F1EA]/10">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepMemory(-1)}
                      aria-label="Previous memory"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C6A77B] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepMemory(1)}
                      aria-label="Next memory"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C6A77B] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  {activeMemory.externalUrl && (
                    <a
                      href={activeMemory.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/50 px-5 py-2 text-xs uppercase tracking-[0.2em] text-[#F5F1EA] hover:bg-[#C6A77B]/15 transition-colors"
                    >
                      <span>Open External Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A77B]" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
