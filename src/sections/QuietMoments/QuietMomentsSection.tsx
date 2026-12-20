import React from 'react';
import morningWindowImg from '../../assets/images/morning-window.jpg';
import sunsetHorizonImg from '../../assets/images/sunset-horizon.jpg';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';

const REFLECTIONS = [
  {
    image: morningWindowImg,
    alt: 'Quiet morning light through a window',
    caption: 'Early mornings before the noise began.',
    thought:
      'Most growth happened in quiet rooms—reading, planning, and figuring things out one step at a time.',
  },
  {
    image: sunsetHorizonImg,
    alt: 'Calm evening sunset horizon',
    caption: 'Evenings that put everything in perspective.',
    thought:
      'Not every day felt like progress. Looking back, even the uncertain days were preparing me for what came next.',
  },
];

export const QuietMomentsSection: React.FC = () => {
  return (
    <section
      id="quiet-moments"
      data-chapter="quiet-moments"
      className="relative min-h-screen w-full bg-[#080808] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-5xl space-y-14">
        <RevealText>
          <ChapterBadge chapter="Chapter 05" title="The Quiet Moments" />
          <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            Between the milestones.
          </h2>
        </RevealText>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REFLECTIONS.map((item, idx) => (
            <RevealText key={item.caption} delay={idx * 0.14}>
              <article className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#141414]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover opacity-85 hover:scale-[1.03] transition-transform duration-1000"
                  />
                </div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                  {item.caption}
                </p>
                <p className="font-editorial italic text-lg leading-relaxed text-[#A7A29A]">
                  “{item.thought}”
                </p>
              </article>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
};
