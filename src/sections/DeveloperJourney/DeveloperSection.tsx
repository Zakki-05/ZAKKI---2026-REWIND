import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import zakkiWorkspaceImg from '../../assets/images/zakki-workspace-2026.jpg';
import { PROJECTS, PROFILE_LINKS } from '../../data/projects';
import { ChapterBadge } from '../../components/common/ChapterBadge';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

export const DeveloperSection: React.FC = () => {
  const { playClick, playTyping } = useAudio();

  return (
    <section
      id="developer"
      data-chapter="developer"
      className="relative min-h-screen w-full bg-[#0B0B0B] px-6 py-28"
    >
      <div className="mx-auto w-full max-w-6xl">
        <RevealText>
          <ChapterBadge chapter="Scene 05" title="The Developer Journey" />
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-editorial text-3xl sm:text-5xl font-normal text-[#F5F1EA]">
                From late-night code to real systems.
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#A7A29A]">
                Six projects built across frontend interfaces, FastAPI &amp; Django backends, and PostgreSQL databases.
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

        {/* Zakki Developer Workspace Banner */}
        <RevealText delay={0.1}>
          <div className="mt-10 relative aspect-video w-full overflow-hidden rounded-2xl border border-[#F5F1EA]/10 bg-[#151515]">
            <img
              src={zakkiWorkspaceImg}
              alt="Zakki at his 2026 developer workspace with event posters, books, and laptop"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-6 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
              Workspace · 2026 Engineering Log
            </div>
          </div>
        </RevealText>

        {/* Interactive Project Cards with subtle 3D tilt */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-[1200px]">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
              onMouseEnter={playTyping}
              className="editorial-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                  0{index + 1} · {project.category}
                </span>
                <h3 className="mt-3 font-editorial text-2xl text-[#F5F1EA]">
                  {project.title}
                </h3>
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

                <div className="flex items-center gap-2 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      aria-label={`${project.title} GitHub`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F5F1EA]/15 text-[#A7A29A] hover:text-[#F5F1EA] transition-colors"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={playClick}
                      aria-label={`Open ${project.title}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A77B]/50 text-[#C6A77B] hover:bg-[#C6A77B]/15 transition-colors"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
