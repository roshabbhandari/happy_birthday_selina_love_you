import { motion } from 'framer-motion';
import { FloatingParticles } from './FloatingParticles';
import { CINEMATIC_EASE } from './MotionPrimitives';

export function InteractiveSurprise() {
  return (
    <section
      id="surprise"
      className="relative overflow-hidden px-6 py-24 text-center sm:py-32"
    >
      <FloatingParticles density="subtle" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
          className="mb-8 font-display text-2xl italic text-[#785A60] sm:text-3xl"
        >
          one last thing...
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.2, ease: CINEMATIC_EASE }}
          className="rounded-3xl border border-[#EBBAC5]/70 bg-[#FFFDFB]/95 px-7 py-12 shadow-xl shadow-[#6E2E3B]/10 backdrop-blur-sm sm:px-12 sm:py-16"
        >
          <p className="font-serif-body text-2xl leading-relaxed italic text-[#3B262B] sm:text-3xl">
            &ldquo;Whatever life brings, I hope it always brings you reasons to
            smile.&rdquo;
          </p>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.45, ease: CINEMATIC_EASE }}
            className="mt-6 font-display text-xl italic text-[#6E2E3B] sm:text-2xl"
          >
            Love you always, Selina. 🤍
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
