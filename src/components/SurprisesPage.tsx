import { useState } from 'react';
import { Gift, Sparkles } from 'lucide-react';
import { FlipCardsSection } from './FlipCardsSection';
import { ScratchCouponsSection } from './ScratchCouponsSection';
import { ButterflyIllustration, FloralCornerSprig } from './Illustrations';

interface SurprisesPageProps {
  flippedIds: number[];
  scratchedIds: number[];
  onToggleFlipCard: (id: number) => void;
  onFlipAllCards: () => void;
  onResetFlipCards: () => void;
  onRevealCoupon: (id: number) => void;
  onResetCoupons: () => void;
}

export function SurprisesPage({
  flippedIds,
  scratchedIds,
  onToggleFlipCard,
  onFlipAllCards,
  onResetFlipCards,
  onRevealCoupon,
  onResetCoupons,
}: SurprisesPageProps) {
  const [activeTab, setActiveTab] = useState<'cards' | 'coupons'>('cards');

  return (
    <section
      id="surprises"
      aria-label="Page 7: Flip Cards and Scratch Coupons"
      className="h-full w-full overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 bg-gradient-to-b from-[#FAF7FD] via-[#E9E1F5]/45 to-[#F8EAF3]/55 relative"
    >
      <FloralCornerSprig className="pointer-events-none hidden sm:block absolute top-2 left-2 w-14 h-14 opacity-50" />
      <FloralCornerSprig className="pointer-events-none hidden sm:block absolute top-2 right-2 w-14 h-14 opacity-50" flip />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-handwritten text-3xl sm:text-5xl font-bold text-[#514267]">
                Little Birthday Treats &amp; Cards 🎁
              </h2>
              <ButterflyIllustration className="hidden md:block w-8 h-8" />
            </div>
            <p className="text-xs sm:text-sm text-[#514267]/80">
              Six cute flip cards from the heart and six scratch-off gift coupons from Kothi.
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-xl bg-[#E9E1F5]/80 border border-[#C8B6E2]/65 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('cards')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                activeTab === 'cards'
                  ? 'bg-white text-[#514267] shadow-xs'
                  : 'text-[#514267]/75 hover:text-[#514267]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>6 Flip Cards ({flippedIds.length}/6)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('coupons')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                activeTab === 'coupons'
                  ? 'bg-white text-[#514267] shadow-xs'
                  : 'text-[#514267]/75 hover:text-[#514267]'
              }`}
            >
              <Gift className="w-3.5 h-3.5" />
              <span>6 Coupons ({scratchedIds.length}/6)</span>
            </button>
          </div>
        </div>

        {activeTab === 'cards' ? (
          <FlipCardsSection
            flippedIds={flippedIds}
            onToggleCard={onToggleFlipCard}
            onFlipAll={onFlipAllCards}
            onResetCards={onResetFlipCards}
          />
        ) : (
          <ScratchCouponsSection
            scratchedIds={scratchedIds}
            onRevealCoupon={onRevealCoupon}
            onResetCoupons={onResetCoupons}
          />
        )}
      </div>
    </section>
  );
}
