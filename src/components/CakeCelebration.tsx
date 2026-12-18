import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cake, RotateCcw, Sparkles } from 'lucide-react';
import { burstGrandFireworks } from '../utils/confetti';
import { FireworksVideoLayer } from './FireworksVideoLayer';
import {
  BirthdayCakeIllustration,
  ButterflyIllustration,
  FloralCornerSprig,
  PartyBuntingGarland,
} from './Illustrations';

interface CakeCelebrationProps {
  candlesBlown: boolean;
  onBlowCandles: () => void;
  onRelightCandles: () => void;
  onReplayJourney?: () => void;
}

export function CakeCelebration({
  candlesBlown,
  onBlowCandles,
  onRelightCandles,
  onReplayJourney,
}: CakeCelebrationProps) {
  // Always start on the cake view when opening this page so Buddy can blow the candles fresh
  const [candlesExtinguished, setCandlesExtinguished] = useState(false);
  const [showFireworksStage, setShowFireworksStage] = useState(false);
  const [playKey, setPlayKey] = useState(0);

  const handleBlow = () => {
    setCandlesExtinguished(true);
    onBlowCandles();
    burstGrandFireworks();

    // Brief 500ms beat to watch the candle flames go out, then full fireworks video + bursts
    window.setTimeout(() => {
      setShowFireworksStage(true);
      setPlayKey((k) => k + 1);
    }, 500);
  };

  const handleReplayFireworks = () => {
    setShowFireworksStage(true);
    setPlayKey((k) => k + 1);
    burstGrandFireworks();
  };

  const handleRelight = () => {
    setCandlesExtinguished(false);
    setShowFireworksStage(false);
    onRelightCandles();
  };

  return (
    <section
      id="celebration"
      aria-label="Page 6: Birthday Celebration"
      className={`h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 py-4 overflow-hidden relative transition-colors duration-700 ${
        showFireworksStage
          ? 'bg-[#07040E] text-white'
          : 'bg-gradient-to-b from-[#FAF7FD] via-[#E9E1F5]/70 to-[#F8EAF3]/75 text-[#514267]'
      }`}
    >
      {/* Preloaded Full-Screen Fireworks Video Layer (reveals right after blowing candles) */}
      <FireworksVideoLayer
        active={showFireworksStage}
        isMuted={true}
        playKey={playKey}
        positionMode="absolute"
      />

      <div className="w-full max-w-3xl mx-auto relative z-30 text-center">
        <AnimatePresence mode="wait">
          {!showFireworksStage ? (
            <motion.div
              key="cake-card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4 }}
              className="glass-lavender rounded-3xl p-5 sm:p-8 lg:p-10 text-center relative overflow-hidden"
            >
              <PartyBuntingGarland className="w-full max-w-md mx-auto h-10 -mt-2 mb-1 opacity-90" />
              <FloralCornerSprig className="pointer-events-none hidden sm:block absolute bottom-2 left-2 w-14 h-14 opacity-55" />
              <FloralCornerSprig className="pointer-events-none hidden sm:block absolute bottom-2 right-2 w-14 h-14 opacity-55" flip />
              <ButterflyIllustration className="pointer-events-none hidden sm:block absolute top-8 right-6 w-10 h-10 opacity-80" />

              <h2 className="font-handwritten text-4xl sm:text-5xl font-bold text-[#514267]">
                HAPPY BIRTHDAY, BUDDY! 🐼💜
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#514267]/80 max-w-xl mx-auto">
                Close your eyes, make your sweetest birthday wish, and blow out the candles!
              </p>

              <div className="my-4">
                <BirthdayCakeIllustration candlesLit={!candlesExtinguished} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleBlow}
                  disabled={candlesExtinguished}
                  className="min-h-[50px] px-7 py-3 rounded-2xl bg-[#514267] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_-8px_rgba(81,66,103,0.45)] hover:bg-[#62517C] transition-all inline-flex items-center gap-2 cursor-pointer disabled:opacity-80"
                >
                  <Sparkles className="w-5 h-5" />
                  <span>
                    {candlesExtinguished
                      ? 'Launching Fireworks...'
                      : 'MAKE A WISH & BLOW THE CANDLES ✨'}
                  </span>
                </button>

                {candlesBlown && !candlesExtinguished && (
                  <button
                    type="button"
                    onClick={handleReplayFireworks}
                    className="min-h-[50px] px-5 py-3 rounded-2xl bg-white border border-[#C8B6E2] text-[#514267] font-semibold text-sm hover:bg-[#E9E1F5] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Watch Fireworks 🎆</span>
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="fireworks-centerpiece"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col items-center justify-center py-8 px-4"
            >
              {/* Happy Birthday glowing right in the middle of the fireworks */}
              <motion.h2
                animate={{
                  scale: [1, 1.03, 1],
                  textShadow: [
                    '0 0 24px rgba(200,182,226,0.9), 0 4px 18px rgba(0,0,0,0.95)',
                    '0 0 44px rgba(255,182,213,1), 0 4px 22px rgba(0,0,0,0.95)',
                    '0 0 24px rgba(200,182,226,0.9), 0 4px 18px rgba(0,0,0,0.95)',
                  ],
                }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="font-handwritten text-5xl sm:text-7xl font-bold text-white leading-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              >
                HAPPY BIRTHDAY, BUDDY! 🐼💜
              </motion.h2>

              <p className="mt-3 text-sm sm:text-lg font-medium text-[#F8EAF3] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] max-w-md">
                Yay!! Your wish is flying to the stars! May every dream shine as bright as these fireworks ✨
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReplayFireworks}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-semibold hover:bg-white/30 inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Replay Fireworks 🎆</span>
                </button>
                <button
                  type="button"
                  onClick={handleRelight}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-black/45 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-semibold hover:bg-black/65 inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
                >
                  <Cake className="w-4 h-4" />
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Blow Candles Again</span>
                </button>
                {onReplayJourney && (
                  <button
                    type="button"
                    onClick={onReplayJourney}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-[#C8B6E2] to-[#F8EAF3] text-[#514267] text-xs sm:text-sm font-bold hover:opacity-95 inline-flex items-center gap-1.5 cursor-pointer shadow-lg"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay Journey ✨</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
