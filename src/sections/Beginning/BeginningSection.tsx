import React from 'react';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

export const BeginningSection: React.FC = () => {
  return (
    <section
      id="beginning"
      data-chapter="beginning"
      className="relative flex min-h-screen w-full items-center bg-[#080808] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 flex justify-center">
          <RevealText>
            <div className="relative w-64 sm:w-80 overflow-hidden rounded-2xl bg-gradient-to-b from-[#1a1815] to-[#080808] border border-[#F5F1EA]/10 shadow-2xl">
              <img
                src={zakkiPortrait}
                alt="Portrait of Zakki"
                className="w-full h-auto object-cover object-top pt-4"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#A7A29A]">
                <span>Chapter 01</span>
                <span className="text-[#C6A77B]">Zakki</span>
              </div>
            </div>
          </RevealText>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <RevealText delay={0.1}>
            <ChapterBadge chapter="Chapter 01" title="The Beginning" />
            <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal leading-tight text-[#F5F1EA]">
              “A quiet room holding a year of memories.”
            </h2>
          </RevealText>

          <RevealText delay={0.2}>
            <p className="text-base leading-relaxed text-[#A7A29A]">
              2026 wasn&apos;t defined by one single moment. It was built across early-morning campus stages in January, completing my BCA degree, stepping into online postgraduate study, shipping real software, and entering the IT industry in October.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A7A29A]">
              This is not a traditional resume—it is an interactive archive of the places, people, and lessons that shaped my year.
            </p>
          </RevealText>
        </div>
      </div>
    </section>
  );
};
