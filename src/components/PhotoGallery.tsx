import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Edit3,
  ImagePlus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/quotes';
import type { GalleryCategory, PhotoView } from '../types';
import { FloralCornerSprig } from './Illustrations';

interface PhotoGalleryProps {
  photos: PhotoView[];
  onUploadPhotos: (files: FileList | File[], category: GalleryCategory) => Promise<void>;
  onUpdateCaption: (id: string, caption: string) => Promise<void>;
  onReplacePhoto: (id: string, file: File) => Promise<void>;
  onDeletePhoto: (id: string) => Promise<void>;
}

const ACCEPTED_MIME = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

export function PhotoGallery({
  photos,
  onUploadPhotos,
  onUpdateCaption,
  onReplacePhoto,
  onDeletePhoto,
}: PhotoGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | 'all'>('all');
  const [uploadCategory, setUploadCategory] = useState<GalleryCategory>('little-moments');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [editingCaptionId, setEditingCaptionId] = useState<string | null>(null);
  const [captionDraft, setCaptionDraft] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);
  const replaceTargetIdRef = useRef<string | null>(null);

  const filteredPhotos =
    selectedCategory === 'all'
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (activeIndex >= filteredPhotos.length) {
      setActiveIndex(Math.max(0, filteredPhotos.length - 1));
    }
  }, [filteredPhotos.length, activeIndex]);

  const activePhoto = filteredPhotos[activeIndex] ?? null;

  const handleFiles = async (fileList: FileList | File[]) => {
    setUploadError(null);
    const validFiles = Array.from(fileList).filter((file) => {
      const extOk = /\.(jpe?g|png|webp)$/i.test(file.name);
      return ACCEPTED_MIME.includes(file.type.toLowerCase()) || extOk;
    });

    if (validFiles.length === 0) {
      setUploadError('Please choose JPG, JPEG, PNG, or WEBP photographs.');
      return;
    }

    const targetCategory =
      selectedCategory === 'all' ? uploadCategory : selectedCategory;

    await onUploadPhotos(validFiles, targetCategory);
  };

  const goPrev = () => {
    if (filteredPhotos.length === 0) return;
    setActiveIndex(
      (prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const goNext = () => {
    if (filteredPhotos.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % filteredPhotos.length);
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          filteredPhotos.length ? (prev + 1) % filteredPhotos.length : 0
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          filteredPhotos.length
            ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length
            : 0
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, filteredPhotos.length]);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-4">
      {/* Compact Category Tabs + Drag & Drop Upload Bar */}
      <div className="glass-lavender rounded-2xl p-3 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setActiveIndex(0);
            }}
            className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#514267] text-white'
                : 'bg-white/80 text-[#514267] hover:bg-[#E9E1F5]'
            }`}
          >
            All ({photos.length})
          </button>
          {GALLERY_CATEGORIES.map((cat) => {
            const count = photos.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setUploadCategory(cat.id);
                  setActiveIndex(0);
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-[#514267] text-white'
                    : 'bg-white/80 text-[#514267] hover:bg-[#E9E1F5]'
                }`}
              >
                {cat.label} {cat.emoji} ({count})
              </button>
            );
          })}
        </div>

        {/* Compact Dropzone Row */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files?.length) {
              void handleFiles(e.dataTransfer.files);
            }
          }}
          className={`rounded-xl border border-dashed px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 transition-colors ${
            isDragging
              ? 'border-[#514267] bg-[#E9E1F5]/75'
              : 'border-[#B69DDA]/65 bg-white/70'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) {
                void handleFiles(e.target.files);
                e.target.value = '';
              }
            }}
          />

          <input
            ref={replaceInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              const targetId = replaceTargetIdRef.current;
              if (file && targetId) {
                void onReplacePhoto(targetId, file);
              }
              e.target.value = '';
              replaceTargetIdRef.current = null;
            }}
          />

          <div className="flex items-center gap-2 text-xs text-[#514267]/85">
            <Upload className="w-4 h-4 text-[#514267] shrink-0" />
            <span>Drop JPG, PNG, WEBP photos here or upload directly</span>
          </div>

          <div className="flex items-center gap-2">
            {selectedCategory === 'all' && (
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as GalleryCategory)}
                aria-label="Choose gallery category for upload"
                className="min-h-[38px] rounded-lg border border-[#C8B6E2] bg-white px-2.5 text-xs text-[#514267]"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#514267] text-white text-xs font-semibold hover:bg-[#62517C] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>Upload Photos</span>
            </button>
          </div>

          {uploadError && (
            <p className="w-full text-xs font-medium text-rose-700" role="alert">
              {uploadError}
            </p>
          )}
        </div>
      </div>

      {/* Scrapbook Polaroid Showcase (Compact with Prev/Next Navigation) */}
      {filteredPhotos.length === 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(selectedCategory === 'all'
            ? GALLERY_CATEGORIES
            : GALLERY_CATEGORIES.filter((c) => c.id === selectedCategory)
          ).map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl p-3.5 polaroid-shadow border border-[#E9E1F5] flex flex-col justify-between"
            >
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-[#F8EAF3] via-[#FAF7FD] to-[#E9E1F5] border border-dashed border-[#C8B6E2] flex flex-col items-center justify-center p-4 text-center">
                <Camera className="w-7 h-7 text-[#B69DDA] mb-1.5" />
                <p className="text-xs font-bold text-[#514267]">
                  {cat.label} {cat.emoji}
                </p>
                <p className="text-[11px] text-[#514267]/75 mt-1 leading-snug">
                  {cat.emptyHint}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setUploadCategory(cat.id);
                  setSelectedCategory(cat.id);
                  fileInputRef.current?.click();
                }}
                className="mt-3 min-h-[38px] w-full rounded-lg bg-[#E9E1F5] text-[#514267] text-xs font-semibold hover:bg-[#C8B6E2]/60 transition-colors cursor-pointer"
              >
                + Upload Photo
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-lavender rounded-3xl p-4 sm:p-6 flex flex-col items-center">
          {activePhoto && (
            <div className="w-full max-w-2xl flex flex-col items-center">
              <div className="relative w-full flex items-center justify-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={filteredPhotos.length <= 1}
                  aria-label="Previous photo"
                  className="min-h-[44px] min-w-[44px] rounded-full bg-white border border-[#C8B6E2] text-[#514267] hover:bg-[#E9E1F5] disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer shadow-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <motion.div
                  key={activePhoto.id}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.22 }}
                  className="relative flex-1 bg-white rounded-2xl p-3 sm:p-4 pt-5 sm:pt-6 polaroid-shadow border border-[#E9E1F5]"
                >
                  {/* Decorative pastel washi tape strip */}
                  <div
                    className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-sm bg-[#C8B6E2]/65 border border-[#B69DDA]/40 -rotate-1 shadow-2xs"
                    aria-hidden="true"
                  />
                  <FloralCornerSprig
                    className="pointer-events-none absolute bottom-2 right-2 w-10 h-10 opacity-45"
                    flip
                  />

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="w-full h-56 sm:h-72 rounded-xl bg-[#FAF7FD] border border-[#E9E1F5] flex items-center justify-center overflow-hidden cursor-zoom-in"
                    aria-label="Open photograph in full lightbox"
                  >
                    <img
                      src={activePhoto.url}
                      alt={activePhoto.caption || activePhoto.fileName}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </button>

                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      {editingCaptionId === activePhoto.id ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={captionDraft}
                            onChange={(e) => setCaptionDraft(e.target.value)}
                            placeholder="Write a sweet caption..."
                            className="flex-1 min-h-[38px] rounded-lg border border-[#C8B6E2] px-3 text-sm text-[#514267]"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                void onUpdateCaption(activePhoto.id, captionDraft.trim());
                                setEditingCaptionId(null);
                              }
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              void onUpdateCaption(activePhoto.id, captionDraft.trim());
                              setEditingCaptionId(null);
                            }}
                            aria-label="Save caption"
                            className="min-h-[38px] min-w-[38px] rounded-lg bg-[#514267] text-white flex items-center justify-center cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <p className="font-handwritten text-2xl sm:text-3xl text-[#514267] truncate">
                          {activePhoto.caption || 'Sweet Memory 💜'}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-xs font-semibold text-[#514267]/65 tabular-nums mr-1">
                        {activeIndex + 1}/{filteredPhotos.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCaptionId(activePhoto.id);
                          setCaptionDraft(activePhoto.caption);
                        }}
                        aria-label="Edit caption"
                        className="min-h-[38px] px-2.5 rounded-lg bg-[#FAF7FD] hover:bg-[#E9E1F5] text-xs font-semibold text-[#514267] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Caption</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          replaceTargetIdRef.current = activePhoto.id;
                          replaceInputRef.current?.click();
                        }}
                        aria-label="Replace photograph"
                        className="min-h-[38px] px-2.5 rounded-lg bg-[#FAF7FD] hover:bg-[#E9E1F5] text-xs font-semibold text-[#514267] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void onDeletePhoto(activePhoto.id)}
                        aria-label="Delete photograph"
                        className="min-h-[38px] px-2.5 rounded-lg hover:bg-rose-50 text-rose-700 inline-flex items-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={filteredPhotos.length <= 1}
                  aria-label="Next photo"
                  className="min-h-[44px] min-w-[44px] rounded-full bg-white border border-[#C8B6E2] text-[#514267] hover:bg-[#E9E1F5] disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer shadow-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Thumbnail Strip */}
              {filteredPhotos.length > 1 && (
                <div className="mt-3 flex items-center gap-2 overflow-x-auto max-w-full py-1 px-1">
                  {filteredPhotos.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`w-12 h-12 rounded-xl overflow-hidden border-2 shrink-0 bg-white cursor-pointer transition-all ${
                        idx === activeIndex
                          ? 'border-[#514267] scale-105'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={p.url}
                        alt=""
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#2C223B]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo Lightbox"
          >
            <div
              className="relative w-full max-w-4xl bg-white rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 min-h-[44px] min-w-[44px] rounded-full bg-[#E9E1F5] text-[#514267] hover:bg-[#C8B6E2] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[58vh] sm:h-[68vh] rounded-2xl bg-[#FAF7FD] flex items-center justify-center overflow-hidden">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption || 'Memory photograph'}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/90 text-[#514267] shadow-md hover:bg-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] rounded-full bg-white/90 text-[#514267] shadow-md hover:bg-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 w-full flex items-center justify-between gap-2 px-2">
                <p className="font-handwritten text-2xl sm:text-3xl text-[#514267]">
                  {activePhoto.caption || 'Sweet Memory 💜'}
                </p>
                <span className="text-xs font-medium text-[#514267]/70 tabular-nums">
                  {activeIndex + 1} / {filteredPhotos.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
