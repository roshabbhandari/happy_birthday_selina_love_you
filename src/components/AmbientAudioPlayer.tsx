import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';

const BAR_HEIGHTS = [0.35, 0.7, 0.5, 0.9, 0.6, 0.8, 0.4];

export function AmbientAudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const stopSynth = () => {
    for (const osc of oscNodesRef.current) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore already stopped
      }
    }
    oscNodesRef.current = [];
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startSynth = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    // Gentle warm Fmaj7 ambient chord (F4, A4, C5, E5)
    const freqs = [349.23, 440.0, 523.25, 659.25];
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(
      isMuted ? 0.0001 : 0.035,
      ctx.currentTime + 1.2
    );
    masterGain.connect(ctx.destination);
    gainNodeRef.current = masterGain;

    const nodes = freqs.map((f) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      osc.connect(masterGain);
      osc.start();
      return osc;
    });
    oscNodesRef.current = nodes;

    intervalRef.current = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 300);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      startSynth();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setTargetAtTime(
        nextMuted ? 0.0001 : 0.035,
        audioCtxRef.current.currentTime,
        0.1
      );
    }
  };

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <div className="mx-auto mt-8 flex w-full max-w-xs items-center gap-3 rounded-full border border-[#EBBAC5]/70 bg-[#FFFDFB]/90 px-3.5 py-2 shadow-sm backdrop-blur-sm">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause ambient sound' : 'Play ambient sound'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#6E2E3B] text-[#FFFDFB] transition-transform active:scale-95 cursor-pointer"
      >
        {isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="ml-0.5 h-4 w-4" />
        )}
      </button>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex items-center justify-between text-[11px] font-medium tracking-wide text-[#785A60]">
          <span className="flex items-center gap-1.5 truncate">
            <Music className="h-3 w-3 text-[#C68B97]" />
            <span>Ambient Chime</span>
          </span>
          <span>{isPlaying ? 'Playing' : 'Paused'}</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-[#F7DCE2]">
          <div
            style={{ width: `${progress}%` }}
            className="h-full rounded-full bg-[#6E2E3B] transition-all duration-300"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute ambient sound' : 'Mute ambient sound'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#785A60] transition-colors hover:bg-[#F7DCE2]/50 hover:text-[#6E2E3B] cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4" />
        )}
      </button>

      {/* Animated Audio Visualizer */}
      <div
        aria-hidden="true"
        className="flex h-6 items-end gap-0.5 pr-1"
      >
        {BAR_HEIGHTS.map((h, i) => (
          <motion.span
            key={i}
            animate={
              isPlaying
                ? { scaleY: [0.3, h, 0.25, h * 0.85, 0.3] }
                : { scaleY: 0.25 }
            }
            transition={
              isPlaying
                ? {
                    duration: 0.9 + (i % 3) * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
                : { duration: 0.2 }
            }
            style={{ originY: 1 }}
            className="h-5 w-0.5 rounded-full bg-[#C68B97]"
          />
        ))}
      </div>
    </div>
  );
}
