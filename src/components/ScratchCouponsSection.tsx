import { useEffect, useRef, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Gift, RotateCcw, Sparkles } from 'lucide-react';
import { SCRATCH_COUPONS } from '../data/quotes';
import type { ScratchCouponItem } from '../types';
import { burstBalloonPop } from '../utils/confetti';
import { CouponGiftArtwork } from './Illustrations';

interface ScratchCouponsSectionProps {
  scratchedIds: number[];
  onRevealCoupon: (id: number) => void;
  onResetCoupons: () => void;
}

function SingleScratchCoupon({
  coupon,
  isRevealed,
  onReveal,
}: {
  coupon: ScratchCouponItem;
  isRevealed: boolean;
  onReveal: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);

  // Paint lavender metallic foil layer whenever coupon resets to unscratched
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const width = 360;
    const height = 160;
    canvas.width = width;
    canvas.height = height;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#C8B6E2');
    grad.addColorStop(0.5, '#E9E1F5');
    grad.addColorStop(1, '#B69DDA');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle sparkle speckles on foil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    for (let i = 0; i < 24; i++) {
      const x = ((i * 53) % (width - 20)) + 10;
      const y = ((i * 37) % (height - 20)) + 10;
      ctx.beginPath();
      ctx.arc(x, y, (i % 3) + 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#514267';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch here to reveal 🎁', width / 2, height / 2);

    strokeCountRef.current = 0;
  }, [isRevealed]);

  const scratchAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16; // sample every 4th pixel for fast calculation
      for (let i = 3; i < data.length; i += step) {
        if (data[i] === 0) cleared += 1;
      }
      const totalSampled = data.length / step;
      if (cleared / totalSampled > 0.38) {
        burstBalloonPop(0.5, 0.5);
        onReveal();
      }
    }
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="relative rounded-3xl bg-white border-2 border-dashed border-[#B69DDA] p-4 shadow-[0_12px_28px_-10px_rgba(81,66,103,0.14)] flex flex-col justify-between overflow-hidden"
    >
      {/* Ticket side notches */}
      <span
        className="pointer-events-none absolute top-1/2 -left-2.5 -translate-y-1/2 w-5 h-5 rounded-full bg-[#FAF7FD] border-r-2 border-[#B69DDA]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-1/2 -right-2.5 -translate-y-1/2 w-5 h-5 rounded-full bg-[#FAF7FD] border-l-2 border-[#B69DDA]"
        aria-hidden="true"
      />

      {/* Coupon Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E9E1F5]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-12 h-12 rounded-2xl bg-[#FAF7FD] border border-[#E9E1F5] flex items-center justify-center shrink-0">
            <CouponGiftArtwork id={coupon.id} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-[#514267] truncate">
              {coupon.title}
            </h3>
            <p className="text-[11px] font-mono text-[#514267]/65 tabular-nums">
              {coupon.code}
            </p>
          </div>
        </div>

        {isRevealed ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#514267] bg-[#E9E1F5] px-2.5 py-1 rounded-lg shrink-0">
            <Check className="w-3.5 h-3.5" />
            <span>Unlocked</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => {
              burstBalloonPop(0.5, 0.5);
              onReveal();
            }}
            className="min-h-[34px] px-2.5 rounded-lg bg-[#FAF7FD] border border-[#C8B6E2] text-[11px] font-semibold text-[#514267] hover:bg-[#E9E1F5] shrink-0 cursor-pointer"
          >
            Tap Reveal
          </button>
        )}
      </div>

      {/* Scratch Surface / Reward Area */}
      <div className="relative rounded-2xl bg-gradient-to-br from-[#FAF7FD] via-[#FFFFFF] to-[#F8EAF3] border border-[#E9E1F5] p-4 min-h-[118px] flex flex-col items-center justify-center text-center overflow-hidden">
        <p className="font-handwritten text-2xl font-bold text-[#514267] leading-snug">
          {coupon.reward}
        </p>
        <p className="mt-1 text-xs text-[#514267]/80 leading-relaxed max-w-xs">
          {coupon.note}
        </p>

        {!isRevealed && (
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scratchAt(e);
            }}
            onPointerMove={(e) => {
              if (isDrawingRef.current) scratchAt(e);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
            }}
            className="absolute inset-0 w-full h-full touch-none cursor-crosshair rounded-2xl"
            aria-label={`Scratch off foil for ${coupon.title}`}
          />
        )}
      </div>
    </motion.div>
  );
}

export function ScratchCouponsSection({
  scratchedIds,
  onRevealCoupon,
  onResetCoupons,
}: ScratchCouponsSectionProps) {
  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs sm:text-sm font-medium text-[#514267]/80 inline-flex items-center gap-1.5 tabular-nums">
          <Gift className="w-4 h-4 text-[#514267]" />
          <span>
            Scratch the pastel foil on each birthday coupon to claim your gift ({scratchedIds.length}/6 unlocked)
          </span>
        </p>

        {scratchedIds.length > 0 && (
          <button
            type="button"
            onClick={onResetCoupons}
            className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-[#C8B6E2] hover:bg-[#E9E1F5]/60 text-xs font-semibold text-[#514267] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Foil</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SCRATCH_COUPONS.map((coupon) => (
          <SingleScratchCoupon
            key={coupon.id}
            coupon={coupon}
            isRevealed={scratchedIds.includes(coupon.id)}
            onReveal={() => onRevealCoupon(coupon.id)}
          />
        ))}
      </div>

      {scratchedIds.length >= SCRATCH_COUPONS.length && (
        <div className="text-center pt-1">
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#514267]">
            <Sparkles className="w-4 h-4 text-[#B69DDA]" />
            <span>All 6 birthday coupons unlocked! Show Kothi anytime to redeem 💜</span>
          </p>
        </div>
      )}
    </div>
  );
}
