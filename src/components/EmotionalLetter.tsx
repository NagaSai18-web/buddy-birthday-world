import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Edit3,
  Eye,
  Heart,
  Mail,
  MailOpen,
  RotateCcw,
  Save,
  Sparkles,
} from 'lucide-react';
import { DEFAULT_LETTER_TEXT } from '../data/quotes';
import { ButterflyIllustration, FloralCornerSprig } from './Illustrations';

interface EmotionalLetterProps {
  letterText: string;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
  onSaveLetter: (text: string) => void;
}

export function EmotionalLetter({
  letterText,
  isOpen,
  onToggleOpen,
  onSaveLetter,
}: EmotionalLetterProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [draft, setDraft] = useState(letterText);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(letterText);
  }, [letterText]);

  const handleSave = () => {
    onSaveLetter(draft);
    setIsEditing(false);
    setIsPreviewing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleResetOriginal = () => {
    setDraft(DEFAULT_LETTER_TEXT);
    onSaveLetter(DEFAULT_LETTER_TEXT);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2400);
  };

  return (
    <section
      id="letter"
      aria-label="Page 5: Emotional Letter"
      className="h-full w-full flex flex-col items-center justify-center px-4 sm:px-6 py-4 overflow-y-auto bg-gradient-to-b from-[#FAF7FD] via-[#E9E1F5]/55 to-[#FAF7FD] relative"
    >
      <div className="w-full max-w-3xl mx-auto text-center relative z-10">
        <h2 className="font-handwritten text-4xl sm:text-5xl font-bold text-[#514267]">
          Something From Kothi&apos;s Heart 💌
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-[#514267]/80 mb-5">
          {isOpen
            ? 'Every word written straight from the heart for Buddy.'
            : 'Tap the lavender envelope to open your personal letter.'}
        </p>

        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => onToggleOpen(true)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Open lavender letter envelope"
              className="relative mx-auto w-full max-w-md rounded-3xl bg-gradient-to-br from-[#E9E1F5] via-[#FFFFFF] to-[#C8B6E2]/70 border-2 border-[#B69DDA] p-8 sm:p-10 shadow-[0_20px_45px_-16px_rgba(81,66,103,0.28)] flex flex-col items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514267] overflow-hidden"
            >
              <FloralCornerSprig className="pointer-events-none absolute top-2 left-2 w-12 h-12 opacity-60" />
              <FloralCornerSprig className="pointer-events-none absolute top-2 right-2 w-12 h-12 opacity-60" flip />

              <div className="relative w-20 h-20 rounded-2xl bg-white/95 border border-[#C8B6E2] flex items-center justify-center text-[#514267] shadow-sm mb-4">
                <Mail className="w-10 h-10 text-[#514267]" />
                <span
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[#B69DDA] border-2 border-white flex items-center justify-center shadow-xs"
                  aria-hidden="true"
                >
                  <Heart className="w-4 h-4 fill-white text-white" />
                </span>
              </div>

              <span className="font-handwritten text-3xl font-bold text-[#514267]">
                For Buddy 🐼💜
              </span>
              <span className="mt-2 text-xs sm:text-sm font-medium text-[#514267]/75">
                Sealed with love by Kothi · Tap to open
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto w-full max-w-2xl rounded-3xl bg-gradient-to-b from-white via-[#FFFDFD] to-[#FAF7FD] border border-[#C8B6E2] p-5 sm:p-7 shadow-[0_24px_54px_-16px_rgba(81,66,103,0.22)] text-left flex flex-col max-h-[64vh]"
            >
              <ButterflyIllustration className="pointer-events-none hidden sm:block absolute -top-4 -left-4 w-10 h-10 opacity-80" />
              {/* Subtle animated hearts inside the letter card */}
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, -6, 0], opacity: [0.55, 0.95, 0.55] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="pointer-events-none absolute -top-3 -right-2 w-8 h-8 rounded-full bg-[#F8EAF3] border border-[#C8B6E2] flex items-center justify-center shadow-xs"
              >
                <Heart className="w-4 h-4 fill-[#B69DDA] text-[#514267]" />
              </motion.span>

              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E9E1F5] shrink-0">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#514267]/80">
                  <MailOpen className="w-4 h-4" />
                  <span>From Kothi&apos;s Heart</span>
                  {savedNotice && (
                    <span className="text-xs font-bold text-[#514267] bg-[#E9E1F5] px-2 py-0.5 rounded-lg">
                      Saved ✓
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {!isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setDraft(letterText);
                          setIsEditing(true);
                          setIsPreviewing(false);
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FAF7FD] border border-[#C8B6E2]/70 text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Letter</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleOpen(false)}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#E9E1F5]/75 text-xs font-semibold text-[#514267] hover:bg-[#C8B6E2]/50 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Close Envelope
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => setIsPreviewing((p) => !p)}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FAF7FD] border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{isPreviewing ? 'Back to Edit' : 'Preview'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleResetOriginal}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#F8EAF3] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSave}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#514267] text-white text-xs font-semibold hover:bg-[#62517C] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDraft(letterText);
                          setIsEditing(false);
                          setIsPreviewing(false);
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#514267]/75 hover:bg-[#E9E1F5]/50 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>

              {isEditing && !isPreviewing ? (
                <textarea
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label="Edit birthday letter"
                  className="flex-1 min-h-[240px] w-full rounded-2xl border border-[#C8B6E2] bg-[#FAF7FD]/65 p-4 text-sm sm:text-base text-[#514267] leading-relaxed focus-visible:outline-2 focus-visible:outline-[#514267] resize-none overflow-y-auto"
                />
              ) : (
                <div className="overflow-y-auto pr-2 px-1 letter-paper-lines whitespace-pre-line font-handwritten text-2xl sm:text-[28px] text-[#514267] leading-[36px]">
                  {isEditing ? draft : letterText}
                  <div className="mt-4 flex items-center justify-end gap-1.5 text-[#B69DDA]" aria-hidden="true">
                    <Sparkles className="w-4 h-4" />
                    <Heart className="w-4 h-4 fill-[#C8B6E2]" />
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
