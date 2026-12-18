import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  audioUrl: string | null;
  trackTitle: string | null;
  volume: number;
  startPlayKey?: number;
  isOpeningScreen?: boolean;
  onVolumeChange: (vol: number) => void;
  onUploadAudio: (file: File) => Promise<void>;
}

export function MusicPlayer({
  audioUrl,
  trackTitle,
  volume,
  startPlayKey = 0,
  isOpeningScreen = false,
  onVolumeChange,
  onUploadAudio,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [showVolume, setShowVolume] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setIsPlaying(false);
    setAudioError(null);
    audio.pause();
    audio.currentTime = 0;
  }, [audioUrl]);

  const lastStartKeyRef = useRef(0);

  useEffect(() => {
    if (startPlayKey <= 0 || startPlayKey === lastStartKeyRef.current) return;
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;
    lastStartKeyRef.current = startPlayKey;
    audio
      .play()
      .then(() => {
        setAudioError(null);
        setIsPlaying(true);
      })
      .catch(() => {
        // User can always start playback via the play button if browser blocks
      });
  }, [startPlayKey, audioUrl]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        setAudioError(null);
        await audio.play();
        setIsPlaying(true);
      } catch {
        setAudioError('Could not play this audio file.');
        setIsPlaying(false);
      }
    }
  };

  return (
    <div
      className={`fixed right-3 sm:right-5 z-30 max-w-[calc(100vw-24px)] ${
        isOpeningScreen ? 'bottom-3 sm:bottom-5' : 'bottom-16 sm:bottom-20'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/mp4,.mp3,.wav,.m4a,.ogg"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            void onUploadAudio(file);
          }
          e.target.value = '';
        }}
      />

      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          loop
          preload="metadata"
          onError={() => {
            setAudioError('Audio failed to load.');
            setIsPlaying(false);
          }}
        />
      )}

      <div className="glass-lavender rounded-2xl px-3 py-2 flex items-center gap-2.5 shadow-lg">
        {audioUrl ? (
          <>
            <button
              type="button"
              onClick={() => void togglePlay()}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              className="min-h-[40px] min-w-[40px] rounded-xl bg-[#514267] text-white hover:bg-[#62517C] flex items-center justify-center cursor-pointer shrink-0"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <div className="min-w-0 max-w-[140px] sm:max-w-[180px]">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-[#514267] truncate">
                  {trackTitle || 'Birthday Song'}
                </span>
                {isPlaying && (
                  <span className="inline-flex items-end gap-0.5 h-3 shrink-0" aria-hidden="true">
                    <span className="w-0.5 h-2 bg-[#514267] animate-pulse" />
                    <span className="w-0.5 h-3 bg-[#B69DDA] animate-pulse" />
                    <span className="w-0.5 h-1.5 bg-[#514267] animate-pulse" />
                  </span>
                )}
              </div>
              {audioError ? (
                <p className="text-[10px] text-rose-700 truncate">{audioError}</p>
              ) : (
                <p className="text-[10px] text-[#514267]/70 truncate">
                  {isPlaying ? 'Playing softly' : 'Tap play anytime'}
                </p>
              )}
            </div>

            <div className="relative flex items-center">
              <button
                type="button"
                onClick={() => setShowVolume((s) => !s)}
                aria-label="Adjust volume"
                className="min-h-[40px] min-w-[40px] rounded-xl hover:bg-[#E9E1F5] text-[#514267] flex items-center justify-center cursor-pointer"
              >
                {volume === 0 ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              {showVolume && (
                <div className="absolute bottom-12 right-0 bg-white border border-[#C8B6E2] rounded-xl p-3 shadow-lg flex items-center gap-2">
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={volume}
                    onChange={(e) => onVolumeChange(Number(e.target.value))}
                    aria-label="Music volume slider"
                    className="w-24 accent-[#514267]"
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Replace background music"
              title="Change song"
              className="min-h-[40px] min-w-[40px] rounded-xl hover:bg-[#E9E1F5] text-[#514267] flex items-center justify-center cursor-pointer"
            >
              <Upload className="w-4 h-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#E9E1F5]/75 hover:bg-[#C8B6E2]/55 text-[#514267] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Music className="w-4 h-4" />
            <span>Add Birthday Song (MP3)</span>
          </button>
        )}
      </div>
    </div>
  );
}
