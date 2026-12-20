import React from 'react';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

const TIMELINE_CHAPTERS = [
  { period: 'January 2026', title: 'Leadership & Campus Stages', detail: 'ICBUZZ 26, IGNITE 2K26, DREAM IT 26' },
  { period: '2026', title: 'Building Real Software', detail: 'Six projects taken from idea to reality' },
  { period: '26 October 2026', title: 'Colan Infotech Pvt. Ltd.', detail: 'Python Developer — Training Period' },
  { period: '2023–Present', title: 'BCA to SRM Online MCA', detail: 'Graduation & continuing postgraduate study' },
];

export const BeginningSection: React.FC = () => {
  return (
    <section
      id="beginning"
      data-chapter="beginning"
      className="relative flex min-h-screen w-full items-center justify-center bg-[#0B0B0B] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-4xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 02" title="The Beginning" />
        </RevealText>

        <RevealText delay={0.12}>
          <h2 className="mt-8 font-editorial text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.18] text-[#F5F1EA]">
            “Every year begins with a story.{' '}
            <span className="italic text-[#C6A77B]">
              I didn&apos;t know mine would look like this.”
            </span>
          </h2>
        </RevealText>

        <RevealText delay={0.22}>
          <div className="mt-14 border-t border-[#F5F1EA]/10 pt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {TIMELINE_CHAPTERS.map((item, idx) => (
              <div key={item.period} className="space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                  0{idx + 1} · {item.period}
                </span>
                <h3 className="font-editorial text-xl text-[#F5F1EA]">{item.title}</h3>
                <p className="text-sm text-[#A7A29A]">{item.detail}</p>
              </div>
            ))}
          </div>
        </RevealText>
      </div>
    </section>
  );
};
