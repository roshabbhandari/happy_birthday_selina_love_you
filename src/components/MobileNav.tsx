import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Film, Heart, Image, Mail, Sparkles } from 'lucide-react';

const SECTIONS = [
  { id: 'reveal', label: 'Top', icon: Sparkles },
  { id: 'memories', label: 'Photos', icon: Image },
  { id: 'letter', label: 'Letter', icon: Mail },
  { id: 'video', label: 'Film', icon: Film },
  { id: 'surprise', label: 'Surprise', icon: Heart },
] as const;

export function MobileNav() {
  const [activeId, setActiveId] = useState<string>('reveal');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    for (const section of SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 right-0 left-0 z-50 h-0.5 bg-[#6E2E3B]/75"
      />
      <nav
      aria-label="Section navigation"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
      className="fixed left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#EBBAC5]/70 bg-[#FFFDFB]/90 px-2 py-1.5 shadow-lg shadow-[#6E2E3B]/10 backdrop-blur-md"
    >
      {SECTIONS.map(({ id, label, icon: Icon }) => {
        const isActive = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={isActive ? 'location' : undefined}
            className={`flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium transition-all ${
              isActive
                ? 'bg-[#6E2E3B] text-[#FFFDFB] shadow-sm'
                : 'text-[#785A60] hover:bg-[#F7DCE2]/50 hover:text-[#6E2E3B]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">{label}</span>
          </a>
        );
      })}

      <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#EBBAC5]/60" />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className="flex h-11 w-11 items-center justify-center rounded-full text-[#785A60] transition-colors hover:bg-[#F7DCE2]/50 hover:text-[#6E2E3B] cursor-pointer"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </nav>
    </>
  );
}
