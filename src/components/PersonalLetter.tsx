import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from './MotionPrimitives';

const LETTER_PARAGRAPHS = [
  'Happy birthday Selina',
  "I hope you have the happiest day and I wish you nothing but good things in life. I really hope all your dreams come true and you get everything you have been wishing for. I just want to see you happy and smiling always. No matter what happens, I'll always wish the best for you. Take care of yourself and enjoy your special day. You deserve all the happiness in the world.",
  'Love you always.',
];

export function PersonalLetter() {
  return (
    <section
      id="letter"
      className="relative bg-gradient-to-b from-transparent via-[#F7DCE2]/25 to-transparent px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: CINEMATIC_EASE }}
          className="mb-12 text-center"
        >
          <p className="text-xs font-medium tracking-[0.25em] text-[#C68B97] uppercase">
            From the Heart
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#3B262B] sm:text-5xl">
            A little something from me
          </h2>
        </motion.div>

        {/* Automatic Envelope-to-Letter Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
          className="relative"
        >
          {/* Decorative envelope flap that opens automatically */}
          <motion.div
            aria-hidden="true"
            initial={{ rotateX: 0, opacity: 0.9 }}
            whileInView={{ rotateX: -180, opacity: 0.25 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, delay: 0.15, ease: CINEMATIC_EASE }}
            style={{ transformOrigin: 'top center', perspective: 800 }}
            className="mx-auto -mb-4 h-10 w-4/5 rounded-t-2xl border-x border-t border-[#EBBAC5]/60 bg-[#F7DCE2]/50"
          />

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.2, ease: CINEMATIC_EASE }}
            className="paper-grain relative rounded-3xl border border-[#EBBAC5]/60 bg-[#FFFDFB] p-8 shadow-xl shadow-[#6E2E3B]/8 sm:p-14"
          >
            <div
              aria-hidden="true"
              className="mb-8 flex items-center justify-center gap-3"
            >
              <span className="h-px w-12 bg-[#EBBAC5]" />
              <span className="text-xs tracking-[0.3em] text-[#C68B97] uppercase">
                🤍
              </span>
              <span className="h-px w-12 bg-[#EBBAC5]" />
            </div>

            <div className="space-y-6 font-serif-body text-xl leading-relaxed text-[#3B262B] sm:text-2xl sm:leading-relaxed">
              {LETTER_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.25 + idx * 0.15,
                    ease: CINEMATIC_EASE,
                  }}
                  className={
                    idx === 0
                      ? 'font-display text-2xl font-medium text-[#6E2E3B] sm:text-3xl'
                      : idx === LETTER_PARAGRAPHS.length - 1
                        ? 'pt-2 font-display text-xl italic text-[#6E2E3B] sm:text-2xl'
                        : ''
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12, clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.95, delay: 0.65, ease: CINEMATIC_EASE }}
              className="mt-8 border-t border-[#EBBAC5]/40 pt-6 text-right"
            >
              <p className="font-serif-body text-lg italic text-[#785A60]">
                With love,
              </p>
              <p className="mt-1 font-handwriting text-4xl text-[#6E2E3B] sm:text-5xl">
                Roshab ♡
              </p>
            </motion.div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
