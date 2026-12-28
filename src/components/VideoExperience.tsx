import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BIRTHDAY_VIDEOS } from '../data/media';

export function VideoExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const filmstripX = useTransform(scrollYProgress, [0, 1], ['4%', '-8%']);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);

  const activeVideo = BIRTHDAY_VIDEOS[activeIndex];

  const selectVideo = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
    setProgress(0);
    setHasError(false);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video || hasError) return;
    if (video.paused) {
      void video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const next = Number(e.target.value);
    video.currentTime = (next / 100) * video.duration;
    setProgress(next);
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.requestFullscreen) {
      void video.requestFullscreen();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="video"
      className="mx-auto max-w-5xl overflow-hidden px-6 py-24 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#C68B97] uppercase">
          Moving Memories
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium text-[#3B262B] sm:text-5xl">
          A Little Film for Selina
        </h2>
        <p className="mt-4 font-serif-body text-xl italic text-[#785A60]">
          Press play whenever you&apos;re ready.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9 }}
        className="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-3xl border border-[#EBBAC5]/60 bg-[#2A181C] p-2.5 shadow-2xl shadow-[#6E2E3B]/15 sm:max-w-[400px] sm:p-3"
      >
        {hasError ? (
          <div className="flex aspect-[9/16] w-full flex-col items-center justify-center gap-3 rounded-2xl bg-[#3B262B]/60 p-8 text-center text-[#FDF8F4]">
            <Film className="h-10 w-10 text-[#EBBAC5]" />
            <p className="font-display text-2xl">Your Birthday Video</p>
            <p className="max-w-md font-serif-body text-lg text-[#F7DCE2]/85">
              Place your already-edited video at{' '}
              <code className="rounded bg-white/10 px-2 py-0.5 text-xs">
                public{activeVideo.src}
              </code>{' '}
              and it will appear right here.
            </p>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-2xl bg-black">
            <video
              key={activeVideo.id}
              ref={videoRef}
              src={activeVideo.src}
              poster={activeVideo.poster}
              playsInline
              preload="metadata"
              onClick={togglePlay}
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
              onError={() => setHasError(true)}
              className="aspect-[9/16] w-full cursor-pointer object-contain"
            />

            {/* Center Play Overlay when paused */}
            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play birthday video"
                className="absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/35 cursor-pointer"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-[#FFFDFB]/90 text-[#6E2E3B] shadow-xl backdrop-blur-sm transition-transform duration-300 hover:scale-110 sm:h-20 sm:w-20">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </button>
            )}

            {/* Elegant Controls Bar */}
            <div className="flex items-center gap-3 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 py-3 text-white">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="rounded-full p-1.5 transition hover:bg-white/15 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </button>

              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                onChange={handleSeek}
                aria-label="Seek video"
                className="h-1 flex-1 cursor-pointer accent-[#EBBAC5]"
              />

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="rounded-full p-1.5 transition hover:bg-white/15 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen"
                className="rounded-full p-1.5 transition hover:bg-white/15 cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {BIRTHDAY_VIDEOS.length > 1 && (
        <motion.div
          style={{ x: filmstripX }}
          className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3"
        >
          {BIRTHDAY_VIDEOS.map((video, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={video.id}
                type="button"
                onClick={() => selectVideo(idx)}
                className={`group flex min-h-[56px] flex-col items-start justify-center rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#6E2E3B] bg-[#6E2E3B] text-[#FFFDFB] shadow-md shadow-[#6E2E3B]/15'
                    : 'border-[#EBBAC5]/70 bg-[#FFFDFB] text-[#3B262B] hover:border-[#C68B97] hover:bg-[#FBF1F3]'
                }`}
              >
                <span
                  className={`text-[10px] font-medium tracking-[0.2em] uppercase ${
                    isActive ? 'text-[#F7DCE2]' : 'text-[#C68B97]'
                  }`}
                >
                  0{idx + 1}
                </span>
                <span className="mt-0.5 font-display text-sm font-medium">
                  {video.title}
                </span>
              </button>
            );
          })}
        </motion.div>
      )}
    </section>
  );
}
