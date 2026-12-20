import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import officeDeskImg from '../../assets/images/office-desk.jpg';
import { PROFESSIONAL_CHAPTER } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

export const ProfessionalChapterSection: React.FC = () => {
  return (
    <section
      id="professional"
      data-chapter="professional"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <RevealText>
              <ChapterBadge chapter="Chapter 06" title="The Professional Chapter" />
              <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
                “{PROFESSIONAL_CHAPTER.headline}”
              </h2>
            </RevealText>

            <RevealText delay={0.14}>
              <div className="editorial-card rounded-2xl p-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{PROFESSIONAL_CHAPTER.date}</span>
                  </span>
                  <span className="rounded-full border border-[#C6A77B]/35 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#C6A77B]">
                    {PROFESSIONAL_CHAPTER.status}
                  </span>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#A7A29A]">Company</p>
                  <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                    {PROFESSIONAL_CHAPTER.company}
                  </h3>
                </div>

                <div className="inline-flex items-center gap-2.5 text-sm text-[#F5F1EA]">
                  <Briefcase className="h-4 w-4 text-[#C6A77B]" />
                  <span>Role: {PROFESSIONAL_CHAPTER.role}</span>
                </div>

                <p className="text-sm leading-relaxed text-[#A7A29A]">
                  {PROFESSIONAL_CHAPTER.narrative}
                </p>
              </div>
            </RevealText>
          </div>

          <div className="lg:col-span-6">
            <RevealText delay={0.2}>
              <div className="relative overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
                <img
                  src={officeDeskImg}
                  alt="Quiet modern office desk in warm afternoon sunlight"
                  loading="lazy"
                  className="h-[340px] sm:h-[440px] w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
};
