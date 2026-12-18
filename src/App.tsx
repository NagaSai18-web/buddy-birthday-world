import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BALLOON_QUOTES, DEFAULT_LETTER_TEXT, FLIP_CARDS } from './data/quotes';
import type {
  GalleryCategory,
  MemoryEntry,
  MemoryEntryView,
  PhotoView,
} from './types';
import {
  BUDDY_PORTRAIT_ID,
  deleteBuddyPortraitPhoto,
  deletePhoto,
  deleteStoredAudio,
  getAllMemories,
  getAllPhotos,
  getBuddyPortraitPhoto,
  getStoredAudio,
  saveBuddyPortraitPhoto,
  saveMemory,
  savePhoto,
  saveStoredAudio,
} from './utils/db';
import { FloatingParticles } from './components/FloatingParticles';
import { OpeningScreen } from './components/OpeningScreen';
import { Navbar } from './components/Navbar';
import { PageFooterNav } from './components/PageFooterNav';
import { WelcomeSection } from './components/WelcomeSection';
import { PhotoMemoriesPage } from './components/PhotoMemoriesPage';
import { BalloonBlast } from './components/BalloonBlast';
import { EmotionalLetter } from './components/EmotionalLetter';
import { CakeCelebration } from './components/CakeCelebration';
import { SurprisesPage } from './components/SurprisesPage';
import { BuddyBirthdayWishPage } from './components/BuddyBirthdayWishPage';
import { DreamyFinalePage } from './components/DreamyFinalePage';
import { MusicPlayer } from './components/MusicPlayer';
import { KothiStudioModal, type StudioTab } from './components/KothiStudioModal';

const LS_PAGE = 'buddy_current_page_v1';
const LS_MAX_PAGE = 'buddy_max_unlocked_page_v1';
const LS_POPPED = 'buddy_popped_balloons_6_v1';
const LS_LETTER = 'buddy_kothi_letter_v1';
const LS_LETTER_OPENED = 'buddy_letter_opened_v1';
const LS_WISH_MADE = 'buddy_wish_page_candles_v1';
const LS_CANDLES = 'buddy_candles_blown_v1';
const LS_FLIPPED = 'buddy_flipped_cards_v1';
const LS_SCRATCHED = 'buddy_scratched_coupons_v1';
const LS_VOLUME = 'buddy_music_volume_v1';

const TOTAL_PAGES = 9;

function readLocalJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(() => {
    const saved = readLocalJson<number>(LS_PAGE, 1);
    return saved >= 1 ? Math.min(TOTAL_PAGES, saved) : 1;
  });
  const [maxUnlockedPage, setMaxUnlockedPage] = useState<number>(() => {
    const saved = readLocalJson<number>(LS_MAX_PAGE, 1);
    return saved >= 1 ? Math.min(TOTAL_PAGES, saved) : 1;
  });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [studioOpen, setStudioOpen] = useState(false);
  const [studioInitialTab, setStudioInitialTab] = useState<StudioTab>('photos');

  const [photos, setPhotos] = useState<PhotoView[]>([]);
  const [buddyPortraitUrl, setBuddyPortraitUrl] = useState<string | null>(null);
  const [memories, setMemories] = useState<MemoryEntryView[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [trackTitle, setTrackTitle] = useState<string | null>(null);
  const [musicStartKey, setMusicStartKey] = useState(0);

  const [poppedIds, setPoppedIds] = useState<number[]>(() =>
    readLocalJson<number[]>(LS_POPPED, [])
  );
  const [letterText, setLetterText] = useState<string>(() => {
    try {
      return localStorage.getItem(LS_LETTER) || DEFAULT_LETTER_TEXT;
    } catch {
      return DEFAULT_LETTER_TEXT;
    }
  });
  const [letterOpen, setLetterOpen] = useState<boolean>(false);
  const [hasOpenedLetter, setHasOpenedLetter] = useState<boolean>(() =>
    readLocalJson<boolean>(LS_LETTER_OPENED, false)
  );
  const [wishMade, setWishMade] = useState<boolean>(() =>
    readLocalJson<boolean>(LS_WISH_MADE, false)
  );
  const [candlesBlown, setCandlesBlown] = useState<boolean>(() =>
    readLocalJson<boolean>(LS_CANDLES, false)
  );
  const [flippedIds, setFlippedIds] = useState<number[]>(() =>
    readLocalJson<number[]>(LS_FLIPPED, [])
  );
  const [scratchedIds, setScratchedIds] = useState<number[]>(() =>
    readLocalJson<number[]>(LS_SCRATCHED, [])
  );
  const [volume, setVolume] = useState<number>(() =>
    readLocalJson<number>(LS_VOLUME, 0.7)
  );

  const objectUrlsRef = useRef<string[]>([]);
  const audioObjectUrlRef = useRef<string | null>(null);
  const audioSignatureRef = useRef<string | null>(null);

  const revokeTrackedUrls = () => {
    for (const url of objectUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    objectUrlsRef.current = [];
  };

  const loadMediaFromIndexedDB = useCallback(async () => {
    try {
      const [storedPhotos, storedPortrait, storedMemories, storedAudio] =
        await Promise.all([
          getAllPhotos(),
          getBuddyPortraitPhoto(),
          getAllMemories(),
          getStoredAudio(),
        ]);

      revokeTrackedUrls();
      const nextUrls: string[] = [];

      const photoViews: PhotoView[] = storedPhotos.map((p) => {
        const url = URL.createObjectURL(p.blob);
        nextUrls.push(url);
        return { ...p, url };
      });

      let nextPortraitUrl: string | null = null;
      if (storedPortrait?.blob) {
        nextPortraitUrl = URL.createObjectURL(storedPortrait.blob);
        nextUrls.push(nextPortraitUrl);
      }

      const memoryViews: MemoryEntryView[] = storedMemories.map((m) => {
        if (m.photoBlob) {
          const url = URL.createObjectURL(m.photoBlob);
          nextUrls.push(url);
          return { ...m, photoUrl: url };
        }
        return { ...m };
      });

      // Keep audio ObjectURL stable across photo/memory edits so the song plays uninterrupted
      const nextSignature = storedAudio?.blob
        ? `${storedAudio.fileName}:${storedAudio.updatedAt}:${storedAudio.blob.size}`
        : null;

      if (nextSignature !== audioSignatureRef.current) {
        if (audioObjectUrlRef.current) {
          URL.revokeObjectURL(audioObjectUrlRef.current);
          audioObjectUrlRef.current = null;
        }
        audioSignatureRef.current = nextSignature;
        if (storedAudio?.blob) {
          audioObjectUrlRef.current = URL.createObjectURL(storedAudio.blob);
          setAudioUrl(audioObjectUrlRef.current);
          setTrackTitle(storedAudio.fileName.replace(/\.[^/.]+$/, ''));
        } else {
          setAudioUrl(null);
          setTrackTitle(null);
        }
      }

      objectUrlsRef.current = nextUrls;
      setPhotos(photoViews);
      setBuddyPortraitUrl(nextPortraitUrl);
      setMemories(memoryViews);
    } catch {
      // Fallback safely if IndexedDB is unavailable
    }
  }, []);

  useEffect(() => {
    void loadMediaFromIndexedDB();
    return () => {
      revokeTrackedUrls();
      if (audioObjectUrlRef.current) {
        URL.revokeObjectURL(audioObjectUrlRef.current);
        audioObjectUrlRef.current = null;
      }
    };
  }, [loadMediaFromIndexedDB]);

  const goToPage = (targetPage: number) => {
    const clamped = Math.min(TOTAL_PAGES, Math.max(1, targetPage));
    setDirection(clamped >= currentPage ? 1 : -1);
    setCurrentPage(clamped);
    localStorage.setItem(LS_PAGE, JSON.stringify(clamped));

    if (clamped > maxUnlockedPage) {
      setMaxUnlockedPage(clamped);
      localStorage.setItem(LS_MAX_PAGE, JSON.stringify(clamped));
    }
  };

  const handleUploadPhotos = async (
    files: FileList | File[],
    category: GalleryCategory
  ) => {
    const list = Array.from(files);
    for (const file of list) {
      const id = `photo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      await savePhoto({
        id,
        category,
        caption: '',
        fileName: file.name,
        mimeType: file.type || 'image/jpeg',
        blob: file,
        createdAt: Date.now(),
      });
    }
    await loadMediaFromIndexedDB();
  };

  const handleUpdateCaption = async (id: string, caption: string) => {
    const target = photos.find((p) => p.id === id);
    if (!target) return;
    await savePhoto({
      id: target.id,
      category: target.category,
      caption,
      fileName: target.fileName,
      mimeType: target.mimeType,
      blob: target.blob,
      createdAt: target.createdAt,
    });
    await loadMediaFromIndexedDB();
  };

  const handleReplacePhoto = async (id: string, file: File) => {
    const target = photos.find((p) => p.id === id);
    if (!target) return;
    await savePhoto({
      id: target.id,
      category: target.category,
      caption: target.caption,
      fileName: file.name,
      mimeType: file.type || 'image/jpeg',
      blob: file,
      createdAt: target.createdAt,
    });
    await loadMediaFromIndexedDB();
  };

  const handleDeletePhoto = async (id: string) => {
    await deletePhoto(id);
    await loadMediaFromIndexedDB();
  };

  const handleUploadBuddyPortrait = async (file: File) => {
    await saveBuddyPortraitPhoto({
      id: BUDDY_PORTRAIT_ID,
      category: 'our-favourite-pictures',
      caption: "Buddy's Portrait",
      fileName: file.name,
      mimeType: file.type || 'image/jpeg',
      blob: file,
      createdAt: Date.now(),
    });
    await loadMediaFromIndexedDB();
  };

  const handleDeleteBuddyPortrait = async () => {
    await deleteBuddyPortraitPhoto();
    await loadMediaFromIndexedDB();
  };

  const handleSaveMemory = async (
    id: string,
    updates: {
      title: string;
      description: string;
      date: string;
      photoFile?: File | null;
      removePhoto?: boolean;
    }
  ) => {
    const existing = memories.find((m) => m.id === id);
    if (!existing) return;

    const updated: MemoryEntry = {
      id: existing.id,
      slotNumber: existing.slotNumber,
      title: updates.title,
      description: updates.description,
      date: updates.date,
      photoBlob: updates.removePhoto
        ? null
        : updates.photoFile
        ? updates.photoFile
        : existing.photoBlob ?? null,
      photoMimeType: updates.removePhoto
        ? undefined
        : updates.photoFile
        ? updates.photoFile.type
        : existing.photoMimeType,
      photoFileName: updates.removePhoto
        ? undefined
        : updates.photoFile
        ? updates.photoFile.name
        : existing.photoFileName,
    };

    await saveMemory(updated);
    await loadMediaFromIndexedDB();
  };

  const handleAddMemorySlot = async () => {
    const nextSlot =
      memories.reduce((max, m) => Math.max(max, m.slotNumber), 0) + 1;
    await saveMemory({
      id: `memory-slot-${Date.now()}`,
      slotNumber: nextSlot,
      title: `Memory #${nextSlot} — Ready for Your Story`,
      description: 'Add a special title, date, note, and photograph here.',
      date: '',
      photoBlob: null,
    });
    await loadMediaFromIndexedDB();
  };

  const handleUploadAudio = async (file: File) => {
    await saveStoredAudio({
      id: 'bg-music',
      fileName: file.name,
      mimeType: file.type || 'audio/mpeg',
      blob: file,
      updatedAt: Date.now(),
    });
    await loadMediaFromIndexedDB();
  };

  const handleRemoveAudio = async () => {
    await deleteStoredAudio();
    await loadMediaFromIndexedDB();
  };

  const handlePopBalloon = (id: number) => {
    setPoppedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(LS_POPPED, JSON.stringify(next));
      return next;
    });
  };

  const handleResetBalloons = () => {
    setPoppedIds([]);
    localStorage.setItem(LS_POPPED, JSON.stringify([]));
  };

  const handleSaveLetter = (text: string) => {
    setLetterText(text);
    localStorage.setItem(LS_LETTER, text);
  };

  const handleToggleLetter = (open: boolean) => {
    setLetterOpen(open);
    if (open && !hasOpenedLetter) {
      setHasOpenedLetter(true);
      localStorage.setItem(LS_LETTER_OPENED, JSON.stringify(true));
    }
  };

  const handleMakeWish = () => {
    setWishMade(true);
    localStorage.setItem(LS_WISH_MADE, JSON.stringify(true));
  };

  const handleResetWish = () => {
    setWishMade(false);
    localStorage.setItem(LS_WISH_MADE, JSON.stringify(false));
  };

  const handleBlowCandles = () => {
    setCandlesBlown(true);
    localStorage.setItem(LS_CANDLES, JSON.stringify(true));
  };

  const handleRelightCandles = () => {
    setCandlesBlown(false);
    localStorage.setItem(LS_CANDLES, JSON.stringify(false));
  };

  const handleToggleFlipCard = (id: number) => {
    setFlippedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      localStorage.setItem(LS_FLIPPED, JSON.stringify(next));
      return next;
    });
  };

  const handleFlipAllCards = () => {
    const allIds = FLIP_CARDS.map((c) => c.id);
    setFlippedIds(allIds);
    localStorage.setItem(LS_FLIPPED, JSON.stringify(allIds));
  };

  const handleResetFlipCards = () => {
    setFlippedIds([]);
    localStorage.setItem(LS_FLIPPED, JSON.stringify([]));
  };

  const handleRevealCoupon = (id: number) => {
    setScratchedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(LS_SCRATCHED, JSON.stringify(next));
      return next;
    });
  };

  const handleResetCoupons = () => {
    setScratchedIds([]);
    localStorage.setItem(LS_SCRATCHED, JSON.stringify([]));
  };

  const handleVolumeChange = (vol: number) => {
    setVolume(vol);
    localStorage.setItem(LS_VOLUME, JSON.stringify(vol));
  };

  const handleReplayJourney = () => {
    setDirection(-1);
    setCurrentPage(1);
    localStorage.setItem(LS_PAGE, JSON.stringify(1));
  };

  const validPoppedCount = poppedIds.filter((id) =>
    BALLOON_QUOTES.some((q) => q.id === id)
  ).length;
  const allBalloonsPopped = validPoppedCount >= BALLOON_QUOTES.length;

  // Determine footer Next button state per page
  const getFooterConfig = () => {
    switch (currentPage) {
      case 2:
        return {
          nextLabel: "Let's Begin 💜",
          onNext: () => goToPage(3),
          nextDisabled: false,
        };
      case 3:
        return {
          nextLabel: 'Continue to Your Surprise',
          onNext: () => goToPage(4),
          nextDisabled: false,
        };
      case 4:
        return {
          nextLabel: 'Continue',
          onNext: () => goToPage(5),
          nextDisabled: !allBalloonsPopped,
          lockedHint: `Pop all 6 balloons (${validPoppedCount}/6)`,
        };
      case 5:
        return {
          nextLabel: 'One More Surprise',
          onNext: () => goToPage(6),
          nextDisabled: !hasOpenedLetter,
          lockedHint: 'Open the envelope to read Kothi’s letter',
        };
      case 6:
        return {
          nextLabel: 'Birthday Wish 🎂',
          onNext: () => goToPage(7),
          nextDisabled: false,
        };
      case 7:
        return {
          nextLabel: 'One Last Surprise ❤️',
          onNext: () => goToPage(8),
          nextDisabled: !wishMade,
          lockedHint: 'Make a wish and blow the candles first ✨',
        };
      case 8:
        return {
          nextLabel: 'Dreamy Finale ✨',
          onNext: () => goToPage(9),
          nextDisabled: !candlesBlown,
          lockedHint: 'Blow the candles to launch fireworks first',
        };
      case 9:
      default:
        return {
          nextLabel: undefined,
          onNext: undefined,
          nextDisabled: false,
        };
    }
  };

  const footerCfg = getFooterConfig();

  return (
    <div className="h-dvh w-full relative overflow-hidden bg-[#FAF7FD] text-[#514267]">
      <FloatingParticles />

      {currentPage === 1 ? (
        <AnimatePresence mode="wait">
          <OpeningScreen
            key="page-1"
            onStartSurprise={() => setMusicStartKey((k) => k + 1)}
            onOpenWorld={() => goToPage(2)}
          />
        </AnimatePresence>
      ) : (
        <div className="h-dvh w-full flex flex-col overflow-hidden relative z-10">
          <Navbar
            currentPage={currentPage}
            maxUnlockedPage={maxUnlockedPage}
            onSelectPage={goToPage}
            onOpenStudio={() => {
              setStudioInitialTab('photos');
              setStudioOpen(true);
            }}
            onOpenDrive={() => {
              setStudioInitialTab('drive');
              setStudioOpen(true);
            }}
          />

          <main className="flex-1 min-h-0 relative overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`page-${currentPage}`}
                custom={direction}
                initial={{ opacity: 0, x: direction * 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -36 }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full"
              >
                {currentPage === 2 && <WelcomeSection />}

                {currentPage === 3 && (
                  <PhotoMemoriesPage
                    photos={photos}
                    memories={memories}
                    onUploadPhotos={handleUploadPhotos}
                    onUpdateCaption={handleUpdateCaption}
                    onReplacePhoto={handleReplacePhoto}
                    onDeletePhoto={handleDeletePhoto}
                    onSaveMemory={handleSaveMemory}
                    onAddMemorySlot={handleAddMemorySlot}
                  />
                )}

                {currentPage === 4 && (
                  <BalloonBlast
                    poppedIds={poppedIds}
                    onPopBalloon={handlePopBalloon}
                    onResetBalloons={handleResetBalloons}
                    onContinue={() => goToPage(5)}
                  />
                )}

                {currentPage === 5 && (
                  <EmotionalLetter
                    letterText={letterText}
                    isOpen={letterOpen}
                    onToggleOpen={handleToggleLetter}
                    onSaveLetter={handleSaveLetter}
                  />
                )}

                {currentPage === 6 && (
                  <SurprisesPage
                    flippedIds={flippedIds}
                    scratchedIds={scratchedIds}
                    onToggleFlipCard={handleToggleFlipCard}
                    onFlipAllCards={handleFlipAllCards}
                    onResetFlipCards={handleResetFlipCards}
                    onRevealCoupon={handleRevealCoupon}
                    onResetCoupons={handleResetCoupons}
                  />
                )}

                {currentPage === 7 && (
                  <BuddyBirthdayWishPage
                    portraitUrl={buddyPortraitUrl}
                    wishMade={wishMade}
                    onUploadPortrait={handleUploadBuddyPortrait}
                    onDeletePortrait={handleDeleteBuddyPortrait}
                    onMakeWish={handleMakeWish}
                    onResetWish={handleResetWish}
                    onGoToFireworks={() => goToPage(8)}
                  />
                )}

                {currentPage === 8 && (
                  <CakeCelebration
                    candlesBlown={candlesBlown}
                    onBlowCandles={handleBlowCandles}
                    onRelightCandles={handleRelightCandles}
                    onReplayJourney={handleReplayJourney}
                  />
                )}

                {currentPage === 9 && (
                  <DreamyFinalePage onReplayJourney={handleReplayJourney} />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          <PageFooterNav
            currentPage={currentPage}
            totalPages={TOTAL_PAGES}
            onBack={() => goToPage(currentPage - 1)}
            onNext={footerCfg.onNext}
            nextLabel={footerCfg.nextLabel}
            nextDisabled={footerCfg.nextDisabled}
            lockedHint={footerCfg.lockedHint}
          />
        </div>
      )}

      {/* Persistent Music Player (loops seamlessly across all 9 pages) */}
      <MusicPlayer
        audioUrl={audioUrl}
        trackTitle={trackTitle}
        volume={volume}
        startPlayKey={musicStartKey}
        isOpeningScreen={currentPage === 1}
        onVolumeChange={handleVolumeChange}
        onUploadAudio={handleUploadAudio}
      />

      <KothiStudioModal
        isOpen={studioOpen}
        initialTab={studioInitialTab}
        onClose={() => setStudioOpen(false)}
        photos={photos}
        memories={memories}
        letterText={letterText}
        trackTitle={trackTitle}
        onUploadPhotos={handleUploadPhotos}
        onUploadPortrait={handleUploadBuddyPortrait}
        onUpdateCaption={handleUpdateCaption}
        onDeletePhoto={handleDeletePhoto}
        onUploadAudio={handleUploadAudio}
        onRemoveAudio={handleRemoveAudio}
        onSaveLetter={handleSaveLetter}
        onSaveMemory={handleSaveMemory}
        onReloadFromDB={loadMediaFromIndexedDB}
      />
    </div>
  );
}
