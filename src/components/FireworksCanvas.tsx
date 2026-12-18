import { useEffect, useRef } from 'react';
import { sharedFireworkAudio } from '../utils/fireworkAudio';

interface FireworksCanvasProps {
  active: boolean;
  runKey: number;
  isMuted: boolean;
  positionMode?: 'fixed' | 'absolute';
  onHeartFinale?: () => void;
  onShowComplete?: () => void;
}

type BurstType = 'aerial' | 'golden-rain' | 'star' | 'glitter' | 'heart';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  burstType: BurstType;
  trail: Array<{ x: number; y: number }>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  flicker: boolean;
  trail: Array<{ x: number; y: number }>;
}

const SPARK_COLORS = [
  '#FFD700', // bright gold
  '#FFE58F', // warm gold
  '#FF6B9E', // bright pink
  '#FFB3D1', // soft pink
  '#A855F7', // vivid purple
  '#C8B6E2', // lavender
  '#E9E1F5', // soft lavender
  '#E2E8F0', // silver
  '#FFFFFF', // crisp white
];

const GOLDEN_COLORS = ['#FFD700', '#FBBF24', '#FFE58F', '#FFF7D6'];
const HEART_COLORS = ['#FF6B9E', '#FFB3D1', '#C8B6E2', '#FFFFFF', '#FFD700'];

const MAX_PARTICLES = 850;
const SHOW_DURATION_MS = 13500;

