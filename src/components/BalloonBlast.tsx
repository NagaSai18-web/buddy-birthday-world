import { useEffect, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RotateCcw, Sparkles, X } from 'lucide-react';
import {
  BALLOON_QUOTES,
  FINAL_HEART_SIGN,
  FINAL_HEART_SUBTITLE,
  FINAL_HEART_TITLE,
} from '../data/quotes';
import type { BalloonQuote } from '../types';
import { burstBalloonPop, burstGrandFireworks } from '../utils/confetti';
import {
  BalloonCuteArtwork,
  MonkeyIllustration,
  PandaIllustration,
} from './Illustrations';

interface BalloonBlastProps {
  poppedIds: number[];
  onPopBalloon: (id: number) => void;
  onResetBalloons: () => void;
  onContinue?: () => void;
}

const BALLOON_FILLS: Record<
  BalloonQuote['color'],
  { fill: string; highlight: string; stroke: string }
> = {
  lavender: { fill: '#C8B6E2', highlight: '#E9E1F5', stroke: '#514267' },
  'soft-lavender': { fill: '#E9E1F5', highlight: '#FFFFFF', stroke: '#514267' },
  white: { fill: '#FFFFFF', highlight: '#E9E1F5', stroke: '#8E78AF' },
  'pale-pink': { fill: '#E9E1F5', highlight: '#FFFFFF', stroke: '#8E78AF' },
  'light-purple': { fill: '#B69DDA', highlight: '#E9E1F5', stroke: '#514267' },
};

const POP_SPARKLES = [
  { id: 1, icon: '💜', x: -34, y: -38 },
  { id: 2, icon: '✨', x: 36, y: -34 },
  { id: 3, icon: '💖', x: -42, y: 12 },
  { id: 4, icon: '✨', x: 40, y: 16 },
  { id: 5, icon: '💜', x: 0, y: -48 },
];

function playSoftPopSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(190, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.11);
  } catch {
    // Ignore audio context restrictions
  }
}

