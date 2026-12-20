import React from 'react';
import { Award, Compass } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

export const AchievementsSection: React.FC = () => {
  const from2025 = ACHIEVEMENTS.filter((a) => a.year === '2025');
  const from2026 = ACHIEVEMENTS.filter((a) => a.year === '2026');

  return (
    <section
      id="achievements"
      data-chapter="achievements"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-5xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 05" title="Achievements" />
          <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            Moments that earned their place.
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#A7A29A]">
            Distinguishing competitive recognitions from 2025 and leadership experiences from 2026.
          </p>
        </RevealText>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* 2025 Achievements */}
          <RevealText delay={0.1}>
            <div className="editorial-card rounded-2xl p-8 h-full">
              <div className="flex items-center justify-between border-b border-[#F5F1EA]/10 pb-4">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                  <Award className="h-4 w-4" />
                  <span>Achievements · 2025</span>
                </span>
                <span className="font-editorial text-2xl text-[#A7A29A]/40">2025</span>
              </div>

              <div className="mt-6 space-y-6">
                {from2025.map((item) => (
                  <div key={item.id} className="space-y-1">
                    <h3 className="font-editorial text-xl text-[#F5F1EA]">{item.title}</h3>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A7A29A]">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealText>

          {/* 2026 Experiences */}
          <RevealText delay={0.2}>
            <div className="editorial-card rounded-2xl p-8 h-full">
              <div className="flex items-center justify-between border-b border-[#F5F1EA]/10 pb-4">
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                  <Compass className="h-4 w-4" />
                  <span>Experience · 2026</span>
                </span>
                <span className="font-editorial text-2xl text-[#A7A29A]/40">2026</span>
              </div>

              <div className="mt-6 space-y-6">
                {from2026.map((item) => (
                  <div key={item.id} className="space-y-1">
                    <h3 className="font-editorial text-xl text-[#F5F1EA]">{item.title}</h3>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A7A29A]">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
};