export function FireworksCanvas({
  active,
  runKey,
  isMuted,
  positionMode = 'fixed',
  onHeartFinale,
  onShowComplete,
}: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mutedRef = useRef(isMuted);

  useEffect(() => {
    mutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onHeartFinale?.();
      onShowComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    sharedFireworkAudio.unlock();

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];

    const addParticle = (p: Particle) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      particles.push(p);
    };

    const explode = (x: number, y: number, type: BurstType, baseColor: string) => {
      const isHeart = type === 'heart';
      sharedFireworkAudio.playExplosion(mutedRef.current, isHeart || type === 'aerial');

      if (type === 'heart') {
        const scale = Math.min(width, height) * 0.0115;
        const points = 92;
        for (let i = 0; i < points; i += 1) {
          const t = (i / points) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const speedFactor = 0.23 + Math.random() * 0.04;
          addParticle({
            x,
            y,
            vx: hx * scale * speedFactor * 0.08,
            vy: hy * scale * speedFactor * 0.08,
            alpha: 1,
            decay: 0.0065,
            size: 2.8,
            color: HEART_COLORS[i % HEART_COLORS.length],
            gravity: 0.015,
            drag: 0.978,
            flicker: true,
            trail: [],
          });
        }
        onHeartFinale?.();
        return;
      }

      if (type === 'star') {
        const spikes = 5;
        const total = 75;
        for (let i = 0; i < total; i += 1) {
          const angle = (i / total) * Math.PI * 2;
          const starRadius =
            1 + 0.55 * Math.cos(spikes * angle);
          const speed = (2.8 + Math.random() * 1.4) * starRadius;
          addParticle({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.012 + Math.random() * 0.006,
            size: 2.4,
            color: i % 3 === 0 ? '#FFFFFF' : baseColor,
            gravity: 0.04,
            drag: 0.968,
            flicker: true,
            trail: [],
          });
        }
        return;
      }

      if (type === 'golden-rain') {
        const count = 72;
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.6 + Math.random() * 4.4;
          addParticle({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.7,
            alpha: 1,
            decay: 0.0075 + Math.random() * 0.005,
            size: 2.1,
            color: GOLDEN_COLORS[i % GOLDEN_COLORS.length],
            gravity: 0.085,
            drag: 0.965,
            flicker: true,
            trail: [],
          });
        }
        return;
      }

      if (type === 'glitter') {
        const count = 64;
        for (let i = 0; i < count; i += 1) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.2 + Math.random() * 4.8;
          addParticle({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.013 + Math.random() * 0.009,
            size: 2.5,
            color: i % 2 === 0 ? '#FFFFFF' : SPARK_COLORS[i % SPARK_COLORS.length],
            gravity: 0.055,
            drag: 0.955,
            flicker: true,
            trail: [],
          });
        }
        return;
      }

      // Large aerial chrysanthemum burst
      const count = 84;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
        const speed = 2.4 + Math.random() * 4.6;
        addParticle({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.01 + Math.random() * 0.007,
          size: 2.3 + Math.random() * 1.1,
          color:
            i % 4 === 0
              ? '#FFFFFF'
              : i % 3 === 0
              ? SPARK_COLORS[(i + 2) % SPARK_COLORS.length]
              : baseColor,
          gravity: 0.052,
          drag: 0.968,
          flicker: Math.random() > 0.45,
          trail: [],
        });
      }
    };

    const launchRocket = (forcedType?: BurstType, forcedX?: number, forcedTargetY?: number) => {
      const types: BurstType[] = ['aerial', 'golden-rain', 'star', 'glitter'];
      const burstType = forcedType ?? types[Math.floor(Math.random() * types.length)];
      const startX = forcedX ?? width * (0.14 + Math.random() * 0.72);
      const targetY = forcedTargetY ?? height * (0.16 + Math.random() * 0.34);
      const dx = (forcedX ? 0 : (Math.random() - 0.5) * 1.4);
      const distanceY = height - targetY;
      const travelFrames = 34 + Math.random() * 12;
      const vy = -(distanceY / travelFrames) - 1.2;

      rockets.push({
        x: startX,
        y: height + 8,
        vx: dx,
        vy,
        targetY,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        burstType,
        trail: [],
      });
      sharedFireworkAudio.playLaunch(mutedRef.current);
    };

    // Immediate opening salvo
    launchRocket('aerial', width * 0.25, height * 0.28);
    launchRocket('golden-rain', width * 0.75, height * 0.25);
    launchRocket('star', width * 0.5, height * 0.22);

    const startTime = performance.now();
    let lastSpawn = startTime;
    let heartTriggered = false;
    let showEnded = false;
    let rafId = 0;

    const frame = (now: number) => {
      const elapsed = now - startTime;

      // Clear with translucent trail fade so sparks leave smooth streaks
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // Continuous dynamic launches for ~12.5s
      if (elapsed < SHOW_DURATION_MS - 1200) {
        const spawnInterval = elapsed < 4000 ? 420 : elapsed < 9000 ? 480 : 620;
        if (now - lastSpawn >= spawnInterval) {
          lastSpawn = now;
          launchRocket();
          if (Math.random() > 0.55) {
            window.setTimeout(() => launchRocket(), 140);
          }
        }
      }

      // Grand Heart-Shaped Firework Finale at ~9.2s
      if (!heartTriggered && elapsed >= 9200) {
        heartTriggered = true;
        launchRocket('heart', width * 0.5, height * 0.28);
      }

      if (!showEnded && elapsed >= SHOW_DURATION_MS) {
        showEnded = true;
        onShowComplete?.();
      }

      // Update & draw rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.04;

        ctx.beginPath();
        for (let t = 0; t < r.trail.length; t += 1) {
          const pt = r.trail[t];
          if (t === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.lineTo(r.x, r.y);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.5) {
          explode(r.x, r.y, r.burstType, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flickerAlpha =
          p.flicker && Math.random() > 0.65 ? p.alpha * 0.4 : p.alpha;

        ctx.save();
        ctx.globalAlpha = Math.max(0, flickerAlpha);

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let t = 1; t < p.trail.length; t += 1) {
            ctx.lineTo(p.trail[t].x, p.trail[t].y);
          }
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1, p.size * 0.75);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      if (elapsed < SHOW_DURATION_MS + 2500 || rockets.length > 0 || particles.length > 0) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, runKey, onHeartFinale, onShowComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className={`${
        positionMode === 'fixed' ? 'fixed' : 'absolute'
      } inset-0 pointer-events-none z-20`}
      aria-hidden="true"
    />
  );
}
