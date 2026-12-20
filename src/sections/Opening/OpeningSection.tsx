import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import morningWindowImg from '../../assets/images/morning-window.jpg';
import { SafeCanvas } from '../../components/three/SafeCanvas';
import { useAudio } from '../../components/audio/AudioContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const OpeningScene = lazy(() =>
  import('../../scenes/OpeningScene/OpeningScene').then((m) => ({
    default: m.OpeningScene,
  }))
);

interface OpeningSectionProps {
  onStartJourney: () => void;
}

export const OpeningSection: React.FC<OpeningSectionProps> = ({ onStartJourney }) => {
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(reducedMotion);
  const { startJourneyAudio } = useAudio();

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    const timer = setTimeout(() => setRevealed(true), 600);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  const handleStart = () => {
    startJourneyAudio();
    onStartJourney();
  };

  return (
    <section
      id="opening"
      data-chapter="opening"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0B0B0B] px-6"
    >
      {/* Realistic morning window photography with slow documentary push */}
      <motion.img
        src={morningWindowImg}
        alt="Morning sunlight entering through a quiet window"
        initial={reducedMotion ? false : { scale: 1.0, opacity: 0.35 }}
        animate={reducedMotion ? undefined : { scale: 1.08, opacity: 0.55 }}
        transition={{ duration: 16, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Selective Three.js dust motes & slow camera drift */}
      <SafeCanvas cameraPosition={[0, 0, 6.5]} fov={42}>
        <Suspense fallback={null}>
          <OpeningScene />
        </Suspense>
      </SafeCanvas>

      {/* Film-graded warm vignette */}
      <div className="pointer-events-none absolute inset-0 warm-vignette" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={revealed ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] uppercase tracking-[0.34em] text-[#C6A77B]">
            ZAKKI — 2026: A YEAR IN MY LIFE
          </p>

          <h1 className="mt-6 font-editorial text-6xl sm:text-8xl md:text-9xl font-normal tracking-[0.06em] text-[#F5F1EA]">
            2026
          </h1>

          <p className="mt-5 font-editorial italic text-xl sm:text-2xl md:text-3xl text-[#F5F1EA]/90">
            “A year I will always remember.”
          </p>

          <p className="mt-4 text-xs sm:text-sm tracking-[0.14em] text-[#A7A29A]">
            365 days. A thousand little moments. One story.
          </p>

          <motion.button
            type="button"
            onClick={handleStart}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={revealed ? { opacity: 1 } : undefined}
            transition={{ duration: 1.2, delay: 0.7 }}
            className="group mt-12 inline-flex items-center gap-3 rounded-full border border-[#C6A77B]/50 bg-[#151515]/75 px-8 py-3.5 text-xs uppercase tracking-[0.26em] text-[#F5F1EA] backdrop-blur-sm hover:border-[#C6A77B] hover:bg-[#C6A77B]/15 transition-all duration-500 cursor-pointer"
          >
            <span>START THE JOURNEY</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#C6A77B] group-hover:translate-y-0.5 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
