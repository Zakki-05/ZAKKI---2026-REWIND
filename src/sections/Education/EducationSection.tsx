import React from 'react';
import { GraduationCap } from 'lucide-react';
import campusSunsetImg from '../../assets/images/campus-sunset.jpg';
import { EDUCATION_ITEMS } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      data-chapter="education"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 07" title="Education" />
          <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            Closing one campus chapter, opening the next.
          </h2>
        </RevealText>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <RevealText delay={0.1}>
              <div className="relative overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
                <img
                  src={campusSunsetImg}
                  alt="Warm golden-hour sunlight across a quiet college campus courtyard"
                  loading="lazy"
                  className="h-[320px] sm:h-[420px] w-full object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </RevealText>
          </div>

          <div className="lg:col-span-6 space-y-6">
            {EDUCATION_ITEMS.map((edu, idx) => (
              <RevealText key={edu.id} delay={0.15 * (idx + 1)}>
                <div className="editorial-card rounded-2xl p-7">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                    <span className="inline-flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl text-[#F5F1EA]">{edu.degree}</h3>
                  <p className="mt-1.5 text-base text-[#F5F1EA]/85">{edu.institution}</p>
                  <p className="mt-2 text-sm text-[#A7A29A]">{edu.note}</p>
                </div>
              </RevealText>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
