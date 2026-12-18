import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { burstOpeningCelebration } from '../utils/confetti';
import {
  CrescentMoonAndClouds,
  PandaAndMonkeyDuo,
  StorybookImage,
} from './Illustrations';
import { withBasePath } from '../utils/assets';

interface DreamyFinalePageProps {
  onReplayJourney: () => void;
}

const NIGHT_SKY_IMG = withBasePath(
  'src/assets/images/dreamy_moon_night_sky_1797499417920.jpg'
);
const FRIENDSHIP_IMG = withBasePath(
  'src/assets/images/panda_monkey_friendship_1797499416663.jpg'
);

const STARS = [
  { id: 1, left: '9%', top: '14%', size: 15, delay: '0s' },
  { id: 2, left: '22%', top: '28%', size: 11, delay: '0.7s' },
  { id: 3, left: '37%', top: '11%', size: 16, delay: '1.3s' },
  { id: 4, left: '65%', top: '15%', size: 14, delay: '0.4s' },
  { id: 5, left: '80%', top: '24%', size: 12, delay: '1.1s' },
  { id: 6, left: '90%', top: '14%', size: 15, delay: '0.9s' },
  { id: 7, left: '13%', top: '74%', size: 13, delay: '1.4s' },
  { id: 8, left: '86%', top: '72%', size: 14, delay: '0.5s' },
];

const FLOATING_HEARTS = [
  { id: 1, left: '12%', delay: 0.2, duration: 5.4, icon: '💜' },
  { id: 2, left: '27%', delay: 1.0, duration: 6.1, icon: '❤️' },
  { id: 3, left: '42%', delay: 0.5, duration: 5.7, icon: '✨' },
  { id: 4, left: '63%', delay: 1.3, duration: 5.9, icon: '💜' },
  { id: 5, left: '77%', delay: 0.4, duration: 6.4, icon: '❤️' },
  { id: 6, left: '89%', delay: 1.6, duration: 5.6, icon: '✨' },
];

export function DreamyFinalePage({ onReplayJourney }: DreamyFinalePageProps) {
  return (
    <section
      id="dreamy-finale"
      aria-label="Page 8: Dreamy Starry Finale"
      className="h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 py-5 overflow-y-auto relative bg-gradient-to-b from-[#0E0B26] via-[#1C1642] to-[#2C2058] text-white"
    >
      {/* Dreamy Starry Moon Sky Artwork Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <StorybookImage
          src={NIGHT_SKY_IMG}
          alt="Dreamy lavender starry night sky with crescent moon and clouds"
          className="w-full h-full object-cover opacity-50"
          fallback={
            <div className="w-full h-full flex items-start justify-center pt-6 opacity-80">
              <CrescentMoonAndClouds className="w-64 h-40" />
            </div>
          }
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B26]/55 via-[#18123A]/50 to-[#221948]/85" />
      </div>

      {/* Twinkling Star Sparkles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {STARS.map((star) => (
          <svg
            key={star.id}
            width={star.size}
            height={star.size}
            viewBox="0 0 24 24"
            className="absolute animate-twinkle text-[#FEF3C7]"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
            }}
            fill="currentColor"
          >
            <path d="M12 2L14.3 9.2L21.5 11.5L14.3 13.8L12 21L9.7 13.8L2.5 11.5L9.7 9.2L12 2Z" />
          </svg>
        ))}

        {FLOATING_HEARTS.map((item) => (
          <motion.span
            key={item.id}
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '-15%', opacity: [0, 0.9, 0.8, 0] }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            className="absolute bottom-0 text-xl sm:text-2xl select-none"
            style={{ left: item.left }}
          >
            {item.icon}
          </motion.span>
        ))}
      </div>

      <div className="w-full max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#181238]/65 backdrop-blur-md border border-[#C8B6E2]/35 p-6 sm:p-9 shadow-[0_24px_60px_-15px_rgba(7,4,15,0.75)] flex flex-col items-center space-y-4"
        >
          {/* Glowing Moon + Friendship Storybook Portrait */}
          <div className="relative flex flex-col items-center">
            <CrescentMoonAndClouds className="w-28 h-16 -mb-3 opacity-90" />
            <div className="w-56 sm:w-64 aspect-[4/3] rounded-3xl bg-white/90 p-1.5 shadow-[0_0_38px_rgba(200,182,226,0.45)] border border-[#E9E1F5]/70 overflow-hidden">
              <StorybookImage
                src={FRIENDSHIP_IMG}
                alt="Panda and Monkey best friends holding a glowing purple heart under starry clouds"
                className="w-full h-full object-cover rounded-[18px]"
                fallback={<PandaAndMonkeyDuo className="h-full" />}
              />
            </div>
          </div>

          <h2
            className="font-handwritten text-4xl sm:text-6xl font-bold text-white leading-tight"
            style={{ textShadow: '0 0 28px rgba(200, 182, 226, 0.85)' }}
          >
            Happy Birthday, Buddy! 🐼💜
          </h2>

          <p className="font-handwritten text-2xl sm:text-3xl font-bold text-[#F8EAF3] max-w-xl leading-snug">
            Under every starry sky, through every silly laugh and quiet moment—stay smiling, maa bujji fellow! ❤️
          </p>

          <p className="text-sm sm:text-base font-semibold text-[#C8B6E2]">
            Made with endless love by Your Kothi Prenduu 🐒💜
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => burstOpeningCelebration()}
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#C8B6E2] to-[#F8EAF3] text-[#514267] font-bold text-sm sm:text-base hover:opacity-95 transition-opacity inline-flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              <span>Send Birthday Sparkles ✨</span>
            </button>

            <button
              type="button"
              onClick={onReplayJourney}
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-white/15 border border-white/30 text-white font-semibold text-sm sm:text-base hover:bg-white/25 transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay Magical Journey</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
