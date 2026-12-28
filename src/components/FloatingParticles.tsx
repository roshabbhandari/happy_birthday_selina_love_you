import { motion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  isHeart: boolean;
}

const PARTICLES: Particle[] = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (i * 19 + 7) % 96,
  y: (i * 23 + 11) % 92,
  size: i % 3 === 0 ? 14 : i % 2 === 0 ? 8 : 5,
  duration: 7 + (i % 5) * 1.8,
  delay: (i % 6) * 0.7,
  isHeart: i % 3 === 0,
}));

export function FloatingParticles({ density = 'normal' }: { density?: 'subtle' | 'normal' }) {
  const items = density === 'subtle' ? PARTICLES.slice(0, 10) : PARTICLES;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {items.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 18 }}
          animate={{
            opacity: [0, 0.45, 0.25, 0.45, 0],
            y: [-10, -45, -80],
            x: [0, p.id % 2 === 0 ? 12 : -12, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          className="absolute"
        >
          {p.isHeart ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="none"
              className="text-[#C68B97]/50"
            >
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="currentColor"
              />
            </svg>
          ) : (
            <span
              style={{ width: p.size, height: p.size }}
              className="block rounded-full bg-[#EBBAC5]/45 blur-[0.5px]"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
