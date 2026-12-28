import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { CINEMATIC_EASE } from './MotionPrimitives';

export function BirthdayKeepsake() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1350;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Warm ivory & blush gradient background
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, '#FDF8F4');
      grad.addColorStop(1, '#F7DCE2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle border frame
      ctx.strokeStyle = '#EBBAC5';
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, canvas.width - 96, canvas.height - 96);

      // Load Selina's actual portrait
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = '/media/photos/selina-portrait.jpeg';
      });

      // Draw centered portrait with rounded clip
      const cardW = 540;
      const cardH = 680;
      const cardX = (canvas.width - cardW) / 2;
      const cardY = 140;

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(cardX, cardY, cardW, cardH, 28);
      ctx.clip();

      const scale = Math.max(cardW / img.width, cardH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(
        img,
        cardX + (cardW - drawW) / 2,
        cardY + (cardH - drawH) / 2,
        drawW,
        drawH
      );
      ctx.restore();

      // Typography
      ctx.textAlign = 'center';
      ctx.fillStyle = '#6E2E3B';
      ctx.font = '500 58px "Playfair Display", Georgia, serif';
      ctx.fillText('Happy Birthday, Selina', canvas.width / 2, 920);

      ctx.fillStyle = '#3B262B';
      ctx.font = 'italic 38px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Keep smiling, keep shining.', canvas.width / 2, 995);

      ctx.fillStyle = '#6E2E3B';
      ctx.font = '48px "Alex Brush", Georgia, serif';
      ctx.fillText('With love, Roshab ♡', canvas.width / 2, 1110);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = 'happy-birthday-selina.png';
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: CINEMATIC_EASE }}
        className="rounded-3xl border border-[#EBBAC5]/70 bg-[#FFFDFB] p-8 shadow-lg shadow-[#6E2E3B]/8"
      >
        <p className="text-xs font-medium tracking-[0.25em] text-[#C68B97] uppercase">
          Digital Keepsake
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium text-[#3B262B] sm:text-3xl">
          Save Your Birthday Postcard
        </h3>
        <p className="mt-2 font-serif-body text-lg italic text-[#785A60]">
          A little keepsake made locally on your device.
        </p>

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#6E2E3B] px-7 py-3 text-sm font-medium tracking-[0.1em] text-[#FFFDFB] shadow-md transition-all hover:bg-[#5A232E] disabled:opacity-60 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          <span>{downloading ? 'Creating Postcard...' : 'Save Postcard (PNG)'}</span>
        </button>
      </motion.div>
    </section>
  );
}
