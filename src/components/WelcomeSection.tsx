import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { CUTE_CORNER_MESSAGES } from '../data/quotes';
import {
  ButterflyIllustration,
  FloralCornerSprig,
  PandaAndMonkeyDuo,
  StorybookImage,
} from './Illustrations';
import { withBasePath } from '../utils/assets';

const TYPEWRITER_MESSAGE =
  'Today is all about you, Buddy. So get comfortable, smile a little, and explore the surprises waiting for you—one magical page at a time.';

const FRIENDSHIP_IMG = withBasePath(
  'src/assets/images/panda_monkey_friendship_1797499416663.jpg'
);

export function WelcomeSection() {
  const [displayedCount, setDisplayedCount] = useState(0);
  const [cuteIndex, setCuteIndex] = useState<number | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayedCount(TYPEWRITER_MESSAGE.length);
      return;
    }

    setDisplayedCount(0);
    const interval = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= TYPEWRITER_MESSAGE.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 26);

    return () => window.clearInterval(interval);
  }, []);

  const isTypingDone = displayedCount >= TYPEWRITER_MESSAGE.length;

  const handleCuteSpark = () => {
    setCuteIndex((prev) =>
      prev === null ? 0 : (prev + 1) % CUTE_CORNER_MESSAGES.length
    );
  };

  return (
    <section
      className="h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 py-4 overflow-y-auto bg-gradient-to-b from-[#E9E1F5]/55 via-[#FAF7FD] to-[#F8EAF3]/45"
      aria-label="Page 2: Magical Introduction"
    >
      <div className="w-full max-w-4xl mx-auto">
        <div className="glass-lavender rounded-3xl p-5 sm:p-8 text-center relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-16 right-8 w-52 h-52 rounded-full bg-[#F8EAF3]/85 blur-2xl"
            aria-hidden="true"
          />
          <FloralCornerSprig className="pointer-events-none absolute top-2 left-2 w-14 h-14 opacity-60" />
          <FloralCornerSprig className="pointer-events-none absolute top-2 right-2 w-14 h-14 opacity-60" flip />
          <ButterflyIllustration className="pointer-events-none hidden sm:block absolute bottom-4 left-6 w-11 h-11 opacity-80" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Panda & Monkey Friendship Storybook Card */}
            <button
              type="button"
              onClick={handleCuteSpark}
              aria-label="Tap Panda and Kothi for a cute birthday note"
              className="group cursor-pointer rounded-3xl p-1 focus-visible:outline-2 focus-visible:outline-[#514267]"
            >
              <div className="relative mx-auto w-56 sm:w-64 aspect-[4/3] rounded-3xl bg-white p-1.5 shadow-[0_14px_34px_-12px_rgba(81,66,103,0.28)] border border-[#C8B6E2]/70 overflow-hidden transition-transform group-hover:scale-[1.03]">
                <StorybookImage
                  src={FRIENDSHIP_IMG}
                  alt="Cute panda and monkey holding a glowing purple heart together"
                  className="w-full h-full object-cover rounded-[18px]"
                  fallback={<PandaAndMonkeyDuo className="h-full" />}
                />
              </div>
            </button>

            <h1 className="mt-3 font-handwritten text-4xl sm:text-5xl font-bold text-[#514267] leading-tight max-w-3xl">
              Welcome to Your Little World, Buddy! 🐼
            </h1>

            <p className="mt-1.5 text-sm sm:text-base text-[#514267]/85 max-w-xl leading-relaxed">
              A tiny universe filled with surprises, smiles, memories and lots of love from Kothi.
            </p>

            <div className="mt-4 w-full max-w-2xl rounded-2xl bg-[#FAF7FD]/90 border border-[#C8B6E2]/50 px-5 py-3.5 sm:px-6 sm:py-4">
              <p className="text-sm sm:text-base text-[#514267] font-medium leading-relaxed min-h-[2.75rem]">
                {TYPEWRITER_MESSAGE.slice(0, displayedCount)}
                {!isTypingDone && (
                  <span
                    className="inline-block w-0.5 h-4 bg-[#514267] ml-1 align-middle animate-pulse"
                    aria-hidden="true"
                  />
                )}
              </p>
            </div>

            <div className="mt-3.5 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={handleCuteSpark}
                className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#E9E1F5]/80 hover:bg-[#C8B6E2]/55 text-xs sm:text-sm font-semibold text-[#514267] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tap for a Little Smile Note</span>
              </button>

              <AnimatePresence mode="wait">
                {cuteIndex !== null && (
                  <motion.p
                    key={cuteIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267]"
                  >
                    &ldquo;{CUTE_CORNER_MESSAGES[cuteIndex]}&rdquo;
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
