import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import { MEMORY_PHOTOS, type MemoryPhoto } from '../data/media';
import { TiltCard } from './MotionPrimitives';

function PhotoCard({
  photo,
  index,
  onSelect,
}: {
  photo: MemoryPhoto;
  index: number;
  onSelect: (photo: MemoryPhoto) => void;
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const aspectClass =
    photo.aspect === 'portrait'
      ? 'aspect-[3/4]'
      : photo.aspect === 'landscape'
        ? 'aspect-[4/3]'
        : 'aspect-square';

  const tiltClass =
    index % 3 === 0
      ? 'hover:-rotate-1'
      : index % 3 === 1
        ? 'hover:rotate-1'
        : 'hover:-rotate-0.5';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, rotateY: -12, rotateX: 5 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
      style={{ transformPerspective: 900 }}
      className={`group relative overflow-hidden rounded-2xl border border-[#EBBAC5]/45 bg-[#FFFDFB] p-3 shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-[#6E2E3B]/10 ${tiltClass}`}
    >
      <button
        type="button"
        onClick={() => !errored && onSelect(photo)}
        disabled={errored}
        aria-label={photo.caption ? `View ${photo.caption}` : `View ${photo.alt}`}
        className={`relative block w-full overflow-hidden rounded-xl bg-[#FBF1F3] ${aspectClass} ${
          errored ? 'cursor-default' : 'cursor-zoom-in'
        }`}
      >
        {!loaded && !errored && (
          <div className="absolute inset-0 animate-pulse bg-[#F7DCE2]/40" />
        )}

        {errored ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <ImagePlus className="h-7 w-7 text-[#C68B97]" />
            <p className="font-serif-body text-lg text-[#785A60]">
              Add your photo
            </p>
            <code className="rounded bg-[#F7DCE2]/45 px-2 py-0.5 text-[11px] text-[#6E2E3B]">
              public{photo.src}
            </code>
          </div>
        ) : (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </button>

      {photo.caption && (
        <p className="mt-3 px-1 text-center font-serif-body text-lg italic text-[#785A60]">
          {photo.caption}
        </p>
      )}
    </motion.article>
  );
}

export function MemoriesGallery() {
  const [activePhoto, setActivePhoto] = useState<MemoryPhoto | null>(null);

  const activeIndex = activePhoto
    ? MEMORY_PHOTOS.findIndex((p) => p.id === activePhoto.id)
    : -1;

  const goNext = () => {
    if (activeIndex < 0) return;
    setActivePhoto(MEMORY_PHOTOS[(activeIndex + 1) % MEMORY_PHOTOS.length]);
  };

  const goPrev = () => {
    if (activeIndex < 0) return;
    setActivePhoto(
      MEMORY_PHOTOS[
        (activeIndex - 1 + MEMORY_PHOTOS.length) % MEMORY_PHOTOS.length
      ]
    );
  };

  useEffect(() => {
    if (!activePhoto) return;
    const prevOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      previouslyFocused?.focus();
    };
  });

  return (
    <section
      id="memories"
      className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
        className="mx-auto mb-14 max-w-2xl text-center"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#C68B97] uppercase">
          Captured Moments
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium text-[#3B262B] sm:text-5xl">
          Her Memories
        </h2>
        <p className="mt-4 font-serif-body text-xl italic text-[#785A60]">
          Little frames of you, kept close.
        </p>
      </motion.div>

      <div
        className={
          MEMORY_PHOTOS.length === 1
            ? 'mx-auto max-w-md'
            : 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'
        }
      >
        {MEMORY_PHOTOS.map((photo, index) => (
          <TiltCard key={photo.id}>
            <PhotoCard
              photo={photo}
              index={index}
              onSelect={setActivePhoto}
            />
          </TiltCard>
        ))}
      </div>

      {/* Full-screen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A181C]/90 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen photo viewer"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close viewer"
              className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-white/20 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 cursor-pointer sm:left-8"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) goNext();
                else if (info.offset.x > 60) goPrev();
              }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[85vh] max-w-4xl cursor-grab flex-col items-center active:cursor-grabbing"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[76vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              {activePhoto.caption && (
                <p className="mt-4 text-center font-serif-body text-xl italic text-[#FDF8F4]">
                  {activePhoto.caption}
                </p>
              )}
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
              className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 cursor-pointer sm:right-8"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
