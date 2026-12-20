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
      id="developer"
      data-chapter="developer"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Developer Journey" title="Projects & Craft" />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
                From late-night code to real systems.
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A7A29A]">
                Select any project below to inspect it inside the interactive workstation display.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={PROFILE_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/45 bg-[#151515] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F5F1EA] hover:border-[#C6A77B] transition-colors"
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
          </div>
        </RevealText>

        {/* Zakki 2026 Workspace Banner */}
        <RevealText delay={0.1}>
          <div className="mt-10 relative aspect-video w-full overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
            <img
              src={zakkiWorkspaceImg}
              alt="Zakki at his 2026 developer workspace with event posters, books, and laptop"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-6 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
              Workspace · 2026 Engineering Log
            </div>
          </div>
        </RevealText>

        {/* Realistic Laptop-Screen Presentation */}
        <div className="mt-14 rounded-2xl border border-[#F5F1EA]/12 bg-[#151515] p-5 sm:p-8 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#F5F1EA]/10 pb-4">
            <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
              <Laptop className="h-4 w-4" />
              <span>Active Laptop Screen · {activeProject.title}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5F1EA]/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F5F1EA]/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#C6A77B]/60" />
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#A7A29A]">
                  {activeProject.category}
                </span>
                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1EA]">
                  {activeProject.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#A7A29A] max-w-2xl">
                  {activeProject.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#0B0B0B] border border-[#F5F1EA]/10 px-3 py-1 text-xs text-[#F5F1EA]/90"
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
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-[1200px]">
          {PROJECTS.map((project, index) => {
            const isSelected = index === activeIndex;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                onClick={() => {
                  playTyping();
                  setActiveIndex(index);
                }}
                className={`editorial-card rounded-2xl p-6 flex flex-col justify-between cursor-pointer ${
                  isSelected ? 'border-[#C6A77B]/65' : ''
                }`}
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                    0{index + 1} · {project.category}
                  </span>
                  <h4 className="mt-3 font-editorial text-2xl text-[#F5F1EA]">
                    {project.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7A29A]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F5F1EA]/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#0B0B0B] border border-[#F5F1EA]/10 px-2.5 py-0.5 text-[11px] text-[#A7A29A]"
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
