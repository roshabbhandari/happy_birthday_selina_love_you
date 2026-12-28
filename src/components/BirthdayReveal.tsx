import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FloatingParticles } from './FloatingParticles';
import { AmbientAudioPlayer } from './AmbientAudioPlayer';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function BirthdayReveal() {
  const prefersReduced = useReducedMotion();
  const targetName = 'SELINA';
  const [displayName, setDisplayName] = useState(targetName);

  useEffect(() => {
    if (prefersReduced) {
      setDisplayName(targetName);
      return;
    }
    let frame = 0;
    const totalFrames = 14;
    const interval = window.setInterval(() => {
      frame += 1;
      if (frame >= totalFrames) {
        setDisplayName(targetName);
        window.clearInterval(interval);
        return;
      }
      const resolvedCount = Math.floor((frame / totalFrames) * targetName.length);
      setDisplayName(
        targetName
          .split('')
          .map((ch, idx) =>
            idx < resolvedCount
              ? ch
              : SCRAMBLE_CHARS[(frame + idx * 5) % SCRAMBLE_CHARS.length]
          )
          .join('')
      );
    }, 45);
    return () => window.clearInterval(interval);
  }, [prefersReduced]);
  return (
    <section
      id="reveal"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFFDFB] via-[#FDF8F4] to-[#F7DCE2]/35 px-6 py-20 text-center"
    >
      <FloatingParticles density="normal" />

      {/* Decorative editorial rings */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-[#EBBAC5]/45 sm:h-[500px] sm:w-[500px]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-[#F7DCE2]/60 sm:h-[620px] sm:w-[620px]"
      />

      <div className="relative z-10 w-full max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-5 text-[11px] font-medium tracking-[0.3em] text-[#C68B97] uppercase"
        >
          A Little World for You
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-fluid-hero font-medium tracking-tight text-[#3B262B]"
        >
          <span className="block text-xl font-normal tracking-[0.22em] text-[#785A60] uppercase sm:text-2xl">
            HAPPY BIRTHDAY
          </span>
          <span className="mt-2 block italic text-[#6E2E3B]">{displayName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-6 font-serif-body text-2xl italic text-[#785A60] sm:text-3xl"
        >
          Today is your special day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85 }}
        >
          <AmbientAudioPlayer />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="mt-14 flex justify-center"
        >
          <a
            href="#memories"
            aria-label="Scroll to Her Memories"
            className="inline-flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-2 px-4 py-2 text-xs font-medium tracking-[0.2em] text-[#785A60] uppercase transition-colors hover:text-[#6E2E3B]"
          >
            <span>Explore</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
