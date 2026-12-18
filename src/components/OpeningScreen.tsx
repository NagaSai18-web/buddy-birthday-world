import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ButterflyIllustration,
  FloralCornerSprig,
  GiftBoxIllustration,
  PandaIllustration,
  StorybookImage,
} from './Illustrations';
import { burstOpeningCelebration } from '../utils/confetti';
import { withBasePath } from '../utils/assets';

interface OpeningScreenProps {
  onOpenWorld: () => void;
  onStartSurprise?: () => void;
}

const BURST_ITEMS = [
  { id: 1, icon: '💜', x: -120, y: -110 },
  { id: 2, icon: '✨', x: 110, y: -120 },
  { id: 3, icon: '🐼', x: -140, y: -20 },
  { id: 4, icon: '💜', x: 145, y: -30 },
  { id: 5, icon: '⭐', x: -70, y: -155 },
  { id: 6, icon: '✨', x: 75, y: -160 },
  { id: 7, icon: '💜', x: 0, y: -175 },
  { id: 8, icon: '🐒', x: 115, y: 55 },
];

const WELCOME_PANDA_IMG = withBasePath(
  'src/assets/images/panda_birthday_welcome_1797499417952.jpg'
);

export function OpeningScreen({ onOpenWorld, onStartSurprise }: OpeningScreenProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartSurprise?.();
    burstOpeningCelebration();
    window.setTimeout(() => {
      onOpenWorld();
    }, 950);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45 }}
      className="h-dvh w-full relative overflow-hidden flex flex-col items-center justify-between px-5 py-5 sm:py-8 bg-gradient-to-br from-[#F8EAF3] via-[#FFFFFF] to-[#E9E1F5]"
      aria-label="Page 1: Welcome Screen"
    >
      {/* Dreamy birthday background clouds & glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#C8B6E2]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#F8EAF3]/90 blur-3xl"
        aria-hidden="true"
      />
      <FloralCornerSprig className="pointer-events-none absolute top-4 left-3 w-16 h-16 sm:w-20 sm:h-20 opacity-65" />
      <FloralCornerSprig className="pointer-events-none absolute top-4 right-3 w-16 h-16 sm:w-20 sm:h-20 opacity-65" flip />
      <ButterflyIllustration className="pointer-events-none hidden sm:block absolute bottom-16 left-10 w-12 h-12 opacity-75" />
      <ButterflyIllustration className="pointer-events-none hidden sm:block absolute bottom-20 right-12 w-10 h-10 opacity-70" />

      {/* Top Page Indicator */}
      <div className="relative z-10 w-full max-w-2xl flex items-center justify-between text-xs font-bold text-[#514267]/75">
        <span>Buddy&apos;s Birthday Journey</span>
        <span className="tabular-nums">1/9</span>
      </div>

      {/* Center Content */}
      <div className="relative z-10 w-full max-w-2xl mx-auto text-center flex flex-col items-center">
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55 }}
          className="space-y-1.5 mb-3"
        >
          <h1
            className="font-handwritten text-5xl sm:text-6xl font-bold text-[#514267] tracking-tight"
            style={{ textShadow: '0 0 24px rgba(182, 157, 218, 0.45)' }}
          >
            Hey Buddy! 🐼💜
          </h1>
          <p className="text-sm sm:text-lg text-[#514267]/85 max-w-md mx-auto leading-relaxed">
            Someone special has created a magical little world just for you...
          </p>
        </motion.div>

        {/* Paired Panda Storybook Medallion + Interactive Gift Box */}
        <div className="relative my-2 flex items-center justify-center gap-3 sm:gap-6">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-white p-1.5 shadow-[0_14px_34px_-10px_rgba(81,66,103,0.28)] border border-[#C8B6E2]/70 overflow-hidden shrink-0 -rotate-3"
          >
            <StorybookImage
              src={WELCOME_PANDA_IMG}
              alt="Cute birthday panda holding a lavender gift"
              className="w-full h-full object-cover rounded-[18px]"
              fallback={<PandaIllustration className="w-full h-full" holdingHeart />}
            />
          </motion.div>

          <div className="relative flex items-center justify-center">
            <GiftBoxIllustration isOpen={isOpening} />

            <AnimatePresence>
              {isOpening &&
                BURST_ITEMS.map((item) => (
                  <motion.span
                    key={item.id}
                    initial={{ opacity: 1, scale: 0.4, x: 0, y: 0 }}
                    animate={{ opacity: [1, 1, 0], scale: [0.5, 1.35, 1], x: item.x, y: item.y }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    className="pointer-events-none absolute text-2xl sm:text-3xl select-none z-20"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </motion.span>
                ))}
            </AnimatePresence>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-4 min-h-[52px] px-8 py-3.5 rounded-2xl bg-[#514267] text-white font-semibold text-base tracking-wide animate-glow-soft hover:bg-[#61507B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#514267] transition-colors cursor-pointer disabled:opacity-75 whitespace-nowrap"
        >
          {isOpening ? 'Opening Your Surprise...' : 'Open Your Surprise 🎁'}
        </motion.button>
      </div>

      {/* Bottom Signature */}
      <p className="relative z-10 text-sm font-medium text-[#514267]/75">
        Made with love by your Kothi 🐒
      </p>
    </motion.section>
  );
}
