import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, GitBranch, Laptop } from 'lucide-react';
import zakkiWorkspaceImg from '../../assets/images/zakki-workspace-2026.jpg';
import { PROJECTS, PROFILE_LINKS } from '../../data/projects';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

export const DeveloperSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { playClick, playTyping } = useAudio();
  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="builder"
      data-chapter="builder"
      className="relative min-h-screen w-full bg-[#080808] px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Balanced 2-Column Editorial Header + Workspace Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <RevealText>
              <ChapterBadge chapter="Developer Journey" title="Projects & Craft" />
              <h2 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] font-normal text-[#F5F1EA]">
                From late-night code to real systems.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A7A29A]">
                Six shipped applications built across React, TypeScript, Python, FastAPI, Django, and PostgreSQL. Select any project below to inspect it on the workstation display.
              </p>

              <div className="pt-5 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE_LINKS.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/50 bg-[#151515] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F5F1EA] hover:border-[#C6A77B] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[#C6A77B]" />
                  <span>Portfolio</span>
                </a>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={playClick}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F1EA]/15 bg-[#151515] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#A7A29A] hover:text-[#F5F1EA] transition-colors"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </RevealText>
          </div>

          <div className="lg:col-span-7">
            <RevealText delay={0.1}>
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <img
                  src={zakkiWorkspaceImg}
                  alt="Zakki at his 2026 developer workspace"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3.5 left-5 text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                  2026 Engineering Workspace
                </div>
              </div>
            </RevealText>
          </div>
        </div>

        {/* Realistic Laptop-Screen Presentation */}
        <div className="mt-12 rounded-2xl border border-[#F5F1EA]/12 bg-[#151515] p-5 sm:p-7 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#F5F1EA]/10 pb-3.5">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
              <Laptop className="h-4 w-4" />
              <span>Active Workstation · {activeProject.title}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F5F1EA]/20" />
              <span className="h-2 w-2 rounded-full bg-[#F5F1EA]/20" />
              <span className="h-2 w-2 rounded-full bg-[#C6A77B]/70" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="pt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-2.5">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A29A]">
                  {activeProject.category}
                </span>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1EA]">
                  {activeProject.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#A7A29A] max-w-2xl">
                  {activeProject.description}
                </p>
                <div className="pt-1.5 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#0B0B0B] border border-[#F5F1EA]/10 px-2.5 py-1 text-xs text-[#F5F1EA]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F1EA]/15 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F5F1EA] hover:border-[#F5F1EA]/40 transition-colors"
                  >
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/55 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#F5F1EA] hover:bg-[#C6A77B]/15 transition-colors"
                  >
                    <span>Live Website</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A77B]" />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Project Cards */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 perspective-[1200px]">
          {PROJECTS.map((project, index) => {
            const isSelected = index === activeIndex;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -4 }}
                onClick={() => {
                  playTyping();
                  setActiveIndex(index);
                }}
                className={`editorial-card rounded-2xl p-5 flex flex-col justify-between cursor-pointer ${
                  isSelected ? 'border-[#C6A77B]/65' : ''
                }`}
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                    0{index + 1} · {project.category}
                  </span>
                  <h4 className="mt-2.5 font-editorial text-xl text-[#F5F1EA]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7A29A]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F5F1EA]/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#0B0B0B] border border-[#F5F1EA]/10 px-2 py-0.5 text-[11px] text-[#A7A29A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        playClick();
                      }}
                      aria-label={`Open ${project.title}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6A77B]/50 text-[#C6A77B] hover:bg-[#C6A77B]/15 transition-colors"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
