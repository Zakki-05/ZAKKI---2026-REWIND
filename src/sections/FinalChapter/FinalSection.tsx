import React, { lazy, Suspense } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import sunsetHorizonImg from '../../assets/images/sunset-horizon.jpg';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
import { PROFILE_LINKS } from '../../data/projects';
import { SafeCanvas } from '../../components/three/SafeCanvas';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

const SunsetScene = lazy(() =>
  import('../../scenes/SunsetScene/SunsetScene').then((m) => ({
    default: m.SunsetScene,
  }))
);

interface FinalSectionProps {
  onReplay: () => void;
  onExploreProjects: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({
  onReplay,
  onExploreProjects,
}) => {
  const { playClick, playTransition } = useAudio();

  return (
    <section
      id="final"
      data-chapter="final"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0B0B0B] px-6 py-28"
    >
      <img
        src={sunsetHorizonImg}
        alt="Warm golden sunset horizon"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
      />

      <SafeCanvas cameraPosition={[0, 0, 7]} fov={45}>
        <Suspense fallback={null}>
          <SunsetScene />
        </Suspense>
      </SafeCanvas>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/85 via-[#0B0B0B]/60 to-[#0B0B0B]/95"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center space-y-8">
        <RevealText>
          <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border border-[#C6A77B]/45 bg-[#1a1815] shadow-2xl">
            <img
              src={zakkiPortrait}
              alt="Zakki"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </RevealText>

        <RevealText delay={0.12}>
          <div className="space-y-5 font-editorial text-xl sm:text-2xl md:text-[26px] leading-relaxed text-[#F5F1EA]">
            <p className="italic text-[#C6A77B]">“2026 wasn&apos;t just another year.”</p>
            <p className="text-[#F5F1EA]/90">
              It was a collection of experiences, responsibilities, challenges, lessons and new beginnings.
            </p>
            <p className="text-[#A7A29A] text-lg sm:text-xl">
              Some chapters ended.
              <br />
              Some new chapters started.
              <br />
              And the journey continues.
            </p>
          </div>
        </RevealText>

        <RevealText delay={0.24}>
          <div className="pt-4 space-y-2">
            <p className="text-xs uppercase tracking-[0.32em] text-[#C6A77B]">THANK YOU, 2026.</p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-normal tracking-[0.05em] text-[#F5F1EA]">
              HELLO, 2027.
            </h2>
            <p className="pt-2 text-xs uppercase tracking-[0.36em] text-[#A7A29A]">ZAKKI</p>
          </div>
        </RevealText>

        <RevealText delay={0.32}>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                playTransition();
                onReplay();
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C6A77B]/55 bg-[#151515]/80 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5F1EA] hover:border-[#C6A77B] hover:bg-[#C6A77B]/15 transition-all cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#C6A77B]" />
              <span>Replay Experience</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                onExploreProjects();
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F1EA]/15 bg-[#151515]/80 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F5F1EA] hover:border-[#F5F1EA]/40 transition-all cursor-pointer"
            >
              <span>Explore Projects</span>
            </button>

            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F1EA]/15 bg-[#151515]/80 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#A7A29A] hover:text-[#F5F1EA] transition-all"
            >
              <span>Visit LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </RevealText>
      </div>
    </section>
  );
};
