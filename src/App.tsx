import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { AudioProvider, useAudio } from './components/audio/AudioContext';
import { AudioController } from './components/audio/AudioController';
import { ChapterNav } from './components/navigation/ChapterNav';
import { DocumentaryInterlude } from './components/common/DocumentaryInterlude';
import { CHAPTERS } from './data/timeline';
import type { ChapterId } from './types';
import { useReducedMotion } from './hooks/useReducedMotion';

import { IntroSection } from './sections/Intro/IntroSection';
import { WorldSection } from './sections/World/WorldSection';
import { TimelineSection } from './sections/Timeline/TimelineSection';
import { PeopleSection } from './sections/People/PeopleSection';
import { DeveloperSection } from './sections/DeveloperJourney/DeveloperSection';
import { EducationCareerSection } from './sections/EducationCareer/EducationCareerSection';
import { TimeCapsuleSection } from './sections/TimeCapsule/TimeCapsuleSection';
import { FinalSection } from './sections/FinalChapter/FinalSection';

gsap.registerPlugin(ScrollTrigger);

const TimeCapsuleExperience: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<ChapterId>('intro');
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
      { threshold: 0.38 }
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
        <IntroSection onEnterExperience={() => scrollToChapter('world')} />
        <WorldSection onNavigateChapter={scrollToChapter} />

        <DocumentaryInterlude statement="Some lessons happen outside classrooms." />
        <TimelineSection />

        <PeopleSection />

        <DocumentaryInterlude statement="Every project leaves something behind." />
        <DeveloperSection />

        <DocumentaryInterlude statement="Some journeys begin in classrooms. Some opportunities arrive when you least expect them." />
        <EducationCareerSection />

        <DocumentaryInterlude statement="Every experience becomes part of who we are." />
        <TimeCapsuleSection />

        <FinalSection
          onReplay={() => scrollToChapter('intro')}
          onExploreProjects={() => scrollToChapter('developer')}
        />
      </main>
    </div>
  );
};

export function App() {
  return (
    <AudioProvider>
      <TimeCapsuleExperience />
    </AudioProvider>
  );
}

export default App;
