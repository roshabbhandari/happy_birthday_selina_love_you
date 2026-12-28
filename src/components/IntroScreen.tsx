import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingParticles } from './FloatingParticles';

interface IntroScreenProps {
  onOpen: () => void;
}

export function IntroScreen({ onOpen }: IntroScreenProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.section
      key="intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FDF8F4] via-[#FBF1F3] to-[#F7DCE2]/60 px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-center"
    >
      <FloatingParticles density="subtle" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[#F7DCE2]/55 blur-3xl sm:h-[440px] sm:w-[440px]"
      />

      <AnimatePresence mode="wait">
        {!ready ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <span className="font-display text-4xl italic text-[#6E2E3B]">
              S
            </span>
            <div className="h-0.5 w-28 overflow-hidden rounded-full bg-[#EBBAC5]/50">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-[#6E2E3B]"
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="intro-content"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md sm:max-w-xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-fluid-intro font-medium tracking-tight text-[#3B262B]"
            >
              hey selina...
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 font-serif-body text-2xl italic text-[#785A60] sm:text-3xl"
            >
              A little something made just for you...
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-2 text-xs font-medium tracking-[0.22em] text-[#C68B97] uppercase"
            >
              From Roshab, with love.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-10"
            >
              <button
                type="button"
                onClick={onOpen}
                className="group relative inline-flex min-h-[48px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#6E2E3B]/20 bg-[#6E2E3B] px-8 py-3.5 text-sm font-medium tracking-[0.12em] text-[#FFFDFB] shadow-lg shadow-[#6E2E3B]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5A232E] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E2E3B] active:scale-[0.98] cursor-pointer"
              >
                <span className="relative z-10">open your surprise ♡</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
