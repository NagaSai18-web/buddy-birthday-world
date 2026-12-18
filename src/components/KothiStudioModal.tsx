import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Download,
  ImagePlus,
  Music,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { DEFAULT_LETTER_TEXT, GALLERY_CATEGORIES } from '../data/quotes';
import type { GalleryCategory, MemoryEntryView, PhotoView } from '../types';
import {
  exportScrapbookBackup,
  importScrapbookBackup,
  type BackupPayload,
} from '../utils/db';
import { GoogleDrivePanel } from './GoogleDrivePanel';

interface KothiStudioModalProps {
  isOpen: boolean;
  initialTab?: StudioTab;
  onClose: () => void;
  photos: PhotoView[];
  memories: MemoryEntryView[];
  letterText: string;
  trackTitle: string | null;
  onUploadPhotos: (files: FileList | File[], category: GalleryCategory) => Promise<void>;
  onUploadPortrait: (file: File) => Promise<void>;
  onUpdateCaption: (id: string, caption: string) => Promise<void>;
  onDeletePhoto: (id: string) => Promise<void>;
  onUploadAudio: (file: File) => Promise<void>;
  onRemoveAudio: () => Promise<void>;
  onSaveLetter: (text: string) => void;
  onSaveMemory: (
    id: string,
    updates: {
      title: string;
      description: string;
      date: string;
      photoFile?: File | null;
      removePhoto?: boolean;
    }
  ) => Promise<void>;
  onReloadFromDB: () => Promise<void>;
}

export type StudioTab = 'photos' | 'music' | 'letter' | 'memories' | 'drive' | 'backup';

