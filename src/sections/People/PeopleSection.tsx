import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, Maximize2, UserCheck, X } from 'lucide-react';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import eventIcBuzzImg from '../../assets/images/event-icbuzz-26.jpg';
import eventIgniteImg from '../../assets/images/event-ignite-2k26.jpg';
import eventDreamItImg from '../../assets/images/event-dream-it-26.jpg';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

const GALLERY_EVENTS = [
  {
    id: 'icbuzz-26',
    title: 'ICBUZZ 26',
    date: 'January 3 and January 6, 2026',
    role: 'Organizer',
    reflection:
      'Two days of organizing teams, coordinating stage flow, and taking responsibility when every detail mattered.',
    visual: eventIcBuzzImg,
    caption: 'Actual event photograph — ICBUZZ 26, January 2026',
  },
  {
    id: 'ignite-2k26',
    title: 'IGNITE 2K26',
    date: 'January 27, 2026',
    role: 'Organizer',
    reflection:
      'Working alongside peers to keep schedules aligned, welcoming participants, and learning composure under pressure.',
    visual: eventIgniteImg,
    caption: 'Actual event photograph — IGNITE 2K26, January 2026',
  },
  {
    id: 'dream-it-26',
    title: 'DREAM IT 26',
    date: 'January 29, 2026',
    role: 'Decoration Team Head',
    reflection:
      'Leading the decoration team—turning ideas into physical atmosphere through collaboration, patience, and shared effort.',
    visual: eventDreamItImg,
    caption: 'Actual event photograph — DREAM IT 26, January 2026',
  },
];

export const PeopleSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { playClick, playTransition } = useAudio();
  const current = GALLERY_EVENTS[activeIdx];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + GALLERY_EVENTS.length) % GALLERY_EVENTS.length);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % GALLERY_EVENTS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  const stepPhoto = (dir: -1 | 1) => {
    playClick();
    setActiveIdx((i) => (i + dir + GALLERY_EVENTS.length) % GALLERY_EVENTS.length);
  };

  return (
    <section
      id="people-memories"
      data-chapter="people-memories"
      className="relative min-h-screen w-full bg-[#080808] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 06" title="The People & Memories" />
          <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            College events, teamwork, and shared memories.
          </h2>
        </RevealText>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-5 editorial-card rounded-2xl p-4">
              <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#1e1b18] border border-[#F5F1EA]/10">
                <img
                  src={zakkiPortrait}
                  alt="Zakki — 2026 Event Organizer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                  January 2026
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#A7A29A]">
                  Organizing events taught me how much invisible teamwork goes into a single day people remember.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {GALLERY_EVENTS.map((ev, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      if (idx === activeIdx) return;
                      playClick();
                      playTransition();
                      setActiveIdx(idx);
                    }}
                    className={`w-full text-left rounded-xl p-5 transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#141414] border-[#C6A77B]/60'
                        : 'bg-[#141414]/45 border-[#F5F1EA]/8 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                      {ev.date}
                    </div>
                    <div className="mt-1 font-editorial text-2xl text-[#F5F1EA]">{ev.title}</div>
                    <div className="mt-1.5 inline-flex items-center gap-2 text-xs text-[#A7A29A]">
                      <UserCheck className="h-3.5 w-3.5 text-[#C6A77B]" />
                      <span>Role: {ev.role}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#141414]">
              <div className="relative h-[340px] sm:h-[440px] overflow-hidden bg-[#100f0e] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.visual}
                    alt={current.caption}
                    loading="lazy"
                    initial={{ opacity: 0.25, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="h-full w-full object-contain"
                  />
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => {
                    playClick();
                    setLightboxOpen(true);
                  }}
                  aria-label="Open fullscreen lightbox"
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#080808]/75 border border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C6A77B] cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{current.date}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepPhoto(-1)}
                      aria-label="Previous event photo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C6A77B] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPhoto(1)}
                      aria-label="Next event photo"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1EA]/15 text-[#F5F1EA] hover:border-[#C6A77B] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                  {current.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A7A29A]">{current.reflection}</p>
                <p className="text-[11px] italic text-[#A7A29A]/70 pt-1">{current.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-black/92 p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#141414] border border-[#F5F1EA]/20 text-[#F5F1EA] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col items-center gap-4"
            >
              <img
                src={current.visual}
                alt={current.caption}
                className="max-h-[78vh] w-auto object-contain rounded-lg"
              />
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                {current.title} · {current.date} · {current.role}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
