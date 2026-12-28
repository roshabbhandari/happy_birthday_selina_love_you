import { MotionConfig } from 'framer-motion';
import { IntroScreen } from './components/IntroScreen';
import { UniverseSection } from './components/UniverseSection';
import { BirthdayReveal } from './components/BirthdayReveal';
import { MemoriesGallery } from './components/MemoriesGallery';
import { PersonalLetter } from './components/PersonalLetter';
import { VideoExperience } from './components/VideoExperience';
import { InteractiveSurprise } from './components/InteractiveSurprise';
import { BirthdayKeepsake } from './components/BirthdayKeepsake';
import { FinalScreen } from './components/FinalScreen';
import { MobileNav } from './components/MobileNav';

export function App() {
  const isUnknownRoute =
    typeof window !== 'undefined' &&
    window.location.pathname !== '/' &&
    window.location.pathname !== '/index.html';

  if (isUnknownRoute) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#FDF8F4] px-6 text-center text-[#3B262B]">
        <p className="text-xs font-medium tracking-[0.25em] text-[#C68B97] uppercase">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
          This page wandered off
        </h1>
        <p className="mt-3 font-serif-body text-xl italic text-[#785A60]">
          Let&apos;s take you back to Selina&apos;s surprise.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#6E2E3B] px-8 py-3 text-sm font-medium tracking-[0.12em] text-[#FFFDFB] transition-colors hover:bg-[#5A232E]"
        >
          Return to Selina&apos;s World
        </a>
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-[#FDF8F4] text-[#3B262B]">
        <main className="pb-20">
          <IntroScreen />
          <UniverseSection />
          <BirthdayReveal />
          <MemoriesGallery />
          <PersonalLetter />
          <VideoExperience />
          <InteractiveSurprise />
          <BirthdayKeepsake />
          <FinalScreen
            onReplay={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          />
          <MobileNav />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
