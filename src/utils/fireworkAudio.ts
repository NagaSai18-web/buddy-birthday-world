export class FireworkAudio {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 1.4);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  unlock() {
    this.ensureContext();
  }

  playLaunch(muted: boolean) {
    if (muted) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;

      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(340, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1250, ctx.currentTime + 0.36);
      filter.Q.value = 3.0;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      src.stop(ctx.currentTime + 0.42);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }

  playExplosion(muted: boolean, heavy = false) {
    if (muted) return;
    try {
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;
      const now = ctx.currentTime;

      // Sub-bass punch so phone speakers feel the blast
      const thump = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(heavy ? 120 : 145, now);
      thump.frequency.exponentialRampToValueAtTime(36, now + (heavy ? 0.35 : 0.25));
      thumpGain.gain.setValueAtTime(heavy ? 0.28 : 0.18, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.38 : 0.28));
      thump.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      thump.start(now);
      thump.stop(now + 0.4);

      // Low aerial boom
      const boomSrc = ctx.createBufferSource();
      boomSrc.buffer = this.noiseBuffer;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(heavy ? 220 : 280, now);
      lowpass.frequency.exponentialRampToValueAtTime(48, now + (heavy ? 0.7 : 0.48));

      const boomGain = ctx.createGain();
      boomGain.gain.setValueAtTime(heavy ? 0.28 : 0.18, now);
      boomGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.75 : 0.52));

      boomSrc.connect(lowpass);
      lowpass.connect(boomGain);
      boomGain.connect(ctx.destination);
      boomSrc.start(now);
      boomSrc.stop(now + 0.78);

      // Sparkling crackle pops
      const crackleCount = heavy ? 5 : 3;
      for (let i = 0; i < crackleCount; i += 1) {
        const delay = 0.05 + i * 0.065 + Math.random() * 0.05;
        const crackSrc = ctx.createBufferSource();
        crackSrc.buffer = this.noiseBuffer;

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.value = 2100 + Math.random() * 2400;
        bandpass.Q.value = 1.9;

        const crackGain = ctx.createGain();
        crackGain.gain.setValueAtTime(0.07, now + delay);
        crackGain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.1);

        crackSrc.connect(bandpass);
        bandpass.connect(crackGain);
        crackGain.connect(ctx.destination);
        crackSrc.start(now + delay);
        crackSrc.stop(now + delay + 0.11);
      }
    } catch {
      // Ignore Web Audio errors
    }
  }
}

export const sharedFireworkAudio = new FireworkAudio();