export function BalloonBlast({
  poppedIds,
  onPopBalloon,
  onResetBalloons,
  onContinue,
}: BalloonBlastProps) {
  const [activeQuote, setActiveQuote] = useState<BalloonQuote | null>(null);
  const [typedCount, setTypedCount] = useState(0);
  const [justPoppedId, setJustPoppedId] = useState<number | null>(null);
  const [highlightedId, setHighlightedId] = useState<number | null>(null);
  const [finalHeartOpened, setFinalHeartOpened] = useState(false);

  const validPoppedIds = poppedIds.filter((id) =>
    BALLOON_QUOTES.some((q) => q.id === id)
  );
  const allPopped = validPoppedIds.length >= BALLOON_QUOTES.length;

  useEffect(() => {
    if (!activeQuote) {
      setTypedCount(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setTypedCount(activeQuote.text.length);
      return;
    }

    setTypedCount(0);
    const fullLen = activeQuote.text.length;
    const stepMs = fullLen > 220 ? 14 : 22;

    const timer = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullLen) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [activeQuote]);

  const handleBalloonClick = (
    balloon: BalloonQuote,
    event: MouseEvent<HTMLButtonElement>
  ) => {
    const alreadyPopped = validPoppedIds.includes(balloon.id);

    if (alreadyPopped) {
      setActiveQuote(balloon);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (rect.left + rect.width / 2) / window.innerWidth;
    const yRatio = (rect.top + rect.height / 2) / window.innerHeight;

    playSoftPopSound();
    burstBalloonPop(xRatio, yRatio);
    setJustPoppedId(balloon.id);
    onPopBalloon(balloon.id);
    setHighlightedId(null);

    window.setTimeout(() => {
      setActiveQuote(balloon);
      setJustPoppedId((curr) => (curr === balloon.id ? null : curr));
    }, 340);
  };

  const handleNextBalloon = () => {
    setActiveQuote(null);
    const nextUnpopped = BALLOON_QUOTES.find((b) => !validPoppedIds.includes(b.id));
    if (nextUnpopped) {
      setHighlightedId(nextUnpopped.id);
      const el = document.getElementById(`balloon-btn-${nextUnpopped.id}`);
      el?.focus({ preventScroll: true });
    }
  };

  const handleOpenFinalHeart = () => {
    setFinalHeartOpened(true);
    playSoftPopSound();
    burstGrandFireworks();
  };

  const handleReplay = () => {
    setActiveQuote(null);
    setHighlightedId(null);
    setFinalHeartOpened(false);
    setJustPoppedId(null);
    onResetBalloons();
  };

  const isTypingDone = activeQuote ? typedCount >= activeQuote.text.length : true;

  return (
    <section
      id="balloons"
      aria-label="Page 4: Six Special Balloons"
      className="h-full w-full py-4 sm:py-6 px-4 sm:px-6 relative z-10 overflow-y-auto bg-gradient-to-b from-[#EDE4FA] via-[#F5EFFC] to-[#F8EAF3]/65"
    >
      {/* Dreamy starry sky accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {[
          'top-10 left-[8%]',
          'top-24 right-[12%]',
          'top-1/3 left-[4%]',
          'top-1/2 right-[6%]',
          'bottom-20 left-[14%]',
          'bottom-16 right-[16%]',
        ].map((pos, idx) => (
          <svg
            key={pos}
            viewBox="0 0 24 24"
            className={`absolute ${pos} w-5 h-5 text-[#B69DDA] animate-twinkle`}
            style={{ animationDelay: `${idx * 0.55}s` }}
            fill="currentColor"
          >
            <path d="M12 2L14.4 9.1L21.5 11.5L14.4 13.9L12 21L9.6 13.9L2.5 11.5L9.6 9.1L12 2Z" />
          </svg>
        ))}
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-handwritten text-4xl sm:text-5xl font-bold text-[#514267]">
            Pop a Balloon, Unlock a Little Happiness! 🎈
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#514267]/85">
            6 special balloons, 6 special messages waiting just for you, Buddy!
          </p>
        </div>

        {/* Counter + Characters Bar */}
        <div className="glass-lavender rounded-3xl p-4 sm:p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <PandaIllustration className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" />
            <div>
              <p className="text-lg sm:text-xl font-bold text-[#514267] tabular-nums">
                Special wishes unlocked: {validPoppedIds.length}/6
              </p>
              <p className="text-xs sm:text-sm text-[#514267]/75">
                {allPopped
                  ? 'All 6 special balloons opened! Tap the glowing heart below.'
                  : 'Tap each floating balloon to pop it and read its message.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-40 sm:w-48 h-3 rounded-full bg-[#E9E1F5] overflow-hidden border border-[#C8B6E2]/60">
              <div
                className="h-full bg-gradient-to-r from-[#B69DDA] to-[#514267] transition-all duration-300"
                style={{
                  width: `${Math.round((validPoppedIds.length / BALLOON_QUOTES.length) * 100)}%`,
                }}
              />
            </div>

            {validPoppedIds.length > 0 && (
              <button
                type="button"
                onClick={handleReplay}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>
            )}

            <MonkeyIllustration className="hidden sm:block w-16 h-16 shrink-0" />
          </div>
        </div>

        {/* Exactly 6 Floating Balloons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 py-4 max-w-3xl mx-auto">
          {BALLOON_QUOTES.map((balloon, idx) => {
            const isPopped = validPoppedIds.includes(balloon.id);
            const isJustPopping = justPoppedId === balloon.id;
            const isHighlighted = highlightedId === balloon.id && !isPopped;
            const palette = BALLOON_FILLS[balloon.color];

            return (
              <div
                key={balloon.id}
                className="relative flex flex-col items-center justify-center min-h-[175px]"
              >
                <AnimatePresence>
                  {isJustPopping &&
                    POP_SPARKLES.map((sp) => (
                      <motion.span
                        key={sp.id}
                        initial={{ opacity: 1, scale: 0.5, x: 0, y: 0 }}
                        animate={{
                          opacity: [1, 1, 0],
                          scale: [0.6, 1.35, 1],
                          x: sp.x,
                          y: sp.y,
                        }}
                        transition={{ duration: 0.45, ease: 'easeOut' }}
                        className="pointer-events-none absolute z-20 text-xl select-none"
                        aria-hidden="true"
                      >
                        {sp.icon}
                      </motion.span>
                    ))}
                </AnimatePresence>

                {isPopped ? (
                  <motion.button
                    id={`balloon-btn-${balloon.id}`}
                    type="button"
                    onClick={(e) => handleBalloonClick(balloon, e)}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    aria-label={`Re-read unlocked wish ${balloon.id}: ${balloon.category}`}
                    className="w-full max-w-[190px] min-h-[132px] rounded-3xl bg-white/85 border border-[#C8B6E2] p-4 shadow-sm hover:shadow-md flex flex-col items-center justify-center gap-2 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514267]"
                  >
                    <span className="w-11 h-11 rounded-2xl bg-[#E9E1F5] text-[#514267] flex items-center justify-center">
                      <Heart className="w-5 h-5 fill-[#B69DDA] text-[#514267]" />
                    </span>
                    <span className="text-xs font-bold text-[#514267]">
                      {balloon.category}
                    </span>
                    <span className="text-[11px] font-medium text-[#514267]/70">
                      Unlocked · Tap to re-read
                    </span>
                  </motion.button>
                ) : (
                  <motion.button
                    id={`balloon-btn-${balloon.id}`}
                    type="button"
                    onClick={(e) => handleBalloonClick(balloon, e)}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.88 }}
                    animate={
                      isJustPopping
                        ? { scale: [1, 1.32, 0], opacity: [1, 0.8, 0] }
                        : { scale: 1, opacity: 1 }
                    }
                    transition={{ duration: 0.28 }}
                    aria-label={`Pop Balloon ${balloon.id}: ${balloon.category}`}
                    className={`relative flex flex-col items-center justify-center p-3 rounded-3xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#514267] ${
                      isHighlighted ? 'ring-4 ring-[#514267]/45 bg-white/55' : ''
                    }`}
                  >
                    <div
                      className="animate-float-balloon flex flex-col items-center"
                      style={{ animationDelay: `${idx * 0.4}s` }}
                    >
                      {balloon.isHeart ? (
                        <svg
                          viewBox="0 0 96 124"
                          className="w-24 h-32 sm:w-28 sm:h-36 drop-shadow-md"
                          aria-hidden="true"
                        >
                          <path
                            d="M48 74 C48 74 14 51 14 29 C14 16 25 8 37 8 C43 8 46.5 11 48 14.5 C49.5 11 53 8 59 8 C71 8 82 16 82 29 C82 51 48 74 48 74 Z"
                            fill={palette.fill}
                            stroke={palette.stroke}
                            strokeWidth="2.6"
                          />
                          <ellipse
                            cx="32"
                            cy="25"
                            rx="6"
                            ry="3.5"
                            transform="rotate(-25 32 25)"
                            fill={palette.highlight}
                            opacity="0.88"
                          />
                          <BalloonCuteArtwork index={balloon.id} />
                          <path
                            d="M43 74 L53 74 L48 80 Z"
                            fill={palette.fill}
                            stroke={palette.stroke}
                            strokeWidth="2"
                          />
                          <path
                            d="M48 80 Q43 96 50 107 Q54 115 46 122"
                            stroke="#8E78AF"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                          />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 96 124"
                          className="w-24 h-32 sm:w-28 sm:h-36 drop-shadow-md"
                          aria-hidden="true"
                        >
                          <ellipse
                            cx="48"
                            cy="41"
                            rx="30"
                            ry="36"
                            fill={palette.fill}
                            stroke={palette.stroke}
                            strokeWidth="2.6"
                          />
                          <ellipse
                            cx="36"
                            cy="26"
                            rx="7"
                            ry="12"
                            transform="rotate(-20 36 26)"
                            fill={palette.highlight}
                            opacity="0.88"
                          />
                          <BalloonCuteArtwork index={balloon.id} />
                          <path
                            d="M43 77 L53 77 L48 83 Z"
                            fill={palette.fill}
                            stroke={palette.stroke}
                            strokeWidth="2"
                          />
                          <path
                            d="M48 83 Q54 97 45 108 Q41 116 49 122"
                            stroke="#8E78AF"
                            strokeWidth="2"
                            fill="none"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                      <span className="mt-1 text-xs font-semibold text-[#514267]">
                        Balloon {balloon.id}
                      </span>
                    </div>
                  </motion.button>
                )}
              </div>
            );
          })}
        </div>

        {/* Final Glowing Heart Animation & Screen */}
        <AnimatePresence>
          {allPopped && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-10 glass-lavender rounded-3xl p-6 sm:p-10 text-center border-2 border-[#B69DDA]"
            >
              {!finalHeartOpened ? (
                <div className="flex flex-col items-center">
                  <p className="text-sm font-semibold text-[#514267]/85 mb-3">
                    All 6 balloons popped! Tap the glowing heart to unlock your final screen:
                  </p>
                  <motion.button
                    type="button"
                    onClick={handleOpenFinalHeart}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative p-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514267] rounded-3xl flex flex-col items-center"
                    aria-label="Open final glowing heart celebration"
                  >
                    <div className="absolute inset-4 rounded-full bg-[#B69DDA]/50 blur-2xl" />
                    <svg
                      viewBox="0 0 120 112"
                      className="w-32 h-32 relative z-10 drop-shadow-xl"
                      aria-hidden="true"
                    >
                      <path
                        d="M60 100 C60 100 14 70 14 38 C14 20 28 8 44 8 C52 8 57.5 12.5 60 18 C62.5 12.5 68 8 76 8 C92 8 106 20 106 38 C106 70 60 100 60 100 Z"
                        fill="#B69DDA"
                        stroke="#514267"
                        strokeWidth="3"
                      />
                      <ellipse
                        cx="39"
                        cy="30"
                        rx="9"
                        ry="5"
                        transform="rotate(-25 39 30)"
                        fill="#FFFFFF"
                        opacity="0.72"
                      />
                    </svg>
                    <span className="relative z-10 mt-3 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#514267] text-white font-semibold text-sm shadow-md">
                      <Sparkles className="w-4 h-4" />
                      <span>Open Final Glowing Heart 💜</span>
                    </span>
                  </motion.button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="max-w-2xl mx-auto space-y-5 py-2"
                >
                  <motion.div
                    animate={{ scale: [1, 1.12, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#E9E1F5] border-2 border-[#B69DDA] shadow-[0_0_32px_rgba(182,157,218,0.65)] mx-auto"
                  >
                    <Heart className="w-10 h-10 fill-[#B69DDA] text-[#514267]" />
                  </motion.div>

                  <h3 className="font-handwritten text-3xl sm:text-5xl font-bold text-[#514267] leading-snug">
                    {FINAL_HEART_TITLE}
                  </h3>

                  <p className="font-handwritten text-3xl sm:text-4xl font-bold text-[#514267]">
                    {FINAL_HEART_SUBTITLE}
                  </p>

                  <p className="text-base sm:text-lg font-semibold text-[#514267]/85">
                    {FINAL_HEART_SIGN}
                  </p>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    {onContinue && (
                      <button
                        type="button"
                        onClick={onContinue}
                        className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] cursor-pointer shadow-md"
                      >
                        Continue →
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => burstGrandFireworks()}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#E9E1F5] text-[#514267] text-sm font-semibold hover:bg-[#C8B6E2]/60 cursor-pointer"
                    >
                      Celebrate Again ✨
                    </button>
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-[#C8B6E2] text-[#514267] text-sm font-semibold hover:bg-[#E9E1F5] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Replay 6 Balloons</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Lavender-White Typewriter Message Card Modal */}
      <AnimatePresence>
        {activeQuote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2C223B]/55 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setActiveQuote(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Balloon ${activeQuote.id}: ${activeQuote.category}`}
          >
            <motion.div
              initial={{ scale: 0.88, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl bg-gradient-to-br from-white via-[#FAF7FD] to-[#E9E1F5] p-6 sm:p-8 border border-[#B69DDA] shadow-[0_24px_60px_-15px_rgba(81,66,103,0.4)] text-center flex flex-col max-h-[85vh]"
            >
              <button
                type="button"
                onClick={() => setActiveQuote(null)}
                aria-label="Close message card"
                className="absolute top-3 right-3 min-h-[44px] min-w-[44px] rounded-full hover:bg-[#E9E1F5] text-[#514267] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs sm:text-sm font-semibold text-[#514267]/75 mb-3 pr-8">
                Balloon {activeQuote.id} · {activeQuote.category}
              </p>

              {/* Scrollable typewriter message container for longer messages */}
              <div
                className="overflow-y-auto max-h-[48vh] px-2 py-3 rounded-2xl bg-white/75 border border-[#E9E1F5] text-left sm:text-center cursor-pointer"
                onClick={() => {
                  if (!isTypingDone) {
                    setTypedCount(activeQuote.text.length);
                  }
                }}
                title={!isTypingDone ? 'Tap to show complete message' : undefined}
              >
                <p className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267] leading-relaxed">
                  {activeQuote.text.slice(0, typedCount)}
                  {!isTypingDone && (
                    <span
                      className="inline-block w-0.5 h-6 bg-[#514267] ml-1 align-middle animate-pulse"
                      aria-hidden="true"
                    />
                  )}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 shrink-0">
                {!allPopped ? (
                  <button
                    type="button"
                    onClick={handleNextBalloon}
                    className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#514267] text-white font-semibold text-sm sm:text-base hover:bg-[#62517C] transition-colors cursor-pointer"
                  >
                    Next Balloon 🎈
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveQuote(null)}
                    className="min-h-[48px] px-6 py-2.5 rounded-xl bg-[#514267] text-white font-semibold text-sm sm:text-base hover:bg-[#62517C] transition-colors cursor-pointer"
                  >
                    Open Final Glowing Heart 💜
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
