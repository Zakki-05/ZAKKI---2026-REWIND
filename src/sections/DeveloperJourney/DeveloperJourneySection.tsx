import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import devWorkstationImg from '../../assets/images/dev-workstation.jpg';
import { PROJECTS, PROFILE_LINKS } from '../../data/projects';
import { DEVELOPER_STACK } from '../../data/timeline';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const DeveloperJourneySection: React.FC = () => {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const photoRef = useRef<HTMLImageElement | null>(null);
  const reducedMotion = useReducedMotion();
  const { playTyping, playClick } = useAudio();

  const selectedProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  useEffect(() => {
    if (!photoRef.current || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { scale: 1.06, y: -12 },
        {
          scale: 1.0,
          y: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: photoRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, photoRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const handleSelectProject = (id: string) => {
    if (id === selectedId) return;
    playTyping();
    setSelectedId(id);
  };

  return (
    <section
      id="developer"
      data-chapter="developer"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Chapter 04" title="The Developer Journey" />
          <h2 className="mt-5 font-editorial text-3xl sm:text-5xl font-normal leading-tight text-[#F5F1EA] max-w-3xl">
            “Some ideas stayed in my head.{' '}
            <span className="italic text-[#C6A77B]">Others became real projects.”</span>
          </h2>
        </RevealText>

        {/* Realistic Workstation Visual + Stack */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
            <div className="h-[280px] sm:h-[360px] w-full overflow-hidden">
              <img
                ref={photoRef}
                src={devWorkstationImg}
                alt="Evening developer workstation with laptop code editor and warm desk lamp"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                Evening Workspace · 2026
              </span>
              <div className="flex items-center gap-4 text-xs">
                <a
                  href={PROFILE_LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-1.5 text-[#F5F1EA] hover:text-[#C6A77B] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Portfolio</span>
                </a>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-1.5 text-[#F5F1EA] hover:text-[#C6A77B] transition-colors"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A7A29A]">
              Core Technologies
            </p>
            <div className="flex flex-wrap gap-2">
              {DEVELOPER_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#F5F1EA]/12 bg-[#151515] px-3.5 py-1.5 text-xs text-[#F5F1EA]"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-[#A7A29A]">
              Hours spent debugging, structuring databases, and refining interfaces turned quiet evenings into shipped applications.
            </p>
          </div>
        </div>

        {/* Project Case Studies */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {PROJECTS.map((project, idx) => {
              const isActive = project.id === selectedId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectProject(project.id)}
                  className={`text-left rounded-xl px-5 py-4 transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#151515] border-[#C6A77B]/60'
                      : 'bg-[#151515]/40 border-[#F5F1EA]/8 hover:border-[#F5F1EA]/25'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A7A29A]">
                    <span>Case Study 0{idx + 1}</span>
                    {project.liveUrl && <span className="text-[#C6A77B]">Live</span>}
                  </div>
                  <div className="mt-1 font-editorial text-xl text-[#F5F1EA]">{project.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Case Study Detail */}
          <div className="lg:col-span-7 editorial-card rounded-2xl p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#C6A77B]">
                {selectedProject.category}
              </span>
              <span className="text-xs text-[#A7A29A]">{selectedProject.role}</span>
            </div>

            <h3 className="mt-4 font-editorial text-3xl sm:text-4xl text-[#F5F1EA]">
              {selectedProject.title}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-[#A7A29A]">
              {selectedProject.overview}
            </p>

            <div className="mt-7 pt-6 border-t border-[#F5F1EA]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#0B0B0B] border border-[#F5F1EA]/10 px-3 py-1 text-xs text-[#F5F1EA]/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/50 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F5F1EA] hover:bg-[#C6A77B]/15 transition-colors"
                  >
                    <span>Visit Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A77B]" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F1EA]/15 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#A7A29A] hover:text-[#F5F1EA] transition-colors"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
