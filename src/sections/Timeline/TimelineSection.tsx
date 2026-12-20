import React, { useState } from 'react';
import { MONTHS_2026 } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

export const TimelineSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { playClick } = useAudio();
  const active = MONTHS_2026[selectedIdx];

  return (
    <section
      id="timeline"
      data-chapter="timeline"
      className="relative w-full bg-[#080808] px-6 py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <ChapterBadge chapter="2026 Archive" title="January → December 2026" />
              <h2 className="mt-3 font-editorial text-2xl sm:text-4xl font-normal text-[#F5F1EA]">
                The Year at a Glance
              </h2>
            </div>
            <p className="text-xs text-[#A7A29A]">Confirmed milestones across 2026.</p>
          </div>
        </RevealText>

        <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {MONTHS_2026.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={item.month}
                type="button"
                onClick={() => {
                  playClick();
                  setSelectedIdx(idx);
                }}
                className={`text-left rounded-xl p-3.5 transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#141414] border-[#B91C1C]/70'
                    : 'bg-[#141414]/45 border-[#F5F1EA]/8 hover:border-[#F5F1EA]/25'
                }`}
              >
                <span className="block text-[10px] uppercase tracking-[0.18em] text-[#C6A77B]">
                  {item.short}
                </span>
                <span className="mt-1 block font-editorial text-sm text-[#F5F1EA] truncate">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl bg-[#141414] border border-[#F5F1EA]/10 px-5 py-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
            {active.month} · {active.title}
          </span>
          <p className="mt-1 text-sm text-[#A7A29A]">{active.detail}</p>
        </div>
      </div>
    </section>
  );
};
