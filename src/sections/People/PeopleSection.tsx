import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, UserCheck } from 'lucide-react';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import eventStageImg from '../../assets/images/event-stage.jpg';
import eventDecorImg from '../../assets/images/event-decor.jpg';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

const EVENTS = [
  {
    id: 'icbuzz-26',
    title: 'ICBUZZ 26',
    date: 'January 3 and January 6, 2026',
    role: 'Organizer',
    reflection:
      'Two days of organizing teams, coordinating stage flow, and taking responsibility when every detail mattered.',
    visual: eventStageImg,
    caption: 'Illustrative documentary scene — stage preparation (actual photos unavailable)',
  },
  {
    id: 'ignite-2k26',
    title: 'IGNITE 2K26',
    date: 'January 27, 2026',
    role: 'Organizer',
    reflection:
      'Working alongside peers to keep schedules aligned, welcoming participants, and learning composure under pressure.',
    visual: eventStageImg,
    caption: 'Illustrative documentary scene — auditorium lighting (actual photos unavailable)',
  },
  {
    id: 'dream-it-26',
    title: 'DREAM IT 26',
    date: 'January 29, 2026',
    role: 'Decoration Team Head',
    reflection:
      'Leading the decoration team—turning ideas into physical atmosphere through collaboration, patience, and shared effort.',
    visual: eventDecorImg,
    caption: 'Illustrative documentary scene — decoration details (actual photos unavailable)',
  },
];

export const PeopleSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const { playClick, playTransition } = useAudio();
  const current = EVENTS[activeIdx];

  return (
    <section
      id="people"
      data-chapter="people"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Scene 04" title="The People & Experiences" />
          <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            Responsibility, teamwork, and the energy of January.
          </h2>
        </RevealText>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Portrait Documentary Frame + Event Selector */}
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
                  Personal Note
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#A7A29A]">
                  Organizing events taught me how much invisible teamwork goes into a single day people remember.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {EVENTS.map((ev, idx) => {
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
                        ? 'bg-[#151515] border-[#C6A77B]/60'
                        : 'bg-[#151515]/45 border-[#F5F1EA]/8 opacity-75 hover:opacity-100'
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

          {/* Documentary Scene Visual */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
              <div className="relative h-[300px] sm:h-[380px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.visual}
                    alt={current.caption}
                    loading="lazy"
                    initial={{ opacity: 0.25, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.7 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{current.date}</span>
                  </span>
                  <span className="text-xs text-[#A7A29A]">Role: {current.role}</span>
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
    </section>
  );
};
