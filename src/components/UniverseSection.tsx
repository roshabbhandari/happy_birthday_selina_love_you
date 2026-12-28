import { motion } from 'framer-motion';
import { CINEMATIC_EASE } from './MotionPrimitives';

const STARS = [
  { cx: 18, cy: 22, r: 1.5, delay: 0.1 },
  { cx: 82, cy: 18, r: 1.2, delay: 0.3 },
  { cx: 12, cy: 68, r: 1.3, delay: 0.5 },
  { cx: 88, cy: 74, r: 1.6, delay: 0.2 },
  { cx: 32, cy: 84, r: 1.1, delay: 0.6 },
  { cx: 72, cy: 86, r: 1.4, delay: 0.4 },
  { cx: 26, cy: 38, r: 1.0, delay: 0.7 },
  { cx: 76, cy: 42, r: 1.2, delay: 0.35 },
];

const S_CONSTELLATION_NODES = [
  { cx: 60, cy: 26 },
  { cx: 44, cy: 24 },
  { cx: 38, cy: 36 },
  { cx: 50, cy: 48 },
  { cx: 62, cy: 60 },
  { cx: 56, cy: 74 },
  { cx: 40, cy: 72 },
];

export function UniverseSection() {
  return (
    <section
      id="universe"
      className="relative overflow-hidden bg-gradient-to-b from-[#2A181C] via-[#1E1216] to-[#2A181C] px-6 py-24 text-center text-[#FDF8F4] sm:py-32"
    >
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
          className="mx-auto w-full max-w-[260px]"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            {/* Ambient background stars */}
            {STARS.map((star, idx) => (
              <motion.circle
                key={idx}
                cx={star.cx}
                cy={star.cy}
                r={star.r}
                fill="#F7DCE2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0.2, 0.85, 0.35] }}
                viewport={{ once: true }}
                transition={{
                  duration: 3.2,
                  delay: star.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Constellation S path */}
            <motion.path
              d="M 60 26 L 44 24 L 38 36 L 50 48 L 62 60 L 56 74 L 40 72"
              fill="none"
              stroke="#EBBAC5"
              strokeWidth="0.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.75 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.6, ease: CINEMATIC_EASE }}
            />

            {/* Constellation star nodes */}
            {S_CONSTELLATION_NODES.map((node, idx) => (
              <motion.circle
                key={idx}
                cx={node.cx}
                cy={node.cy}
                r="2.1"
                fill="#FFFDFB"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: 0.18 * idx,
                  ease: CINEMATIC_EASE,
                }}
              />
            ))}
          </svg>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.35, ease: CINEMATIC_EASE }}
          className="mt-6 font-serif-body text-2xl italic text-[#F7DCE2] sm:text-3xl"
        >
          A little universe, just for you.
        </motion.p>
      </div>
    </section>
  );
}
