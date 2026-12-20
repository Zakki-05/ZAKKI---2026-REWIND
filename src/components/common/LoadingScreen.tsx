import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const LoadingScreen: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 1100);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#080808]"
          aria-live="polite"
          aria-label="Loading 2026 Time Capsule"
        >
          <span className="h-0.5 w-10 bg-[#B91C1C] mb-4" />
          <p className="font-editorial text-xl sm:text-2xl tracking-[0.22em] text-[#F5F1EA] uppercase">
            ZAKKI
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.34em] text-[#A7A29A]">
            A Year Left Behind · 2026
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
