import { DEFAULT_MEMORIES } from '../data/quotes';
import type { MemoryEntry, StoredAudio, StoredPhoto } from '../types';

const DB_NAME = 'buddys-birthday-world-db';
const DB_VERSION = 1;

const STORE_PHOTOS = 'photos';
const STORE_MEMORIES = 'memories';
const STORE_AUDIO = 'audio';
export const BUDDY_PORTRAIT_ID = 'buddy-special-portrait';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        db.createObjectStore(STORE_PHOTOS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_MEMORIES)) {
        db.createObjectStore(STORE_MEMORIES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_AUDIO)) {
        db.createObjectStore(STORE_AUDIO, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function getAllPhotos(): Promise<StoredPhoto[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readonly');
    const store = tx.objectStore(STORE_PHOTOS);
    const req = store.getAll();
    req.onsuccess = () => {
      const items = (req.result as StoredPhoto[])
        .filter((p) => p.id !== BUDDY_PORTRAIT_ID)
        .sort((a, b) => a.createdAt - b.createdAt);
      resolve(items);
    };
    req.onerror = () => reject(req.error);
  });
}

export async function getBuddyPortraitPhoto(): Promise<StoredPhoto | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readonly');
    const req = tx.objectStore(STORE_PHOTOS).get(BUDDY_PORTRAIT_ID);
    req.onsuccess = () => resolve((req.result as StoredPhoto) || null);
    req.onerror = () => reject(req.error);
  });
}

export async function saveBuddyPortraitPhoto(photo: StoredPhoto): Promise<void> {
  return savePhoto({ ...photo, id: BUDDY_PORTRAIT_ID });
}

export async function deleteBuddyPortraitPhoto(): Promise<void> {
  return deletePhoto(BUDDY_PORTRAIT_ID);
}

export async function savePhoto(photo: StoredPhoto): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    tx.objectStore(STORE_PHOTOS).put(photo);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    tx.objectStore(STORE_PHOTOS).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllMemories(): Promise<MemoryEntry[]> {
  const db = await openDB();
  const stored = await new Promise<MemoryEntry[]>((resolve, reject) => {
    const tx = db.transaction(STORE_MEMORIES, 'readonly');
    const req = tx.objectStore(STORE_MEMORIES).getAll();
    req.onsuccess = () => resolve(req.result as MemoryEntry[]);
    req.onerror = () => reject(req.error);
  });

  if (stored.length === 0) {
    for (const entry of DEFAULT_MEMORIES) {
      await saveMemory(entry);
    }
    return DEFAULT_MEMORIES;
  }

  return stored.sort((a, b) => a.slotNumber - b.slotNumber);
}

export async function saveMemory(entry: MemoryEntry): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEMORIES, 'readwrite');
    tx.objectStore(STORE_MEMORIES).put(entry);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteMemory(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEMORIES, 'readwrite');
    tx.objectStore(STORE_MEMORIES).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getStoredAudio(): Promise<StoredAudio | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_AUDIO, 'readonly');
    const req = tx.objectStore(STORE_AUDIO).get('bg-music');
    req.onsuccess = () => resolve((req.result as StoredAudio) || null);
    req.onerror = () => reject(req.error);
  });
}

export async function saveStoredAudio(audio: StoredAudio): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_AUDIO, 'readwrite');
    tx.objectStore(STORE_AUDIO).put(audio);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteStoredAudio(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_AUDIO, 'readwrite');
    tx.objectStore(STORE_AUDIO).delete('bg-music');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  letterText: string;
  photos: Array<{
    id: string;
    category: StoredPhoto['category'];
    caption: string;
    fileName: string;
    mimeType: string;
    createdAt: number;
    dataUrl: string;
  }>;
  memories: Array<{
    id: string;
    slotNumber: number;
    title: string;
    description: string;
    date: string;
    photoDataUrl?: string;
    photoMimeType?: string;
    photoFileName?: string;
  }>;
}

export async function exportScrapbookBackup(letterText: string): Promise<BackupPayload> {
  const [photos, memories] = await Promise.all([getAllPhotos(), getAllMemories()]);

  const serializedPhotos = await Promise.all(
    photos.map(async (p) => ({
      id: p.id,
      category: p.category,
      caption: p.caption,
      fileName: p.fileName,
      mimeType: p.mimeType,
      createdAt: p.createdAt,
      dataUrl: await blobToDataUrl(p.blob),
    }))
  );

  const serializedMemories = await Promise.all(
    memories.map(async (m) => ({
      id: m.id,
      slotNumber: m.slotNumber,
      title: m.title,
      description: m.description,
      date: m.date,
      photoDataUrl: m.photoBlob ? await blobToDataUrl(m.photoBlob) : undefined,
      photoMimeType: m.photoMimeType,
      photoFileName: m.photoFileName,
    }))
  );

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    letterText,
    photos: serializedPhotos,
    memories: serializedMemories,
  };
}

export async function importScrapbookBackup(payload: BackupPayload): Promise<void> {
  for (const photo of payload.photos) {
    await savePhoto({
      id: photo.id,
      category: photo.category,
      caption: photo.caption,
      fileName: photo.fileName,
      mimeType: photo.mimeType,
      createdAt: photo.createdAt,
      blob: dataUrlToBlob(photo.dataUrl),
    });
  }

  for (const memory of payload.memories) {
    await saveMemory({
      id: memory.id,
      slotNumber: memory.slotNumber,
      title: memory.title,
      description: memory.description,
      date: memory.date,
      photoBlob: memory.photoDataUrl ? dataUrlToBlob(memory.photoDataUrl) : null,
      photoMimeType: memory.photoMimeType,
      photoFileName: memory.photoFileName,
    });
  }
}
