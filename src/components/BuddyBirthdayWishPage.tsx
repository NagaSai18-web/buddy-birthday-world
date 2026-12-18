import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Heart,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { burstGrandFireworks, burstOpeningCelebration } from '../utils/confetti';
import {
  ButterflyIllustration,
  FloralCornerSprig,
  Realistic3DBirthdayCake,
} from './Illustrations';

interface BuddyBirthdayWishPageProps {
  portraitUrl: string | null;
  wishMade: boolean;
  onUploadPortrait: (file: File) => Promise<void>;
  onDeletePortrait: () => Promise<void>;
  onMakeWish: () => void;
  onResetWish: () => void;
  onGoToFireworks: () => void;
}

const ACCEPTED_MIME = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const SOFT_HEARTS = [
  { id: 1, pos: '-top-3 -left-2', delay: 0, size: 'w-4 h-4', tint: 'text-[#C8B6E2] fill-[#C8B6E2]' },
  { id: 2, pos: '-top-2 right-3', delay: 0.7, size: 'w-3.5 h-3.5', tint: 'text-[#F3B6D2] fill-[#F3B6D2]' },
  { id: 3, pos: 'top-1/2 -left-3', delay: 1.2, size: 'w-3.5 h-3.5', tint: 'text-[#B69DDA] fill-[#B69DDA]' },
  { id: 4, pos: 'bottom-6 -right-3', delay: 0.5, size: 'w-4 h-4', tint: 'text-[#F3B6D2] fill-[#F3B6D2]' },
  { id: 5, pos: '-bottom-2 left-8', delay: 1.4, size: 'w-3.5 h-3.5', tint: 'text-[#C8B6E2] fill-[#C8B6E2]' },
];

const WISH_SPARKLES = [
  { id: 1, icon: '✨', x: -95, y: -60 },
  { id: 2, icon: '💜', x: 95, y: -65 },
  { id: 3, icon: '💖', x: -110, y: 10 },
  { id: 4, icon: '✨', x: 115, y: 5 },
  { id: 5, icon: '🐼', x: 0, y: -85 },
];

