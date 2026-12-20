import React, { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import morningWindowImg from '../../assets/images/morning-window.jpg';
import zakkiPortrait from '../../assets/images/zakki-portrait.png';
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
  const { startJourneyAudio } = useAudio();

  useEffect(() => {
    if (reducedMotion) {
      setStep(3);
      return;
    }
    const t1 = setTimeout(() => setStep(1), 650);
    const t2 = setTimeout(() => setStep(2), 1850);
    const t3 = setTimeout(() => setStep(3), 3050);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [reducedMotion]);

  const handleEnter = () => {
    startJourneyAudio();
    onEnterExperience();
  };

  return (
    <section
      id="intro"
      data-chapter="intro"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0B0B0B] px-6 py-20"
    >
      {/* Gradual soft morning sunlight */}
      <motion.img
        src={morningWindowImg}
        alt="Soft morning sunlight entering a quiet room"
        initial={reducedMotion ? false : { opacity: 0, scale: 1.02 }}
        animate={step >= 1 ? { opacity: 0.34, scale: 1.08 } : undefined}
        transition={{ duration: 8, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <SafeCanvas cameraPosition={[0, 0, 6.5]} fov={42}>
        <Suspense fallback={null}>
          <OpeningScene />
        </Suspense>
      </SafeCanvas>

      <div className="pointer-events-none absolute inset-0 warm-vignette" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={step >= 1 ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.3, ease: 'easeOut' }}
            className="font-editorial italic text-xl sm:text-2xl md:text-3xl text-[#C6A77B]"
          >
            “A quiet room holding a year of memories.”
          </motion.p>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={step >= 2 ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="text-sm sm:text-base tracking-[0.06em] text-[#A7A29A] max-w-xl mx-auto lg:mx-0"
          >
            Every moment has a story. Every year leaves a memory.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={step >= 3 ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="pt-4"
          >
            <p className="text-xs uppercase tracking-[0.38em] text-[#A7A29A]">ZAKKI</p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-6xl font-normal tracking-tight text-[#F5F1EA]">
              2026 — A YEAR TO REMEMBER
            </h1>

            <button
              type="button"
              onClick={handleEnter}
              className="group mt-9 inline-flex items-center gap-3 rounded-full border border-[#C6A77B]/55 bg-[#151515]/80 px-8 py-3.5 text-xs uppercase tracking-[0.26em] text-[#F5F1EA] hover:border-[#C6A77B] hover:bg-[#C6A77B]/15 transition-all duration-500 cursor-pointer"
            >
              <span>ENTER MY WORLD</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#C6A77B] group-hover:translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Gradual Portrait Reveal in Natural Warm Lighting */}
        <div className="lg:col-span-5 flex justify-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={step >= 2 ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="relative w-64 sm:w-80 overflow-hidden rounded-2xl bg-gradient-to-b from-[#1a1815] to-[#0B0B0B] border border-[#F5F1EA]/10 shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
          >
            <img
              src={zakkiPortrait}
              alt="Portrait of Zakki"
              className="w-full h-auto object-cover object-top pt-4"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#A7A29A]">
              <span>The 2026 Time Capsule</span>
              <span className="text-[#C6A77B]">Zakki</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
