import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FastForward } from 'lucide-react';
import morningWindowImg from '../../assets/images/morning-window.jpg';
import { SafeCanvas } from '../../components/three/SafeCanvas';
import { useAudio } from '../../components/audio/AudioContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const OpeningScene = lazy(() =>
  import('../../scenes/OpeningScene/OpeningScene').then((m) => ({
    default: m.OpeningScene,
  }))
);

interface IntroSectionProps {
  onEnterExperience: () => void;
}

export const IntroSection: React.FC<IntroSectionProps> = ({ onEnterExperience }) => {
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState(reducedMotion ? 3 : 0);
  const { startJourneyAudio, playClick } = useAudio();

  useEffect(() => {
    if (reducedMotion) {
      setStep(3);
      return;
    }
    const t1 = setTimeout(() => setStep(1), 550);
    const t2 = setTimeout(() => setStep(2), 1650);
    const t3 = setTimeout(() => setStep(3), 2750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [reducedMotion]);

  const handleStart = () => {
    startJourneyAudio();
    onEnterExperience();
  };

  const handleSkip = () => {
    playClick();
    onEnterExperience();
  };

  return (
    <section
      id="intro"
      data-chapter="intro"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080808] px-6 py-20"
    >
      <motion.img
        src={morningWindowImg}
        alt="Atmospheric light in a quiet room"
        initial={reducedMotion ? false : { opacity: 0, scale: 1.02 }}
        animate={step >= 2 ? { opacity: 0.24, scale: 1.08 } : undefined}
        transition={{ duration: 8, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <SafeCanvas cameraPosition={[0, 0, 6.5]} fov={42}>
        <Suspense fallback={null}>
          <OpeningScene />
        </Suspense>
      </SafeCanvas>

      <div className="pointer-events-none absolute inset-0 warm-vignette" aria-hidden="true" />

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#F5F1EA]/15 bg-[#141414]/80 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#A7A29A] hover:text-[#F5F1EA] hover:border-[#F5F1EA]/35 transition-colors cursor-pointer"
      >
        <span>Skip Intro</span>
        <FastForward className="h-3 w-3" />
      </button>

      <div className="relative z-10 mx-auto max-w-3xl text-center space-y-6">
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={step >= 1 ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="text-xs sm:text-sm uppercase tracking-[0.38em] text-[#C6A77B]"
        >
          EVERY YEAR HAS A STORY.
        </motion.p>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={step >= 2 ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="font-editorial italic text-2xl sm:text-4xl text-[#F5F1EA]"
        >
          THIS IS MINE.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={step >= 3 ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="pt-4 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.36em] text-[#B91C1C] font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B91C1C]" />
            <span>A 2026 DOCUMENTARY</span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.06em] text-[#F5F1EA]">
            ZAKKI
          </h1>
          <p className="text-sm sm:text-base uppercase tracking-[0.32em] text-[#C6A77B]">
            A YEAR LEFT BEHIND
          </p>

          <p className="mx-auto max-w-lg text-sm sm:text-base text-[#A7A29A]">
            “365 days. Countless memories. One unforgettable chapter.”
          </p>

          <div className="pt-6">
            <button
              type="button"
              onClick={handleStart}
              className="group inline-flex items-center gap-3 rounded-full border border-[#B91C1C]/70 bg-[#B91C1C]/15 px-8 py-3.5 text-xs uppercase tracking-[0.26em] text-[#F5F1EA] hover:bg-[#B91C1C]/30 hover:border-[#C6A77B] transition-all duration-400 cursor-pointer"
            >
              <span>Start Experience</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#C6A77B] group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
