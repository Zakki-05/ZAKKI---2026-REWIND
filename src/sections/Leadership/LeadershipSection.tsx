import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, UserCheck } from 'lucide-react';
import eventStageImg from '../../assets/images/event-stage.jpg';
import eventDecorImg from '../../assets/images/event-decor.jpg';
import { LEADERSHIP_EVENTS } from '../../data/events';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

export const LeadershipSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { playClick, playTransition } = useAudio();
  const activeEvent = LEADERSHIP_EVENTS[activeIdx];
  const activeImage = activeEvent.visualType === 'decor' ? eventDecorImg : eventStageImg;

  const handleSelect = (idx: number) => {
    if (idx === activeIdx) return;
    playClick();
    playTransition();
    setActiveIdx(idx);
  };

  return (
    <section
      id="leadership"
      data-chapter="leadership"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 03" title="January: Leadership" />
          <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            Three mornings and evenings of January 2026.
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A7A29A]">
            Stepping behind the scenes to organize, coordinate, and shape the atmosphere of campus events.
          </p>
        </RevealText>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Event Timeline List */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {LEADERSHIP_EVENTS.map((ev, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`text-left rounded-2xl p-6 transition-all duration-400 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#151515] border-[#C6A77B]/55'
                      : 'bg-[#151515]/45 border-[#F5F1EA]/8 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                    <span>{ev.date}</span>
                    <span>0{idx + 1}</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl text-[#F5F1EA]">{ev.title}</h3>
                  <div className="mt-2 inline-flex items-center gap-2 text-xs text-[#A7A29A]">
                    <UserCheck className="h-3.5 w-3.5 text-[#C6A77B]" />
                    <span>Role: {ev.role}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Documentary Visual Frame */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl bg-[#151515] border border-[#F5F1EA]/10">
              <div className="relative h-[340px] sm:h-[430px] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeEvent.id}
                    src={activeImage}
                    alt={`${activeEvent.title} — ${activeEvent.visualCaption}`}
                    loading="lazy"
                    initial={{ opacity: 0.2, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1.0 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{activeEvent.date}</span>
                  </div>
                  <h4 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                    {activeEvent.title}
                  </h4>
                  <p className="mt-1 text-sm text-[#A7A29A]">Role: {activeEvent.role}</p>
                </div>

                <p className="text-[11px] italic text-[#A7A29A]/80">
                  {activeEvent.visualCaption} (actual event photos unavailable)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
