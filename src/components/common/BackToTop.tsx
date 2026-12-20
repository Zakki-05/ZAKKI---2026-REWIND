import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useAudio } from '../audio/AudioContext';

interface BackToTopProps {
  onClick: () => void;
}

export const BackToTop: React.FC<BackToTopProps> = ({ onClick }) => {
  const [visible, setVisible] = useState(false);
  const { playClick } = useAudio();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => {
        playClick();
        onClick();
      }}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-5 left-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F1EA]/15 bg-[#141414]/90 text-[#F5F1EA] backdrop-blur-md hover:border-[#C6A77B] hover:text-[#C6A77B] transition-colors cursor-pointer shadow-xl"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
};
