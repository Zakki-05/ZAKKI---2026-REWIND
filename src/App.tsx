import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { AudioProvider, useAudio } from './components/audio/AudioContext';
import { AudioController } from './components/audio/AudioController';
import { ChapterNav } from './components/navigation/ChapterNav';
import { CHAPTERS } from './data/timeline';
import type { ChapterId } from './types';
import { useReducedMotion } from './hooks/useReducedMotion';

import { OpeningSection } from './sections/Opening/OpeningSection';
import { BeginningSection } from './sections/Beginning/BeginningSection';
import { LeadershipSection } from './sections/Leadership/LeadershipSection';
import { DeveloperJourneySection } from './sections/DeveloperJourney/DeveloperJourneySection';
import { AchievementsSection } from './sections/Achievements/AchievementsSection';
import { ProfessionalChapterSection } from './sections/ProfessionalChapter/ProfessionalChapterSection';
import { EducationSection } from './sections/Education/EducationSection';
import { FinalLetterSection } from './sections/FinalLetter/FinalLetterSection';

gsap.registerPlugin(ScrollTrigger);

const DocumentaryExperience: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('opening');
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();
  const { switchTrack } = useAudio();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.35,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('section[data-chapter]');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const chapterId = entry.target.getAttribute('data-chapter') as ChapterId | null;
            if (chapterId) {
              setActiveChapter(chapterId);
              const meta = CHAPTERS.find((c) => c.id === chapterId);
              if (meta) {
                switchTrack(meta.musicTrack);
              }
            }
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [switchTrack]);

  const scrollToChapter = useCallback((id: ChapterId) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.4 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0B0B0B] text-[#F5F1EA]">
      <div className="film-grain" aria-hidden="true" />
      <ChapterNav activeChapter={activeChapter} onSelectChapter={scrollToChapter} />
      <AudioController />

      <main>
        <OpeningSection onStartJourney={() => scrollToChapter('beginning')} />
        <BeginningSection />
        <LeadershipSection />
        <DeveloperJourneySection />
        <AchievementsSection />
        <ProfessionalChapterSection />
        <EducationSection />
        <FinalLetterSection />
      </main>
    </div>
  );
};

export function App() {
  return (
    <AudioProvider>
      <DocumentaryExperience />
    </AudioProvider>
  );
}

export default App;
