import { useEffect, useRef, useState } from 'react';
import { withBasePath } from '../utils/assets';

interface FireworksVideoLayerProps {
  active: boolean;
  isMuted?: boolean;
  playKey?: number;
  blendScreen?: boolean;
  positionMode?: 'fixed' | 'absolute';
}

const FIREWORKS_VIDEO_SRC = withBasePath(
  'assets/aistudio/14740205_2160_3840_30fps_0b734314.mp4'
);

export function FireworksVideoLayer({
  active,
  isMuted = true,
  playKey = 0,
  blendScreen = false,
  positionMode = 'absolute',
}: FireworksVideoLayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (active) {
      try {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            video.muted = true;
            void video.play().catch(() => {});
          });
        }
      } catch {
        // Ignore playback errors
      }
    } else {
      video.pause();
    }
  }, [active, playKey]);

  if (hasError) return null;

  return (
    <div
      className={`${
        positionMode === 'fixed' ? 'fixed' : 'absolute'
      } inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-500 ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        src={FIREWORKS_VIDEO_SRC}
        loop
        playsInline
        muted={isMuted}
        preload="auto"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${
          blendScreen ? 'mix-blend-screen opacity-95' : 'opacity-100'
        }`}
      />
    </div>
  );
}
