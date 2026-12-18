import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';
import { CUTE_CORNER_MESSAGES } from '../data/quotes';
import {
  ButterflyIllustration,
  MonkeyIllustration,
  PandaIllustration,
} from './Illustrations';

const INTERACTIVE_TILES = [
  {
    id: 'panda',
    label: 'Tap Little Panda',
    messageIndex: 0,
  },
  {
    id: 'heart',
    label: 'Tap Glowing Heart',
    messageIndex: 1,
  },
  {
    id: 'butterfly',
    label: 'Tap Fluttering Butterfly',
    messageIndex: 2,
  },
  {
    id: 'monkey',
    label: 'Tap Playful Kothi',
    messageIndex: 3,
  },
  {
    id: 'star',
    label: 'Tap Wishing Star',
    messageIndex: 4,
  },
];

export function CuteCorner() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [tapCount, setTapCount] = useState<number>(0);
  const [lastTappedId, setLastTappedId] = useState<string | null>(null);

  const handleTileTap = (id: string, messageIndex: number) => {
    setActiveIndex(messageIndex);
    setTapCount((c) => c + 1);
    setLastTappedId(id);
  };

  return (
    <section
      id="cute-corner"
      className="py-16 sm:py-24 px-4 sm:px-6 relative z-10 bg-gradient-to-b from-[#FAF7FD] via-[#F8EAF3]/55 to-[#FAF7FD]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-handwritten text-4xl sm:text-5xl font-bold text-[#514267]">
            Little Things That Remind Me of You 🧸
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#514267]/80">
            Tap any cute character, butterfly, heart, or star for an instant little smile.
          </p>
        </div>

        {/* Interactive Elements Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          {INTERACTIVE_TILES.map((tile) => {
            const isSelected = lastTappedId === tile.id;

            return (
              <motion.button
                key={tile.id}
                type="button"
                onClick={() => handleTileTap(tile.id, tile.messageIndex)}
                whileHover={{ y: -4, scale: 1.02 }}
                whileTap={{ scale: 0.94 }}
                className={`glass-lavender rounded-3xl p-4 min-h-[156px] flex flex-col items-center justify-between gap-2 cursor-pointer transition-all focus-visible:outline-2 focus-visible:outline-[#514267] ${
                  isSelected ? 'ring-2 ring-[#514267] bg-white' : 'hover:bg-white/95'
                }`}
              >
                <div className="flex-1 flex items-center justify-center">
                  {tile.id === 'panda' && (
                    <PandaIllustration className="w-20 h-20" holdingHeart />
                  )}
                  {tile.id === 'monkey' && (
                    <MonkeyIllustration className="w-20 h-20" />
                  )}
                  {tile.id === 'butterfly' && (
                    <ButterflyIllustration className="w-16 h-16" />
                  )}
                  {tile.id === 'heart' && (
                    <motion.div
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                      className="w-16 h-16 rounded-2xl bg-[#F8EAF3] border border-[#C8B6E2] flex items-center justify-center text-[#514267]"
                    >
                      <Heart className="w-8 h-8 fill-[#B69DDA] text-[#514267]" />
                    </motion.div>
                  )}
                  {tile.id === 'star' && (
                    <motion.div
                      animate={{ rotate: [0, 8, -8, 0] }}
                      transition={{ duration: 2.6, repeat: Infinity }}
                      className="w-16 h-16 rounded-2xl bg-[#E9E1F5] border border-[#C8B6E2] flex items-center justify-center text-[#514267]"
                    >
                      <Star className="w-8 h-8 fill-[#C8B6E2] text-[#514267]" />
                    </motion.div>
                  )}
                </div>

                <span className="text-xs font-semibold text-[#514267] whitespace-nowrap">
                  {tile.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Message Banner + Surprise Button */}
        <div className="glass-lavender rounded-3xl p-6 sm:p-8 text-center max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeIndex}-${tapCount}`}
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <p className="font-handwritten text-3xl sm:text-4xl font-bold text-[#514267] leading-snug">
                &ldquo;{CUTE_CORNER_MESSAGES[activeIndex]}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                const next = (activeIndex + 1) % CUTE_CORNER_MESSAGES.length;
                setActiveIndex(next);
                setTapCount((c) => c + 1);
                setLastTappedId(INTERACTIVE_TILES[next].id);
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Surprise Message</span>
            </button>

            {tapCount > 0 && (
              <span className="text-xs font-medium text-[#514267]/70 tabular-nums">
                Smiles sparked: {tapCount} 💜
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
