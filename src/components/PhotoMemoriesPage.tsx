import { useState } from 'react';
import { Camera, BookOpen } from 'lucide-react';
import type { GalleryCategory, MemoryEntryView, PhotoView } from '../types';
import { PhotoGallery } from './PhotoGallery';
import { MemoryTimeline } from './MemoryTimeline';
import {
  ButterflyIllustration,
  StorybookImage,
  TeddyBearIllustration,
} from './Illustrations';
import { withBasePath } from '../utils/assets';

interface PhotoMemoriesPageProps {
  photos: PhotoView[];
  memories: MemoryEntryView[];
  onUploadPhotos: (files: FileList | File[], category: GalleryCategory) => Promise<void>;
  onUpdateCaption: (id: string, caption: string) => Promise<void>;
  onReplacePhoto: (id: string, file: File) => Promise<void>;
  onDeletePhoto: (id: string) => Promise<void>;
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
  onAddMemorySlot: () => Promise<void>;
}

const TEDDY_IMG = withBasePath(
  'src/assets/images/teddy_flowers_scrapbook_1797499417656.jpg'
);

export function PhotoMemoriesPage({
  photos,
  memories,
  onUploadPhotos,
  onUpdateCaption,
  onReplacePhoto,
  onDeletePhoto,
  onSaveMemory,
  onAddMemorySlot,
}: PhotoMemoriesPageProps) {
  const [viewMode, setViewMode] = useState<'gallery' | 'timeline'>('gallery');

  return (
    <section
      className="h-full w-full overflow-y-auto px-4 sm:px-6 py-4 sm:py-6 bg-gradient-to-b from-[#FAF7FD] via-[#F8EAF3]/35 to-[#FAF7FD] relative"
      aria-label="Page 3: Photo Memories"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="hidden sm:block w-14 h-14 rounded-2xl bg-white p-1 polaroid-shadow border border-[#C8B6E2]/70 shrink-0 overflow-hidden -rotate-3">
              <StorybookImage
                src={TEDDY_IMG}
                alt="Cute pastel teddy bear with lilac flowers"
                className="w-full h-full object-cover rounded-xl"
                fallback={<TeddyBearIllustration className="w-full h-full" />}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-handwritten text-3xl sm:text-4xl font-bold text-[#514267]">
                  Photo Memories Scrapbook 📸
                </h2>
                <ButterflyIllustration className="hidden md:block w-7 h-7" />
              </div>
              <p className="text-xs sm:text-sm text-[#514267]/80">
                Browse uploaded photos with next &amp; previous navigation, or edit your memory chapters.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center p-1 rounded-xl bg-[#E9E1F5]/75 border border-[#C8B6E2]/60 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'gallery'
                  ? 'bg-white text-[#514267] shadow-xs'
                  : 'text-[#514267]/75 hover:text-[#514267]'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Photos ({photos.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('timeline')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'timeline'
                  ? 'bg-white text-[#514267] shadow-xs'
                  : 'text-[#514267]/75 hover:text-[#514267]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Memory Chapters</span>
            </button>
          </div>
        </div>

        {viewMode === 'gallery' ? (
          <PhotoGallery
            photos={photos}
            onUploadPhotos={onUploadPhotos}
            onUpdateCaption={onUpdateCaption}
            onReplacePhoto={onReplacePhoto}
            onDeletePhoto={onDeletePhoto}
          />
        ) : (
          <MemoryTimeline
            memories={memories}
            onSaveMemory={onSaveMemory}
            onAddMemorySlot={onAddMemorySlot}
          />
        )}
      </div>
    </section>
  );
}
