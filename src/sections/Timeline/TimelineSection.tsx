import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { TIMELINE_2026 } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

export const TimelineSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>(TIMELINE_2026[0].id);
  const { playClick } = useAudio();

  return (
    <section
      id="timeline"
      data-chapter="timeline"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-4xl">
        <RevealText>
          <ChapterBadge chapter="Scene 03" title="My 2026 Timeline" />
          <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            Chronology of a turning-point year.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#A7A29A]">
            Every confirmed milestone from January 2026 through October 2026—select any entry to expand its memory.
          </p>
        </RevealText>

        <div className="mt-12 relative border-l border-[#F5F1EA]/12 pl-6 sm:pl-10 space-y-5">
          {TIMELINE_2026.map((entry, idx) => {
            const isOpen = expandedId === entry.id;
            return (
              <RevealText key={entry.id} delay={idx * 0.05}>
                <div className="relative">
                  <span
                    className={`absolute -left-[29px] sm:-left-[45px] top-6 h-2.5 w-2.5 rounded-full border transition-colors ${
                      isOpen
                        ? 'bg-[#C6A77B] border-[#C6A77B]'
                        : 'bg-[#0B0B0B] border-[#A7A29A]/60'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      setExpandedId(isOpen ? '' : entry.id);
                    }}
                    className={`w-full text-left rounded-2xl p-6 transition-all cursor-pointer border ${
                      isOpen
                        ? 'bg-[#151515] border-[#C6A77B]/50'
                        : 'bg-[#151515]/45 border-[#F5F1EA]/8 hover:border-[#F5F1EA]/25'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                          {entry.date} · {entry.category}
                        </span>
                        <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl text-[#F5F1EA]">
                          {entry.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#A7A29A]">{entry.subtitle}</p>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#A7A29A] transition-transform duration-300 mt-1 ${
                          isOpen ? 'rotate-180 text-[#C6A77B]' : ''
                        }`}
                      />
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-4 pt-4 border-t border-[#F5F1EA]/10 text-sm leading-relaxed text-[#F5F1EA]/85">
                            {entry.details}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </RevealText>
            );
          })}
        </div>
      </div>
    </section>
  );
};
