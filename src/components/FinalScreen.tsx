import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export function FinalScreen({ onReplay }: { onReplay?: () => void }) {
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  return (
    <footer className="relative border-t border-[#EBBAC5]/40 bg-gradient-to-b from-transparent to-[#F7DCE2]/45 px-6 py-24 text-center sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.9 }}
        className="mx-auto max-w-xl"
      >
        <div className="mx-auto mb-6 h-20 w-20 overflow-hidden rounded-full border-2 border-[#EBBAC5] p-0.5 shadow-md">
          <img
            src="/media/photos/selina-portrait.jpeg"
            alt="Selina"
            loading="lazy"
            className="h-full w-full rounded-full object-cover"
          />
        </div>
        <h2 className="font-display text-3xl font-medium text-[#6E2E3B] sm:text-5xl">
          Happy Birthday, Selina{' '}
          <button
            type="button"
            onClick={() => setShowEasterEgg((prev) => !prev)}
            aria-label="Reveal hidden note"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95 cursor-pointer"
          >
            🤍
          </button>
        </h2>

        <p className="mt-4 font-serif-body text-2xl italic text-[#3B262B] sm:text-3xl">
          Keep smiling, keep shining, and never stop being you.
        </p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-8 font-handwriting text-4xl text-[#6E2E3B] sm:text-5xl"
        >
          With love, Roshab ♡
        </motion.p>

        <p className="mt-3 text-xs font-medium tracking-[0.22em] text-[#785A60] uppercase">
          A little universe, made just for you.
        </p>

        {onReplay && (
          <button
            type="button"
            onClick={onReplay}
            className="mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#EBBAC5] bg-[#FFFDFB] px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[#6E2E3B] uppercase transition-colors hover:border-[#6E2E3B] hover:bg-[#6E2E3B] hover:text-[#FFFDFB] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Experience</span>
          </button>
        )}

        <AnimatePresence>
          {showEasterEgg && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.5 }}
              className="mt-6 font-serif-body text-lg italic text-[#C68B97]"
            >
              P.S. You are my favorite chapter.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </footer>
  );
}
