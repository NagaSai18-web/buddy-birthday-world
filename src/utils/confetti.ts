import confetti from 'canvas-confetti';

const LAVENDER_PALETTE = ['#C8B6E2', '#E9E1F5', '#B69DDA', '#F8EAF3', '#FFFFFF', '#514267'];

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function burstOpeningCelebration(): void {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 90,
    spread: 85,
    origin: { y: 0.55 },
    colors: LAVENDER_PALETTE,
  });

  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 60,
      origin: { x: 0.15, y: 0.65 },
      colors: LAVENDER_PALETTE,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 60,
      origin: { x: 0.85, y: 0.65 },
      colors: LAVENDER_PALETTE,
    });
  }, 220);
}

export function burstBalloonPop(xRatio = 0.5, yRatio = 0.5): void {
  if (prefersReducedMotion()) return;

  confetti({
    particleCount: 28,
    spread: 65,
    startVelocity: 24,
    scalar: 0.85,
    origin: { x: Math.min(Math.max(xRatio, 0.1), 0.9), y: Math.min(Math.max(yRatio, 0.15), 0.85) },
    colors: LAVENDER_PALETTE,
  });
}

export function burstGrandFireworks(): void {
  if (prefersReducedMotion()) return;

  const duration = 2600;
  const end = Date.now() + duration;

  const interval = window.setInterval(() => {
    const timeLeft = end - Date.now();
    if (timeLeft <= 0) {
      window.clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 40,
      startVelocity: 32,
      spread: 360,
      ticks: 60,
      origin: {
        x: 0.15 + Math.random() * 0.7,
        y: 0.2 + Math.random() * 0.35,
      },
      colors: LAVENDER_PALETTE,
    });
  }, 360);
}

export function burstPlayfulGrandFinaleFireworks(): void {
  if (prefersReducedMotion()) return;

  const playfulPalette = [
    '#C8B6E2',
    '#B69DDA',
    '#F8EAF3',
    '#FFFFFF',
    '#514267',
    '#F472B6',
    '#FBBF24',
  ];

  // Immediate dual corner cannons
  confetti({
    particleCount: 75,
    angle: 60,
    spread: 65,
    startVelocity: 52,
    origin: { x: 0.05, y: 0.85 },
    colors: playfulPalette,
  });
  confetti({
    particleCount: 75,
    angle: 120,
    spread: 65,
    startVelocity: 52,
    origin: { x: 0.95, y: 0.85 },
    colors: playfulPalette,
  });

  // Playful sky-high starburst waves
  const duration = 4200;
  const end = Date.now() + duration;

  const timer = window.setInterval(() => {
    const remaining = end - Date.now();
    if (remaining <= 0) {
      window.clearInterval(timer);
      return;
    }

    confetti({
      particleCount: 48,
      startVelocity: 36,
      spread: 360,
      ticks: 75,
      scalar: 1.05,
      origin: {
        x: 0.12 + Math.random() * 0.76,
        y: 0.14 + Math.random() * 0.42,
      },
      colors: playfulPalette,
    });
  }, 310);
}