export function BuddyBirthdayWishPage({
  portraitUrl,
  wishMade,
  onUploadPortrait,
  onDeletePortrait,
  onMakeWish,
  onResetWish,
  onGoToFireworks,
}: BuddyBirthdayWishPageProps) {
  const [extinguished, setExtinguished] = useState(wishMade);
  const [sparkling, setSparkling] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (file?: File | null) => {
    if (!file) return;
    setUploadError(null);
    const extOk = /\.(jpe?g|png|webp)$/i.test(file.name);
    if (!ACCEPTED_MIME.includes(file.type.toLowerCase()) && !extOk) {
      setUploadError('Please pick a JPG, PNG, or WEBP photograph.');
      return;
    }
    await onUploadPortrait(file);
  };

  const handleMakeWish = () => {
    if (extinguished) return;
    setExtinguished(true);
    setSparkling(true);
    onMakeWish();
    burstGrandFireworks();
    window.setTimeout(() => {
      burstOpeningCelebration();
      setSparkling(false);
    }, 900);
  };

  const handleRelight = () => {
    setExtinguished(false);
    setSparkling(false);
    onResetWish();
  };

  return (
    <section
      id="birthday-wish"
      aria-label="A Birthday Wish Just for You"
      className="h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 py-3 sm:py-4 overflow-y-auto bg-gradient-to-br from-[#FAF7FD] via-[#F8EAF3]/60 to-[#E9E1F5]/75 relative"
    >
      {/* Subtle Background Decorations */}
      <FloralCornerSprig className="pointer-events-none hidden sm:block absolute top-3 left-3 w-16 h-16 opacity-50" />
      <FloralCornerSprig className="pointer-events-none hidden sm:block absolute top-3 right-3 w-16 h-16 opacity-50" flip />
      <ButterflyIllustration className="pointer-events-none hidden md:block absolute bottom-6 left-8 w-10 h-10 opacity-70" />

      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          void handleFileChange(file);
          e.target.value = '';
        }}
      />

      <div
        className={`w-full mx-auto relative z-10 flex flex-col items-center transition-all duration-300 ${
          portraitUrl ? 'max-w-4xl' : 'max-w-2xl'
        }`}
      >
        {/* Page Header */}
        <div className="text-center mb-3 sm:mb-4">
          <h2 className="font-handwritten text-3xl sm:text-5xl font-bold text-[#514267] leading-tight">
            A Birthday Wish Just for You! 🐼❤️
          </h2>
          <p className="mt-1 text-xs sm:text-base font-medium text-[#514267]/85">
            Osey Buddy, make a wish! Close your eyes and blow the candles! 🎂
          </p>
        </div>

        {/* Main Pleasant Celebration Card */}
        <div className="w-full glass-lavender rounded-3xl p-5 sm:p-7 relative overflow-hidden">
          {/* Discreet Corner Photo Action (keeps the birthday layout serene & uncluttered) */}
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title={portraitUrl ? "Change Buddy's photo" : "Add Buddy's photo"}
              aria-label={portraitUrl ? "Change Buddy's photo" : "Add Buddy's photo"}
              className="h-8 px-2.5 rounded-full bg-white/75 hover:bg-white border border-[#C8B6E2]/60 text-[11px] font-medium text-[#514267]/80 hover:text-[#514267] inline-flex items-center gap-1 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{portraitUrl ? 'Change Pic' : 'Add Pic'}</span>
            </button>

            {portraitUrl && (
              <button
                type="button"
                onClick={() => void onDeletePortrait()}
                title="Remove photo from this slide"
                aria-label="Remove photo from this slide"
                className="h-8 w-8 rounded-full bg-white/75 hover:bg-rose-50 border border-[#C8B6E2]/60 text-[#514267]/70 hover:text-rose-600 inline-flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {uploadError && (
            <p className="mb-3 text-center text-xs font-medium text-rose-700" role="alert">
              {uploadError}
            </p>
          )}

          <div
            className={
              portraitUrl
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-center pt-3 sm:pt-1'
                : 'flex flex-col items-center text-center pt-2'
            }
          >
            {/* LEFT (only when Buddy's real photograph is present): Soft Glowing Halo Portrait */}
            {portraitUrl && (
              <div className="flex flex-col items-center justify-center">
                <div className="relative inline-flex items-center justify-center">
                  {/* Soft Dreamy Lavender Halo */}
                  <motion.div
                    animate={{ scale: [0.97, 1.04, 0.97], opacity: [0.55, 0.85, 0.55] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#C8B6E2]/65 via-[#F8EAF3]/85 to-[#B69DDA]/60 blur-xl"
                    aria-hidden="true"
                  />

                  {/* Delicate Borderless Floating Hearts Around Glow */}
                  {SOFT_HEARTS.map((h) => (
                    <motion.span
                      key={h.id}
                      aria-hidden="true"
                      animate={{ y: [0, -6, 0], opacity: [0.7, 1, 0.7] }}
                      transition={{
                        duration: 2.8,
                        delay: h.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className={`pointer-events-none absolute ${h.pos} z-20 drop-shadow-xs`}
                    >
                      <Heart className={`${h.size} ${h.tint}`} />
                    </motion.span>
                  ))}

                  {/* Seamless Pearlescent Frame Adapting Naturally to Her Photo */}
                  <div className="relative z-10 rounded-[1.6rem] bg-white/95 p-2 border border-[#D8C9EE] shadow-[0_16px_38px_-14px_rgba(81,66,103,0.28)]">
                    <img
                      src={portraitUrl}
                      alt="Buddy's birthday portrait"
                      className="block max-w-[220px] sm:max-w-[250px] max-h-[240px] sm:max-h-[280px] w-auto h-auto object-contain rounded-[1.15rem]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <p className="mt-2.5 font-handwritten text-xl sm:text-2xl font-bold text-[#514267]/90">
                  Our Bujji Panda 🐼💜
                </p>
              </div>
            )}

            {/* 3D Realistic Birthday Cake + Wish Interaction */}
            <div className="flex flex-col items-center text-center relative">
              <div className="relative flex items-center justify-center">
                {!portraitUrl && (
                  <>
                    <motion.div
                      animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.45, 0.75, 0.45] }}
                      transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#C8B6E2]/50 via-[#F8EAF3]/75 to-[#B69DDA]/45 blur-2xl"
                      aria-hidden="true"
                    />
                    {SOFT_HEARTS.slice(0, 4).map((h) => (
                      <motion.span
                        key={h.id}
                        aria-hidden="true"
                        animate={{ y: [0, -7, 0], opacity: [0.65, 1, 0.65] }}
                        transition={{
                          duration: 2.9,
                          delay: h.delay,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className={`pointer-events-none absolute ${h.pos} z-10`}
                      >
                        <Heart className={`${h.size} ${h.tint}`} />
                      </motion.span>
                    ))}
                  </>
                )}

                <Realistic3DBirthdayCake candlesLit={!extinguished} />

                <AnimatePresence>
                  {sparkling &&
                    WISH_SPARKLES.map((sp) => (
                      <motion.span
                        key={sp.id}
                        initial={{ opacity: 1, scale: 0.4, x: 0, y: 0 }}
                        animate={{ opacity: [1, 1, 0], scale: [0.6, 1.4, 1], x: sp.x, y: sp.y }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="pointer-events-none absolute text-2xl select-none z-20"
                        aria-hidden="true"
                      >
                        {sp.icon}
                      </motion.span>
                    ))}
                </AnimatePresence>
              </div>

              <p className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267] -mt-1">
                Happiest Birthday, Buddy! 🐼❤️
              </p>

              <AnimatePresence mode="wait">
                {!extinguished ? (
                  <motion.div
                    key="wish-prompt"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="mt-3 flex flex-col items-center gap-2"
                  >
                    <motion.button
                      type="button"
                      onClick={handleMakeWish}
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      className="min-h-[50px] px-7 py-3 rounded-2xl bg-[#514267] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_-8px_rgba(81,66,103,0.45)] hover:bg-[#62517C] transition-colors inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Make a Wish ✨</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="wish-revealed"
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-3 flex flex-col items-center space-y-3"
                  >
                    <div className="rounded-2xl bg-white/85 border border-[#C8B6E2] px-4 py-2.5 shadow-xs">
                      <p className="font-handwritten text-2xl sm:text-3xl font-bold text-[#514267] leading-snug">
                        May all your little dreams come true, maa bujji panda! ❤️
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <motion.button
                        type="button"
                        onClick={onGoToFireworks}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-gradient-to-r from-[#514267] via-[#755A9B] to-[#9E7EC9] text-white font-bold text-sm sm:text-base shadow-lg hover:opacity-95 inline-flex items-center gap-2 cursor-pointer"
                      >
                        <span>One Last Surprise ❤️</span>
                      </motion.button>

                      <button
                        type="button"
                        onClick={handleRelight}
                        className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Relight</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
