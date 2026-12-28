import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';

const LETTER_PARAGRAPHS = [
  'Happy birthday Selina',
  "I hope you have the happiest day and I wish you nothing but good things in life. I really hope all your dreams come true and you get everything you have been wishing for. I just want to see you happy and smiling always. No matter what happens, I'll always wish the best for you. Take care of yourself and enjoy your special day. You deserve all the happiness in the world.",
  'Love you always.',
];

export function PersonalLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative bg-gradient-to-b from-transparent via-[#F7DCE2]/25 to-transparent px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <p className="text-xs font-medium tracking-[0.25em] text-[#C68B97] uppercase">
            From the Heart
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#3B262B] sm:text-5xl">
            A little something from me
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.5 }}
              className="mx-auto max-w-lg"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="group relative flex w-full flex-col items-center justify-center rounded-3xl border border-[#EBBAC5]/70 bg-[#FFFDFB] px-8 py-14 text-center shadow-lg shadow-[#6E2E3B]/5 transition-all duration-500 hover:-translate-y-1 hover:border-[#C68B97] hover:shadow-xl hover:shadow-[#6E2E3B]/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E2E3B] cursor-pointer"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F7DCE2]/60 text-[#6E2E3B] transition-transform duration-500 group-hover:scale-110">
                  <MailOpen className="h-7 w-7" />
                </div>
                <p className="font-display text-2xl text-[#3B262B]">
                  For Selina
                </p>
                <p className="mt-2 font-serif-body text-lg italic text-[#785A60]">
                  Tap to open your letter
                </p>
                <span className="mt-6 inline-block rounded-full border border-[#6E2E3B]/20 px-5 py-2 text-xs font-medium tracking-[0.2em] text-[#6E2E3B] uppercase transition-colors group-hover:bg-[#6E2E3B] group-hover:text-[#FFFDFB]">
                  Read Letter
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="opened-letter"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="paper-grain relative rounded-3xl border border-[#EBBAC5]/60 bg-[#FFFDFB] p-8 shadow-xl shadow-[#6E2E3B]/8 sm:p-14"
            >
              {/* Decorative corner flourish */}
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
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25 + idx * 0.2 }}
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
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.95 }}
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
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
