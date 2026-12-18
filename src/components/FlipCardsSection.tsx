import { motion } from 'framer-motion';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { FLIP_CARDS } from '../data/quotes';
import { FlipCardArtwork } from './Illustrations';

interface FlipCardsSectionProps {
  flippedIds: number[];
  onToggleCard: (id: number) => void;
  onFlipAll: () => void;
  onResetCards: () => void;
}

export function FlipCardsSection({
  flippedIds,
  onToggleCard,
  onFlipAll,
  onResetCards,
}: FlipCardsSectionProps) {
  const allFlipped = flippedIds.length >= FLIP_CARDS.length;

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="text-xs sm:text-sm font-medium text-[#514267]/80 tabular-nums">
          Tap each card to flip and read a special reason Buddy is one in a million ({flippedIds.length}/6 flipped)
        </p>

        <div className="flex items-center gap-2">
          {!allFlipped && (
            <button
              type="button"
              onClick={onFlipAll}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#E9E1F5] hover:bg-[#C8B6E2]/60 text-xs font-semibold text-[#514267] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Flip All</span>
            </button>
          )}
          {flippedIds.length > 0 && (
            <button
              type="button"
              onClick={onResetCards}
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white border border-[#C8B6E2] hover:bg-[#E9E1F5]/60 text-xs font-semibold text-[#514267] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {FLIP_CARDS.map((card) => {
          const isFlipped = flippedIds.includes(card.id);

          return (
            <div key={card.id} className="perspective-1000 h-56 sm:h-60">
              <motion.button
                type="button"
                onClick={() => onToggleCard(card.id)}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.55, type: 'spring', stiffness: 220, damping: 22 }}
                whileHover={{ y: -3 }}
                aria-pressed={isFlipped}
                aria-label={`${card.frontTitle} — ${isFlipped ? 'showing message' : 'tap to flip'}`}
                className="relative w-full h-full transform-style-3d cursor-pointer text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#514267] rounded-3xl"
              >
                {/* Card Front */}
                <div
                  className={`absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br ${card.accentBg} border border-[#C8B6E2]/80 p-5 shadow-[0_12px_28px_-10px_rgba(81,66,103,0.16)] flex flex-col items-center justify-between`}
                >
                  <span className="text-[11px] font-bold text-[#514267]/60 tabular-nums">
                    Card {card.id} · {card.frontHint}
                  </span>

                  <div className="flex items-center justify-center">
                    <FlipCardArtwork id={card.id} />
                  </div>

                  <h3 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267]">
                    {card.frontTitle}
                  </h3>
                </div>

                {/* Card Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-[#514267] via-[#665382] to-[#7A629B] border border-[#C8B6E2]/50 p-5 text-white shadow-[0_16px_34px_-10px_rgba(81,66,103,0.38)] flex flex-col items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-[#F8EAF3] text-[#F8EAF3]" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-handwritten text-2xl sm:text-3xl font-bold text-[#F8EAF3]">
                      {card.backTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                      {card.backMessage}
                    </p>
                  </div>

                  <span className="text-[11px] font-medium text-[#E9E1F5]/80">
                    Tap to flip back
                  </span>
                </div>
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
