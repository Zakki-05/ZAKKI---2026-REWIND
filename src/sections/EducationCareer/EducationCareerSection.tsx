import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';
import campusSunsetImg from '../../assets/images/campus-sunset.jpg';
import zakkiDeveloperImg from '../../assets/images/zakki-developer.jpg';
import { CAREER_DATA, EDUCATION_DATA } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const EducationCareerSection: React.FC = () => {
  const campusRef = useRef<HTMLImageElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!campusRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        campusRef.current,
        { scale: 1.05, y: -10 },
        {
          scale: 1.0,
          y: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: campusRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, campusRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education-career"
      data-chapter="education-career"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-6xl space-y-24">
        {/* Part A: Education */}
        <div>
          <RevealText>
            <ChapterBadge chapter="Education" title="Islamiah College & SRM Online" />
            <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
              EDUCATION — THE FOUNDATION OF MY JOURNEY
            </h2>
            <p className="mt-3 font-editorial italic text-lg sm:text-xl text-[#C6A77B]">
              “One chapter completed. Another journey started.”
            </p>
          </RevealText>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
              <img
                ref={campusRef}
                src={campusSunsetImg}
                alt="Islamiah College (Autonomous), Vaniyambadi and SRM University campuses"
                loading="lazy"
                className="aspect-video w-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <RevealText delay={0.1}>
                <div className="editorial-card rounded-2xl p-7">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                    <GraduationCap className="h-4 w-4" />
                    <span>{EDUCATION_DATA.bca.period}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl text-[#F5F1EA]">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A7A29A]">
                    {EDUCATION_DATA.bca.institution}
                  </p>
                </div>
              </RevealText>

              <RevealText delay={0.2}>
                <div className="editorial-card rounded-2xl p-7">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                    <GraduationCap className="h-4 w-4" />
                    <span>{EDUCATION_DATA.mca.period}</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl text-[#F5F1EA]">
                    SRM University — Online MCA
                  </h3>
                  <p className="mt-1.5 text-sm text-[#A7A29A]">
                    Master of Computer Applications · Year: 2026
                  </p>
                </div>
              </RevealText>
            </div>
          </div>
        </div>

        {/* Part B: Professional Journey */}
        <div>
          <RevealText>
            <ChapterBadge chapter="Professional Journey" title="Colan Infotech & Internships" />
            <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
              Stepping into professional engineering.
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
                    <span className="rounded-full border border-[#C6A77B]/40 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#C6A77B]">
                      {CAREER_DATA.current.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                      {CAREER_DATA.current.company}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm text-[#F5F1EA]/90">
                      <Briefcase className="h-4 w-4 text-[#C6A77B]" />
                      <span>Position: {CAREER_DATA.current.role}</span>
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#A7A29A]">
                    Joined on October 26, 2026 as a Python Developer. Currently in the training period—building discipline in production Python engineering.
                  </p>
                </div>
              </RevealText>

              <RevealText delay={0.2}>
                <div className="editorial-card rounded-2xl p-6">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#A7A29A]">
                    Previous Experience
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

            <div className="lg:col-span-6 order-1 lg:order-2 overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
              <img
                src={zakkiDeveloperImg}
                alt="Zakki at his developer and engineering desk"
                loading="lazy"
                className="h-[320px] sm:h-[420px] w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
