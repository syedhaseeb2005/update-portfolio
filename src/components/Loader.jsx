import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Loader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = setTimeout(
      () => {
        setVisible(false);
        onComplete?.();
      },
      prefersReduced ? 200 : 1050
    );
    return () => clearTimeout(timeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050B18]"
          aria-label="Loading portfolio"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-sky-400/30 bg-[#0A1730]/90 shadow-[0_0_45px_rgba(56,189,248,0.25)]"
            >
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-gradient"
              >
                {PERSONAL_INFO.initials}
              </motion.span>
              <motion.div
                aria-hidden="true"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, ease: 'linear', repeat: Infinity }}
                className="pointer-events-none absolute -inset-1 rounded-2xl border border-transparent border-t-sky-400/70 border-r-violet-500/60"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 140, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: 'easeOut' }}
            className="mt-6 h-0.5 overflow-hidden rounded-full bg-slate-800"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.85, ease: 'easeInOut' }}
              className="h-full w-full bg-gradient-to-r from-sky-400 to-violet-500"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