export function KothiStudioModal({
  isOpen,
  initialTab = 'photos',
  onClose,
  photos,
  memories,
  letterText,
  trackTitle,
  onUploadPhotos,
  onUploadPortrait,
  onUpdateCaption,
  onDeletePhoto,
  onUploadAudio,
  onRemoveAudio,
  onSaveLetter,
  onSaveMemory,
  onReloadFromDB,
}: KothiStudioModalProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);
  const [uploadCategory, setUploadCategory] = useState<GalleryCategory>('little-moments');
  const [letterDraft, setLetterDraft] = useState(letterText);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const photoInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const backupInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setLetterDraft(letterText);
    }
  }, [isOpen, initialTab, letterText]);

  if (!isOpen) return null;

  const showFeedback = (msg: string) => {
    setStatusNote(msg);
    window.setTimeout(() => setStatusNote(null), 3200);
  };

  const handleExportBackup = async () => {
    const payload = await exportScrapbookBackup(letterDraft);
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `buddy-birthday-scrapbook-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
    showFeedback('Scrapbook backup downloaded!');
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as BackupPayload;
      if (!parsed || parsed.version !== 1) {
        showFeedback('Invalid backup file format.');
        return;
      }
      await importScrapbookBackup(parsed);
      if (parsed.letterText) {
        onSaveLetter(parsed.letterText);
        setLetterDraft(parsed.letterText);
      }
      await onReloadFromDB();
      showFeedback('Backup restored successfully!');
    } catch {
      showFeedback('Could not read that backup file.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#2C223B]/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Kothi Customization Studio"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl border border-[#C8B6E2] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E9E1F5] flex items-center justify-between gap-3 bg-[#FAF7FD]">
          <div>
            <h2 className="font-handwritten text-3xl font-bold text-[#514267]">
              Kothi&apos;s Customization Studio 🐒💜
            </h2>
            <p className="text-xs text-[#514267]/75">
              Upload photos, add music, personalize the letter &amp; memories—all saved locally.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization studio"
            className="min-h-[44px] min-w-[44px] rounded-full bg-[#E9E1F5] text-[#514267] hover:bg-[#C8B6E2] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 py-2.5 border-b border-[#E9E1F5] flex flex-wrap gap-2 bg-white">
          {(
            [
              { id: 'photos', label: `Photos (${photos.length})` },
              { id: 'music', label: 'Music' },
              { id: 'letter', label: 'Letter' },
              { id: 'memories', label: `Memories (${memories.length})` },
              { id: 'drive', label: 'Google Drive ☁️' },
              { id: 'backup', label: 'Backup & Export' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#514267] text-white'
                  : 'bg-[#FAF7FD] text-[#514267] hover:bg-[#E9E1F5]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {statusNote && (
          <div className="px-5 py-2 bg-[#E9E1F5] text-[#514267] text-xs font-semibold text-center">
            {statusNote}
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'photos' && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#FAF7FD] border border-[#C8B6E2]/60 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-xs font-semibold text-[#514267]">
                    Category:
                    <select
                      value={uploadCategory}
                      onChange={(e) => setUploadCategory(e.target.value as GalleryCategory)}
                      className="ml-2 min-h-[40px] rounded-xl border border-[#C8B6E2] bg-white px-3 py-1.5 text-sm text-[#514267]"
                    >
                      {GALLERY_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label} {c.emoji}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <input
                  ref={photoInputRef}
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={async (e) => {
                    if (e.target.files?.length) {
                      await onUploadPhotos(e.target.files, uploadCategory);
                      showFeedback('Photographs saved!');
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => photoInputRef.current?.click()}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] inline-flex items-center gap-2 cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Upload Photos</span>
                </button>
              </div>

              {photos.length === 0 ? (
                <p className="text-sm text-[#514267]/75 text-center py-6">
                  No photographs uploaded yet. Use the button above to add Buddy&apos;s pictures.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {photos.map((photo) => (
                    <div
                      key={photo.id}
                      className="rounded-2xl border border-[#E9E1F5] p-3 flex items-center gap-3 bg-white"
                    >
                      <img
                        src={photo.url}
                        alt={photo.caption || 'Uploaded photo'}
                        className="w-20 h-20 rounded-xl object-contain bg-[#FAF7FD] shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0 space-y-2">
                        <input
                          type="text"
                          defaultValue={photo.caption}
                          placeholder="Add caption..."
                          onBlur={(e) => void onUpdateCaption(photo.id, e.target.value.trim())}
                          className="w-full min-h-[38px] rounded-lg border border-[#C8B6E2] px-2.5 py-1 text-xs text-[#514267]"
                        />
                        <div className="flex items-center justify-between text-[11px] text-[#514267]/70">
                          <span className="truncate">{photo.category}</span>
                          <button
                            type="button"
                            onClick={() => void onDeletePhoto(photo.id)}
                            className="text-rose-700 font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'music' && (
            <div className="rounded-2xl bg-[#FAF7FD] border border-[#C8B6E2]/60 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E9E1F5] flex items-center justify-center text-[#514267]">
                  <Music className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#514267]">
                    Background Birthday Music
                  </h3>
                  <p className="text-xs text-[#514267]/75">
                    {trackTitle
                      ? `Current song: ${trackTitle}`
                      : 'No music uploaded yet. Upload an MP3 or audio file.'}
                  </p>
                </div>
              </div>

              <input
                ref={audioInputRef}
                type="file"
                accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,.mp3,.wav,.m4a,.ogg"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    await onUploadAudio(file);
                    showFeedback('Background music saved!');
                  }
                  e.target.value = '';
                }}
              />

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => audioInputRef.current?.click()}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>{trackTitle ? 'Replace Music File' : 'Upload MP3 / Audio'}</span>
                </button>

                {trackTitle && (
                  <button
                    type="button"
                    onClick={async () => {
                      await onRemoveAudio();
                      showFeedback('Music removed.');
                    }}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white border border-rose-200 text-rose-700 text-sm font-semibold hover:bg-rose-50 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Remove Music</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {activeTab === 'letter' && (
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-[#514267]">
                  Edit Kothi&apos;s Emotional Letter
                </span>
                <textarea
                  rows={10}
                  value={letterDraft}
                  onChange={(e) => setLetterDraft(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-[#C8B6E2] p-4 text-sm sm:text-base text-[#514267] leading-relaxed focus-visible:outline-2 focus-visible:outline-[#514267]"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setLetterDraft(DEFAULT_LETTER_TEXT);
                    onSaveLetter(DEFAULT_LETTER_TEXT);
                    showFeedback('Restored original letter!');
                  }}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7FD] border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Default</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSaveLetter(letterDraft);
                    showFeedback('Letter updated!');
                  }}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save &amp; Preview Letter</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'memories' && (
            <div className="space-y-4">
              {memories.map((mem) => (
                <StudioMemoryRow
                  key={mem.id}
                  memory={mem}
                  onSave={async (updates) => {
                    await onSaveMemory(mem.id, updates);
                    showFeedback(`Memory #${mem.slotNumber} saved!`);
                  }}
                />
              ))}
            </div>
          )}

          {activeTab === 'backup' && (
            <div className="space-y-5">
              <div className="rounded-2xl bg-[#FAF7FD] border border-[#C8B6E2]/60 p-5 space-y-2 text-sm text-[#514267]/85 leading-relaxed">
                <h3 className="text-base font-bold text-[#514267]">
                  How Your Photos &amp; Music Are Stored Safely
                </h3>
                <p>
                  All uploaded photographs, memory photos, and background music are stored directly in your browser&apos;s IndexedDB—no account or cloud upload needed.
                </p>
                <p>
                  Because IndexedDB is tied to the browser on the device where you upload them, use <strong>Export Scrapbook Backup</strong> below to download a single backup file of all your photos, captions, memories, and letter. You can import that file anytime on another device or browser!
                </p>
              </div>

              <input
                ref={backupInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleImportBackup(file);
                  e.target.value = '';
                }}
              />

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void handleExportBackup()}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#514267] text-white text-sm font-semibold hover:bg-[#62517C] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Scrapbook Backup (.json)</span>
                </button>

                <button
                  type="button"
                  onClick={() => backupInputRef.current?.click()}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white border border-[#C8B6E2] text-[#514267] text-sm font-semibold hover:bg-[#E9E1F5] inline-flex items-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Restore From Backup (.json)</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'drive' && (
            <GoogleDrivePanel
              letterText={letterText}
              onImportGalleryPhotos={onUploadPhotos}
              onImportPortrait={onUploadPortrait}
              onImportAudio={onUploadAudio}
              onSaveLetter={onSaveLetter}
              onReloadFromDB={onReloadFromDB}
              onStatusMessage={showFeedback}
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

function StudioMemoryRow({
  memory,
  onSave,
}: {
  memory: MemoryEntryView;
  onSave: (updates: {
    title: string;
    description: string;
    date: string;
    photoFile?: File | null;
  }) => Promise<void>;
}) {
  const [title, setTitle] = useState(memory.title);
  const [date, setDate] = useState(memory.date);
  const [description, setDescription] = useState(memory.description);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  return (
    <div className="rounded-2xl border border-[#E9E1F5] p-4 space-y-3 bg-[#FAF7FD]/60">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#514267]">
          Memory Slot #{memory.slotNumber}
        </span>
        <button
          type="button"
          onClick={() => void onSave({ title, description, date, photoFile })}
          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#514267] text-white text-xs font-semibold hover:bg-[#62517C] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Memory title"
          className="min-h-[40px] rounded-xl border border-[#C8B6E2] bg-white px-3 py-1.5 text-sm text-[#514267]"
        />
        <input
          type="text"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          placeholder="Date (optional)"
          className="min-h-[40px] rounded-xl border border-[#C8B6E2] bg-white px-3 py-1.5 text-sm text-[#514267]"
        />
      </div>

      <textarea
        rows={2}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Short memory description"
        className="w-full rounded-xl border border-[#C8B6E2] bg-white px-3 py-2 text-sm text-[#514267]"
      />

      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#514267] cursor-pointer">
        <ImagePlus className="w-4 h-4" />
        <span>{photoFile ? photoFile.name : memory.photoUrl ? 'Replace memory photo' : 'Attach memory photo'}</span>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
        />
      </label>
    </div>
  );
}
