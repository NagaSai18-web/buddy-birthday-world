import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';

interface PageFooterNavProps {
  currentPage: number;
  totalPages: number;
  onBack: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  lockedHint?: string;
}

export function PageFooterNav({
  currentPage,
  totalPages,
  onBack,
  onNext,
  nextLabel = 'Next',
  nextDisabled = false,
  lockedHint,
}: PageFooterNavProps) {
  return (
    <footer className="shrink-0 z-30 bg-white/88 backdrop-blur-md border-t border-[#C8B6E2]/50 px-4 sm:px-6 py-2.5">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#C8B6E2] text-[#514267] text-xs sm:text-sm font-semibold hover:bg-[#E9E1F5]/65 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Page Progress Indicator */}
        <div className="flex flex-col items-center justify-center min-w-0">
          <span className="text-xs sm:text-sm font-bold text-[#514267] tabular-nums">
            {currentPage}/{totalPages}
          </span>
          {lockedHint && nextDisabled && (
            <span className="text-[11px] font-medium text-[#514267]/75 truncate max-w-[160px] sm:max-w-xs">
              {lockedHint}
            </span>
          )}
        </div>

        {/* Next Button */}
        {onNext ? (
          <button
            type="button"
            onClick={onNext}
            disabled={nextDisabled}
            title={nextDisabled && lockedHint ? lockedHint : undefined}
            className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              nextDisabled
                ? 'bg-[#E9E1F5] text-[#514267]/50 border border-[#C8B6E2]/60 cursor-not-allowed'
                : 'bg-[#514267] text-white hover:bg-[#62517C] shadow-sm cursor-pointer'
            }`}
          >
            <span>{nextLabel}</span>
            {nextDisabled ? (
              <Lock className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <ArrowRight className="w-4 h-4 shrink-0" />
            )}
          </button>
        ) : (
          <div className="w-[84px] shrink-0" aria-hidden="true" />
        )}
      </div>
    </footer>
  );
}
