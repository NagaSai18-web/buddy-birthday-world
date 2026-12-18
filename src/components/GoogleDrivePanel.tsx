import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  Cloud,
  CloudUpload,
  Download,
  FileJson,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  LogOut,
  Music,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  clearDriveAccessToken,
  initGoogleAuth,
  signInWithGoogleDrive,
  signOutGoogleDrive,
} from '../utils/googleAuth';
import {
  deleteDriveFile,
  downloadDriveFileBlob,
  DriveUnauthorizedError,
  findDriveFileByName,
  listDriveFiles,
  uploadDriveJsonBackup,
  type DriveFileFilter,
  type DriveFileItem,
} from '../utils/googleDrive';
import {
  exportScrapbookBackup,
  importScrapbookBackup,
  type BackupPayload,
} from '../utils/db';
import type { GalleryCategory } from '../types';
import { GoogleSignInButton } from './GoogleSignInButton';

const DRIVE_BACKUP_FILENAME = 'buddy-birthday-scrapbook-backup.json';

interface GoogleDrivePanelProps {
  letterText: string;
  onImportGalleryPhotos: (files: File[], category: GalleryCategory) => Promise<void>;
  onImportPortrait: (file: File) => Promise<void>;
  onImportAudio: (file: File) => Promise<void>;
  onSaveLetter: (text: string) => void;
  onReloadFromDB: () => Promise<void>;
  onStatusMessage: (msg: string) => void;
}

type PendingConfirmation =
  | {
      type: 'delete';
      file: DriveFileItem;
    }
  | {
      type: 'overwrite-backup';
      existingFile: DriveFileItem;
      jsonContent: string;
    };

function isImageFile(file: DriveFileItem): boolean {
  return (
    file.mimeType.startsWith('image/') ||
    /\.(jpe?g|png|webp|gif)$/i.test(file.name)
  );
}

function isAudioFile(file: DriveFileItem): boolean {
  return (
    file.mimeType.startsWith('audio/') ||
    /\.(mp3|wav|m4a|ogg)$/i.test(file.name)
  );
}

function isJsonBackupFile(file: DriveFileItem): boolean {
  return (
    file.mimeType === 'application/json' ||
    file.name.toLowerCase().endsWith('.json')
  );
}

