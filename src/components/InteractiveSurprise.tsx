import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { FloatingParticles } from './FloatingParticles';

export function InteractiveSurprise() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="surprise"
      className="relative overflow-hidden px-6 py-24 text-center sm:py-32"
    >
      {revealed && <FloatingParticles density="normal" />}

      <div className="relative z-10 mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="surprise-button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="font-display text-2xl italic text-[#3B262B] sm:text-3xl">
                one last thing...
              </p>
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="group inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-[#6E2E3B]/25 bg-[#FFFDFB] px-9 py-3.5 font-display text-base text-[#6E2E3B] shadow-md shadow-[#6E2E3B]/8 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#6E2E3B] hover:bg-[#6E2E3B] hover:text-[#FFFDFB] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E2E3B] active:scale-[0.98] cursor-pointer sm:text-lg"
              >
                <span>tap to discover</span>
                <Heart className="h-4 w-4 transition-transform duration-300 group-hover:scale-125" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="surprise-message"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-[#EBBAC5]/70 bg-[#FFFDFB]/95 px-7 py-12 shadow-xl shadow-[#6E2E3B]/10 backdrop-blur-sm sm:px-12 sm:py-16"
            >
              <p className="font-serif-body text-2xl leading-relaxed italic text-[#3B262B] sm:text-3xl">
                &ldquo;Whatever life brings, I hope it always brings you reasons
                to smile.&rdquo;
              </p>
              <p className="mt-6 font-display text-xl italic text-[#6E2E3B] sm:text-2xl">
                Love you always, Selina. 🤍
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
