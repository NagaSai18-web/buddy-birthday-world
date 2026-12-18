export type GalleryCategory =
  | 'little-moments'
  | 'beautiful-memories'
  | 'smiles-worth-remembering'
  | 'our-favourite-pictures';

export interface GalleryCategoryInfo {
  id: GalleryCategory;
  label: string;
  emoji: string;
  emptyHint: string;
}

export interface StoredPhoto {
  id: string;
  category: GalleryCategory;
  caption: string;
  fileName: string;
  mimeType: string;
  blob: Blob;
  createdAt: number;
}

export interface PhotoView extends StoredPhoto {
  url: string;
}

export interface MemoryEntry {
  id: string;
  slotNumber: number;
  title: string;
  description: string;
  date: string;
  photoBlob?: Blob | null;
  photoMimeType?: string;
  photoFileName?: string;
}

export interface MemoryEntryView extends MemoryEntry {
  photoUrl?: string;
}

export interface StoredAudio {
  id: 'bg-music';
  fileName: string;
  mimeType: string;
  blob: Blob;
  updatedAt: number;
}

export interface BalloonQuote {
  id: number;
  category: string;
  text: string;
  color: 'lavender' | 'soft-lavender' | 'white' | 'pale-pink' | 'light-purple';
  isHeart: boolean;
}

export interface FlipCardItem {
  id: number;
  frontTitle: string;
  frontHint: string;
  backTitle: string;
  backMessage: string;
  accentBg: string;
}

export interface ScratchCouponItem {
  id: number;
  code: string;
  title: string;
  reward: string;
  note: string;
}