function formatFileSize(sizeStr?: string): string {
  const bytes = Number(sizeStr);
  if (!bytes || Number.isNaN(bytes)) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function GoogleDrivePanel({
  letterText,
  onImportGalleryPhotos,
  onImportPortrait,
  onImportAudio,
  onSaveLetter,
  onReloadFromDB,
  onStatusMessage,
}: GoogleDrivePanelProps) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [filter, setFilter] = useState<DriveFileFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [driveError, setDriveError] = useState<string | null>(null);
  const [busyActionId, setBusyActionId] = useState<string | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmation | null>(null);

  const fetchFiles = useCallback(
    async (activeToken: string, activeFilter: DriveFileFilter, query: string) => {
      setLoadingFiles(true);
      setDriveError(null);
      try {
        const items = await listDriveFiles(activeToken, {
          filter: activeFilter,
          search: query,
        });
        setFiles(items);
      } catch (err) {
        if (err instanceof DriveUnauthorizedError) {
          clearDriveAccessToken();
          setToken(null);
          setNeedsAuth(true);
          setAuthNotice('Your Google Drive session expired. Please sign in again.');
        } else {
          setDriveError(
            err instanceof Error
              ? err.message
              : 'Could not load files from Google Drive.'
          );
        }
      } finally {
        setLoadingFiles(false);
      }
    },
    []
  );

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!needsAuth && token) {
      void fetchFiles(token, filter, searchQuery);
    }
  }, [needsAuth, token, filter, searchQuery, fetchFiles]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    setDriveError(null);
    try {
      const result = await signInWithGoogleDrive();
      setUser(result.user);
      setToken(result.accessToken);
      setNeedsAuth(false);
    } catch (err) {
      const message =
        err instanceof Error && err.message.includes('popup')
          ? 'Sign-in pop-up was blocked or closed. Please allow pop-ups and try again.'
          : 'Sign-in was cancelled or could not complete. Please try again.';
      setAuthNotice(message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await signOutGoogleDrive();
    setUser(null);
    setToken(null);
    setFiles([]);
    setNeedsAuth(true);
    setPendingConfirm(null);
  };

  const handleUnauthorized = () => {
    clearDriveAccessToken();
    setToken(null);
    setNeedsAuth(true);
    setAuthNotice('Your Google Drive session expired. Please sign in again.');
  };

  const handleImportImage = async (
    file: DriveFileItem,
    target: 'gallery' | 'portrait'
  ) => {
    if (!token) return;
    setBusyActionId(`${file.id}-${target}`);
    setDriveError(null);
    try {
      const blob = await downloadDriveFileBlob(token, file.id);
      const imageFile = new File([blob], file.name, {
        type: blob.type || file.mimeType || 'image/jpeg',
      });
      if (target === 'portrait') {
        await onImportPortrait(imageFile);
        onStatusMessage(`Set "${file.name}" as Buddy's Slide 7 photo!`);
      } else {
        await onImportGalleryPhotos([imageFile], 'our-favourite-pictures');
        onStatusMessage(`Added "${file.name}" to Memories Gallery!`);
      }
    } catch (err) {
      if (err instanceof DriveUnauthorizedError) {
        handleUnauthorized();
      } else {
        setDriveError(
          err instanceof Error ? err.message : `Failed to download "${file.name}".`
        );
      }
    } finally {
      setBusyActionId(null);
    }
  };

  const handleImportAudio = async (file: DriveFileItem) => {
    if (!token) return;
    setBusyActionId(`${file.id}-audio`);
    setDriveError(null);
    try {
      const blob = await downloadDriveFileBlob(token, file.id);
      const audioFile = new File([blob], file.name, {
        type: blob.type || file.mimeType || 'audio/mpeg',
      });
      await onImportAudio(audioFile);
      onStatusMessage(`Set "${file.name}" as Buddy's birthday song!`);
    } catch (err) {
      if (err instanceof DriveUnauthorizedError) {
        handleUnauthorized();
      } else {
        setDriveError(
          err instanceof Error ? err.message : `Failed to import "${file.name}".`
        );
      }
    } finally {
      setBusyActionId(null);
    }
  };

  const handleRestoreBackupFromDrive = async (file: DriveFileItem) => {
    if (!token) return;
    setBusyActionId(`${file.id}-restore`);
    setDriveError(null);
    try {
      const blob = await downloadDriveFileBlob(token, file.id);
      const text = await blob.text();
      const parsed = JSON.parse(text) as BackupPayload;
      if (!parsed || parsed.version !== 1) {
        setDriveError(`"${file.name}" is not a valid Buddy Scrapbook backup.`);
        return;
      }
      await importScrapbookBackup(parsed);
      if (parsed.letterText) {
        onSaveLetter(parsed.letterText);
      }
      await onReloadFromDB();
      onStatusMessage(`Restored scrapbook from "${file.name}"!`);
    } catch (err) {
      if (err instanceof DriveUnauthorizedError) {
        handleUnauthorized();
      } else {
        setDriveError(
          err instanceof Error
            ? err.message
            : `Could not restore backup from "${file.name}".`
        );
      }
    } finally {
      setBusyActionId(null);
    }
  };

  const handleSaveBackupToDrive = async () => {
    if (!token) return;
    setBusyActionId('save-backup');
    setDriveError(null);
    try {
      const payload = await exportScrapbookBackup(letterText);
      const jsonContent = JSON.stringify(payload, null, 2);
      const existing = await findDriveFileByName(token, DRIVE_BACKUP_FILENAME);

      if (existing) {
        setPendingConfirm({
          type: 'overwrite-backup',
          existingFile: existing,
          jsonContent,
        });
        setBusyActionId(null);
        return;
      }

      await uploadDriveJsonBackup(token, {
        fileName: DRIVE_BACKUP_FILENAME,
        jsonContent,
      });
      onStatusMessage(`Saved "${DRIVE_BACKUP_FILENAME}" to your Google Drive!`);
      await fetchFiles(token, filter, searchQuery);
    } catch (err) {
      if (err instanceof DriveUnauthorizedError) {
        handleUnauthorized();
      } else {
        setDriveError(
          err instanceof Error ? err.message : 'Failed to save backup to Google Drive.'
        );
      }
    } finally {
      setBusyActionId(null);
    }
  };

  const handleConfirmPendingAction = async () => {
    if (!token || !pendingConfirm) return;
    const action = pendingConfirm;
    setPendingConfirm(null);

    if (action.type === 'delete') {
      setBusyActionId(`${action.file.id}-delete`);
      setDriveError(null);
      try {
        await deleteDriveFile(token, action.file.id);
        onStatusMessage(`Deleted "${action.file.name}" from Google Drive.`);
        await fetchFiles(token, filter, searchQuery);
      } catch (err) {
        if (err instanceof DriveUnauthorizedError) {
          handleUnauthorized();
        } else {
          setDriveError(
            err instanceof Error ? err.message : `Could not delete "${action.file.name}".`
          );
        }
      } finally {
        setBusyActionId(null);
      }
    } else if (action.type === 'overwrite-backup') {
      setBusyActionId('save-backup');
      setDriveError(null);
      try {
        await uploadDriveJsonBackup(token, {
          fileName: action.existingFile.name,
          jsonContent: action.jsonContent,
          existingFileId: action.existingFile.id,
        });
        onStatusMessage(`Updated "${action.existingFile.name}" in your Google Drive!`);
        await fetchFiles(token, filter, searchQuery);
      } catch (err) {
        if (err instanceof DriveUnauthorizedError) {
          handleUnauthorized();
        } else {
          setDriveError(
            err instanceof Error ? err.message : 'Failed to update backup in Google Drive.'
          );
        }
      } finally {
        setBusyActionId(null);
      }
    }
  };

  if (isCheckingAuth) {
    return (
      <div className="rounded-2xl bg-[#FAF7FD] border border-[#C8B6E2]/60 p-8 flex flex-col items-center justify-center gap-3 text-center">
        <div className="w-10 h-10 rounded-full border-3 border-[#C8B6E2] border-t-[#514267] animate-spin" />
        <p className="text-sm font-medium text-[#514267]/80">
          Checking Google Drive connection...
        </p>
      </div>
    );
  }

  if (needsAuth) {
    return (
      <div className="rounded-2xl bg-gradient-to-br from-[#FAF7FD] via-white to-[#E9E1F5]/55 border border-[#C8B6E2]/70 p-6 sm:p-8 text-center space-y-5">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#E9E1F5] text-[#514267] flex items-center justify-center shadow-xs">
          <Cloud className="w-7 h-7" />
        </div>

        <div className="max-w-md mx-auto space-y-2">
          <h3 className="font-handwritten text-3xl font-bold text-[#514267]">
            Connect Google Drive ☁️💜
          </h3>
          <p className="text-xs sm:text-sm text-[#514267]/85 leading-relaxed">
            Sign in with Google to browse your real Google Drive files—import Buddy&apos;s photos and birthday MP3 song directly into the surprise, or back up your entire scrapbook to Drive.
          </p>
        </div>

        {authNotice && (
          <div
            role="alert"
            className="max-w-md mx-auto rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {authNotice}
          </div>
        )}

        <div className="flex justify-center pt-1">
          <GoogleSignInButton onClick={() => void handleLogin()} loading={isLoggingIn} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 relative">
      {/* Connected Account & Backup Bar */}
      <div className="rounded-2xl bg-[#FAF7FD] border border-[#C8B6E2]/65 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || 'Google user'}
              className="w-10 h-10 rounded-full border border-[#C8B6E2] shrink-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-[#E9E1F5] text-[#514267] flex items-center justify-center shrink-0">
              <Cloud className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#514267] truncate">
              {user?.displayName || 'Connected to Google Drive'}
            </p>
            <p className="text-xs text-[#514267]/75 truncate">
              {user?.email || 'Google Drive active'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busyActionId === 'save-backup'}
            onClick={() => void handleSaveBackupToDrive()}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#514267] text-white text-xs font-semibold hover:bg-[#62517C] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-65"
          >
            <CloudUpload className="w-3.5 h-3.5" />
            <span>
              {busyActionId === 'save-backup'
                ? 'Saving Backup...'
                : 'Save Scrapbook to Drive'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => token && void fetchFiles(token, filter, searchQuery)}
            disabled={loadingFiles}
            aria-label="Refresh Google Drive files"
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingFiles ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => void handleLogout()}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white border border-[#C8B6E2]/80 text-xs font-semibold text-[#514267]/85 hover:bg-rose-50 hover:text-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign out</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'All Files' },
              { id: 'images', label: 'Photos' },
              { id: 'audio', label: 'Songs (MP3)' },
              { id: 'backups', label: 'Backups' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filter === item.id
                  ? 'bg-[#514267] text-white'
                  : 'bg-[#FAF7FD] border border-[#E9E1F5] text-[#514267] hover:bg-[#E9E1F5]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="w-3.5 h-3.5 text-[#514267]/55 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Google Drive..."
            aria-label="Search Google Drive files"
            className="w-full min-h-[38px] pl-8 pr-3 py-1.5 rounded-xl border border-[#C8B6E2] bg-white text-xs text-[#514267] focus-visible:outline-2 focus-visible:outline-[#514267]"
          />
        </label>
      </div>

      {driveError && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 flex items-center justify-between gap-3 text-xs text-rose-700"
        >
          <span>{driveError}</span>
          <button
            type="button"
            onClick={() => token && void fetchFiles(token, filter, searchQuery)}
            className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-semibold hover:bg-rose-100 cursor-pointer shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* Files List */}
      {loadingFiles ? (
        <div className="space-y-2.5" aria-label="Loading Google Drive files">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-16 rounded-2xl bg-[#FAF7FD] border border-[#E9E1F5] animate-pulse"
            />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#C8B6E2] bg-[#FAF7FD]/60 p-8 text-center space-y-2">
          <FolderOpen className="w-8 h-8 mx-auto text-[#514267]/50" />
          <p className="text-sm font-semibold text-[#514267]">
            No matching files found in your Google Drive
          </p>
          <p className="text-xs text-[#514267]/70">
            Try switching filters or upload photos, an MP3 song, or save a scrapbook backup to see them here.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
          {files.map((file) => {
            const img = isImageFile(file);
            const audio = isAudioFile(file);
            const jsonBackup = isJsonBackupFile(file);
            const sizeLabel = formatFileSize(file.size);

            return (
              <div
                key={file.id}
                className="rounded-2xl border border-[#E9E1F5] bg-white p-3 flex flex-wrap items-center justify-between gap-3 hover:border-[#C8B6E2] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {img && file.thumbnailLink ? (
                    <img
                      src={file.thumbnailLink}
                      alt={file.name}
                      className="w-10 h-10 rounded-xl object-cover bg-[#FAF7FD] border border-[#E9E1F5] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-[#FAF7FD] border border-[#E9E1F5] text-[#514267] flex items-center justify-center shrink-0">
                      {img ? (
                        <ImageIcon className="w-5 h-5" />
                      ) : audio ? (
                        <Music className="w-5 h-5" />
                      ) : jsonBackup ? (
                        <FileJson className="w-5 h-5" />
                      ) : (
                        <FileText className="w-5 h-5" />
                      )}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[#514267] truncate">
                      {file.name}
                    </p>
                    <p className="text-[11px] text-[#514267]/65 truncate">
                      {sizeLabel ? `${sizeLabel} • ` : ''}
                      {file.modifiedTime
                        ? new Date(file.modifiedTime).toLocaleDateString()
                        : file.mimeType}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {img && (
                    <>
                      <button
                        type="button"
                        disabled={busyActionId !== null}
                        onClick={() => void handleImportImage(file, 'gallery')}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl bg-[#FAF7FD] border border-[#C8B6E2] text-[11px] font-semibold text-[#514267] hover:bg-[#E9E1F5] inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
                      >
                        <Download className="w-3 h-3" />
                        <span>
                          {busyActionId === `${file.id}-gallery`
                            ? 'Adding...'
                            : 'Add to Gallery'}
                        </span>
                      </button>
                      <button
                        type="button"
                        disabled={busyActionId !== null}
                        onClick={() => void handleImportImage(file, 'portrait')}
                        className="min-h-[34px] px-2.5 py-1 rounded-xl bg-[#E9E1F5] text-[11px] font-semibold text-[#514267] hover:bg-[#C8B6E2]/60 inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>
                          {busyActionId === `${file.id}-portrait`
                            ? 'Setting...'
                            : 'Slide 7 Pic'}
                        </span>
                      </button>
                    </>
                  )}

                  {audio && (
                    <button
                      type="button"
                      disabled={busyActionId !== null}
                      onClick={() => void handleImportAudio(file)}
                      className="min-h-[34px] px-2.5 py-1 rounded-xl bg-[#514267] text-white text-[11px] font-semibold hover:bg-[#62517C] inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
                    >
                      <Music className="w-3 h-3" />
                      <span>
                        {busyActionId === `${file.id}-audio`
                          ? 'Loading Song...'
                          : 'Use as Song'}
                      </span>
                    </button>
                  )}

                  {jsonBackup && (
                    <button
                      type="button"
                      disabled={busyActionId !== null}
                      onClick={() => void handleRestoreBackupFromDrive(file)}
                      className="min-h-[34px] px-2.5 py-1 rounded-xl bg-[#514267] text-white text-[11px] font-semibold hover:bg-[#62517C] inline-flex items-center gap-1 cursor-pointer disabled:opacity-60"
                    >
                      <Download className="w-3 h-3" />
                      <span>
                        {busyActionId === `${file.id}-restore`
                          ? 'Restoring...'
                          : 'Restore Backup'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={busyActionId !== null}
                    onClick={() => setPendingConfirm({ type: 'delete', file })}
                    aria-label={`Delete ${file.name} from Google Drive`}
                    title="Delete from Google Drive"
                    className="min-h-[34px] min-w-[34px] rounded-xl bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 flex items-center justify-center cursor-pointer disabled:opacity-60"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Explicit Confirmation Modal for Mutating/Destructive Google Drive Operations */}
      {pendingConfirm && (
        <div
          className="fixed inset-0 z-50 bg-[#2C223B]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Google Drive action"
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-[#C8B6E2] p-5 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-[#514267]">
                  {pendingConfirm.type === 'delete'
                    ? 'Delete file from Google Drive?'
                    : 'Overwrite existing backup in Google Drive?'}
                </h4>
                <p className="text-xs text-[#514267]/80 leading-relaxed">
                  {pendingConfirm.type === 'delete' ? (
                    <>
                      Are you sure you want to permanently delete{' '}
                      <strong>{pendingConfirm.file.name}</strong> from your Google Drive?
                      This action cannot be undone.
                    </>
                  ) : (
                    <>
                      A backup named{' '}
                      <strong>{pendingConfirm.existingFile.name}</strong> already exists
                      in your Google Drive. Confirm to replace its contents with your
                      latest scrapbook photos, memories, and letter.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingConfirm(null)}
                className="min-h-[40px] px-4 py-1.5 rounded-xl bg-[#FAF7FD] border border-[#C8B6E2] text-xs font-semibold text-[#514267] hover:bg-[#E9E1F5] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleConfirmPendingAction()}
                className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold text-white cursor-pointer ${
                  pendingConfirm.type === 'delete'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-[#514267] hover:bg-[#62517C]'
                }`}
              >
                {pendingConfirm.type === 'delete'
                  ? 'Confirm Delete'
                  : 'Confirm Overwrite'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
