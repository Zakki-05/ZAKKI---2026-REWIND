import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import officeBehindImg from '../../assets/images/office-behind.jpg';
import { CAREER_DATA } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

export const ProfessionalSection: React.FC = () => {
  return (
    <section
      id="professional"
      data-chapter="professional"
      className="relative min-h-screen w-full bg-[#080808] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 03" title="The Professional Journey" />
          <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            From learning to working in the IT industry.
          </h2>
        </RevealText>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <RevealText delay={0.1}>
              <div className="editorial-card rounded-2xl p-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Joined {CAREER_DATA.current.joinedDate}</span>
                  </span>
                  <span className="rounded-full border border-[#B91C1C]/60 bg-[#B91C1C]/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#F5F1EA]">
                    {CAREER_DATA.current.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                    {CAREER_DATA.current.company}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[#F5F1EA]/90">
                    <Briefcase className="h-4 w-4 text-[#C6A77B]" />
                    <span>Position: {CAREER_DATA.current.role}</span>
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#A7A29A]">
                  Joined Colan Infotech Private Limited on October 26, 2026 as a Python Developer. Currently in the training period—learning production standards and growing step by step.
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.18}>
              <div className="editorial-card rounded-2xl p-6">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#A7A29A]">
                  Internship Experience
                </p>
                <ul className="mt-4 space-y-3">
                  {CAREER_DATA.internships.map((intern) => (
                    <li
                      key={`${intern.role}-${intern.company}`}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F1EA]/8 pb-2.5 last:border-none last:pb-0 text-sm"
                    >
                      <span className="text-[#F5F1EA]">{intern.role}</span>
                      <span className="text-[#C6A77B]">{intern.company}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealText>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <RevealText delay={0.14}>
              <div className="overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#141414]">
                <img
                  src={officeBehindImg}
                  alt="Working from behind at an office desk"
                  loading="lazy"
                  className="aspect-video w-full object-cover object-center"
                />
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
};
