import React, { lazy, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import sunsetHorizonImg from '../../assets/images/sunset-horizon.jpg';
import { SafeCanvas } from '../../components/three/SafeCanvas';
import { RevealText } from '../../components/animations/RevealText';
import { useAudio } from '../../components/audio/AudioContext';

const SunsetScene = lazy(() =>
  import('../../scenes/SunsetScene/SunsetScene').then((m) => ({
    default: m.SunsetScene,
  }))
);

export const FinalLetterSection: React.FC = () => {
  const [showHello2027, setShowHello2027] = useState(false);
  const { playTransition } = useAudio();

  const handleToggleEnding = () => {
    playTransition();
    setShowHello2027((prev) => !prev);
  };

  return (
    <section
      id="final-letter"
      data-chapter="final-letter"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0B0B0B] px-6 py-28"
    >
      <img
        src={sunsetHorizonImg}
        alt="Golden-amber sunset over a calm horizon"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
      />

      <SafeCanvas cameraPosition={[0, 0, 7]} fov={45}>
        <Suspense fallback={null}>
          <SunsetScene />
        </Suspense>
      </SafeCanvas>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/85 via-[#0B0B0B]/55 to-[#0B0B0B]/95"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <AnimatePresence mode="wait">
          {!showHello2027 ? (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.9 }}
              className="space-y-6"
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#C6A77B]">
                Chapter 08 · The Final Letter
              </p>

              <RevealText>
                <div className="space-y-5 font-editorial text-xl sm:text-2xl md:text-[26px] leading-relaxed text-[#F5F1EA]">
                  <p className="italic text-[#C6A77B]">Dear 2026,</p>
                  <p>You weren&apos;t perfect.</p>
                  <p>
                    But you gave me opportunities to learn, lead, build and grow.
                  </p>
                  <p className="text-[#F5F1EA]/85">
                    Some moments were unexpected.
                    <br />
                    Some experiences were challenging.
                    <br />
                    Some achievements made me proud.
                  </p>
                  <p className="text-[#F5F1EA]/90">
                    I may not remember every day, but I will remember what this year taught me.
                  </p>
                  <p className="pt-2 text-2xl sm:text-3xl text-[#C6A77B]">
                    Thank you, 2026.
                  </p>
                </div>
              </RevealText>

              <button
                type="button"
                onClick={handleToggleEnding}
                className="mt-8 inline-flex items-center rounded-full border border-[#C6A77B]/50 bg-[#151515]/75 px-8 py-3 text-xs uppercase tracking-[0.26em] text-[#F5F1EA] hover:border-[#C6A77B] hover:bg-[#C6A77B]/15 transition-all cursor-pointer"
              >
                TURN THE PAGE
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="hello-2027"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="space-y-6 py-12"
            >
              <p className="text-[11px] uppercase tracking-[0.34em] text-[#C6A77B]">
                ZAKKI — 2026: A YEAR IN MY LIFE
              </p>
              <h2 className="font-editorial text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.06em] text-[#F5F1EA]">
                HELLO, 2027.
              </h2>
              <p className="text-sm tracking-[0.14em] text-[#A7A29A]">
                365 days. A thousand little moments. One story.
              </p>
              <button
                type="button"
                onClick={handleToggleEnding}
                className="mt-6 inline-flex items-center rounded-full border border-[#F5F1EA]/20 px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#A7A29A] hover:text-[#F5F1EA] transition-colors cursor-pointer"
              >
                READ THE LETTER AGAIN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
