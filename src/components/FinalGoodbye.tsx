import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { PandaIllustration } from './Illustrations';

interface FinalGoodbyeProps {
  onReplayJourney: () => void;
}

export function FinalGoodbye({ onReplayJourney }: FinalGoodbyeProps) {
  return (
    <footer className="py-16 sm:py-24 px-4 sm:px-6 pb-28 sm:pb-24 relative z-10 bg-gradient-to-b from-[#E9E1F5]/55 via-[#F8EAF3]/60 to-[#E9E1F5]">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-lavender rounded-3xl p-7 sm:p-12 flex flex-col items-center space-y-5"
        >
          <PandaIllustration className="w-32 h-32 sm:w-40 sm:h-40" holdingHeart />

          <h2 className="font-handwritten text-3xl sm:text-5xl font-bold text-[#514267] leading-tight">
            THE END OF THIS LITTLE SURPRISE... BUT NEVER THE END OF THE SMILES! 💜
          </h2>

          <p className="font-handwritten text-3xl sm:text-4xl font-bold text-[#514267]">
            Happy Birthday, Buddy! 🐼
          </p>

          <p className="text-base sm:text-lg font-medium text-[#514267]/85">
            Keep shining. Keep smiling. Keep being YOU.
          </p>

          <p className="text-sm sm:text-base font-semibold text-[#514267]/80">
            Made with endless love by Kothi 🐒
          </p>

          <button
            type="button"
            onClick={onReplayJourney}
            className="mt-4 min-h-[52px] px-7 py-3.5 rounded-2xl bg-[#514267] text-white font-semibold text-sm sm:text-base hover:bg-[#62517C] transition-colors inline-flex items-center gap-2 cursor-pointer shadow-md"
          >
            <RotateCcw className="w-4 h-4" />
            <span>REPLAY YOUR MAGICAL JOURNEY ✨</span>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
