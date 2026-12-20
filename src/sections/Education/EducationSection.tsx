import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, School } from 'lucide-react';
import campusSunsetImg from '../../assets/images/campus-sunset.jpg';
import { EDUCATION_DATA } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const EducationSection: React.FC = () => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!imgRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.05, y: -10 },
        {
          scale: 1.0,
          y: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: imgRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, imgRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      data-chapter="education"
      className="relative min-h-screen w-full bg-[#080808] px-6 py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 02" title="The Education Journey" />
          <h2 className="mt-4 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
            EDUCATION — THE FOUNDATION OF MY JOURNEY
          </h2>
          <p className="mt-3 font-editorial italic text-lg text-[#C6A77B]">
            “One chapter completed. Another journey started.”
          </p>
        </RevealText>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#141414]">
            <img
              ref={imgRef}
              src={campusSunsetImg}
              alt="Islamiah College (Autonomous), Vaniyambadi and SRM University"
              loading="lazy"
              className="aspect-video w-full object-cover object-center"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <RevealText delay={0.08}>
              <div className="editorial-card rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                  <School className="h-4 w-4" />
                  <span>{EDUCATION_DATA.school.label}</span>
                </div>
                <h3 className="mt-2 font-editorial text-xl text-[#F5F1EA]">
                  {EDUCATION_DATA.school.name}
                </h3>
              </div>
            </RevealText>

            <RevealText delay={0.14}>
              <div className="editorial-card rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                  <GraduationCap className="h-4 w-4" />
                  <span>{EDUCATION_DATA.bca.period}</span>
                </div>
                <h3 className="mt-2 font-editorial text-xl text-[#F5F1EA]">
                  {EDUCATION_DATA.bca.degree}
                </h3>
                <p className="mt-1 text-sm text-[#A7A29A]">{EDUCATION_DATA.bca.institution}</p>
              </div>
            </RevealText>

            <RevealText delay={0.2}>
              <div className="editorial-card rounded-2xl p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                  <GraduationCap className="h-4 w-4" />
                  <span>{EDUCATION_DATA.mca.period}</span>
                </div>
                <h3 className="mt-2 font-editorial text-xl text-[#F5F1EA]">
                  {EDUCATION_DATA.mca.institution} — {EDUCATION_DATA.mca.degree}
                </h3>
              </div>
            </RevealText>
          </div>
        </div>
      </div>
    </section>
  );
};
